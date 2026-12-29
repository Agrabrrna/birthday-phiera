-- Storage bucket for gift photos (TDD 2.5)
insert into storage.buckets (id, name, public)
values ('gift-photos', 'gift-photos', true)
on conflict (id) do nothing;

create policy "public read gift photos" on storage.objects
  for select to anon using (bucket_id = 'gift-photos');
