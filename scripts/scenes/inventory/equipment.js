var characterSelected = "bleu";
var selectedItem = "";
var selectedPiece = "";

function equipItem(item) {
    let type = item().piece;
    let hadEquipped = game.characters[characterSelected].equipment[type];

    if (item.name == game.characters[characterSelected].equipment[type]) { // Equipped
        // already has equipped, so unequip
        game.characters[characterSelected].equipment[type] = "none";
        selectedItem = "";
        groups["equipArea"].set("power", false);

        addItem(hadEquipped, 1);
        showItems();
    }
    else {
        // equip
        if (type != "none" && game.inventory[item.name] > 0) {
            game.characters[characterSelected].equipment[type] = item.name;

            if (hadEquipped != "none" && hadEquipped != undefined) addItem(hadEquipped, 1);
            removeItem(item.name, 1, true);
            showItems();
        }
    }

    showItems();
    updateImmunities();
}

function unequipItem(type) {
    if (game.characters[characterSelected].equipment[type] != "none") {
        let equipped = game.characters[characterSelected].equipment[type];
        addItem(equipped, 1);
        game.characters[characterSelected].equipment[type] = "none";

        showItems();
        updateCharacterPreview();
    }
}

function updateImmunities(spacing = 1) {
    // old code maybe it can be improved
    let immunes = [];
    for (let i in game.characters[characterSelected].equipment) {
        if (game.characters[characterSelected].equipment[i] != "none") {
            if (items[game.characters[characterSelected].equipment[i]]().stats.immune != undefined) {
                for (let e in items[game.characters[characterSelected].equipment[i]]().stats.immune) {
                    immunes.push(items[game.characters[characterSelected].equipment[i]]().stats.immune[e]);
                }
            }
        }
    }

    let ren = "";
    for (let r = 1; r < 7; r++) {
        if (immunes[r - 1] != undefined) ren += immunes[r - 1] + "\n".repeat(spacing);
        else ren += "..." + "\n".repeat(spacing);
    }
    objects["stats_immunities"].text = ren;
}

function updateCharacterPreview() {
    let equips = ["body", "head", "lhand", "rhand", "acc1", "acc2"];
    objects["charpreview_char"].image = characterSelected;

    for (let x = 1; x <= 6; x++) {
        if (game.characters[characterSelected].equipment[equips[x - 1]] != "none") {
            let src = "items/" + items[game.characters[characterSelected].equipment[equips[x - 1]]]().source;
            objects["charpreview_" + equips[x - 1]].power = true;
            objects["charpreview_" + equips[x - 1]].image = src;

            objects["equiptype_" + equips[x - 1]].alpha = 1;
            objects["equiptype_" + equips[x - 1]].image = src;
            killAnimation("blinktype_" + equips[x - 1]);
        }
        else {
            objects["charpreview_" + equips[x - 1]].power = false;

            objects["equiptype_" + equips[x - 1]].alpha = 0.5;
            objects["equiptype_" + equips[x - 1]].image = "items/blank_" + equips[x - 1];

            if (selectedPiece == equips[x - 1]) {
                killAnimation("blinktype_" + equips[x - 1]);
            }
            else {
                createAnimation("blinktype_" + equips[x - 1], "equiptype_" + equips[x - 1], (t, d, a) => {
                    if (Math.floor(a.dur) % 2 == 0) t.alpha -= 0.3 * d;
                    else t.alpha += 0.3 * d;
                }, 600, false);
            }
        }
    }
}

function showItems() {
    let filteredItems = [];
    for (let i in Object.keys(game.inventory)){
        // skip / "leave out" conditions
        if (wggj.canvas.currentScene == "equipment" && items[Object.keys(game.inventory)[i]]().type != "armor") continue;
        if (wggj.canvas.currentScene == "equipment" && selectedPiece != "" && items[Object.keys(game.inventory)[i]]().piece != selectedPiece) continue;
        if (wggj.canvas.currentScene == "itemscene" && items[Object.keys(game.inventory)[i]]().type == "armor") continue;
        if (wggj.canvas.currentScene == "itemscene" && items[Object.keys(game.inventory)[i]]().story != storyonly) continue;
        if (wggj.canvas.previousScene == "shop" && items[Object.keys(game.inventory)[i]]().type != shop.limitedBuy) continue;
        filteredItems.push(Object.keys(game.inventory)[i]);
    }

    let itemOffset = 0; //itemPage * 18
    let inventory = filteredItems;
    let btns = objects["itemButtons"].children;

    for (let i = 0; i < btns.length; i++) {
        objects[btns[i]].power = false; // hide by default

        // we dont have that many items
        if (inventory[i + itemOffset] == undefined) {
            objects[btns[i] + ":text"].text = "---";
            //itemsButtons[i].fill = "white";
            continue;
        }

        // anti crash + attach existing item to btn
        if (game.inventory[items[inventory[i + itemOffset]].name] == undefined) game.inventory[items[inventory[i + itemOffset]].name] = 0;
        objects[btns[i]].item = items[inventory[i + itemOffset]];
        objects[btns[i]].itemID = inventory[i + itemOffset];

        // text (>1 or ==1)
        if (game.inventory[items[inventory[i + itemOffset]].name] != 1) {
            objects[btns[i] + ":text"].text = items[inventory[i + itemOffset]]().name + " x" + game.inventory[items[inventory[i + itemOffset]].name];
        }
        else objects[btns[i] + ":text"].text = items[inventory[i + itemOffset]]().name;

        if (inventory[i + itemOffset] == game.characters[characterSelected].equipment[items[inventory[i + itemOffset]]().piece]) {
            // Equipped
            //itemsButtons[i].fillTop = "lime";
            //itemsButtons[i].fillBottom = "green";
            objects[btns[i]].image = "buttondark";
        }
        else if (items[inventory[i + itemOffset]]().piece != "none") {
            // Can be equipped
            /*
            itemsButtons[i].fillTop = colors.buttontop;
            itemsButtons[i].fillBottom = colors.buttonbottom;
            itemsButtons[i].pressedTop = colors.buttontoppressed;
            itemsButtons[i].pressedBottom = colors.buttonbottompressed;
            */
            objects[btns[i]].image = "button";
        }
        else {
            // Not equippable, HIDEEE!!!
            if (wggj.canvas.currentScene == "equipment") continue;
        }

        objects[btns[i] + ":image"].image = "items/" + items[inventory[i + itemOffset]]().source;
        objects[btns[i]].power = true;
    }

    if (wggj.canvas.currentScene == "equipment") updateCharacterPreview();
}



scenes["equipment"] = new Scene(
    () => {
        // Init
        // Background
        createSquare("bg", 0, 0, 1, 1, colors.bottomcolor);
        createSquare("bg2", 0.01, 0.01, 0.98, 0.98, colors.topcolor);

        createText("top_text", 0.1, 0.065, "Equipment",
            { size: 32, color: "black", align: "center" });
        createButton("top_leave_btn", 0.89, 0.01, 0.1, 0.1, "button", () => {
            playSound("buttonClickSound");
            fadeOut(1000 / 3, true, () => loadScene("inventory"));
        }, { aText: { textBaseline: "alphabetic", text: "X", size: 48, color: "black" } });
        createButtonHover("top_leave_btn");
        createSquare("top_rect", 0.01, 0.1, 0.98, 0.01, colors.bottomcolor);

        // extra lines
        createSquare("line1", 0.6, 0.1, 0.39, 0.9, colors.buttontoppressed);
        createSquare("line2", 0.01, 0.1, 0.98, 0.01, colors.bottomcolor); // hori
        createSquare("line3", 0.6, 0.1, 0.005, 0.6, colors.bottomcolor); // vert for items
        //createSquare("line4", 0.55, 0.7, 0.005, 0.3, colors.bottomcolor); // vert in middle
        createSquare("line5", 0.01, 0.7, 0.98, 0.01, colors.bottomcolor); // hori 2

        // Character preview
        // character, body, head, left hand, right hand
        createImage("charpreview_char", 0.3, 0.5, 0, 0, "bleu", {
            snip: [0, 0, 32, 32], sizeOffset: [256, 256], offset: [-128, -128]
        });
        createImage("charpreview_body", 0.3, 0.5, 0, 0, "items/body_chemical", {
            snip: [0, 0, 32, 32], sizeOffset: [256, 256], offset: [-128, -128]
        });
        createImage("charpreview_head", 0.3, 0.5, 0, 0, "items/head_chemical", {
            snip: [0, 0, 32, 32], sizeOffset: [256, 256], offset: [-128, -128]
        });
        createImage("charpreview_lhand", 0.3, 0.5, 0, 0, "items/shield_chemical", {
            snip: [0, 0, 32, 32], sizeOffset: [128, 128], offset: [-160, 0]
        });
        createImage("charpreview_rhand", 0.3, 0.5, 0, 0, "items/sword_chemical", {
            snip: [0, 0, 32, 32], sizeOffset: [128, 128], offset: [16, 0]
        });
        // accs
        createImage("charpreview_acc1", 0.3, 0.5, 0, 0, "items/crystal_strength", {
            snip: [0, 0, 32, 32], sizeOffset: [128, 128], offset: [-160, -256]
        });
        createImage("charpreview_acc2", 0.3, 0.5, 0, 0, "items/crystal_strength", {
            snip: [0, 0, 32, 32], sizeOffset: [128, 128], offset: [32, -256]
        });

        // change character buttons
        createButton("charselect_previous", 0.15, 0.15, 0.05, 0.05, "button", () => {
            playSound("buttonClickSound");
            let i = game.chars.indexOf(characterSelected);
            if (game.chars[i - 1] != undefined) characterSelected = game.chars[i - 1];
            else characterSelected = game.chars[game.chars.length - 1];

            showItems();
            updateImmunities();
            updateCharacterPreview();
        }, { aText: { textBaseline: "alphabetic", text: "<", color: "black", size: 20 }});
        createButtonHover("charselect_previous");

        createButton("charselect_next", 0.4, 0.15, 0.05, 0.05, "button", () => {
            playSound("buttonClickSound");
            let i = game.chars.indexOf(characterSelected);
            if (game.chars[i + 1] != undefined) characterSelected = game.chars[i + 1];
            else characterSelected = "bleu";

            showItems();
            updateImmunities();
            updateCharacterPreview();
        }, { aText: { textBaseline: "alphabetic", text: ">", color: "black", size: 20 }});
        createButtonHover("charselect_next");

        createText("charselect_current", 0.3, 0.2, "", { textBaseline: "bottom", align: "center", size: 32, color: "black" });

        // NEW: type buttons
        let equips = ["head", "lhand", "acc1", "body", "rhand", "acc2"];
        let i;
        for (let x = 0; x < 2; x++) {
            for (let y = 0; y < 3; y++) {
                i = (x * 3) + y;
                createButton("equiptype_" + equips[i], 0.15 + (0.25 * x), 0.25 + (0.16 * y), 0.08, 0.08, "gear", (c) => {
                    selectedPiece = objects[c].piece; // my favorite anime; Objects C Piece
                    showItems();
                }, { quadratic: true });
                objects["equiptype_" + equips[i]].piece = equips[i];
            }
        }

        // final stats, immunities
        createText("stats_overview_header", 0.02, 0.725, "Final Stat Overview:", { align: "left", size: 20, color: "black" });
        createSmartText("stats_stats", 0.02, 0.755, "", { align: "left", size: 20, color: "black" });
        // ["STR", "DEF", "AGI", "EVA", "CRT", "LUK"][i] + " - "

        createText("stats_immunities_header", 0.22, 0.725, "Immune to:", { align: "left", size: 20, color: "black" });
        createSmartText("stats_immunities", 0.22, 0.755, "-", { align: "left", size: 20, color: "black" });

        // item buttons
        createContainer("itemButtons", 0.58, 0.1, 0.42, 0.9, { YScroll: true, YScrollMod: 2, YLimit: [0.0001, 0], YScrollStep: 0.1 * wggj.canvas.h }, []);

        let howManyItems = Object.keys(items).length / 2;
        for (let j = 0; j < howManyItems; j++) {
            for (let i = 0; i < 2; i++) {
                createButton("item" + i + "." + j, 0.6 + (0.2 * i), 0.1 + (0.1 * j), 0.19, 0.1, "button", (c) => {
                    groups["equipArea"].set("power", false);

                    // consent feature: click again or click button to equip
                    if (objects[c].item != undefined) {
                        if (objects[c].item.name == game.characters[characterSelected].equipment[objects[c].item().piece]) {
                            // already equipped, instant unequip
                            unequipItem(objects[c].item().piece);
                        }
                        else if (selectedItem == "" || selectedItem.name != objects[c].item.name) {
                            selectedItem = objects[c].item;
                            objects["selitem_image"].image = objects[c + ":image"].image;
                            let ren = selectedItem().name + (selectedItem().element != undefined ? " (" + selectedItem().element + ")" : "") + ": ";
                            ren += "\n" + (selectedItem().desc != undefined ? selectedItem().desc : "");
                            for (let x = 0; x < 9; x++) {
                                if (selectedItem().stats != undefined && Object.keys(selectedItem().stats)[x - 2] != undefined) {
                                    ren += "\n" + selectedItem().stats[Object.keys(selectedItem().stats)[x - 2]] + " " + (Object.keys(selectedItem().stats)[x - 2]).toUpperCase();
                                }
                            }
                            objects["selitem_text"].text = ren;

                            groups["equipArea"].set("power", true);
                        }
                        else {
                            equipItem(objects[c].item);
                        }
                    }
                }, {
                    aText: { text: "", size: 24, align: "center", color: "black", maxW: 0.15, textBaseline: "bottom", offset: [16, 0] },
                    aImage: { image: "gear", /*sizeOffset: [32, 32],*/ offset: [-0.05 * wggj.canvas.w + 16, 0], quadratic: true }
                });

                objects["itemButtons"].addChild("item" + i + "." + j);
            }
        }

        // selected item preview
        createSmartText("selitem_text", 0.4, 0.74, "", { align: "left", size: 20, color: "black" });
        createImage("selitem_image", 0.35, 0.85, 0, 0, "gear", { sizeOffset: [128, 128], offset: [-64, -64] });
        createButton("selitem_equipbtn", 0.45, 0.875, 0.1, 0.1, "button", (c) => {
            if (selectedItem != "") equipItem(selectedItem);

            if (objects[c + ":text"].text == "Equip") objects[c + ":text"].text = "Unequip";
            else if (objects[c + ":text"].text == "Unequip") objects[c + ":text"].text = "Equip";
        }, {
            aText: { text: "Equip", size: 24, color: "black", textBaseline: "bottom" }
        });
        createGroup("equipArea", ["selitem_text", "selitem_image", "selitem_equipbtn"]);
        groups["equipArea"].set("power", false);

        // start
        //showItems();
        updateImmunities();
        updateCharacterPreview();
        showItems();

        fadeIn(1000 / 3, true);
    },
    (tick) => {
        // Loop
        objects["stats_overview_header"].text = game.characters[characterSelected].name + " Final Stat Overview:";
        let ren = "";
        for (let i = 0; i < 6; i++) {
            let part = ["STR", "DEF", "AGI", "EVA", "CRT", "LUK"][i];
            let partb = ["strength", "def", "agi", "eva", "crt", "luk"][i];
            let itemBonus = 0;

            for (EQ in game.characters[characterSelected].equipment) {
                if (game.characters[characterSelected].equipment[EQ] != "none") if (items[game.characters[characterSelected].equipment[EQ]]().stats[partb] != undefined) itemBonus += items[game.characters[characterSelected].equipment[EQ]]().stats[partb];
            }

            let inc = (getStat(characterSelected, partb) - itemBonus).toString();
            ren += part + " - "
            + inc + " ".repeat(4 - inc.length)
            + "+  " + itemBonus + " ".repeat(4 - itemBonus.length)
            + "  -> " + getStat(characterSelected, partb) + "\n";
        }
        objects["stats_stats"].text = ren;

        objects["charselect_current"].text = game.characters[characterSelected].name;;
    }
);

scenes.equipment_OLD = () => {
    var background = [];
    var itemsButtons = [];
    var itemsImages = [];
    var pageButtons = [];

    var equipmentDisplay = [];
    var equipmentChangeDisplay = [];
    var finalStatsDisplay = [];
    var immunityDisplay = [];

    var characterPreview = [];
    var selectedItemStats = [];

    var selectedItem = "";
    var itemPage = 0;

    var characterSelected = "bleu";

    // Background
    background.push(controls.rect({
        anchor: [0, 0], sizeAnchor: [1, 1],
        alpha: 1,
        fill: colors.bottomcolor
    }));
    background.push(controls.rect({
        anchor: [0.01, 0.01], sizeAnchor: [0.98, 0.98],
        alpha: 1,
        fill: colors.topcolor
    }));
    background.push(controls.button({
        anchor: [0.89, 0.01], sizeAnchor: [0.1, 0.1], fontSize: 60,
        alpha: 1,
        onClick(args) {
            playSound("buttonClickSound");
            fadeOut(1000 / 3, true, () => setScene(scenes.inventory()));
        },
        text: "X",
        fill: "white"
    }));
    background.push(controls.rect({
        anchor: [0.4, 0.1], sizeAnchor: [0.59, 0.6],
        fill: colors.buttontoppressed,
        alpha: 1
    }));
    background.push(controls.rect({ // horizontal 1
        anchor: [0.01, 0.1], sizeAnchor: [0.98, 0.01],
        alpha: 1,
        fill: colors.bottomcolor
    }));
    background.push(controls.rect({ // vert items
        anchor: [0.4, 0.1], sizeAnchor: [0.005, 0.6],
        fill: colors.bottomcolor,
        alpha: 1
    }));
    background.push(controls.rect({ // vert middle
        anchor: [0.55, 0.7], sizeAnchor: [0.005, 0.3],
        fill: colors.bottomcolor,
        alpha: 1
    }));
    background.push(controls.rect({ // horizontal 2
        anchor: [0.01, 0.7], sizeAnchor: [0.98, 0.01],
        alpha: 1,
        fill: colors.bottomcolor
    }));
    background.push(controls.label({
        anchor: [0.105, 0.06],
        text: "Equipment",
        align: "center", fontSize: 36, fill: "black",
        alpha: 1,
    }));

    function equipItem(item) {
        let type = item().piece;

        let hadEquipped = game.characters[characterSelected].equipment[type];

        if (item.name == game.characters[characterSelected].equipment[type]) { // Equipped
            // already has equipped, so unequip
            game.characters[characterSelected].equipment[type] = "none";
            selectedItem = "";
            equipButton.alpha = 0;

            addItem(hadEquipped, 1);
            showItems();
        }
        else {
            // equip
            if (type != "none" && game.inventory[item.name] > 0) {
                game.characters[characterSelected].equipment[type] = item.name;

                if (hadEquipped != "none" && hadEquipped != undefined) addItem(hadEquipped, 1);
                removeItem(item.name, 1, true);
                showItems();
            }
        }

        showItems();
        updateImmunities();
    }

    function unequipItem(type) {
        if (game.characters[characterSelected].equipment[type] != "none") {
            let equipped = game.characters[characterSelected].equipment[type];
            addItem(equipped, 1);
            game.characters[characterSelected].equipment[type] = "none";
            showItems();
            updateCharacterPreview();
        }
    }

    var equipButton = controls.button({
        anchor: [0.35, 0.875], sizeAnchor: [0.2, 0.1],
        fill: "black",
        text: "Equip", alpha: 0,
        onClick(args) {
            if (selectedItem != "") equipItem(selectedItem);

            if (this.text == "Equip") this.text = "Unequip";
            else if (this.text == "Unequip") this.text = "Equip";
        }
    });

    for (i = 0; i < 3; i++) {
        for (j = 0; j < 6; j++) {
            itemsButtons.push(controls.button({
                anchor: [0.4 + (0.2 * i), 0.1 + (0.1 * j)], sizeAnchor: [0.2, 0.1],
                fill: "black",
                idx: j + (i * 6),
                fillTop: "lightgray", fillBottom: "gray",
                pressedTop: "darkgray", pressedBottom: "gray",
                alpha: 1,
                onClick(args) {
                    equipButton.alpha = 0;

                    // consent feature: click again or click button to equip
                    if (this.item != undefined) {
                        if (this.item.name == game.characters[characterSelected].equipment[this.item().piece]) {
                            // already equipped, instant unequip
                            unequipItem(this.item().piece);
                        }
                        else if (selectedItem == "" || selectedItem.name != this.item.name) {
                            selectedItem = this.item;
                            equipButton.alpha = 1;
                        }
                        else {
                            equipItem(this.item);
                        }
                    }
                }
            }));
            itemsImages.push(controls.image({
                anchor: [0.4 + (0.2 * i), 0.1 + (0.1 * j)], sizeOffset: [32, 32], offset: [0, 32],
                source: "gear",
                alpha: 0
            }));
        }
    }

    // Page Buttons
    pageButtons.push(controls.button({
        anchor: [0, 0.9], sizeAnchor: [0.05, 0.1], fontSize: 60,
        alpha: 1,
        onClick(args) {
            if (this.alpha == 0) {
                playSound("buttonClickSound");
                if (itemPage > 0) {
                    itemPage--;
                    showItems();
                }
            }
        },
        text: "<-",
        fill: "white"
    }));
    pageButtons.push(controls.button({
        anchor: [0.95, 0.9], sizeAnchor: [0.05, 0.1], fontSize: 60,
        alpha: 1,
        onClick(args) {
            if (this.alpha == 0) {
                playSound("buttonClickSound");
                if (itemPage + 1 < Object.keys(filteredItems).length / 18) {
                    itemPage++;
                    showItems();
                }
            }
        },
        text: "->",
        fill: "white"
    }));



    equipmentDisplay.push(controls.label({
        anchor: [0.2, 0.15],
        text: "",
        align: "center", fontSize: 32, fill: "black",
        alpha: 1
    }));

    selectedItemStats.push(controls.label({
        anchor: [0.2, 0.74],
        text: "",
        align: "left", fontSize: 20, fill: "black",
        alpha: 1
    }));
    for (i = 0; i < 6; i++) {
        equipmentDisplay.push(controls.label({
            anchor: [0.02, 0.2 + (0.04 * i)],
            text: ["Head", "Body", "L. Hand", "R. Hand", "Acc. 1", "Acc. 2"][i] + ": None",
            align: "left", fontSize: 20, fill: "black",
            alpha: 1
        }));
        equipmentChangeDisplay.push(controls.label({
            anchor: [0.02, 0.44 + (0.04 * i)],
            text: "Total " + ["STR", "DEF", "AGI", "EVA", "CRT", "LUK"][i] + " changed: None",
            align: "left", fontSize: 20, fill: "black",
            alpha: 1
        }));
        selectedItemStats.push(controls.label({
            anchor: [0.2, 0.78 + (0.04 * i)],
            text: "",
            align: "left", fontSize: 20, fill: "black",
            alpha: 1
        }));
    }
    selectedItemStats.push(controls.image({
        anchor: [0.15, 0.85], sizeOffset: [128, 128], offset: [-64, -64],
        source: "gear",
        alpha: 1
    }));

    finalStatsDisplay.push(controls.label({
        anchor: [0.56, 0.725],
        text: " Final Stat Overview:",
        align: "left", fontSize: 20, fill: "black",
        alpha: 1
    }));
    for (i = 0; i < 6; i++) {
        finalStatsDisplay.push(controls.label({
            anchor: [0.56, 0.755 + (0.03 * i)],
            text: ["STR", "DEF", "AGI", "EVA", "CRT", "LUK"][i] + " - ",
            align: "left", fontSize: 20, fill: "black",
            alpha: 1
        }));
    }
    immunityDisplay.push(controls.label({
        anchor: [0.76, 0.725],
        text: "Immune to:",
        align: "left", fontSize: 20, fill: "black",
        alpha: 1
    }));
    for (i = 0; i < 6; i++) {
        immunityDisplay.push(controls.label({
            anchor: [0.76, 0.755 + (0.03 * i)],
            text: "...",
            align: "left", fontSize: 20, fill: "black",
            alpha: 1
        }));
    }

    background.push(controls.button({
        anchor: [0.05, 0.15], sizeAnchor: [0.05, 0.05], offset: [0, -24],
        alpha: 1,
        onClick(args) {
            playSound("buttonClickSound");
            let i = game.chars.indexOf(characterSelected);
            if (game.chars[i - 1] != undefined) characterSelected = game.chars[i - 1];
            else characterSelected = game.chars[game.chars.length - 1];
            showItems();
            updateImmunities();
        },
        text: "<",
        fill: "white"
    }));
    background.push(controls.button({
        anchor: [0.3, 0.15], sizeAnchor: [0.05, 0.05], offset: [0, -24],
        alpha: 1,
        onClick(args) {
            playSound("buttonClickSound");
            let i = game.chars.indexOf(characterSelected);
            if (game.chars[i + 1] != undefined) characterSelected = game.chars[i + 1];
            else characterSelected = "bleu";
            showItems();
            updateImmunities();
        },
        text: ">",
        fill: "white"
    }));

    // Character preview
    // character, body, head, left hand, right hand
    characterPreview.push(controls.image({
        anchor: [0.3, 0.5], sizeOffset: [256, 256], offset: [-128, -128],
        source: "bleu", snip: [0, 0, 32, 32],
        alpha: 1
    }));
    characterPreview.push(controls.image({
        anchor: [0.3, 0.5], sizeOffset: [256, 256], offset: [-128, -128],
        source: "items/body_chemical",
        alpha: 1,
        onClick(args) {
            unequipItem("body");
        }
    }));
    characterPreview.push(controls.image({
        anchor: [0.3, 0.5], sizeOffset: [256, 256], offset: [-128, -128],
        source: "items/head_chemical",
        alpha: 1,
        onClick(args) {
            unequipItem("head");
        }
    }));
    characterPreview.push(controls.image({
        anchor: [0.3, 0.5], sizeOffset: [128, 128], offset: [-160, 0],
        source: "items/shield_chemical",
        alpha: 1,
        onClick(args) {
            unequipItem("lhand");
        }
    }));
    characterPreview.push(controls.image({
        anchor: [0.3, 0.5], sizeOffset: [128, 128], offset: [16, 0],
        source: "items/sword_chemical",
        alpha: 1,
        onClick(args) {
            unequipItem("rhand");
        }
    }));
    // acc 1. 2
    characterPreview.push(controls.image({
        anchor: [0.3, 0.5], sizeOffset: [128, 128], offset: [-160, -256],
        source: "items/crystal_strength",
        alpha: 1,
        onClick(args) {
            unequipItem("acc1");
        }
    }));
    characterPreview.push(controls.image({
        anchor: [0.3, 0.5], sizeOffset: [128, 128], offset: [32, -256],
        source: "items/crystal_strength",
        alpha: 1,
        onClick(args) {
            unequipItem("acc2");
        }
    }));

    var filteredItems = [];
    for (let i in Object.keys(game.inventory)){
        if (items[Object.keys(game.inventory)[i]]().type != "armor") continue;
        filteredItems.push(Object.keys(game.inventory)[i]);
    }

    function showItems() {
        let itemOffset = itemPage * 18
        let inventory = filteredItems;

        for (i = 0; i < itemsButtons.length; i++) {
            itemsButtons[i].alpha = 0;
            itemsImages[i].alpha = 0;

            if (inventory[i + itemOffset] == undefined) {
                itemsButtons[i].text = "---";
                itemsButtons[i].fill = "white";
                continue;
            }

            if (game.inventory[items[inventory[i + itemOffset]].name] == undefined) game.inventory[items[inventory[i + itemOffset]].name] = 0;

            itemsButtons[i].item = items[inventory[i + itemOffset]];
            if (game.inventory[items[inventory[i + itemOffset]].name] != 1) {
                itemsButtons[i].text = items[inventory[i + itemOffset]]().name + " x" + game.inventory[items[inventory[i + itemOffset]].name];
            }
            else itemsButtons[i].text = items[inventory[i + itemOffset]]().name;

            if (inventory[i + itemOffset] == game.characters[characterSelected].equipment[items[inventory[i + itemOffset]]().piece]) {
                // Equipped
                itemsButtons[i].fillTop = "lime";
                itemsButtons[i].fillBottom = "green";
            }
            else if (items[inventory[i + itemOffset]]().piece != "none") {
                // Can be equipped
                itemsButtons[i].fillTop = colors.buttontop;
                itemsButtons[i].fillBottom = colors.buttonbottom;
                itemsButtons[i].pressedTop = colors.buttontoppressed;
                itemsButtons[i].pressedBottom = colors.buttonbottompressed;
            }
            else {
                // Not equippable, HIDEEE!!!
                continue;
            }

            itemsImages[i].source = "items/" + items[inventory[i + itemOffset]]().source;
            itemsButtons[i].alpha = 1;
            itemsImages[i].alpha = 1;
        }


        updateCharacterPreview();
    }

    function updateCharacterPreview(){
        let equips = ["body", "head", "lhand", "rhand", "acc1", "acc2"]
        characterPreview[0].source = characterSelected;

        for (let x = 1; x <= 6; x++){
            if (game.characters[characterSelected].equipment[equips[x - 1]] != "none") {
                characterPreview[x].alpha = 1;
                characterPreview[x].source = "items/" + items[game.characters[characterSelected].equipment[equips[x - 1]]]().source;
            }
            else {
                characterPreview[x].alpha = 0;
            }
        }
    }

    function updateImmunities() {
        let immunes = [];
        for (i in game.characters[characterSelected].equipment) {
            if (game.characters[characterSelected].equipment[i] != "none") {
                if (items[game.characters[characterSelected].equipment[i]]().stats.immune != undefined) {
                    for (e in items[game.characters[characterSelected].equipment[i]]().stats.immune) {
                        immunes.push(items[game.characters[characterSelected].equipment[i]]().stats.immune[e]);
                    }
                }
            }
        }
        for (r = 1; r < 7; r++) {
            if (immunes[r - 1] != undefined) immunityDisplay[r].text = immunes[r - 1];
            else immunityDisplay[r].text = "...";
        }
    }

    showItems();
    updateImmunities();

    fadeIn(1000 / 3, true);

    return {
        // Pre-render function
        preRender(ctx, delta) {
            for (i in equipmentDisplay) {
                if (i == 0) equipmentDisplay[0].text = game.characters[characterSelected].name;
                else {
                    let part = ["head", "body", "lhand", "rhand", "acc1", "acc2"][i - 1];
                    if (game.characters[characterSelected].equipment[part] != "none") equipmentDisplay[i].text = ["Head", "Body", "L. Hand", "R. Hand", "Acc. 1", "Acc. 2"][i - 1] + ": " + items[game.characters[characterSelected].equipment[part]]().name;
                    else equipmentDisplay[i].text = ["Head", "Body", "L. Hand", "R. Hand", "Acc. 1", "Acc. 2"][i - 1] + ": None";
                }
            }
            for (i in equipmentChangeDisplay) {
                let part = ["STR", "DEF", "AGI", "EVA", "CRT", "LUK"][i];
                let partb = ["strength", "def", "agi", "eva", "crt", "luk"][i];
                let itemBonus = 0;
                for (EQ in game.characters[characterSelected].equipment) {
                    if (game.characters[characterSelected].equipment[EQ] != "none") if (items[game.characters[characterSelected].equipment[EQ]]().stats[partb] != undefined) itemBonus += items[game.characters[characterSelected].equipment[EQ]]().stats[partb];
                }
                equipmentChangeDisplay[i].text = "Total " + part + " changed: " + itemBonus;
            }
            for (i in finalStatsDisplay) {
                let part = ["STR", "DEF", "AGI", "EVA", "CRT", "LUK"][i - 1];
                let partb = ["strength", "def", "agi", "eva", "crt", "luk"][i - 1];
                finalStatsDisplay[i].text = part + " - " + getStat(characterSelected, partb);
                if (i == 0) finalStatsDisplay[0].text = game.characters[characterSelected].name + " Final Stat Overview:";
            }

            // update stats of selected item
            for (let x in selectedItemStats){
                if (selectedItem != "" && x == 0){
                    selectedItemStats[x].text = selectedItem().name + (selectedItem().element != undefined ? " (" + selectedItem().element + ")" : "") + ": ";
                }
                else if (selectedItem != "" && x == 1){
                    selectedItemStats[x].text = (selectedItem().desc != undefined ? selectedItem().desc : "");
                }
                else if (selectedItem != "" && x == 7){
                    selectedItemStats[x].source = "items/" + selectedItem().source;
                }
                else if (selectedItem != "" && selectedItem().stats != undefined && Object.keys(selectedItem().stats)[x - 2] != undefined) {
                    selectedItemStats[x].text = selectedItem().stats[Object.keys(selectedItem().stats)[x - 2]] + " " + (Object.keys(selectedItem().stats)[x - 2]).toUpperCase();
                }
                else selectedItemStats[x].text = "";
            }

            selectedItemStats[selectedItemStats.length - 1].alpha = (selectedItemStats[selectedItemStats.length - 1].source == "gear" ? 0 : 1);

            pageButtons[0].alpha = (itemPage > 0) ? 1 : 0;
            pageButtons[1].alpha = (itemPage + 1 < Object.keys(filteredItems).length / 18) ? 1 : 0;
        },
        // Controls
        controls: [
            ...background, ...pageButtons,
            ...itemsButtons, ...itemsImages,
            ...characterPreview, equipButton, ...selectedItemStats,
            ...equipmentDisplay, ...equipmentChangeDisplay, ...finalStatsDisplay, ...immunityDisplay,
        ],
        name: "equipment"
    }
}