console.log("SUPABASE.JS CARGADO");

const SUPABASE_URL =
    "https://ydcdepfqsrgppmzlmwoe.supabase.co";

const SUPABASE_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlkY2RlcGZxc3JncHBtemxtd29lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3MjgyNzAsImV4cCI6MjA5NDMwNDI3MH0.nFX7kH1SWJDMhs1mlu-NjVLDKDqt9n-lHGFNqk9NjaU";


window.supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );


