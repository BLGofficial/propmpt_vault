"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/../lib/supabase";
import { Prompt, Folder, PromptInsert } from "@/../lib/types";
import FolderSidebar from "@/../components/FolderSidebar";
import SearchBar from "@/../components/SearchBar";
import PromptCard from "@/../components/PromptCard";
import PromptEditor from "@/../components/PromptEditor";
import { Plus, LogOut, Loader2 } from "lucide-react";

export default function DashboardPage() {
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<any>(null);

    // Data state
    const [prompts, setPrompts] = useState<Prompt[]>([]);
    const [folders, setFolders] = useState<Folder[]>([]);

    // UI state
    const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push("/");
                return;
            }
            setUser(session.user);
            await fetchData();
            setLoading(false);
        };

        checkUser();
    }, [router]);

    const fetchData = async () => {
        const [promptsRes, foldersRes] = await Promise.all([
            supabase.from("prompts").select("*").order("updated_at", { ascending: false }),
            supabase.from("folders").select("*").order("name")
        ]);

        if (promptsRes.data) setPrompts(promptsRes.data);
        if (foldersRes.data) setFolders(foldersRes.data);
    };

    // Auth operations
    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push("/");
    };

    // Folder operations
    const handleCreateFolder = async (name: string) => {
        const { data, error } = await supabase
            .from("folders")
            .insert([{ name, user_id: user.id }])
            .select()
            .single();
        if (data) setFolders(prev => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
    };

    const handleDeleteFolder = async (id: string) => {
        const { error } = await supabase.from("folders").delete().eq("id", id);
        if (!error) {
            setFolders(prev => prev.filter(f => f.id !== id));
            if (activeFolderId === id) setActiveFolderId(null);
            // Remove folder_id from prompts that were in this folder
            setPrompts(prev => prev.map(p => p.folder_id === id ? { ...p, folder_id: null } : p));
        }
    };

    // Prompt operations
    const handleSavePrompt = async (data: PromptInsert | Prompt) => {
        if ("id" in data) {
            // Update
            const { data: updated, error } = await supabase
                .from("prompts")
                .update({ ...data, updated_at: new Date().toISOString() })
                .eq("id", data.id)
                .select()
                .single();
            if (updated) {
                setPrompts(prev => prev.map(p => p.id === updated.id ? updated : p));
            }
        } else {
            // Create
            const { data: created, error } = await supabase
                .from("prompts")
                .insert([{ ...data, user_id: user.id }])
                .select()
                .single();
            if (created) {
                setPrompts(prev => [created, ...prev]);
            }
        }
        setIsEditorOpen(false);
        setEditingPrompt(null);
    };

    const handleDeletePrompt = async (id: string) => {
        const { error } = await supabase.from("prompts").delete().eq("id", id);
        if (!error) {
            setPrompts(prev => prev.filter(p => p.id !== id));
        }
    };

    const handleEditPrompt = (prompt: Prompt) => {
        setEditingPrompt(prompt);
        setIsEditorOpen(true);
    };

    // Filtered prompts
    const filteredPrompts = useMemo(() => {
        return prompts.filter(p => {
            const matchesFolder = activeFolderId === null || p.folder_id === activeFolderId;
            const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
            return matchesFolder && matchesSearch;
        });
    }, [prompts, activeFolderId, searchQuery]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center font-mono">
                <div className="flex flex-col items-center space-y-4">
                    <Loader2 className="h-8 w-8 text-[#c8a96e] animate-spin" />
                    <p className="text-[#e8e0d0]/40 text-xs tracking-widest uppercase">Initializing Vault</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-[#0a0a0a] text-[#e8e0d0] font-mono overflow-hidden">
            <FolderSidebar
                folders={folders}
                activeFolderId={activeFolderId}
                onSelectFolder={setActiveFolderId}
                onCreateFolder={handleCreateFolder}
                onDeleteFolder={handleDeleteFolder}
            />

            <main className="flex-1 flex flex-col min-w-0">
                <header className="h-16 border-b border-[#2a2a2a] flex items-center justify-between px-6 shrink-0">
                    <div className="flex items-center space-x-4 flex-1 max-w-2xl">
                        <SearchBar value={searchQuery} onChange={setSearchQuery} />
                        <button
                            onClick={() => {
                                setEditingPrompt(null);
                                setIsEditorOpen(true);
                            }}
                            className="flex items-center space-x-2 bg-[#c8a96e] hover:bg-[#b0945d] text-[#0a0a0a] font-bold px-4 py-2 rounded shrink-0 transition-all active:scale-95"
                        >
                            <Plus className="h-4 w-4" />
                            <span className="text-xs uppercase tracking-widest">New Prompt</span>
                        </button>
                    </div>

                    <div className="flex items-center space-x-4 pl-4 shrink-0">
                        <div className="text-right hidden sm:block">
                            <p className="text-[10px] text-[#e8e0d0]/30 uppercase tracking-widest leading-none mb-1">Authenticated</p>
                            <p className="text-xs text-[#c8a96e] truncate max-w-[150px]">{user.email}</p>
                        </div>
                        <button
                            onClick={handleSignOut}
                            className="p-2 text-[#e8e0d0]/40 hover:text-red-500 transition-colors"
                            title="Sign Out"
                        >
                            <LogOut className="h-5 w-5" />
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar animate-fade-up">
                    {filteredPrompts.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                            <div className="h-16 w-16 bg-[#111111] border border-[#2a2a2a] rounded-full flex items-center justify-center opacity-20">
                                <Plus className="h-8 w-8 text-[#e8e0d0]" />
                            </div>
                            <div>
                                <p className="text-[#e8e0d0]/40 text-sm uppercase tracking-widest">No prompts found</p>
                                <p className="text-[10px] text-[#e8e0d0]/20 mt-1 uppercase tracking-tighter">Try adjusting your filters or create a new one</p>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
                            {filteredPrompts.map(prompt => (
                                <PromptCard
                                    key={prompt.id}
                                    prompt={prompt}
                                    onEdit={handleEditPrompt}
                                    onDelete={handleDeletePrompt}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {isEditorOpen && (
                <PromptEditor
                    prompt={editingPrompt}
                    folders={folders}
                    initialFolderId={activeFolderId}
                    onSave={handleSavePrompt}
                    onClose={() => {
                        setIsEditorOpen(false);
                        setEditingPrompt(null);
                    }}
                />
            )}
        </div>
    );
}
