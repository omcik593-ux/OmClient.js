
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

var ctx = null;
var menuLayout = null;

function showOMMenu() {
    ctx = com.mojang.minecraftpe.MainActivity.currentMainActivity.get();

    ctx.runOnUiThread(new java.lang.Runnable({
        run: function() {
            try {
                var layout = new android.widget.LinearLayout(ctx);
                layout.setOrientation(1);
                layout.setPadding(20, 20, 20, 20);
                layout.setBackgroundColor(
                    android.graphics.Color.rgb(25, 25, 35)
                );

                var title = new android.widget.TextView(ctx);
                title.setText("OM CLIENT");
                title.setTextColor(android.graphics.Color.CYAN);
                title.setTextSize(25);
                layout.addView(title);

                var version = new android.widget.TextView(ctx);
                version.setText("Minecraft PE 1.1.5 | v2.0");
                version.setTextColor(android.graphics.Color.WHITE);
                layout.addView(version);

                function addButton(name, callback) {
                    var btn = new android.widget.Button(ctx);
                    btn.setText(name);
                    btn.setOnClickListener(
                        new android.view.View.OnClickListener({
                            onClick: callback
                        })
                    );
                    layout.addView(btn);
                }

                addButton("HUD: ON/OFF", function() {
                    showHUD = !showHUD;
                    clientMessage("HUD: " + showHUD);
                });

                addButton("Координаты: ON/OFF", function() {
                    features.coordinates =
                        !features.coordinates;
                    clientMessage("Coordinates: " +
                        features.coordinates);
                });

                addButton("Закрыть", function() {
                    ctx.runOnUiThread(new java.lang.Runnable({
                        run: function() {
                            if (menuLayout != null) {
                                ctx.removeView(menuLayout);
                                menuLayout = null;
                            }
                        }
                    }));
                });

                menuLayout = layout;

                var params = new android.view.WindowManager.LayoutParams(
                    -2, -2, 2, 8, -3
                );

                ctx.getWindow().getDecorView().addView(
                    menuLayout, params
                );

            } catch(e) {
                clientMessage("OM ERROR: " + e);
            }
        }
    }));
}
if (command == "om") {
    showOMMenu();
}
var omButton = null;

function showOMButton() {
    ctx = com.mojang.minecraftpe.MainActivity
        .currentMainActivity.get();

    ctx.runOnUiThread(new java.lang.Runnable({
        run: function() {
            try {
                if (omButton != null) return;

                omButton = new android.widget.Button(ctx);
                omButton.setText("OM");
                omButton.setTextColor(
                    android.graphics.Color.WHITE
                );
                omButton.setBackgroundColor(
                    android.graphics.Color.rgb(0, 150, 220)
                );

                omButton.setOnClickListener(
                    new android.view.View.OnClickListener({
                        onClick: function() {
                            showOMMenu();
                        }
                    })
                );

                var params =
                    new android.widget.FrameLayout.LayoutParams(
                        120, 65
                    );

                params.gravity =
                    android.view.Gravity.RIGHT |
                    android.view.Gravity.CENTER_VERTICAL;

                ctx.getWindow().getDecorView().addView(
                    omButton, params
                );

            } catch(e) {
                clientMessage("OM BUTTON ERROR: " + e);
            }
        }
    }));
}

function newLevel() {
    clientMessage("§b§lOM CLIENT §fзапущен!");
    showOMButton();
}
