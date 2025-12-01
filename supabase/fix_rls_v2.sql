-- 1. Drop ALL existing policies to avoid conflicts
drop policy if exists "Users can upload their own files" on public.files;
drop policy if exists "Anyone can upload files" on public.files;
drop policy if exists "Public files are viewable by everyone" on public.files;
drop policy if exists "Users can update their own files" on public.files;

-- 2. Allow public read access to active files
create policy "Public files are viewable by everyone"
  on public.files for select
  using (status = 'active' and expiry > now());

-- 3. Allow ANYONE to insert files (Authenticated or Anonymous)
create policy "Anyone can upload files"
  on public.files for insert
  with check (true);

-- 4. Allow users to update their own files (for authenticated users)
create policy "Users can update their own files"
  on public.files for update
  using (auth.uid() = user_id);

-- 5. Grant necessary permissions to the anon and authenticated roles
grant all on public.files to anon;
grant all on public.files to authenticated;
grant all on public.downloads to anon;
grant all on public.downloads to authenticated;

-- 6. Ensure the confirm_upload function exists and is accessible
create or replace function confirm_upload(file_id uuid, file_path text)
returns void
language plpgsql
security definer
as $$
begin
  update public.files
  set status = 'active',
      path = file_path
  where id = file_id;
end;
$$;

grant execute on function confirm_upload to anon;
grant execute on function confirm_upload to authenticated;
