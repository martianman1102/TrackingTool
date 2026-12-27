import { getEquipment, addEquipment } from "./equipment.js";

async function init() {

    const table = document.getElementById("equipment-table"); //indexes table from HTML

    if (!table) {
        console.error("Equipment Table Not Found");
        return;
    }

    try {

        const equipment = await getEquipment(); //calls table from supabase

        console.log("Equipment Loaded:", equipment);
    
        table.innerHTML = "";

        if (equipment.length === 0) {
            const row = document.createElement("tr");

            const cell = document.createElement("td");
            cell.colSpan = 4;
            cell.textContent = "No equipment found";

            row.appendChild(cell);
            table.appendChild(row);

        return;
        }

        equipment.forEach(item => {

            const row = document.createElement("tr");

            const values = [
                item.tracking_id,
                item.equipment_type,
                item.equipment_size,
                item.description ?? ""
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            table.appendChild(row);
        });
    } catch (error) {

        console.error("Failed to load equipment:", error);

        table.innerHTML = "";

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colspan = 4;
        cell.textContent = "Error Loading Equipment";

        row.appendChild(cell);
        table.appendChild(row);
    }
}

function SubmitEquipment() {

    const form = document.getElementById("add-equipment-form");

    if (!form) {
        console.error("Equipment Form Not Found");
        return;
    }

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const message = document.getElementById("equipment-form-message");

        const button = form.querySelector('button[type="submit"]');

        const equipment = {
            tracking_id: document.getElementById(
                "tracking-id"
            ).value.trim(),

            equipment_type: document.getElementById(
                "equipment-type"
            ).value.trim(),

            equipment_size: document.getElementById(
                "equipment-size"
            ).value.trim(),

            serial_number: document.getElementById(
                "serial-number"
            ).value.trim() || null,

            description: document.getElementById(
                "equipment-description"
            ).value.trim() || null
        };

        if (
            !equipment.tracking_id ||
            !equipment.equipment_type ||
            !equipment.equipment_size
        ) {
            message.textContent = "Please comeplete all required fields";
            return;
        }

        button.disabled = true;
        message.textContent = "Saving Equipment .....";

        try {

            const savedEquipment = await addEquipment(equipment);

            console.log("Equipment Added: ", savedEquipment);

            message.textContent = ` ${savedEquipment.tracking_id} added successfully`;

            form.reset();

            // Refresh the table on the page
            await init();

        } catch (error) { 
            console.error(" Error adding equipment: ", error);

            if (error.code === "23505") {
                message.textContent = "Thise tracking ID already exists";
            } else {
                message.textContent = "Unable to add equipment, check console for details.";
            }
        } finally {
            button.disabled = false;
        }
    })
}

init();
SubmitEquipment();
