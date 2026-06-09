import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://evkgtoyeioplbpnhntdy.supabase.co'

const supabaseKey =
'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2a2d0b3llaW9wbGJwbmhudGR5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwMTM0ODQsImV4cCI6MjA5NjU4OTQ4NH0.OH-mKIn6XUI0JXjyaL1tDkmyREZXeqiW61CtjwVj4Xo'

export const supabase =
  createClient(supabaseUrl, supabaseKey)