"use client";

import { useState, useEffect } from "react";
import { X, Save, Folder as FolderIcon } from "lucide-react";
import { Prompt, PromptInsert, Folder } from "@/../lib/types";

interface PromptEditorProps {
    prompt?: Prompt | null;
    folders: Folder[];
    initialFolderId: string | null;
    onSave: (data: PromptInsert | Prompt) => void;
    onClose: () => void;
}

export default function PromptEditor({
    prompt,
    folders,
    initialFolderId,
    onSave,
    onClose,
}: PromptEditorProps) {
    const [formData, setFormData] = useState<PromptInsert | Prompt>({
        title: "",
        content: "",
        tags: [],
        folder_id: initialFolderId,
        user_id: "", // Filled by backend
    });
    const [tagInput, setTagInput] = useState("");

    useEffect(() => {
        if (prompt) {
            setFormData(prompt);
            setTagInput(prompt.tags.join(", "));
        }
    }, [prompt]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const tags = tagInput
            .split(",")
            .map((t) => t.trim())
            .filter((t) => t !== "");
        onSave({ ...formData, tags });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in font-mono text-[#e8e0d0]">
            <div className="w-full max-w-2xl bg-[#111111] border border-[#2a2a2a] rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="px-6 py-4 border-b border-[#2a2a2a] flex justify-between items-center">
                    <h2 className="text-sm uppercase tracking-[0.2em] font-bold text-[#c8a96e]">
                        {prompt ? "Edit Prompt" : "New Prompt"}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-[#e8e0d0]/40 hover:text-[#e8e0d0] transition-colors"
                        title="Close editor"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto custom-scrollbar">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-[#e8e0d0]/40">Title</label>
                        <input
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded px-4 py-2 focus:outline-none focus:border-[#c8a96e] transition-colors"
                            placeholder="System prompt for code review..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-[#e8e0d0]/40">Folder</label>
                            <div className="relative">
                                <FolderIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#c8a96e]/60" />
                                <select
                                    value={formData.folder_id || ""}
                                    onChange={(e) => setFormData({ ...formData, folder_id: e.target.value || null })}
                                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded pl-9 pr-4 py-2 appearance-none focus:outline-none focus:border-[#c8a96e] text-sm"
                                    title="Select folder"
                                >
                                    <option value="">Uncategorized</option>
                                    {folders.map((f) => (
                                        <option key={f.id} value={f.id}>{f.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-[#e8e0d0]/40">Tags (comma separated)</label>
                            <input
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                placeholder="coding, react, typescript"
                                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded px-4 py-2 focus:outline-none focus:border-[#c8a96e] text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-[#e8e0d0]/40">Content</label>
                        <textarea
                            required
                            rows={10}
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded p-4 focus:outline-none focus:border-[#c8a96e] text-sm leading-relaxed custom-scrollbar resize-none"
                            placeholder="Enter your prompt content here..."
                        />
                    </div>
                </form>

                <div className="px-6 py-4 border-t border-[#2a2a2a] bg-[#0a0a0a]/50 flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        type="button"
                        className="px-4 py-2 text-sm uppercase tracking-widest text-[#e8e0d0]/60 hover:text-[#e8e0d0] transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex items-center space-x-2 bg-[#c8a96e] hover:bg-[#b0945d] text-[#0a0a0a] font-bold px-6 py-2 rounded text-sm transition-all"
                    >
                        <Save className="h-4 w-4" />
                        <span className="tracking-widest">SAVE</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
