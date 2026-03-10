-- Enable the uuid-ossp extension for unique identifiers
create extension if not exists "uuid-ossp";

-- Create folders table
create table public.folders (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    user_id uuid not null references auth.users(id) on delete cascade,
    created_at timestamptz default now()
);

-- Create prompts table
create table public.prompts (
    id uuid primary key default uuid_generate_v4(),
    title text not null,
    content text not null,
    tags text[] default '{}',
    folder_id uuid references public.folders(id) on delete set null,
    user_id uuid not null references auth.users(id) on delete cascade,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.folders enable row level security;
alter table public.prompts enable row level security;

-- RLS Policies for Folders
create policy "Users can only access their own folders"
    on public.folders for all
    using (auth.uid() = user_id);

-- RLS Policies for Prompts
create policy "Users can only access their own prompts"
    on public.prompts for all
    using (auth.uid() = user_id);

-- Function to handle automatic updated_at timestamps
create or replace function public.handle_updated_at()
returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language plpgsql;

-- Trigger for prompts table
create trigger on_prompt_updated
    before update on public.prompts
    for each row
    execute function public.handle_updated_at();
