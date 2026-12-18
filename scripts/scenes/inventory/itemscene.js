var storyonly = false;
var selectedItem;
var selectedItemID;

scenes["itemscene"] = new Scene(
    () => {
        // Init
        var selectedItem = "";

        // Background
        createSquare("bg", 0, 0, 1, 1, colors.bottomcolor);
        createSquare("bg2", 0.01, 0.01, 0.98, 0.98, colors.topcolor);

        createText("top_text", 0.1, 0.065, "Items",
            { size: 32, color: "black", align: "center" });
        createButton("top_leave_btn", 0.89, 0.01, 0.1, 0.1, "button", () => {
            playSound("buttonClickSound");
            fadeOut(1000 / 3, true, () => loadScene(wggj.canvas.previousScene));
        }, { aText: { textBaseline: "alphabetic", text: "X", size: 48, color: "black" } });
        createButtonHover("top_leave_btn");
        createSquare("top_rect", 0.01, 0.1, 0.98, 0.01, colors.bottomcolor);

        // extra lines
        //createSquare("line1", 0.01, 0.1, 0.98, 0.01, colors.bottomcolor); // hori
        createSquare("line2", 0.2, 0.01, 0.005, 0.1, colors.bottomcolor);
        createSquare("line3", 0.4, 0.01, 0.005, 0.1, colors.bottomcolor);
        createSquare("line4", 0.6, 0.01, 0.005, 0.1, colors.bottomcolor);

        // top buttons
        //createClickable("topbtn_mode", 0.25, 0.01, 0.15, 0.1, () => {});
        createClickable("topbtn_storyonly", 0.4, 0.01, 0.2, 0.1, (c) => {
            playSound("buttonClickSound");
            if (storyonly == false) {
                storyonly = true;
                objects[c + "_txt"].text = "Story Items";
            }
            else if (storyonly == true) {
                storyonly = false;
                objects[c + "_txt"].text = "Normal Items";
            }
            showItems();
        });
        createText("topbtn_storyonly_txt", 0.5, 0.065, "Normal Items", { size: 32, color: "black", align: "center" });

        createClickable("topbtn_changechar", 0.6, 0.01, 0.2, 0.1, (c) => {
            playSound("buttonClickSound");
            let i = game.chars.indexOf(characterSelected);

            if (game.chars[i + 1] != undefined) characterSelected = game.chars[i + 1];
            else characterSelected = game.chars[0];

            objects[c + "_txt"].text = game.characters[characterSelected].name;
        });
        createText("topbtn_changechar_txt", 0.7, 0.065, game.characters[characterSelected].name, { size: 32, color: "black", align: "center" });

        // copied from equipment scene
        // item buttons
        createContainer("itemButtons", 0.38, 0.11, 0.62, 0.89, { YScroll: true, YScrollMod: 2, YLimit: [0.0001, 0], YScrollStep: 0.1 * wggj.canvas.h }, []);

        let howManyItems = Object.keys(items).length / 3;
        for (let j = 0; j < howManyItems; j++) {
            for (let i = 0; i < 3; i++) {
                createButton("item" + i + "." + j, 0.4 + (0.2 * i), 0.11 + (0.1 * j), 0.19, 0.1, "button", (c) => {
                    //console.log(objects[c].item);
                    if (objects[c].item) {
                        let item = objects[c].item();
                        objects["selitem_name"].text = item.name;
                        objects["selitem_desc"].text = item.desc;
                        selectedItem = objects[c].item;
                        selectedItemID = objects[c].itemID;

                        groups["selitem_btns"].set("power", true);
                    }
                }, {
                    aText: { text: "", size: 24, align: "center", color: "black", maxW: 0.15, textBaseline: "bottom", offset: [16, 0] },
                    aImage: { image: "gear", /*sizeOffset: [32, 32],*/ offset: [-0.05 * wggj.canvas.w + 16, 0], quadratic: true }
                });

                objects["itemButtons"].addChild("item" + i + "." + j);
            }
        }

        objects["top_text"].text = "Items (" + Object.keys(game.inventory).length + "/" + (Object.keys(items).length - 2) + ")";

        // selected item
        createText("selitem_name", 0.05, 0.3, "", { align: "left", size: 32, color: "black" });
        createText("selitem_desc", 0.05, 0.4, "", { align: "left", size: 24, color: "black", maxW: 0.28 });

        createButton("selitem_use", 0.15, 0.55, 0.1, 0.1, "button", () => {
            if (selectedItem() != undefined) {
                if (selectedItem().story != true && selectedItem().type != "armor" && selectedItem().battleonly != true) {
                    if (game.inventory[selectedItemID] > 0) {
                        // use item
                        selectedItem({ player: game.characters[characterSelected] }).effect();

                        game.stats.itemsUsed++;
                        questProgress("useItem", selectedItemID);
                        removeItem(selectedItemID, 1);
                        showItems();
                    }
                }
            }
        }, { power: false, aText: { textBaseline: "alphabetic", text: "Use", size: 24, color: "black" } });

        createButton("selitem_drop", 0.15, 0.675, 0.1, 0.1, "button", () => {
            if (map.items == undefined) map.items = [];
            map.items.push([game.position[0], game.position[1], selectedItemID, 1, true]);
            game.stats.itemsDropped++;
            removeItem(selectedItemID, 1);
            showItems();
        }, { power: false, aText: { textBaseline: "alphabetic", text: "Drop", size: 24, color: "black" } });

        createButton("selitem_dropall", 0.15, 0.8, 0.1, 0.1, "button", () => {
            if (map.items == undefined) map.items = [];
            map.items.push([game.position[0], game.position[1], selectedItemID, game.inventory[selectedItemID], true]);
            game.stats.itemsDropped += game.inventory[name];
            removeItem(selectedItemID, 9999);
            showItems();
        }, { power: false, aText: { textBaseline: "alphabetic", text: "Drop All", size: 24, color: "black" } });

        createGroup("selitem_btns", ["selitem_use", "selitem_drop", "selitem_dropall"]);



        // strat up
        showItems();

        removeNotification("item");
        fadeIn(1000 / 3, true);

        if (wggj.canvas.previousScene == "shop") {
            createButton("selitem_sell", 0.15, 0.925, 0.1, 0.1, "button", () => {
                //shopItemFromItemScene = selectedItemID;
                shopMode = "sell";
                let i = 0;
                let inv = Object.keys(game.inventory);
                for (let i = 0; i < inv.length; i++) {
                    if (inv[i] == selectedItemID) break;
                }

                loadScene("shop");
                
                shop_clickItemButton({
                    i: i,
                    sellID: selectedItemID
                });
            }, { power: false, aText: { textBaseline: "alphabetic", text: "Sell", size: 24, color: "black" } });

            groups["selitem_btns"].addChild("selitem_sell");
        }
    },
    (tick) => {
        // Loop

    }
);

scenes.itemscene_OLD = () => {
    var background = [];
    var itemsText = [];
    var itemsImages = [];
    var itemsButtons = [];
    var theTop = [];
    var pageButtons = [];
    var storyonly = false;

    var selectedItem = "";
    var selItem = [];
    var itemPage = 0;
    var characterSelected = "bleu";
    var useMode = "use";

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
    background.push(controls.rect({ // vertical 1
        anchor: [0.2, 0.01], sizeAnchor: [0.005, 0.1],
        alpha: 1,
        fill: colors.bottomcolor
    }));
    background.push(controls.rect({ // vertical 2
        anchor: [0.4, 0.01], sizeAnchor: [0.005, 0.1],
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
        text: "Items",
        align: "center", fontSize: 36, fill: "black",
        alpha: 1,
    }));

    // The top
    /*
    R.I.P. cooking 2022-2025
    theTop.push(controls.rect({
        anchor: [0.05, 0.01], sizeAnchor: [0.15, 0.1],
        alpha: 0,
        onClick(args) {
            playSound("no");
            alert("Not available yet!");
        },
        fill: "black"
    }));
    theTop.push(controls.label({
        anchor: [0.105, 0.06],
        text: "Start Cooking",
        align: "center", fontSize: 20, fill: "black",
        alpha: 1,
    }));
    */

    theTop.push(controls.rect({
        anchor: [0.25, 0.01], sizeAnchor: [0.15, 0.1],
        alpha: 0,
        onClick(args) {
            if (useMode == "use") {
                useMode = "drop";
                theTop[1].text = "Mode: Drop";
            }
            else if (useMode == "drop") {
                useMode = "dropall";
                theTop[1].text = "Mode: Drop All";
            }
            else if (useMode == "dropall") {
                useMode = "use";
                theTop[1].text = "Mode: Use";
            }
        },
        fill: "black"
    }));
    theTop.push(controls.label({
        anchor: [0.305, 0.06],
        text: "Mode: Use",
        align: "center", fontSize: 20, fill: "black",
        alpha: 1,
    }));

    theTop.push(controls.rect({
        anchor: [0.45, 0.01], sizeAnchor: [0.15, 0.1],
        alpha: 0,
        onClick(args) {
            playSound("buttonClickSound");
            if (storyonly == false) {
                storyonly = true;
                theTop[3].text = "Story Items";
            }
            else if (storyonly == true) {
                storyonly = false;
                theTop[3].text = "Normal Items";
            }
            showItems();
        },
        fill: "black"
    }));
    theTop.push(controls.label({
        anchor: [0.505, 0.06],
        text: "Normal Items",
        align: "center", fontSize: 20, fill: "black",
        alpha: 1,
    }));

    theTop.push(controls.rect({
        anchor: [0.65, 0.01], sizeAnchor: [0.15, 0.1],
        alpha: 0,
        onClick(args) {
            playSound("buttonClickSound");
            let i = game.chars.indexOf(characterSelected);

            if (game.chars[i + 1] != undefined) characterSelected = game.chars[i + 1];
            else characterSelected = game.chars[0];

            theTop[5].text = game.characters[characterSelected].name;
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
                if (itemPage + 1 < Object.keys(game.inventory).length / 32) {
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
        theTop[5].text = game.characters[globalSelectedCharacter].name;
        globalSelectedCharacter = "";
    }

    selItem.push(controls.label({
        anchor: [0.15, 0.15], offset: [0, -12],
        text: "",
        align: "left", fontSize: 24, fill: "black",
        alpha: 1,
    }));
    selItem.push(controls.label({
        anchor: [0.35, 0.15], offset: [0, -12],
        text: "",
        align: "left", fontSize: 20, fill: "black",
        alpha: 1,
    }));
    selItem.push(controls.button({
        anchor: [0.02, 0.11], sizeAnchor: [0.1, 0.06],
        text: "Use",
        alpha: 0,
        onClick(args) {
            if (this.alpha == 1) {
                if (selectedItem == "") {
                }
                else {
                    // already selected
                    useItem(selectedItem);
                    if (game.inventory[selectedItem] < 1 || game.inventory[selectedItem] == undefined){
                        selItem[0].alpha = 0;
                        selItem[1].alpha = 0;
                        this.alpha = 0;
                    }
                }
            }
        }
    }));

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
                    if (this.item == undefined) {
                        playSound("no");
                        return false;
                    }

                    let item = this.item;
                    let usable = true;

                    if (this.fillTop == "lightgray" || items[item]().story == true) {
                        usable = false;
                    }

                    if (selectedItem == "" || selectedItem != item) {
                        // consent
                        selectedItem = item;
                        
                        selItem[0].text = items[item]().name;
                        selItem[1].text = items[item]().desc;
                        if (usable) selItem[2].alpha = 1;
                    }
                    else {
                        // already selected
                        useItem(item, usable);
                    }
                }
            }));
        }
    }

    function useItem(item, usable = true){
        if (useMode == "drop") {
            // Drop 1
            map.items.push([game.position[0], game.position[1], item, 1, true]);
            game.stats.itemsDropped++;
            removeItem(item, 1);
        }
        else if (useMode == "dropall") {
            // Drop All
            map.items.push([game.position[0], game.position[1], item, game.inventory[item], true]);
            game.stats.itemsDropped += game.inventory[name];
            removeItem(item, 9999);
        }
        else if (usable) {
            // Use
            let itemOffset = itemPage * 12;

            if (items[item] != undefined) {
                if (items[item]().story != true && items[item]().type != "armor" && items[item]().battleonly != true) {
                    if (game.inventory[item] > 0) {
                        // use item
                        items[item]({ player: game.characters[characterSelected] }).effect();

                        game.stats.itemsUsed++;
                        questProgress("useItem", item);
                        removeItem(item, 1);
                    }
                }
            }
        }
        else {
            playSound("no");
        }

        showItems();
    }

    function showItems() {
        // this basically generates the items
        let itemOffset = itemPage * 32;
        let inventory = Object.keys(game.inventory);
        let i = 0;

        // make all empty first
        for (let i in itemsButtons) {
            itemsButtons[i].item = undefined;
            itemsButtons[i].text = "---";
            itemsButtons[i].fillTop = "lightgray";
            itemsButtons[i].fillBottom = "gray";
            itemsImages[i].alpha = 0;
        }

        // go through items and add them accordingly
        for (let it = itemOffset; it < inventory.length; it++) {
            itemsButtons[i].alpha = 1;

            let item = items[inventory[it]];

            // go for next item if this is not the same story type
            if (item().story != storyonly) {
                continue;
            }

            if (game.inventory[item.name] > 0) {
                // item exists, show it
                itemsButtons[i].item = item.name;
                if (game.inventory[item.name] > 1) itemsButtons[i].text = item().name + " x" + game.inventory[item.name];
                else itemsButtons[i].text = item().name;

                if (item().type != "armor" && item().battleonly != true){
                itemsButtons[i].fillTop = colors.buttontop;
                itemsButtons[i].fillBottom = colors.buttonbottom;
                itemsButtons[i].pressedTop = colors.buttontoppressed;
                itemsButtons[i].pressedBottom = colors.buttonbottompressed;
                }
                else {
                    itemsButtons[i].fillTop = "lightgray";
                    itemsButtons[i].fillBottom = "gray";
                }

                itemsButtons[i].alpha = 1;
                itemsImages[i].alpha = 1;
                itemsImages[i].source = "items/" + item().source;
            }
            else {
                itemsButtons[i].item = undefined;
                itemsButtons[i].text = "---";
                itemsButtons[i].fillTop = "lightgray";
                itemsButtons[i].fillBottom = "gray";
                itemsImages[i].alpha = 0;
            }

            i++;
            if (i >= itemsButtons.length) break;
        }
    }
    showItems();

    removeNotification("item");
    fadeIn(1000 / 3, true);

    return {
        // Pre-render function
        preRender(ctx, delta) {
            background[7].text = "Items (" + Object.keys(game.inventory).length + "/" + (Object.keys(items).length - 1) + ")";

            pageButtons[0].alpha = (itemPage > 0) ? 1 : 0;
            pageButtons[1].alpha = (itemPage + 1 < Object.keys(game.inventory).length / 32) ? 1 : 0;
        },
        // Controls
        controls: [
            ...background, ...itemsButtons, ...itemsImages, ...theTop, ...pageButtons, ...selItem
        ],
        name: "itemscene"
    }
}