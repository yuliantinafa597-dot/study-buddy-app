/*
# Add full names to Study Buddy profiles

1. Modified tables
- `public.profiles`: adds `full_name` for the learner's registered full name.
- Existing `created_at` remains the registration date and is preserved.

2. Data handling
- Existing profiles receive a safe default value so no rows are removed or invalidated.
- The frontend will write the full name during registration and allow only the owner to update it.

3. Security
- Existing RLS remains enabled.
- Existing owner-only SELECT, INSERT, UPDATE, and DELETE policies remain in force.
- Authenticated users receive no access to another user's profile.

4. Important notes
- This migration is additive and does not delete or rename existing profile data.
- Passwords continue to live only in Supabase Authentication, never in `public.profiles`.
*/

ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS full_name text NOT NULL DEFAULT 'Study Buddy';

GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
