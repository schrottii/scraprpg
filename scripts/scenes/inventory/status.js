var characterSelected = "bleu";

scenes["status"] = new Scene(
    () => {
        // Init
        createSquare("bg", 0, 0, 1, 1, colors.bottomcolor);
        createSquare("bg2", 0.01, 0.01, 0.98, 0.98, colors.topcolor);

        createText("top_text", 0.1, 0.065, "Character Status",
            { size: 32, color: "black", align: "center" });
        createButton("top_leave_btn", 0.89, 0.01, 0.1, 0.1, "button", () => {
            playSound("buttonClickSound");
            fadeOut(1000 / 3, true, () => loadScene("inventory"));
        }, { aText: { textBaseline: "alphabetic", text: "X", size: 48, color: "black" } });
        createButtonHover("top_leave_btn");
        createSquare("top_rect", 0.01, 0.1, 0.98, 0.01, colors.bottomcolor);

        let characterSelectedName = game.characters[characterSelected].name;
        let charNR = game.chars.indexOf(characterSelected) + 1;

        objects["bg"].characterSelected = characterSelected;
        objects["bg"].characterSelectedName = characterSelectedName;
        objects["bg"].charNR = charNR;

        // Name stuff
        createText("charname", 0.05, 0.2, characterSelectedName, { align: "left", size: 48, color: "black" });
        createText("charlevel", 0.05, 0.2, "Level " + game.characters[characterSelected].level + " Fighter", { align: "left", size: 24, color: "black", offset: [0, 48] });

        createImage("charimg", 0.3, 0.2, 0, 0, "Portraits_" + characterSelectedName, {
            sizeOffset: [256, 256], snip: getEmotion("neutral")
        });

        for (let j = 0; j < 2; j++) {
            createSmartText("charStats" + j, 0.05 + (0.1 * j), 0.3, "STR - 0", { align: "left", size: 24, color: "black" });
        }

        // Bars
        // all the bars - now global :)
        createBarHP("bar_hp", 0.05, 0.495, 0.4, 0.025);
        createBarEP("bar_ep", 0.05, 0.535, 0.4, 0.025);
        createBarEXP("bar_exp", 0.05, 0.575, 0.4, 0.025);

        for (let i = 0; i < 3; i++) {
            createText("bartext" + i, 0.455, 0.509 + 0.04 * i, ["HP", "EP", "EXP"][i], {
                size: 20, color: "black", align: "left"
            });
        }

        // Buttons
        createButton("btn_useItem", 0.05, 0.625, 0.4, 0.1, "button", () => {
            loadScene("itemscene");
        }, { aText: { textBaseline: "bottom", text: "Use Item", size: 32, color: "black" } });
        createButtonHover("btn_useItem");

        createButton("btn_viewMagic", 0.05, 0.75, 0.4, 0.1, "button", () => {
            loadScene("magicscene");
        }, { aText: { textBaseline: "bottom",text: "View Magic", size: 32, color: "black" } });
        createButtonHover("btn_viewMagic");

        // Equipment
        createText("equipment_header", 0.5, 0.46, "Equipment:", { align: "left", size: 32, color: "black" });
        createSmartText("equipment_equipped", 0.5, 0.5, "", { align: "left", size: 20, color: "black" });

         // Element
        createText("element_header", 0.5, 0.8, "Element:", { align: "left", size: 32, color: "black" });
        createText("element_value", 0.5, 0.84, getStat(characterSelected, "element").charAt(0).toUpperCase() + getStat(characterSelected, "element").slice(1), { align: "left", size: 20, color: "black" });

        createImage("element_image", 0.5, 0.875, 0, 0, getStat(characterSelected, "element"), { sizeOffset: [64, 64] });

        // Immunity
        createText("immune_header", 0.8, 0.46, "Immune to:", { align: "left", size: 32, color: "black" });
        createSmartText("stats_immunities", 0.8, 0.5, "", { align: "left", size: 20, color: "black" });
        updateImmunities(2);

        // characterStats
        let part = ["STR", "DEF", "AGI", "EVA", "INT", "WIS", "LUK", "ACC"];
        let partb = ["strength", "def", "agi", "eva", "int", "wis", "luk", "acc"];
        let ren = "";
        for (let i in part) {
             ren += part[i] + " - " + getStat(characterSelected, partb[i]) + "\n";
             if (i == (part.length / 2) - 1) {
                // half way done, finish left side, start right
                objects["charStats0"].text = ren;
                ren = "";
             }
        }
        objects["charStats1"].text = ren;

        // Equipment
        let pieces = ["head", "body", "lhand", "rhand", "acc1", "acc2"];
        let piecesb = ["Head", "Body", "L. Hand", "R. Hand", "Acc. 1", "Acc. 2"]
        ren = "";
        for (let i in pieces) {
            if (game.characters[characterSelected].equipment[pieces[i]] != "none") ren += piecesb[i] + ": " + items[game.characters[characterSelected].equipment[pieces[i]]]().name;
            else ren += piecesb[i] + ": None";
            ren += "\n\n";
        }
        objects["equipment_equipped"].text = ren;

        // start
        fadeIn(1000 / 3, true);
    },
    (tick) => {
        // Loop
        let charNR = objects["bg"].charNR;
        updateBar("bar_hp",
            getPlayer(charNR).HP / getStat(getPlayer(charNR).name, "maxHP"),
            getPlayer(charNR).HP + "/" + getStat(getPlayer(charNR).name, "maxHP"), true);
        updateBar("bar_ep",
            getPlayer(charNR).EP / getStat(getPlayer(charNR).name, "maxEP"),
            getPlayer(charNR).EP + "/" + getStat(getPlayer(charNR).name, "maxEP"), true);
        updateBar("bar_exp",
            getPlayer(charNR).EXP / calcEXP(getPlayer(charNR).name),
            getPlayer(charNR).EXP + "/" + calcEXP(getPlayer(charNR).name), true);
    }
);



scenes.status_OLD = (characterSelected = "Bleu") => {
    var background = [];
    var characterName = [];
    var characterStats = [];
    var characterBars = [];
    var buttons = [];

    var equipmentDisplay = [];
    var elementDisplay = [];
    var immunityDisplay = [];

    //var masteryComp = [];
    characterSelected = characterSelected.split("_")[0]
    var characterSelectedName = game.characters[characterSelected].name;
    var nr = game.chars.indexOf(characterSelected) + 1;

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
        anchor: [0.01, 0.1], sizeAnchor: [0.98, 0.01],
        alpha: 1,
        fill: colors.bottomcolor
    }));

    // Name stuff
    characterName.push(controls.label({
        anchor: [0.05, 0.2],
        align: "left", fontSize: 48, fill: "black",
        text: characterSelectedName,
        alpha: 1,
    }));

    characterName.push(controls.label({
        anchor: [0.05, 0.2], offset: [0, 48],
        align: "left", fontSize: 24, fill: "black",
        text: "Level " + game.characters[characterSelected].level + " Fighter",
        alpha: 1,
    }));

    characterName.push(controls.label({
        anchor: [0.05, 0.05],
        align: "left", fontSize: 48, fill: "black",
        text: "Character Status",
        alpha: 1,
    }));

    let characterImage = controls.image({
        anchor: [0.3, 0.2], sizeOffset: [256, 256], snip: getEmotion("neutral"),
        source: "Portraits_" + characterSelectedName,
        alpha: 1,
    });

    for (j = 0; j < 2; j++) {
        for (i = 0; i < 4; i++) {
            characterStats.push(controls.label({
                anchor: [0.05 + (0.1 * j), 0.3], offset: [0, 30 * i],
                align: "left", fontSize: 24, fill: "black",
                text: "STR - 0",
                alpha: 1,
            }));
        }
    }

    // HP
    characterBars.push(controls.rect({
        anchor: [0.05, 0.495], sizeAnchor: [0.4, 0.025],
        fill: "rgb(63, 127, 63)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({ // The bg behind the bar
        anchor: [0.052, 0.497], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(5, 51, 5)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({
        anchor: [0.052, 0.497], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(20, 204, 20)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({ // Loss
        anchor: [0.052, 0.497], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(200, 204, 200)",
        alpha: 0
    }))

    // EP
    characterBars.push(controls.rect({
        anchor: [0.05, 0.535], sizeAnchor: [0.4, 0.025],
        fill: "rgb(30, 109, 30)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({ // The bg behind the bar
        anchor: [0.052, 0.537], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(51, 0, 51)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({
        anchor: [0.052, 0.537], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(205, 0, 205)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({ // Loss
        anchor: [0.052, 0.537], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(255, 255, 255)",
        alpha: 0
    }))

    // EXP
    characterBars.push(controls.rect({
        anchor: [0.05, 0.575], sizeAnchor: [0.4, 0.025],
        fill: "rgb(154, 154, 12)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({ // The bg behind the bar
        anchor: [0.052, 0.577], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(51, 0, 51)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({
        anchor: [0.052, 0.577], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(205, 205, 0)",
        alpha: 1 // 1
    }))
    characterBars.push(controls.rect({ // Loss
        anchor: [0.052, 0.577], sizeAnchor: [0.3960, 0.0210],
        fill: "rgb(255, 255, 255)",
        alpha: 0
    }))

    characterBars.push(controls.label({
        anchor: [0.45, 0.509],
        fill: "white", align: "right", fontSize: 20,
        text: "0",
        alpha: 1
    }))
    characterBars.push(controls.label({
        anchor: [0.45, 0.549],
        fill: "white", align: "right", fontSize: 20,
        text: "5/5",
        alpha: 1
    }))
    characterBars.push(controls.label({
        anchor: [0.45, 0.589],
        fill: "white", align: "right", fontSize: 20,
        text: "5/5",
        alpha: 1
    }))

    for (i = 0; i < 3; i++) {
        characterBars.push(controls.label({
            anchor: [0.455, 0.509 + 0.04 * i],
            fill: "black", align: "left", fontSize: 20,
            text: ["HP", "Mana", "EXP"][i],
            alpha: 1
        }))
    }


    // Buttons
    buttons.push(controls.button({
        anchor: [0.05, 0.625], sizeAnchor: [0.4, 0.1],
        text: "Use Item",
        alpha: 1,
        onClick(args) {
            globalSelectedCharacter = characterSelected;
            setScene(scenes.itemscene());
        }
    }));
    buttons.push(controls.button({
        anchor: [0.05, 0.75], sizeAnchor: [0.4, 0.1],
        text: "View Magic",
        alpha: 1,
        onClick(args) {
            globalSelectedCharacter = characterSelected;
            setScene(scenes.magicscene());
        }
    }));
    /*buttons.push(controls.button({
        anchor: [0.05, 0.875], sizeAnchor: [0.4, 0.1],
        text: "View Mastery Techniques",
        alpha: 1,
    }));*/

    // Equipment
    equipmentDisplay.push(controls.label({
        anchor: [0.5, 0.46],
        text: "Equipment:",
        align: "left", fontSize: 32, fill: "black",
        alpha: 1
    }));
    for (i = 0; i < 6; i++) {
        equipmentDisplay.push(controls.label({
            anchor: [0.5, 0.5 + (0.04 * i)],
            text: ["Head", "Body", "L. Hand", "R. Hand", "Acc. 1", "Acc. 2"][i] + ": None",
            align: "left", fontSize: 20, fill: "black",
            alpha: 1
        }));
    }

    // Element
    elementDisplay.push(controls.label({
        anchor: [0.5, 0.8],
        text: "Element:",
        align: "left", fontSize: 32, fill: "black",
        alpha: 1
    }));
    elementDisplay.push(controls.label({
        anchor: [0.5, 0.84],
        text: getStat(characterSelected, "element").charAt(0).toUpperCase() + getStat(characterSelected, "element").slice(1),
        align: "left", fontSize: 20, fill: "black",
        alpha: 1
    }));
    elementDisplay.push(controls.image({
        anchor: [0.5, 0.875], sizeOffset: [64, 64],
        source: getStat(characterSelected, "element"),
        alpha: 1
    }));

    // Immune
    immunityDisplay.push(controls.label({
        anchor: [0.8, 0.46],
        text: "Immune to:",
        align: "left", fontSize: 32, fill: "black",
        alpha: 1
    }));
    for (i = 0; i < 6; i++) {
        immunityDisplay.push(controls.label({
            anchor: [0.8, 0.5 + (0.04 * i)],
            text: "...",
            align: "left", fontSize: 20, fill: "black",
            alpha: 1
        }));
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
    updateImmunities();

    /*masteryComp.push(controls.label({
        anchor: [0.5, 0.85],
        text: "Compatible Duo Mastery Technique Partners:",
        align: "left", fontSize: 20, fill: "black",
        alpha: 1
    }));
    masteryComp.push(controls.label({
        anchor: [0.5, 0.89],
        text: "Corelle, Aspen, Go, Skrau",
        align: "left", fontSize: 20, fill: "black",
        alpha: 1
    }));*/

    fadeIn(1000 / 3, true);

    return {
        // Pre-render function
        preRender(ctx, delta) {
            // Barz
            if (getPlayer(nr).HP > 0) characterBars[2].sizeAnchor[0] = 0.3960 * (getPlayer(nr).HP / getStat(getPlayer(nr).name, "maxHP"));
            else characterBars[2].sizeAnchor[0] = 0.00001;

            if (getPlayer(nr).HP > 0) characterBars[6].sizeAnchor[0] = 0.3960 * ((0.00001 + getPlayer(nr).EP) / getStat(getPlayer(nr).name, "maxEP"));
            else characterBars[6].sizeAnchor[0] = 0.00001


            if (getPlayer(nr).EXP > 0) characterBars[10].sizeAnchor[0] = 0.3960 * ((0.00001 + getPlayer(nr).EXP) / calcEXP(getPlayer(nr).name));
            else characterBars[10].sizeAnchor[0] = 0.00001;

            characterBars[12].text = getPlayer(nr).HP + "/" + getStat(getPlayer(nr).name, "maxHP");
            characterBars[13].text = getPlayer(nr).EP + "/" + getStat(getPlayer(nr).name, "maxEP");
            characterBars[14].text = getPlayer(nr).EXP + "/" + calcEXP(getPlayer(nr).name);

            // characterStats
            for (i in characterStats) {
                let part = ["STR", "DEF", "AGI", "EVA", "INT", "WIS", "LUK", "ACC"][i];
                let partb = ["strength", "def", "agi", "eva", "int", "wis", "luk", "acc"][i];
                characterStats[i].text = part + " - " + getStat(characterSelected, partb);
            }

            // Equipment
            for (i in equipmentDisplay) {
                if (i != 0) {
                    let part = ["head", "body", "lhand", "rhand", "acc1", "acc2"][i - 1];
                    if (game.characters[characterSelected].equipment[part] != "none") equipmentDisplay[i].text = ["Head", "Body", "L. Hand", "R. Hand", "Acc. 1", "Acc. 2"][i - 1] + ": " + items[game.characters[characterSelected].equipment[part]]().name;
                    else equipmentDisplay[i].text = ["Head", "Body", "L. Hand", "R. Hand", "Acc. 1", "Acc. 2"][i - 1] + ": None";
                }
            }
        },
        // Controls
        controls: [
            ...background,
            ...characterName, characterImage, ...characterStats,
            ...characterBars, ...buttons, ...equipmentDisplay, ...elementDisplay, ...immunityDisplay//, ...masteryComp
        ],
        name: "status"
    }
}