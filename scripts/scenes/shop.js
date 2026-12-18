var shopDialogueProgress = 0;
var shopDialogueStack = "";
var shop;
var shopMode = "";
//var shopItemFromItemScene;

// Shop logic
function openShop(whichone) {
    shopDialogueProgress = 0;
    shop = shops[whichone];
    shop.loadShop();
    loadScene("shop");
}

function shop_continueTalking(txt = "") {
    if (shop.dialogue.length == 0) return false;

    shop_hideItems();

    // loop
    if (shopDialogueProgress >= shop.dialogue.length) {
        shopDialogueProgress = 0;
    }

    // render text
    if (txt == "") txt = shop.dialogue[shopDialogueProgress];
    if (typeof (txt) == "object") txt = txt[0];

    if (shopDialogueProgress == 0) shopDialogueStack = ""; // reset on repeat/loop
    shopDialogueStack += txt + "\n"; // add new line to the stack
    if (shopDialogueStack.split("\n").length > 6) {
        // clear stack if it gets too long
        shopDialogueStack = txt + "\n";
    }

    objects["shoptalk_text"].text = shopDialogueStack;
    objects["shoptalk_text"].power = true;

    // buttons
    let bc = shop.dialogue[shopDialogueProgress];
    if (typeof (bc) == "object") {
        // button 1
        objects["shoptalk_btn1"].power = true;
        objects["shoptalk_btn1:text"].text = bc[1];
        objects["shoptalk_btn1"].a = bc[2].clp;
        objects["shoptalk_btn1"].t = bc[2].text;

        // button 2
        if (bc[3] != undefined) {
            objects["shoptalk_btn2"].power = true;
            objects["shoptalk_btn2:text"].text = bc[3];
            objects["shoptalk_btn2"].a = bc[4].clp;
            objects["shoptalk_btn2"].t = bc[4].text;
        }
        else {
            objects["shoptalk_btn2"].power = false;
        }

        // main talk button disabled
        objects["btn_talk"].power = false;
    }
    else {
        objects["shoptalk_btn1"].power = false;
        objects["shoptalk_btn2"].power = false;
        objects["btn_talk"].power = true;
    }

    // and at the very end, turn the page
    shopDialogueProgress += 1;
}

function shop_textButton(text, clpchange) {
    playSound("buttonClickSound");
    //console.log(shop.clp, text, clpchange);

    if (!isNaN(clpchange)) shop.clp += clpchange;
    if (shop.clp < 0) shop.clp = 0;
    shop.clvUp();

    shop_continueTalking(text);
}

function shop_clickItemButton(btn) {
    if (shopMode == "buy") {
        if (btn.fillTop == "lightgray" || btn.offer == "") {
            playSound("no");
        }
        else {
            let item = items[btn.offer]();
            shop_setButtons();

            let clvreq = shop.offers[btn.i].clv == undefined ? true : shop.clv >= shop.offers[btn.i].clv;

            //console.log(game.wrenches, shop.getPrice(btn.i), btn.amount, clvreq, game.inventory[btn.offer], item.max);
            if (game.wrenches >= shop.getPrice(btn.i) && btn.amount > 0 && clvreq && game.inventory[btn.offer] < item.max) {
                addWrenches(shop.getPrice(btn.i) * -1);
                addItem(btn.offer, 1);
                game.stats.itemsBought++;

                shop.increaseCLP(btn.offer);
                btn.amount -= 1;
                shop.offers[btn.i].amount -= 1;
                if (btn.amount < 1) {
                    shop.offers[btn.i].oos = true; // out of stock
                    btn.offer = "";
                }
            }
            
            shop_renderItems("buy");
        }
    }
    if (shopMode == "sell") {
        let item = Object.keys(game.inventory)[btn.sellID];
        if (item == undefined) item = btn.sellID;
        if (shop.limitedBuy != false && items[item]().type != shop.limitedBuy && shop.pawnShop != true) {
            playSound("no");
            return false;
        }

        addWrenches(shop.getSellPrice(item));
        game.stats.itemsSold++;

        shop.increaseCLP(item);
        removeItem(item, 1);
        //shop_setButtons();

        // the sold item goes into the purchasable items, you can buy it back
        let de = -1;

        for (let o in shop.offers) {
            if (shop.offers[o].item == item) de = o;
        }
        if (de != -1) {
            if (shop.offers[de].amount == undefined || isNaN(shop.offers[de].amount)) shop.offers[de].amount = 0;
            if (shop.offers[de].clv == undefined || isNaN(shop.offers[de].clv)) shop.offers[de].clv = 1;
            shop.offers[de].amount += 1;
            shop.offers[de].clv = Math.max(shop.offers[de].clv, shop.clv);
        }
        else {
            // does not exist yet
            shop.offers.push({ item: item, amount: 1, clv: shop.clv });
        }

        shop_setButtons();
        shop_renderItems("sell");

    }
}

function shop_renderItems(mode) {
    shopMode = mode;

    if (mode == "buy") {
        // Customer is buying
        let clvreq, btn;

        for (let i = 0; i < 8; i++) {
            btn = objects["item_" + i + "_button"];
            btn.sellID = 0;

            if (shop.offers[i] == undefined) {
                btn.offer = "";
                continue;
            }

            clvreq = shop.offers[i].clv == undefined || isNaN(shop.offers[i].clv) ? true : shop.clv >= shop.offers[i].clv;

            if (!clvreq) {
                // Customer level not high enough
                objects["item_" + i + "_img"].image = "gear";
                objects["item_" + i + "_button:text"].text = "Locked (LVL " + shop.clv + "/" + shop.offers[i].clv + ")";
                btn.image = "buttondark";
                shop_showItems(i);
            }
            else if (btn.offer != "") {
                objects["item_" + i + "_img"].image = "items/" + items[btn.offer]().source;
                // v how many of it YOU have, not the shop
                objects["item_" + i + "_amount"].text = game.inventory[btn.offer] != undefined ? game.inventory[btn.offer] + "/" + items[btn.offer]().max : "0";
                objects["item_" + i + "_costs"].text = shop.getPrice(i) + "W";

                if (btn.amount < 1000) {
                    objects["item_" + i + "_button:text"].text = items[btn.offer]().name + " x" + btn.amount;
                }
                else {
                    objects["item_" + i + "_button:text"].text = items[btn.offer]().name;
                }

                if (game.wrenches < items[btn.offer]().cost || game.inventory[btn.offer] >= items[btn.offer]().max) {
                    btn.image = "buttondark";
                }
                else btn.image = "button";

                shop_showItems(i);
            }
        }
    }
    if (mode == "sell") {
        // Customer is selling their shi
        let item, am;
        let iback = 0; // skip story items

        for (let i = 0; i < 8; i++) {
            item = Object.keys(game.inventory)[i + iback];
            am = game.inventory[item];

            if (item != undefined) {
                if (items[item]().story || (shop.limitedBuy != false && items[item]().type != shop.limitedBuy)) {
                    iback += 1;
                    i -= 1;
                    continue;
                }

                objects["item_" + i + "_img"].image = "items/" + items[item]().source;
                objects["item_" + i + "_amount"].text = am;
                objects["item_" + i + "_costs"].text = shop.getSellPrice(item) + "W";

                objects["item_" + i + "_button:text"].text = items[item]().name + " x" + am;
                objects["item_" + i + "_button"].sellID = i + iback;
                objects["item_" + i + "_button"].image = "button";

                shop_showItems(i);
            }
        }
    }
}

function shop_hideItems() {
    let wasAlreadyOpen = objects["iteminfo_close"].alpha >= 0.8 && objects["iteminfo_close"].power == true ? true : false;
    //groups["shopItems"].set("power", false);

    // animation to shrink background
    if (wasAlreadyOpen) {
        createAnimation("itemBackground_close", "bottombg2", (t, d, a) => {
            t.y = 0.1 + (0.4 * a.pct);
            t.h = 0.88 - (0.4 * a.pct);
            objects["bottombg1b"].y = 0.098 + (0.42 * a.pct);
            objects["bottombg1b"].h = 0.88 - (0.42 * a.pct);
        }, 1, true);
        //objects["bottombg2"].y = 0.5;
        //objects["bottombg2"].h = 0.48;

        createAnimation("shopItems_close", "bottombg2", (t, d, a) => {
            groups["shopItems"].set("alpha", 1 - (a.pct * 2));
            if (a.pct > 0.5) groups["shopItems"].set("power", false);
        }, 1.2, true);
    }

    /*
    for (bg in itemsBackground) {
        itemsBackground[bg].alpha = 0;
    }
    for (i in itemsButtons) {
        itemsButtons[i].alpha = 0;
        itemsImages[i].alpha = 0;
        itemsOwnAmount[i].alpha = 0;
        itemsCosts[i].alpha = 0;

        itemsButtons[i].fillTop = "lightgray";
        itemsButtons[i].fillBottom = "darkgray";
    }
    */
}

function shop_showItems() {
    let wasAlreadyOpen = objects["iteminfo_close"].alpha >= 0.8 && objects["iteminfo_close"].power == true ? true : false;

    groups["shopItems"].set("power", false);
    groups["shopItems"].set("power", true, (o) => o.i == undefined || objects["item_" + o.i + "_button"].offer != "" || objects["item_" + o.i + "_button"].sellID != 0);
    
    for (let i = 0; i < 8; i++) {
        if (objects["item_" + i + "_img"].image == "gear") objects["item_" + i + "_img"].power = false;
    }
    objects["iteminfo_select"].power = false;

    // extend background, animation
    if (!wasAlreadyOpen) {
        killAnimation("itemBackground_close");
        killAnimation("shopItems_close");

        createAnimation("itemBackground_open", "bottombg2", (t, d, a) => {
            t.y = 0.5 - (0.4 * a.pct);
            t.h = 0.48 + (0.4 * a.pct);
            objects["bottombg1b"].y = 0.5 - (0.42 * a.pct);
            objects["bottombg1b"].h = 0.48 + (0.42 * a.pct);
        }, 1, true);
        //objects["bottombg2"].y = 0.5 - 0.4;
        //objects["bottombg2"].h = 0.48 + 0.4;

        createAnimation("shopItems_open", "bottombg2", (t, d, a) => {
            if (a.pct < 0.1) groups["shopItems"].set("alpha", 0);
            if (a.pct >= 0.5) groups["shopItems"].set("alpha", (a.pct - 0.5) * 3);
        }, 1.5, true);
    }

    //objects["shoptalk_text"].power = false;
    groups["shoptalk"].set("power", false);
    objects["btn_talk"].power = true;

    /*
    itemsButtons[i].fillTop = colors.buttontop;
    itemsButtons[i].fillBottom = colors.buttonbottom;
    itemsButtons[i].pressedTop = colors.buttontoppressed;
    itemsButtons[i].pressedBottom = colors.buttonbottompressed;

    if (itemsImages[i].source != "gear") itemsImages[i].alpha = 1;
    else itemsImages[i].alpha = 0;

    itemsButtons[i].alpha = 1;
    itemsOwnAmount[i].alpha = 1;
    itemsCosts[i].alpha = 1;
    */
}

function shop_setButtons() {
    for (let i in shop.offers) {
        if (objects["item_" + i + "_button"] != undefined && !shop.offers[i].oos) {
            objects["item_" + i + "_button"].offer = shop.offers[i].item;
            if (shop.offers[i].amount != undefined) {
                objects["item_" + i + "_button"].amount = shop.offers[i].amount;
            }
        }
    }
}

function shop_reenterFromItemScene() {
    shop_renderItems("sell");
    shop_showItems();
}



scenes["shop"] = new Scene(
    () => {
        // Init

        // Top BG / images
        createImage("shopbg", 0, 0, 1, 0.48, "shopbg");
        createImage("shopkeeper", 0.5, 0.25,0, 0, "bleu", {
            snip: [0, 0, 32, 32], sizeOffset: [128, 128], offset: [-64, 0]
        });
        objects["shopkeeper"].aniTime = 0;
        createImage("shoptable", 0, 0, 1, 0.48, "shoptable");

        createText("clvText", 0.5, 0.45, "0", {
            align: "center", size: 32, color: "white"
        });

        // Bottom BG
        createSquare("bottombg1", 0, 0.48, 1, 0.52, colors.buttontop);
        createSquare("bottombg1b", 0, 0.48, 0.65, 0.52, colors.buttontop); // also expanded
        createSquare("bottombg2", 0.02, 0.5, 0.61, 0.48, colors.buttonbottom); // gets expanded for items
        createSquare("bottombg3", 0.63, 0.48, 0.03, 0.52, colors.buttontop);
        createSquare("bottombg4", 0.66, 0.5, 0.32, 0.48, colors.buttonbottom);

        // Action buttons
        createButton("btn_buy", 0.66, 0.525, 0.32, 0.075, "button", () => {
            playSound("buttonClickSound");
            shop_renderItems("buy");
            shop_showItems();
        }, {
            aText: { textBaseline: "bottom", text: "Buy", size: 32, color: "black" }
        });

        createButton("btn_sell", 0.66, 0.625, 0.32, 0.075, "button", () => {
            playSound("buttonClickSound");
            shop_renderItems("sell");
            shop_showItems();
            objects["iteminfo_select"].power = true;
        }, {
            aText: { textBaseline: "bottom", text: "Sell", size: 32, color: "black" }
        });

        createButton("btn_talk", 0.66, 0.725, 0.32, 0.075, "button", () => {
            playSound("buttonClickSound");
            shop_continueTalking();
        }, {
            aText: { textBaseline: "bottom", text: "Talk", size: 32, color: "black" }
        });

        createButton("btn_leave", 0.66, 0.825, 0.32, 0.075, "button", () => {
            playSound("buttonClickSound");
            shop.saveShop();
            saveGame();
            fadeOut(1000 / 3, true, () => loadScene("overworld"));
        }, {
            aText: { textBaseline: "bottom", text: "Leave", size: 32, color: "black" }
        });

        createButtonHover("btn_buy");
        createButtonHover("btn_sell");
        createButtonHover("btn_talk");
        createButtonHover("btn_leave");

        // shop type, pawn, wrench display
        createText("shopTypeText", 0.82, 0.5, "", {
            align: "center", size: 32, color: "white"
        });

        createImage("shopPawn", 0.645, 0.48, 0, 0, "pawn", {
            offset: [-16, 16], power: false
        });

        createImage("wrench", -10, 0, 0, 0, "wrench", { offset: [0, 16] });
        createSmartText("wrenchDisplay", 0.82, 0.925, "0", {
            align: "center", size: 32, color: "black", images: { "wrench": "wrench" }
        });

        if (shop.limitedBuy != false/* && typeText.text == ""*/) {
            objects["shopTypeText"].text = {
                none: "(Doesn't buy your stuff)",
                flower: "Flowers",
                potion: "Potions",
                armor: "Clothes",
                electronic: "5 Watt devices"
            }[shop.limitedBuy];
        }

        if (shop.pawnShop == true) {
            objects["shopPawn"].power = true;
            objects["btn_buy"].power = false;
        }

        // items
        createText("iteminfo_amount", 0.08, 0.15, "You own:", {
            align: "left", size: 20, color: "white", power: false
        });
        createText("iteminfo_items", 0.22, 0.15, "Items:", {
            align: "left", size: 20, color: "white", power: false
        });
        createText("iteminfo_costs", 0.52, 0.15, "Costs:", {
            align: "left", size: 20, color: "white", power: false
        });

        createButton("iteminfo_close", 0.58, 0.08, 0.07, 0.05, "button", () => {
            shop_hideItems();
        }, { power: false, aText: { text: "X", size: 32, color: "black" } });
        createButtonHover("iteminfo_close");

        createButton("iteminfo_select", 0.43, 0.9, 0.2, 0.08, "button", () => {
            loadScene("itemscene");
        }, { power: false, aText: { text: "Select from inventory", size: 32, color: "black" } });
        createButtonHover("iteminfo_select");

        createGroup("shopItems", ["iteminfo_amount", "iteminfo_items", "iteminfo_costs", "iteminfo_close", "iteminfo_select",
            "iteminfo_close:text", "iteminfo_select:text"
        ]);

        for (let i = 0; i < 8; i++) {
            createImage("item_" + i + "_img", 0.14, 0.205 + (0.1 * i), 0, 0, "gear", {
                sizeOffset: [64, 64], offset: [0, -32], power: false
            });

            createText("item_" + i + "_amount", 0.12, 0.205 + (0.1 * i), "0", {
                align: "right", size: 24, color: "white", power: false
            });

            createText("item_" + i + "_costs", 0.52, 0.205 + (0.1 * i), "0", {
                align: "left", size: 24, color: "yellow", power: false
            });

            createButton("item_" + i + "_button", 0.205, 0.165 + (0.1 * i), 0.3, 0.08, "button", (c) => {
                shop_clickItemButton(objects[c]);
            }, { power: false, aText: { text: " ", size: 32, color: "black" } });
            objects["item_" + i + "_button"].offer = "";
            objects["item_" + i + "_button"].amount = 255;
            objects["item_" + i + "_button"].sellID = 0;

            objects["item_" + i + "_img"].i = i;
            objects["item_" + i + "_amount"].i = i;
            objects["item_" + i + "_costs"].i = i;
            objects["item_" + i + "_button"].i = i;

            groups["shopItems"].addChild("item_" + i + "_img");
            groups["shopItems"].addChild("item_" + i + "_amount");
            groups["shopItems"].addChild("item_" + i + "_costs");
            groups["shopItems"].addChild("item_" + i + "_button");
            groups["shopItems"].addChild("item_" + i + "_button:text");
        }

        // text
        createSmartText("shoptalk_text", 0.05, 0.55, "", {
            align: "left", size: 32, color: "black", autoLinebreak: 60
        });

        createButton("shoptalk_btn1", 0.1, 0.85, 0.15, 0.075, "button", (c) => {
            shop_textButton(objects[c].t, objects[c].a);
        }, { power: false, offset: [0, 0], aText: { text: "...", size: 24, color: "black" } });
        createButtonHover("shoptalk_btn1");

        createButton("shoptalk_btn2", 0.35, 0.85, 0.15, 0.075, "button", (c) => {
            shop_textButton(objects[c].t, objects[c].a);
        }, { power: false, offset: [0, 0], aText: { text: "...", size: 24, color: "black" } });
        createButtonHover("shoptalk_btn2");

        objects["shoptalk_btn1"].t = 0;
        objects["shoptalk_btn1"].a = 0;
        objects["shoptalk_btn2"].t = 0;
        objects["shoptalk_btn2"].a = 0;

        createGroup("shoptalk", ["shoptalk_text", "shoptalk_btn1", "shoptalk_btn2"]);

        // start
        shop_setButtons();
        fadeIn(1000 / 3, true);

        if (wggj.canvas.previousScene == "itemscene") {
            shop_reenterFromItemScene();
        }
    },
    (tick) => {
        // Loop
        objects["wrenchDisplay"].text = formatNumber(game.wrenches) + "i{wrench}";

        objects["shopkeeper"].aniTime += tick;
        objects["shopkeeper"].snip[0] = 32 * (Math.floor(objects["shopkeeper"].aniTime / 0.5) % 2);

        objects["clvText"].text = "Customer Level: " + shop.clv + " (" + shop.clp + "/" + (shop.clv * 100) + ")";
    }
);



scenes.shop_OLD = () => {
    let bottomRects = [];
    let navigationButtons = [];
    let shopTextControls = [];
    let shopText = [];

    let itemsBackground = [];
    let itemsButtons = [];
    let itemsImages = [];
    let itemsOwnAmount = [];
    let itemsCosts = [];

    let mode = "buy";

    function postShop(text) {
        let maxLength = 48;
        let tempText = "";
        let superTempText = "";

        for (i = 0; i < text.length; i++) {
            superTempText = superTempText + text[i];
            if (text[i] == " ") {
                tempText = tempText + superTempText;
                superTempText = "";
            }
            if (superTempText.length + tempText.length > maxLength) {
                if (tempText == "") {
                    tempText = tempText + superTempText;
                    superTempText = "";
                }
                else {
                    shopText.push(tempText);
                    tempText = "";
                }
            }
        }
        shopText.push(tempText + superTempText);
    }

    bottomRects.push(controls.rect({
        anchor: [0.0, 0.48], sizeAnchor: [1, 0.52],
        fill: colors.buttontop, alpha: 1,
    }));
    bottomRects.push(controls.rect({
        anchor: [0.02, 0.5], sizeAnchor: [0.96, 0.48],
        fill: colors.buttonbottom, alpha: 1,
    }));
    bottomRects.push(controls.rect({
        anchor: [0.63, 0.48], sizeAnchor: [0.03, 0.52],
        fill: colors.buttontop, alpha: 1,
    }));
    let shopPics = [
        // BACKGROUND
        controls.image({
            anchor: [0, 0], sizeAnchor: [1, 0.48],
            source: "shopbg", alpha: 1
        }),
        // CHARACTER
        controls.image({
            anchor: [0.5, 0.25], sizeOffset: [128, 128], offset: [-64, 0],
            source: "bleu", alpha: 1, snip: [0, 0, 32, 32]
        }),
        // TABLE
        controls.image({
            anchor: [0, 0], sizeAnchor: [1, 0.48],
            source: "shoptable", alpha: 1
        })
    ]
    let shopPicTime = 0;

    navigationButtons.push(controls.button({
        anchor: [0.66, 0.525], sizeAnchor: [0.32, 0.075],
        fillTop: "#ffc069",
        alpha: 1,
        onClick(args) {
            if (this.alpha == 1) {
                playSound("buttonClickSound");
                mode = "buy";
                hideItems();
                showItems();
            }
        },
        text: "Buy",
    }));
    navigationButtons.push(controls.button({
        anchor: [0.66, 0.625], sizeAnchor: [0.32, 0.075],
        fillTop: "#ffc069",
        alpha: 1,
        onClick(args) {
            if (this.alpha == 1) {
                playSound("buttonClickSound");
                mode = "sell";
                hideItems();
                showItems();
            }
        },
        text: "Sell",
    }));
    navigationButtons.push(controls.button({
        anchor: [0.66, 0.725], sizeAnchor: [0.32, 0.075],
        fillTop: "#ffc069",
        alpha: 1,
        onClick(args) {
            if (this.alpha == 1) {
                playSound("buttonClickSound");
                continueTalking();
            }
        },
        text: "Talk",
    }));
    navigationButtons.push(controls.button({
        anchor: [0.66, 0.825], sizeAnchor: [0.32, 0.075],
        fillTop: "#ffc069",
        alpha: 1,
        onClick(args) {
            if (this.alpha == 1) {
                playSound("buttonClickSound");
                shop.saveShop();
                saveGame();
                fadeOut(1000 / 3, true, () => setScene(scenes.game()));
            }
        },
        text: "Exit",
    }));

    function continueTalking() {
        if (shop.dialogue.length == 0) return false;
        if (shopDialogueProgress >= shop.dialogue.length) {
            shopDialogueProgress = 0;
        }
        let txt = shop.dialogue[shopDialogueProgress];
        if (typeof (txt) == "object") txt = txt[0];
        postShop(txt);
        shopDialogueProgress += 1;
    }

    let wrenchDisplay = controls.label({
        anchor: [0.82, 0.925],
        align: "center", fontSize: 32, fill: "black",
        text: "0", alpha: 1,
    });

    for (i = 0; i < 8; i++) {
        shopTextControls.push(controls.label({
            anchor: [0.05, 0.55], offset: [0, i * 40],
            align: "left", fontSize: 32, fill: "black",
            text: "", alpha: 1,
        }));
    }

    let shopTextButton1 = controls.button({
        anchor: [0.1, 0.55], sizeAnchor: [0.15, 0.075], offset: [0, 300],
        fillTop: "#ffc069",
        alpha: 1,
        onClick(args) {
            if (this.alpha == 1) shopTextButton(this.t, this.a);
        },
        text: "...",
    });
    let shopTextButton2 = controls.button({
        anchor: [0.35, 0.55], sizeAnchor: [0.15, 0.075], offset: [0, 300],
        fillTop: "#ffc069",
        alpha: 1,
        onClick(args) {
            if (this.alpha == 1) shopTextButton(this.t, this.a);
        },
        text: "...",
    });

    let clvText = controls.label({
        anchor: [0.5, 0.45],
        align: "center", fontSize: 32, fill: "white",
        text: "0", alpha: 1,
    });

    let typeText = controls.label({
        anchor: [0.82, 0.5],
        align: "center", fontSize: 32, fill: "white",
        text: "", alpha: 1,
    });

    let pawnIcon = controls.image({
        anchor: [0.645, 0.48], offset: [-16, 16],
        source: "pawn", alpha: 0,
    });

    function shopTextButton(t, a) {
        playSound("buttonClickSound");
        shop.clp += a;
        if (shop.clp < 0) shop.clp = 0;
        shop.clvUp();
        postShop(t);
        continueTalking();
    }

    function showItems() {
        let iback = 0;
        for (bg in itemsBackground) {
            itemsBackground[bg].alpha = 1;
        }
        if (mode == "buy") {
            for (i in itemsButtons) {
                if (shop.offers[i] == undefined) continue;
                let clvreq = shop.offers[i].clv == undefined ? true : shop.clv >= shop.offers[i].clv;

                if (!clvreq) {
                    itemsImages[i].source = "gear";
                    itemsButtons[i].text = "Locked (LVL " + shop.clv + "/" + shop.offers[i].clv + ")";
                    showButtons(i);
                }
                else if (itemsButtons[i].offer != "") {
                    itemsImages[i].source = "items/" + items[itemsButtons[i].offer]().source;
                    // v how many of it YOU have, not the shop
                    itemsOwnAmount[i].text = game.inventory[itemsButtons[i].offer] != undefined ? game.inventory[itemsButtons[i].offer] : "0";
                    itemsCosts[i].text = shop.getPrice(i) + "W";

                    if (itemsButtons[i].amount < 1000) itemsButtons[i].text = items[shop.offers[i].item]().name + " x" + itemsButtons[i].amount;
                    else itemsButtons[i].text = items[shop.offers[i].item]().name;

                    showButtons(i);
                }
            }
        }
        if (mode == "sell") {
            let item, am;
            for (ibt = 0; ibt < itemsButtons.length; ibt++) {
                item = Object.keys(game.inventory)[ibt + iback];
                am = game.inventory[item];

                if (item != undefined) {
                    if (items[item]().story) {
                        iback += 1;
                        ibt -= 1;
                        continue;
                    }
                    itemsImages[ibt].source = "items/" + items[item]().source;
                    itemsOwnAmount[ibt].text = am;
                    itemsCosts[ibt].text = shop.getSellPrice(item) + "W";

                    itemsButtons[ibt].text = items[item]().name + " x" + am;
                    itemsButtons[ibt].si = ibt + iback;

                    showButtons(ibt);
                }
            }
        }
    }

    function hideItems() {
        for (bg in itemsBackground) {
            itemsBackground[bg].alpha = 0;
        }
        for (i in itemsButtons) {
            itemsButtons[i].alpha = 0;
            itemsImages[i].alpha = 0;
            itemsOwnAmount[i].alpha = 0;
            itemsCosts[i].alpha = 0;

            itemsButtons[i].fillTop = "lightgray";
            itemsButtons[i].fillBottom = "darkgray";
        }
    }

    function showButtons(i) {
        itemsButtons[i].fillTop = colors.buttontop;
        itemsButtons[i].fillBottom = colors.buttonbottom;
        itemsButtons[i].pressedTop = colors.buttontoppressed;
        itemsButtons[i].pressedBottom = colors.buttonbottompressed;

        if (itemsImages[i].source != "gear") itemsImages[i].alpha = 1;
        else itemsImages[i].alpha = 0;

        itemsButtons[i].alpha = 1;
        itemsOwnAmount[i].alpha = 1;
        itemsCosts[i].alpha = 1;
    }

    itemsBackground.push(controls.rect({
        anchor: [0.03, 0.13], sizeAnchor: [0.4, 0.75],
        fill: colors.buttontop, alpha: 0,
    }));
    itemsBackground.push(controls.rect({
        anchor: [0.07, 0.15], sizeAnchor: [0.34, 0.71],
        fill: colors.buttonbottom, alpha: 0,
    }));
    itemsBackground.push(controls.button({
        anchor: [0.03, 0.13], sizeAnchor: [0.04, 0.04],
        text: "X", fontSize: 20,
        alpha: 0,
        onClick(args) {
            hideItems();
        }
    }));

    for (j = 0; j < 8; j++) {
        itemsImages.push(controls.image({
            anchor: [0.09, 0.205 + (0.1 * j)], sizeOffset: [64, 64], offset: [0, -32],
            source: "gear",
            alpha: 0
        }));

        itemsOwnAmount.push(controls.label({
            anchor: [0.07, 0.205 + (0.1 * j)],
            align: "right", fontSize: 24, fill: "black",
            text: "0", alpha: 0,
        }));

        itemsCosts.push(controls.label({
            anchor: [0.32, 0.205 + (0.1 * j)],
            align: "left", fontSize: 24, fill: "yellow",
            text: "0", alpha: 0,
        }));

        itemsButtons.push(controls.button({
            anchor: [0.155, 0.165 + (0.1 * j)], sizeAnchor: [0.15, 0.08],
            text: " ",
            idx: j,
            offer: "",
            amount: 999999999,
            fillTop: "lightgray", fillBottom: "gray",
            pressedTop: "darkgray", pressedBottom: "gray",
            alpha: 0,
            onClick(args) {
                if (this.alpha == 1) {
                    if (mode == "buy") {
                        if (this.fillTop == "lightgray" || this.offer == "") {
                            playSound("no");
                        }
                        else {
                            let item = items[this.offer]();
                            let clvreq = shop.offers[this.idx].clv == undefined ? true : shop.clv >= shop.offers[this.idx].clv;

                            if (game.wrenches > shop.getPrice(this.idx) && this.amount > 0 && clvreq) {
                                addWrenches(shop.getPrice(this.idx) * -1);
                                addItem(this.offer, 1);
                                game.stats.itemsBought++;

                                shop.increaseCLP(this.offer);
                                this.amount -= 1;
                                shop.offers[this.idx].amount -= 1;
                                if (this.amount < 1) {
                                    shop.offers[this.idx].oos = true; // out of stock
                                    this.offer = "";
                                }
                            }
                            //setButtons();
                            hideItems();
                            showItems();
                        }
                    }
                    if (mode == "sell") {
                        let item = Object.keys(game.inventory)[this.si];
                        if (shop.limitedBuy != false && items[item]().type != shop.limitedBuy && shop.pawnShop != true) {
                            playSound("no");
                            return false;
                        }
                        addWrenches(shop.getSellPrice(item));
                        game.stats.itemsSold++;

                        shop.increaseCLP(item);
                        removeItem(item, 1);
                        setButtons();

                        // we're evil :)
                        let de = -1;

                        for (i in shop.offers) {
                            if (shop.offers[i].item == item) de = i;
                        }
                        if (de != -1) {
                            shop.offers[de].amount += 1;
                            shop.offers[de].clv = Math.max(shop.offers[de].clv, shop.clv);
                        }
                        else {
                            // does not exist yet
                            shop.offers.push({ item: item, amount: 1, clv: shop.clv });
                        }
                        setButtons();

                        //if (game.inventory[item] < 1) {
                        hideItems();
                        showItems();

                    }
                }
            }
        }));
    }

    function setButtons() {
        for (i in shop.offers) {
            if (itemsButtons[i] != undefined && !shop.offers[i].oos) {
                itemsButtons[i].offer = shop.offers[i].item;
                if (shop.offers[i].amount != undefined) itemsButtons[i].amount = shop.offers[i].amount;
            }
        }
    }
    setButtons();

    fadeIn(1000 / 3, true);

    return {
        // Pre-render function
        preRender(ctx, delta) {
            wrenchDisplay.text = formatNumber(game.wrenches) + "W";

            // Render talk texts
            for (st in shopTextControls) {
                shopTextControls[7 - st].text = shopText[shopText.length - st] != undefined ? shopText[shopText.length - st] : "";
            }

            if (shop.limitedBuy != false && typeText.text == "") {
                typeText.text = {
                    none: "(Doesn't buy your stuff)",
                    flower: "Flowers",
                    potion: "Potions",
                    armor: "Clothes",
                    electronic: "5 Watt devices"
                }[shop.limitedBuy]
            }

            if (shop.pawnShop == true) {
                pawnIcon.alpha = 1;
                navigationButtons[0].alpha = 0;
            }

            // Buttons
            let bc = shop.dialogue[shopDialogueProgress - 1];
            if (typeof (bc) == "object") {
                shopTextButton1.alpha = 1;
                shopTextButton1.text = bc[1];
                shopTextButton1.a = bc[2].clp;
                shopTextButton1.t = bc[2].text;
                if (shopText[shopDialogueProgress][3] != undefined) {
                    shopTextButton2.alpha = 1;
                    shopTextButton2.text = bc[3];
                    shopTextButton2.a = bc[4].clp;
                    shopTextButton2.t = bc[4].text;
                }
                else {
                    shopTextButton2.alpha = 0;
                }
                navigationButtons[2].alpha = 0;
            }
            else {
                shopTextButton1.alpha = 0;
                shopTextButton2.alpha = 0;
                navigationButtons[2].alpha = 1;
            }

            shopPicTime += delta;
            shopPics[1].snip[0] = 32 * (Math.floor(shopPicTime / 500) % 2);

            clvText.text = "Customer Level: " + shop.clv + " (" + shop.clp + "/" + (shop.clv * 100) + ")";
        },
        // Controls
        controls: [
            ...bottomRects, ...navigationButtons, ...shopPics, wrenchDisplay, ...shopTextControls, clvText, typeText, pawnIcon,
            ...itemsBackground, ...itemsButtons, ...itemsImages, ...itemsOwnAmount, ...itemsCosts,
            shopTextButton1, shopTextButton2
        ],
        name: "shop"
    }
}