
/*
 * OM CLIENT v1.0
 * Minecraft PE 1.1.5
 * ModPE JavaScript
 */

var clientName = "OM CLIENT";
var clientVersion = "1.0";

var enabled = true;
var showHUD = true;
var menuOpen = false;

var features = {
    coordinates: true,
    speedDisplay: true,
    customMessage: true
};

function newLevel() {
    clientMessage("§b§lOM CLIENT §fзагружен!");
    clientMessage("§7Версия: " + clientVersion);
}

function leaveGame() {
    menuOpen = false;
}

function modTick() {
    if (!enabled) return;
}

function useItem(x, y, z, itemId, blockId, side) {
    // Обработка использования предметов
}

function procCmd(command) {
    if (command == "om") {
        menuOpen = !menuOpen;
        clientMessage("§bOM CLIENT: " +
            (menuOpen ? "§aМеню включено" : "§cМеню выключено"));
    }

    if (command == "omhud") {
        showHUD = !showHUD;
        clientMessage("§bHUD: " + (showHUD ? "§aON" : "§cOFF"));
    }

    if (command == "ominfo") {
        clientMessage("§b§lOM CLIENT");
        clientMessage("§fVersion: " + clientVersion);
        clientMessage("§fMinecraft PE: 1.1.5");
    }
}
