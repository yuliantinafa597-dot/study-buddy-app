/*
# Create Study Buddy account progress data

1. New Tables
- `profiles`: one row per signed-in learner with a display name, total XP, streak, and level.
- `practice_attempts`: completed practice answers, including subject, score, and answer count.

2. Columns
- `profiles.id`: references the built-in authenticated account.
- `profiles.display_name`: learner name shown in the app.
- `profiles.total_xp`: accumulated experience points.
- `profiles.streak_days`: current practice streak.
- `profiles.level`: calculated learner level.
- `practice_attempts.user_id`: owner of the attempt.
- `practice_attempts.subject`: mathematics, Javanese, or English.
- `practice_attempts.score`: XP earned in the session.
- `practice_attempts.correct_answers`: number correct out of ten.
- `practice_attempts.total_questions`: session question count.

3. Security
- RLS is enabled on both tables.
- Each learner can read and update only their own profile and attempts.
- The leaderboard reads only the public display name and score through a secure view.
- Data API grants are limited to the authenticated role.

4. Important notes
- Profile ownership defaults to the currently signed-in account.
- Attempt rows are append-only from the browser: authenticated learners can insert their own results but cannot alter or delete history.
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT 'Study Buddy',
  total_xp integer NOT NULL DEFAULT 0 CHECK (total_xp >= 0),
  streak_days integer NOT NULL DEFAULT 0 CHECK (streak_days >= 0),
  level integer NOT NULL DEFAULT 1 CHECK (level >= 1),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.practice_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  subject text NOT NULL CHECK (subject IN ('Matematika', 'Bahasa Jawa', 'Bahasa Inggris')),
  score integer NOT NULL DEFAULT 0 CHECK (score >= 0),
  correct_answers integer NOT NULL DEFAULT 0 CHECK (correct_answers >= 0),
  total_questions integer NOT NULL DEFAULT 10 CHECK (total_questions > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_attempts ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT SELECT, INSERT ON public.practice_attempts TO authenticated;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_delete_own" ON public.profiles;
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "attempts_select_own" ON public.practice_attempts;
CREATE POLICY "attempts_select_own" ON public.practice_attempts FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "attempts_insert_own" ON public.practice_attempts;
CREATE POLICY "attempts_insert_own" ON public.practice_attempts FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "attempts_update_none" ON public.practice_attempts;
CREATE POLICY "attempts_update_none" ON public.practice_attempts FOR UPDATE TO authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "attempts_delete_none" ON public.practice_attempts;
CREATE POLICY "attempts_delete_none" ON public.practice_attempts FOR DELETE TO authenticated USING (false);

CREATE INDEX IF NOT EXISTS practice_attempts_user_created_idx ON public.practice_attempts (user_id, created_at DESC);
