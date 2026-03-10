"use client";

import { useState } from "react";
import { Folder as FolderIcon, Plus, Trash2, LayoutGrid } from "lucide-react";
import { Folder } from "@/../lib/types";

interface FolderSidebarProps {
    folders: Folder[];
    activeFolderId: string | null;
    onSelectFolder: (id: string | null) => void;
    onCreateFolder: (name: string) => void;
    onDeleteFolder: (id: string) => void;
}

export default function FolderSidebar({
    folders,
    activeFolderId,
    onSelectFolder,
    onCreateFolder,
    onDeleteFolder,
}: FolderSidebarProps) {
    const [newFolderName, setNewFolderName] = useState("");
    const [isCreating, setIsCreating] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newFolderName.trim()) {
            onCreateFolder(newFolderName.trim());
            setNewFolderName("");
            setIsCreating(false);
        }
    };

    return (
        <aside className="w-64 bg-[#0a0a0a] border-r border-[#2a2a2a] p-4 flex flex-col font-mono h-full">
            <div className="space-y-1 mb-8">
                <button
                    onClick={() => onSelectFolder(null)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${activeFolderId === null
                        ? "bg-[#c8a96e]/10 text-[#c8a96e]"
                        : "text-[#e8e0d0]/60 hover:bg-[#111111] hover:text-[#e8e0d0]"
                        }`}
                    title="View all prompts"
                >
                    <LayoutGrid className="h-4 w-4" />
                    <span className="text-sm">All Prompts</span>
                </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1 mb-4 custom-scrollbar">
                <p className="px-3 text-[10px] uppercase tracking-widest text-[#e8e0d0]/30 mb-2">Folders</p>

                {folders.map((folder) => (
                    <div
                        key={folder.id}
                        className="group flex items-center space-x-1"
                    >
                        <button
                            onClick={() => onSelectFolder(folder.id)}
                            className={`flex-1 flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors overflow-hidden ${activeFolderId === folder.id
                                ? "bg-[#c8a96e]/10 text-[#c8a96e]"
                                : "text-[#e8e0d0]/60 hover:bg-[#111111] hover:text-[#e8e0d0]"
                                }`}
                            title={`Select ${folder.name} folder`}
                        >
                            <FolderIcon className="h-4 w-4 shrink-0" />
                            <span className="text-sm truncate">{folder.name}</span>
                        </button>
                        <button
                            onClick={() => onDeleteFolder(folder.id)}
                            className="opacity-0 group-hover:opacity-100 p-2 text-red-500/50 hover:text-red-500 transition-all"
                            title="Delete folder"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                ))}
            </div>

            <div className="pt-4 border-t border-[#2a2a2a]">
                {isCreating ? (
                    <form onSubmit={handleSubmit} className="animate-fade-up">
                        <input
                            autoFocus
                            type="text"
                            value={newFolderName}
                            onChange={(e) => setNewFolderName(e.target.value)}
                            onBlur={() => !newFolderName && setIsCreating(false)}
                            placeholder="Folder name..."
                            className="w-full bg-[#111111] border border-[#c8a96e]/50 rounded px-2 py-1.5 text-xs text-[#e8e0d0] focus:outline-none focus:border-[#c8a96e]"
                        />
                    </form>
                ) : (
                    <button
                        onClick={() => setIsCreating(true)}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-[#c8a96e]/60 hover:text-[#c8a96e] transition-colors"
                        title="Create new folder"
                    >
                        <Plus className="h-4 w-4" />
                        <span className="text-xs uppercase tracking-widest">New Folder</span>
                    </button>
                )}
            </div>
        </aside>
    );
}
