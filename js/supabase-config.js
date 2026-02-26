/**
 * ============================================================
 *  THE KACAO HAUS — Supabase Configuration
 * ============================================================
 *  IMPORTANT: Replace the two values below with your real
 *  Supabase Project URL and anon/public key.
 *  Get them from: supabase.com → Your Project → Settings → API
 * ============================================================
 */

// import MUST be at the top in ES modules
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// ▼ YOUR SUPABASE CREDENTIALS ▼
const SUPABASE_URL = 'https://qiaqcwvifscalizyaxkk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFpYXFjd3ZpZnNjYWxpenlheGtrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNDU1NjgsImV4cCI6MjA4NzYyMTU2OH0.AwDpUzvNH00H2SFxGrAP1h4nRTwp6RF7QnLXrYJwCao';
// ▲ YOUR SUPABASE CREDENTIALS ▲

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
