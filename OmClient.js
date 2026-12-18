
/*
 * OM CLIENT v4.0 FULL
 * Minecraft PE 1.1.5
 * ModPE JavaScript
 */

var OM = {
    name: "OM CLIENT",
    version: "4.0",
    ctx: null,
    menu: null,
    button: null,
    settings: {
        hud: true,
        coordinates: true,
        speed: false
    }
};

function omMessage(text) {
    clientMessage("§b[OM] §f" + text);
}

function omLoadSettings() {
    try {
        var data = ModPE.readData("om_settings");
        if (data) {
            var saved = JSON.parse(data);
            for (var key in OM.settings) {
                if (saved[key] !== undefined) {
                    OM.settings[key] = saved[key];
                }
            }
        }
    } catch (e) {}
}

function omSaveSettings() {
    try {
        ModPE.saveData(
            "om_settings",
            JSON.stringify(OM.settings)
        );
        omMessage("Настройки сохранены!");
    } catch (e) {
        omMessage("Ошибка сохранения!");
    }
}

function omActivity() {
    return com.mojang.minecraftpe.MainActivity
        .currentMainActivity.get();
}

function omUI(callback) {
    if (!OM.ctx) OM.ctx = omActivity();

    OM.ctx.runOnUiThread(
        new java.lang.Runnable({
            run: callback
        })
    );
}

function omButtonStyle(button) {
    button.setTextColor(
        android.graphics.Color.WHITE
    );
    button.setBackgroundColor(
        android.graphics.Color.rgb(25, 130, 210)
    );
    button.setTextSize(15);
}

function omAddButton(layout, title, callback) {
    var button = new android.widget.Button(OM.ctx);
    button.setText(title);
    omButtonStyle(button);

    button.setOnClickListener(
        new android.view.View.OnClickListener({
            onClick: callback
        })
    );

    layout.addView(button);
    return button;
}

function omRemoveMenu() {
    omUI(function() {
        if (OM.menu != null) {
            try {
                var parent = OM.menu.getParent();
                if (parent != null) {
                    parent.removeView(OM.menu);
                }
            } catch (e) {}
            OM.menu = null;
        }
    });
}

function omShowMenu() {
    omUI(function() {
        try {
            if (OM.menu != null) return;

            var root = new android.widget.LinearLayout(OM.ctx);
            root.setOrientation(1);
            root.setPadding(22, 18, 22, 18);
            root.setBackgroundColor(
                android.graphics.Color.rgb(20, 25, 38)
            );

            var title = new android.widget.TextView(OM.ctx);
            title.setText("OM CLIENT");
            title.setTextColor(
                android.graphics.Color.CYAN
            );
            title.setTextSize(25);
            root.addView(title);

            var subtitle = new android.widget.TextView(OM.ctx);
            subtitle.setText("Minecraft PE 1.1.5 | v4.0");
            subtitle.setTextColor(
                android.graphics.Color.WHITE
            );
            root.addView(subtitle);

            omAddButton(root,
                "HUD: " + (OM.settings.hud ? "ON" : "OFF"),
                function() {
                    OM.settings.hud = !OM.settings.hud;
                    omRemoveMenu();
                    omShowMenu();
                }
            );

            omAddButton(root,
                "Координаты: " +
                (OM.settings.coordinates ? "ON" : "OFF"),
                function() {
                    OM.settings.coordinates =
                        !OM.settings.coordinates;
                    omRemoveMenu();
                    omShowMenu();
                }
            );

            omAddButton(root,
                "Speed Display: " +
                (OM.settings.speed ? "ON" : "OFF"),
                function() {
                    OM.settings.speed = !OM.settings.speed;
                    omRemoveMenu();
                    omShowMenu();
                }
            );

            omAddButton(root, "Сохранить настройки", function() {
                omSaveSettings();
            });

            omAddButton(root, "Закрыть меню", function() {
                omRemoveMenu();
            });

            OM.menu = root;

            var params =
                new android.view.WindowManager.LayoutParams(
                    -2, -2, 2, 8, -3
                );

            OM.ctx.getWindow().getDecorView().addView(
                OM.menu, params
            );

        } catch (e) {
            clientMessage("OM MENU ERROR: " + e);
        }
    });
}

function omShowButton() {
    omUI(function() {
        try {
            if (OM.button != null) return;

            var button = new android.widget.Button(OM.ctx);
            button.setText("OM");
            omButtonStyle(button);

            button.setOnClickListener(
                new android.view.View.OnClickListener({
                    onClick: function() {
                        omShowMenu();
                    }
                })
            );

            button.setOnTouchListener(
                new android.view.View.OnTouchListener({
                    onTouch: function(view, event) {
                        return false;
                    }
                })
            );

            OM.button = button;

            var params =
                new android.widget.FrameLayout.LayoutParams(
                    120, 65
                );

            params.gravity =
                android.view.Gravity.RIGHT |
                android.view.Gravity.CENTER_VERTICAL;

            OM.ctx.getWindow().getDecorView().addView(
                OM.button, params
            );

        } catch (e) {
            clientMessage("OM BUTTON ERROR: " + e);
        }
    });
}

function newLevel() {
    omLoadSettings();
    omMessage("OM CLIENT v4.0 загружен!");
    omShowButton();
}

function leaveGame() {
    omRemoveMenu();
}

function modTick() {
    if (!OM.settings.coordinates &&
        !OM.settings.hud &&
        !OM.settings.speed) return;
}

function procCmd(command) {
    if (command == "om") {
        omShowMenu();
    }

    if (command == "ominfo") {
        omMessage("OM CLIENT v" + OM.version);
        omMessage("Minecraft PE 1.1.5");
        omMessage("HUD: " + OM.settings.hud);
        omMessage("Coordinates: " + OM.settings.coordinates);
    }
}
