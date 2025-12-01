-- Drop the restrictive insert policy
drop policy if exists "Users can upload their own files" on public.files;

-- Allow anyone (including anonymous) to upload files
create policy "Anyone can upload files"
  on public.files for insert
  with check (true);

-- Create a secure function to confirm uploads (bypassing RLS for the update)
create or replace function confirm_upload(file_id uuid, file_path text)
returns void
language plpgsql
security definer
as $$
begin
  update public.files
  set status = 'active',
      path = file_path
  where id = file_id and status = 'uploading';
end;
$$;
