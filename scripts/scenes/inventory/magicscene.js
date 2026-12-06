var elements = ["fire", "earth", "wind", "lightning", "water", "light", "dark", "physical", "ectoplasm"];
var elements_cryptic = ["fi", "ro", "wi", "el", "wa", "li", "da", "pi", "ec"];

function createMagicUI(id, y, name, image) {
    // bg color, branch image, element pic
    createSquare("magic" + id + "_bg", 0.45, 0.18 + y, 0.5, 0.22, colors.bottomcolor);
    createImage("magic" + id + "_branchbg", 0.5, 0.2 + y, 0.4, 0.2, "magicbranch");
    createImage("magic" + id + "_elementpic", 0.5, 0.25 + y, 0.1, 0.1, image, { quadratic: true, centered: true });
    objects["magiclist_container"].addChild("magic" + id + "_bg");
    objects["magiclist_container"].addChild("magic" + id + "_branchbg");
    objects["magiclist_container"].addChild("magic" + id + "_elementpic");

    // element name
    createText("magic" + id + "_title", 0.475, 0.2 + y, name, { align: "left", size: 40, color: "black" });
    objects["magiclist_container"].addChild("magic" + id + "_title");
}

function createMagicElementUI(i, yy) {
    createMagicUI(elements[i], yy, elements[i].toUpperCase(), elements[i]);

    let magic_name;
    // x and y axis, but also x = size, y = area type
    for (let x = 0; x < 3; x++) {
        for (let y = 0; y < 4; y++) {
            magic_name = elements_cryptic[i] + ["sin", "hal", "gol", "dice"][y] + ["a", "ar", "ago"][x];
            createMagicSpellButton(i, yy, x, y, magic_name);
        }
    }
}

function createMagicSpellButton(i, yy, x, y, magic_name) {
    createButton("magic" + i + "." + x + "." + y, 0.65 + 0.1 * x, 0.22 + yy + 0.055 * y, 0, 0, magic[magic_name]().source, (c) => {
        if (objects[c].magic == undefined || objects[c].magic == "") return;
        let item = objects[c].magic;
        item = magic[item]();

        // update "selected magic", so to say
        objects["selmagic_use"].magic = objects[c].magic;
        objects["selmagic_use"].owned = objects[c].owned;

        // update info on selected magic
        objects["selmagic_name"].text = item.name;
        objects["selmagic_desc"].text = (item.element != undefined ? "Element: " + item.element : "Non-elemental") //elements[i]
            + "\nEP cost: " + item.cost
            + (item.damage != undefined ? "\nDamage: " + item.damage : "")
            + "\nAffects: " + ["Single target", "All enemies", "Everyone", "Random target"][y]
            + (item.battleonly ? "\nBattle-only" : "");

        if (objects[c].owned != false) {
            objects["selmagic_use"].power = true;
        }

        // the *latest* clicked magic is bigger
        killAnimation("select_magic"); // cancel the previous!
        createAnimation("select_magic", c, (t, d, a) => {
            if (t.sizeOffset[0] < 80) {
                t.sizeOffset[0] += 40 * d;
                t.sizeOffset[1] += 40 * d;
                t.offset = [t.sizeOffset[0] * -0.5, t.sizeOffset[1] * -0.5 - 16];
            }
        }, 999, false);
    }, { sizeOffset: [48, 48], offset: [-24, -24 - 16] });
    objects["magic" + i + "." + x + "." + y].magic = magic_name;
    objects["magiclist_container"].addChild("magic" + i + "." + x + "." + y);

    updateMagicSpellButton("magic" + i + "." + x + "." + y);
    groups["magicspellbuttons"].addChild("magic" + i + "." + x + "." + y);
}

function updateMagicSpellButton(name) {
    let magic_name = objects[name].magic;
    console.log(name, magic_name);
    if (magic_name == undefined) return;

    // change alpha depending on ownage
    objects[name].alpha = 0.3;
    objects[name].owned = false;

    for (let c of game.chars) {
        if (game.characters[c].magic.includes(magic_name)) {
            objects[name].alpha = 0.5;
            objects[name].owned = "other";
            break;
        }
    }
    if (game.characters[characterSelected].magic.includes(magic_name)) {
        objects[name].alpha = 1;
        objects[name].owned = true;
    }
}

scenes["magicscene"] = new Scene(
    () => {
        // Init
        // Background
        createSquare("bg", 0, 0, 1, 1, colors.bottomcolor);
        createSquare("bg2", 0.01, 0.01, 0.98, 0.98, colors.topcolor);

        createText("top_text", 0.1, 0.065, "Magic",
            { size: 32, color: "black", align: "center" });
        createButton("top_leave_btn", 0.89, 0.01, 0.1, 0.1, "button", () => {
            playSound("buttonClickSound");
            fadeOut(1000 / 3, true, () => loadScene("inventory"));
        }, { aText: { textBaseline: "alphabetic", text: "X", size: 48, color: "black" } });
        createButtonHover("top_leave_btn");
        createSquare("top_rect", 0.01, 0.1, 0.98, 0.01, colors.bottomcolor);

        objects["top_text"].text = "Magic (" + Object.keys(game.characters[characterSelected].magic).length + "/" + (Object.keys(magic).length - 2) + ")";

        createSquare("line", 0.4, 0.1, 0.005, 0.9, colors.bottomcolor);

        function updateChangeChar() {
            objects["topbtn_changechar_txt"].text = game.characters[characterSelected].name;

            killAnimation("select_magic");
            for (let btn of groups["magicspellbuttons"].children) {
                updateMagicSpellButton(btn);
            }
        }

        // top buttons
        createClickable("topbtn_changechar", 0.6, 0.01, 0.2, 0.1, (c) => {
            playSound("buttonClickSound");
            let i = game.chars.indexOf(characterSelected);

            if (game.chars[i + 1] != undefined) characterSelected = game.chars[i + 1];
            else characterSelected = game.chars[0];

            updateChangeChar();
        });
        createText("topbtn_changechar_txt", 0.7, 0.065, game.characters[characterSelected].name, { size: 32, color: "black", align: "center" });

        // left: magic info
        createText("selmagic_name", 0.05, 0.3, "", { align: "left", size: 32, color: "black" });
        createSmartText("selmagic_desc", 0.05, 0.4, "", { align: "left", size: 24, color: "black", maxW: 0.28 });

        createButton("selmagic_use", 0.15, 0.6, 0.1, 0.1, "button", (c) => {
            let item = objects[c].magic;
            let owned = objects[c].owned;

            //if (owned == false) return;
            if (owned == "other") {
                // auto switch
                for (let c of game.chars) {
                    if (game.characters[c].magic.includes(item)) {
                        characterSelected = c;
                        owned = true;
                        updateChangeChar();
                        break;
                    }
                }
            }

            if (owned == true && magic[item] != undefined) {
                if (magic[item]().story != true && magic[item]().battleonly != true) {
                    // can be used, in theory
                    if (game.characters[characterSelected].EP >= magic[item]().cost) {
                        // can afford, in terms of EP
                        // so use it
                        magic[item]({ player: game.characters[characterSelected] }).effect();
                        game.characters[characterSelected].EP -= magic[item]().cost;
                    }
                }
            }
        }, { power: false, aText: { textBaseline: "alphabetic", text: "Use", size: 24, color: "black" } });

        createBarEP("bar_ep", 0.05, 0.9, 0.3, 0.05);

        // right side: all the magic
        createContainer("magiclist_container", 0.4, 0.15, 0.6, 0.83, { YScroll: true, YScrollMod: 3, YLimit: [0.00001, 1.75] }, []);
        objects["magiclist_container"].children = [];

        createGroup("magicspellbuttons", []);
        groups["magicspellbuttons"].children = [];

        createMagicUI("heal", 0, "Healing", "items/potion");
        createMagicSpellButton("heal", 0, 0, 0, "cuyua");
        createMagicSpellButton("heal", 0, 1, 0, "cutema");

        for (let i = 0; i < elements.length; i++) {
            createMagicElementUI(i, (i + 1) * 0.25);
        }

        // start up
        removeNotification("magic");
        fadeIn(1000 / 3, true);

    },
    (tick) => {
        // Loop
        updateBar("bar_ep",
            getPlayer(characterSelected).EP / getStat(getPlayer(characterSelected).name, "maxEP"),
            getPlayer(characterSelected).EP + "/" + getStat(getPlayer(characterSelected).name, "maxEP"), true);
    }
);



scenes.magicscene_OLD = () => {
    var background = [];
    var itemsText = [];
    var itemsImages = [];
    var itemsButtons = [];
    var theTop = [];
    var pageButtons = [];
    var storyonly = false;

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
    background.push(controls.rect({ // horizontal 1
        anchor: [0.01, 0.1], sizeAnchor: [0.98, 0.01],
        alpha: 1,
        fill: colors.bottomcolor
    }));
    background.push(controls.rect({ // vertical 3
        anchor: [0.6, 0.01], sizeAnchor: [0.005, 0.1],
        alpha: 1,
        fill: colors.bottomcolor
    }));
    background.push(controls.label({
        anchor: [0.105, 0.06],
        text: "Magic",
        align: "center", fontSize: 36, fill: "black",
        alpha: 1,
    }));

    // The top
    theTop.push(controls.label({
        anchor: [0.405, 0.06],
        text: "EP: ",
        align: "left", fontSize: 32, fill: "black",
        alpha: 1,
    }));

    theTop.push(controls.label({
        anchor: [0.505, 0.06],
        text: "0",
        align: "right", fontSize: 32, fill: "black",
        alpha: 1,
    }));

    theTop.push(controls.rect({
        anchor: [0.6, 0.05], sizeAnchor: [0.3, 0.05],
        alpha: 0,
        onClick(args) {
            playSound("buttonClickSound");
            let i = game.chars.indexOf(characterSelected);

            if (game.chars[i + 1] != undefined) characterSelected = game.chars[i + 1];
            else characterSelected = game.chars[0];

            theTop[3].text = game.characters[characterSelected].name;
            showItems();
        },
        fill: "black"
    }));
    theTop.push(controls.label({
        anchor: [0.705, 0.06],
        text: "Bleu",
        align: "center", fontSize: 20, fill: "black",
        alpha: 1,
    }));

    // Page Buttons
    pageButtons.push(controls.button({
        anchor: [0, 0.9], sizeAnchor: [0.05, 0.1], fontSize: 60,
        alpha: 1,
        onClick(args) {
            if (this.alpha == 1) {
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
            if (this.alpha == 1) {
                playSound("buttonClickSound");
                if (itemPage + 1 < Object.keys(game.characters[characterSelected].magic).length / 32) {
                    itemPage++;
                    showItems();
                }
            }
        },
        text: "->",
        fill: "white"
    }));

    // Coming from status
    if (globalSelectedCharacter != "") {
        characterSelected = globalSelectedCharacter;
        theTop[3].text = game.characters[globalSelectedCharacter].name;
        globalSelectedCharacter = "";
    }

    // Items n stuff
    for (i = 0; i < 4; i++) {
        for (j = 0; j < 8; j++) {
            itemsImages.push(controls.image({
                anchor: [0.075 + (0.21 * i), 0.205 + (0.1 * j)], sizeOffset: [64, 64], offset: [-32, -32],
                source: "gear",
                alpha: 0
            }));

            itemsButtons.push(controls.button({
                anchor: [0.105 + (0.21 * i), 0.165 + (0.1 * j)], sizeAnchor: [0.15, 0.08],
                text: " ",
                idx: j + (i * 6),
                fillTop: "lightgray", fillBottom: "gray",
                pressedTop: "darkgray", pressedBottom: "gray",
                alpha: 1,
                onClick(args) {
                    if (this.fillTop == "lightgray") {
                        playSound("no");
                    }
                    else {
                        let itemOffset = itemPage * 12;
                        let item = this.item;

                        if (magic[item] != undefined) {
                            if (magic[item]().story != true) {
                                if (game.characters[characterSelected].EP >= magic[item]().cost) {
                                    magic[item]({ player: game.characters[characterSelected] }).effect();
                                    game.characters[characterSelected].EP -= magic[item]().cost;
                                }
                            }
                        }
                        showItems();
                    }
                }
            }));
        }
    }

    function showItems() {
        let itemOffset = itemPage * 32;

        let inventory = game.characters[characterSelected].magic;

        for (i = 0; i < 32; i++) {
            itemsButtons[i].alpha = 1;
            if (inventory[i + itemOffset] == undefined) {
                itemsButtons[i].text = "---";
                itemsButtons[i].fillTop = "lightgray";
                itemsButtons[i].fillBottom = "gray";
                itemsImages[i].alpha = 0;
                continue;
            }

            let mag = magic[inventory[i + itemOffset]];
            itemsButtons[i].text = mag().name + " (" + mag().cost + " EP)";
            
            itemsImages[i].alpha = 1;
            itemsImages[i].source = mag().source;

            if (mag().battleonly != true) {
                itemsButtons[i].item = inventory[i + itemOffset];

                if (game.characters[characterSelected].EP >= mag().cost) itemsButtons[i].fill = "green";
                else itemsButtons[i].fill = "gray";

                itemsButtons[i].fillTop = colors.buttontop;
                itemsButtons[i].fillBottom = colors.buttonbottom;
                itemsButtons[i].pressedTop = colors.buttontoppressed;
                itemsButtons[i].pressedBottom = colors.buttonbottompressed;
                itemsButtons[i].alpha = 1;
            }
            else {
                itemsButtons[i].fillTop = "orange";
                itemsButtons[i].fillBottom = "red";
                //if (mag().story != storyonly) j -= 1;
            }
        }
    }
    showItems();

    removeNotification("magic");
    fadeIn(1000 / 3, true);

    return {
        // Pre-render function
        preRender(ctx, delta) {
            theTop[1].text = game.characters[characterSelected].EP + "/" + getStat(characterSelected, "maxEP");
        
            background[5].text = "Magic (" + Object.keys(game.characters[characterSelected].magic).length + "/" + (Object.keys(magic).length - 1) + ")";

            pageButtons[0].alpha = (itemPage > 0) ? 1 : 0;
            pageButtons[1].alpha = (itemPage + 1 < Object.keys(game.characters[characterSelected].magic).length / 32) ? 1 : 0;
        },
        // Controls
        controls: [
            ...background, ...itemsButtons, ...itemsImages, ...theTop, ...pageButtons
        ],
        name: "magicscene"
    }
}