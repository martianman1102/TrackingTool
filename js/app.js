import { getEquipment } from "./equipment.js";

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

init();

