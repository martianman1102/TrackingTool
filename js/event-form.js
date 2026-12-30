import { getEquipment } from "./equipment.js";

import {
    getLocation,
    createEvent,
    assignEquipment
} from "./event.js";

// Load Locations

async function loadLocations() {
    const locations = await getLocation();

    const select = document.getElementById("event-location");

    locations.forEach(location => {

        const option = document.createElement("option");

        option.value = location.id;

        option.textContent = `${location.city},${location.state}`;

        select.appendChild(option);

    });
}

//load equipment

async function loadEquipment() {

    const equipment = await getEquipment();

    const container = document.getElementById("equipment-selection");

    container.replaceChildren();

    equipment.forEach(item => {
        const wrapper = document.createElement('div');

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.value = item.id;
        checkbox.name = "equipment";

        checkbox.id = 'equipment-${item.id}';

        const label = document.createElement("label");

        label.htmlFor = checkbox.id;

        label.textContent = '${item.tracking_id} - ' +
        '${item.equipment_type} - ' +
        '${item.equipment_size}';

        wrapper.appendChild(checkbox);
        wrapper.appendChild(label);

        container.appendChild(wrapper);
    });

    if (equipment.length === 0) {
        container.textContent = "No equipment available.";
    }
}


//Event Submission

function initializeEventForm() {
    const form = document.getElementById("add-event-form")

    const message = document.getElementById("event-form-message");

    const saveButton = document.getElementById("save-event");

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const eventData = {
            event_name: document.getElementById("event-name").value.trim(),
            location_id: document.getElementById("event-location").value,
            start_date: document.getElementById("start-date").value,
            end_date: document.getElementById("end-date").value,
            description: document.getElementById("event-description").value.trim() || null
        };

        const selectedEquipment = Array.from(document.querySelectAll('#equipment-selection input:checked')).map(checkbox => checkbox.value);

        //validate dates
        if (eventData.end_date < eventData.start_date) {
            message.textContent = "End date cannot be earlier than start date.";
            return;
        }

        //require one item
        if (selectedEquipment.length === 0) {
            message.textContent = "Please select at least one item";
            return;
        }

        saveButton.disabled = true;
        message.textContent = "Saving event....";

        let createdEvent = null;

        try {
            //create event
            createdEvent = await createEvent(evenData);

            //assign the equipment
            await assignEquipment(
                createdEvent.id,
                selectedEquipment
            );

            message.textContent = '${createdEvent.event_name} has been created!';

            form.requestFullscreen();
        
        } catch (error) {
            console.error("Error creating event: ", error);

            if (createdEvent) {
                message.textContent = 'Event created, but equipment failed to assign.' + 'check the event in supabase before continuing.';

            } else {
                message.textContent = 'Unable to create event: ${error.message}';

            }

        } finally {

            saveButton.disabled = false;
        }
    });

}

//page initialize

async function init() { 

    const message = document.getElementById('event-form-message');

    const saveButton = document.getElementById("save-event");

    saveButton.disabled = true;

    try {

        await Promise.all([loadLocations(), loadEquipment()]);

        saveButton.disabled = false;

    } catch (error) {
        console.error("Error loading in information: ", error);

        message.textContent = 'Unable to load form data';

    }

    initializeEventForm();
}

init()