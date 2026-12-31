// Replace these two values with your own from Supabase -> Project Settings -> API
const SUPABASE_URL = 'https://eznvbmhcrwwokibcchey.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV6bnZibWhjcnd3b2tpYmNjaGV5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5ODcyMTAyNiwiZXhwIjoyMTE0Mjk3MDI2fQ.fwH6nPVs5E814ndzGaDOtMVQsYOwWqWD61GzWsrsIYQ';

// Initialize the Supabase client (loaded via CDN in HTML)
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
