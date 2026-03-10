export interface Prompt {
    id: string;
    title: string;
    content: string;
    tags: string[];
    folder_id: string | null;
    user_id: string;
    created_at: string;
    updated_at: string;
}

export interface Folder {
    id: string;
    name: string;
    user_id: string;
    created_at: string;
}

export type PromptInsert = Omit<Prompt, "id" | "created_at" | "updated_at">;
export type FolderInsert = Omit<Folder, "id" | "created_at">;
