import { supabase } from "./supabase.js";

export async function getEquipment() {
    const { data, error } = await supabase
        .from("equipment")
        .select("*")
        .order("tracking_id");

    if (error) {
        throw error;
    }

    return data ?? [];
    
}