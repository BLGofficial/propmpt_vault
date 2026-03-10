"use client";

import { useState } from "react";
import { Copy, Edit2, Trash2, Check, Clock } from "lucide-react";
import { Prompt } from "@/../lib/types";

interface PromptCardProps {
    prompt: Prompt;
    onEdit: (prompt: Prompt) => void;
    onDelete: (id: string) => void;
}

export default function PromptCard({ prompt, onEdit, onDelete }: PromptCardProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(prompt.content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy!", err);
        }
    };

    const formattedDate = new Date(prompt.updated_at).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    return (
        <div className="group relative bg-[#111111] border border-[#2a2a2a] p-5 rounded-lg hover:border-[#c8a96e]/50 transition-all font-mono">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-[#e8e0d0] truncate pr-8">{prompt.title}</h3>
                <div className="absolute top-4 right-4 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={handleCopy}
                        className="p-1.5 text-[#e8e0d0]/40 hover:text-[#c8a96e] hover:bg-[#c8a96e]/10 rounded transition-all"
                        title="Copy content"
                    >
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                    </button>
                    <button
                        onClick={() => onEdit(prompt)}
                        className="p-1.5 text-[#e8e0d0]/40 hover:text-[#c8a96e] hover:bg-[#c8a96e]/10 rounded transition-all"
                        title="Edit prompt"
                    >
                        <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => onDelete(prompt.id)}
                        className="p-1.5 text-[#e8e0d0]/40 hover:text-red-500 hover:bg-red-500/10 rounded transition-all"
                        title="Delete prompt"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <p className="text-[#e8e0d0]/60 text-sm line-clamp-3 mb-4 leading-relaxed h-[4.5rem]">
                {prompt.content}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
                {prompt.tags.map((tag) => (
                    <span
                        key={tag}
                        className="px-2 py-0.5 bg-[#0a0a0a] border border-[#2a2a2a] text-[#c8a96e]/80 text-[10px] uppercase tracking-wider rounded"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex items-center text-[10px] text-[#e8e0d0]/30 space-x-1">
                <Clock className="h-3 w-3" />
                <span>UPDATED {formattedDate}</span>
            </div>
        </div>
    );
}
