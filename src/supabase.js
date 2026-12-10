
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://siajsvbsievfjlfcjrnv.supabase.co";
const supabaseKey = "sb_publishable_Ms0OHuD5frz0RtyeItPz8g_Zj0E6doz";

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);
