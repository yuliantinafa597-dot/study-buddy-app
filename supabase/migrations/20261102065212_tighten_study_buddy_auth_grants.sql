/*
# Tighten Study Buddy authenticated grants

1. Modified tables
- `public.profiles`: removes all direct Data API privileges from `anon`; keeps SELECT, INSERT, and UPDATE for signed-in users.
- `public.practice_attempts`: removes all direct Data API privileges from `anon`; keeps SELECT and INSERT for signed-in users.

2. Security changes
- Anonymous browser requests can no longer reach either application table.
- Signed-in access remains limited by the existing owner-only RLS policies using `auth.uid()`.
- Profile deletion is not granted to the browser.
- Practice history cannot be updated or deleted from the browser.

3. Important notes
- No rows or columns are deleted.
- Supabase Authentication remains responsible for email/password accounts.
- This migration closes accidental default grants without changing the existing user experience after login.
*/

REVOKE ALL ON public.profiles FROM anon;
REVOKE ALL ON public.practice_attempts FROM anon;

GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT SELECT, INSERT ON public.practice_attempts TO authenticated;
REVOKE DELETE ON public.profiles FROM authenticated;
REVOKE UPDATE, DELETE ON public.practice_attempts FROM authenticated;
