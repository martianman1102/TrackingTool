import { supabase } from "./supabase.js";

//getting locations

export async function getLocation() {
    const { data, error } = await supabase
        .from("locations")
        .select("*")
        .order("city");

    if (error) {
        throw error;
    }

    return data ?? [];
}

//Create Event

export async function createEvent(evenData) {

    const { data, error } = await supabase
        .from("events")
        .insert(eventData)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
}

//Assign equipment

export async function assignEquipment(eventId,equipmentIds) {

    const assignments = equipmentIds.map(id => ({
        event_id: eventId,
        equipment_id: id
    }));

    if (assignments.length === 0) {
        return;
    }

    const { error } = await supabase
        .from("event_equipment")
        .insert(assignments);

    if (error) {
        throw error;
    }
}