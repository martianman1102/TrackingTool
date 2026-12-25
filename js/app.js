import { getEquipment } from "./equipment.js";

async function init() {
    const equipment = await getEquipment();

    consol.log("Equipment Loaded:", equipment);

}

init();

