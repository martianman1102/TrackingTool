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

function initializeEventForm() {
    
}