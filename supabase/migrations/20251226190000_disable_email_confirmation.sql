/*
  # Disable email confirmation requirement
  
  This migration disables the email confirmation requirement for development.
  In production, you may want to keep email confirmation enabled for security.
  
  Note: This needs to be configured in Supabase Dashboard:
  1. Go to Authentication > Settings
  2. Disable "Enable email confirmations"
  3. Or set "Confirm email" to false in Email Auth settings
*/

-- This is a note migration - actual email confirmation settings
-- are managed in Supabase Dashboard under Authentication > Settings
-- 
-- To disable email confirmation via SQL (if you have access):
-- UPDATE auth.config SET enable_signup = true;
-- 
-- However, the recommended way is through Dashboard:
-- Authentication > Settings > Email Auth > Confirm email (toggle OFF)

