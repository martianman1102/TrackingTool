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

export async function addEquipment(equipment) {

    const {data, error } = await supabase
        .from("equipment")
        .insert(equipment)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
}