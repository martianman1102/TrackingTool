import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://xertloxvrsezoxtuurgw.supabase.co";

const SUPABASE_KEY = "sb_publishable_h6L4-0cgsDqOTPVeOycklw_83B-D7q0";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

