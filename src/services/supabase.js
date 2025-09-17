import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://nvgysspvleumnivwcste.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52Z3lzc3B2bGV1bW5pdndjc3RlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMjg4NzQsImV4cCI6MjA3MTgwNDg3NH0.ArDiUvHhc7AGAA0JX_PeWKUSy1SXL3PsEBFZRPKiZSE";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
