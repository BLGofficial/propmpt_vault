"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = "Search prompts..." }: SearchBarProps) {
    return (
        <div className="relative w-full font-mono group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-[#c8a96e] opacity-50 group-focus-within:opacity-100 transition-opacity" />
            </div>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-[#111111] border border-[#2a2a2a] rounded-lg py-2 pl-10 pr-10 text-[#e8e0d0] placeholder-[#e8e0d0]/30 focus:outline-none focus:border-[#c8a96e] transition-all"
            />
            {value && (
                <button
                    onClick={() => onChange("")}
                    className="absolute inset-y-0 right-3 flex items-center text-[#e8e0d0]/40 hover:text-[#c8a96e] transition-colors"
                    title="Clear search"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
        </div>
    );
}
