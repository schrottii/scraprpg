function createQuestUI(index, baseY) {
    createButton("quest_" + index + "_bg", 0.14, baseY, 0.72, 0.19, colors.bottomcolor, (c) => {
        if (objects[c].q != undefined && isQuestComplete(objects[c].q) && quests[objects[c].q].instaclaim && !isQuestClaimed(objects[c].q)) {
            claimQuest(objects[c].q);
            updateOwnedQuests();
        }
    });
    createImage("quest_" + index + "_icon", 0.12, baseY + 0.1, 0, 0, "items/scroll",
        { centered: true, quadratic: true, sizeOffset: [128, 128], offset: [0, -64] });

    createText("quest_" + index + "_header", 0.22, baseY + 0.02, "Quest name", { color: "black", align: "left", size: 40 });
    createSmartText("quest_" + index + "_desc", 0.24, baseY + 0.07, "Quest desc", { color: "black", align: "left", size: 24, autoLinebreak: 90, maxW: 0.6 });
    //createText("quest_" + index + "_progtext", 0.22, baseY + 0.16, "Quest prog", { color: "black", align: "left", size: 24 });

    createText("quest_" + index + "_ID", 0.85, baseY + 0.02, "#", { color: "black", align: "right", size: 32 });
    createText("quest_" + index + "_time", 0.85, baseY + 0.12, "-", { color: "black", align: "right", size: 32 });

    // progress bar
    createBar("quest_" + index + "_prog", 0.22, baseY + 0.16, 0.4, 0.03, [
        colors.buttonbottom, colors.buttontop, "green", "lime"
    ]);

    let els = ["_bg", "_icon", "_header", "_desc", "_ID", "_time", "_prog:bg", "_prog:empty", "_prog:fill", "_prog:loss", "_prog:text"];
    for (let el of els) {
        objects["quests_scrollcontainer"].addChild("quest_" + index + el);
        objects["quest_" + index + el].power = false;
    }
}

function updateQuestUI(index, questname) {
    //let questname = Object.keys(quests)[index];

    let els = ["_bg", "_icon", "_header", "_desc", "_ID", "_time", "_prog:bg", "_prog:empty", "_prog:fill", "_prog:loss", "_prog:text"];
    for (let el of els) {
        objects["quest_" + index + el].power = false;
    }

    if (questname == undefined) return;
    if (quests[questname] != undefined && game.quests[questname] != undefined) {
        let quest = quests[questname];

        // skip claimed quests
        /*
        if (isQuestClaimed(questname)) {
            return;
        }
            */

        // update texts
        objects["quest_" + index + "_header"].text = quest.name;
        objects["quest_" + index + "_desc"].text = quest.description;

        // progress bar and text
        let progresspct = getQuestProgress(questname);
        let progresstxt = "";

        if (!isQuestComplete(questname)) progresstxt = game.quests[questname][0] + "/" + quest.goal[2] + " (" + (progresspct * 100).toFixed(0) + "%)";
        else if (!isQuestClaimed(questname)) {
            if (quest.instaclaim) progresstxt = "Complete. Click to claim" + (quests.items != undefined ? Object.keys(quest.items.length) + " items" : "");
            else progresstxt = "Complete. Go back to the NPC to claim";
        }
        else progresstxt = "* Claimed *";

        updateBar("quest_" + index + "_prog", progresspct, progresstxt, true);

        let qindex = 0;
        for (let q in quests) {
            qindex++;
            if (q == questname) break;
        }
        objects["quest_" + index + "_ID"].text = "Nr. " + (qindex + 1);
        objects["quest_" + index + "_time"].text = isQuestClaimed(questname) ? getTime(calcQuestDuration(questname)) : "";

        objects["quest_" + index + "_icon"].image = quest.source != undefined ? quest.source : "items/scroll";
        objects["quest_" + index + "_icon"].snip = quest.snip != undefined ? quest.snip : false;

        objects["quest_" + index + "_bg"].q = questname;
        if (isQuestComplete(questname)) {
            objects["quest_" + index + "_bg"].color = colors.buttonbottomgreen;
        }
        else {
            objects["quest_" + index + "_bg"].color = colors.bottomcolor;
        }

        // yup we good!
        for (let el of els) {
            objects["quest_" + index + el].power = true;
        }
    }
}

function updateOwnedQuests() {
    let q = 0;
    for (let qq in game.quests) {
        if (isQuestClaimed(qq)) continue;
        updateQuestUI(q, qq);
        q++;
    }
    // claimed quests put at the end
    for (let qq in game.quests) {
        if (!isQuestClaimed(qq)) continue;
        updateQuestUI(q, qq);
        q++;
    }
}

scenes["questscene"] = new Scene(
    () => {
        // Init
        // Background
        createSquare("bg", 0, 0, 1, 1, colors.bottomcolor);
        createSquare("bg2", 0.01, 0.01, 0.98, 0.98, colors.topcolor);

        createText("top_text", 0.1, 0.065, "Quests",
            { size: 32, color: "black", align: "center" });
        createButton("top_leave_btn", 0.89, 0.01, 0.1, 0.1, "button", () => {
            playSound("buttonClickSound");
            fadeOut(1000 / 3, true, () => loadScene("inventory"));
        }, { aText: { textBaseline: "alphabetic", text: "X", size: 48, color: "black" } });
        createButtonHover("top_leave_btn");
        createSquare("top_rect", 0.01, 0.1, 0.98, 0.01, colors.bottomcolor);

        createContainer("quests_scrollcontainer", 0.02, 0.1, 0.96, 0.9,
            { YScroll: true, YScrollMod: 3, YLimit: [0.0001, 0], YScrollStep: 0.1 * wggj.canvas.h }, []);
        objects["quests_scrollcontainer"].children = [];

        let howManyQuests = Object.keys(quests).length - 1;
        for (let i = 0; i < howManyQuests; i++) {
            createQuestUI(i, 0.15 + 0.2 * i);
            //updateQuestUI(i);
        }

        updateOwnedQuests();

        // start up
        removeNotification("quest");
        fadeIn(1000 / 3, true);
    },
    (tick) => {
    // Loop

    }
);

scenes.questscene_OLD = () => {
    let background = [];
    let pageButtons = [];
    let questButtons = [];
    let questText = [];

    let questPage = 0;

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
        text: "X"
    }));
    background.push(controls.rect({
        anchor: [0.01, 0.1], sizeAnchor: [0.98, 0.01],
        alpha: 1,
        fill: colors.bottomcolor
    }));
    background.push(controls.label({
        anchor: [0.105, 0.06],
        text: "Quests",
        align: "center", fontSize: 36, fill: "black",
        alpha: 1,
    }));
    background.push(controls.label({ // 5
        anchor: [0.305, 0.06],
        text: "",
        align: "center", fontSize: 36, fill: "black",
        alpha: 1,
    }));

    // Page Buttons
    pageButtons.push(controls.button({
        anchor: [0, 0.9], sizeAnchor: [0.05, 0.1], fontSize: 60,
        alpha: 1,
        onClick(args) {
            if (this.alpha == 1) {
                playSound("buttonClickSound");
                if (questPage > 0) {
                    questPage--;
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
                if (questPage + 1 < Object.keys(game.quests).length / 5) {
                    questPage++;
                }
            }
        },
        text: "->",
        fill: "white"
    }));

    // Generate our lovely buttons
    for (let a = 0; a < 5; a++) {
        questButtons.push(controls.button({
            anchor: [0.1, 0.125 + (a * 0.16)], sizeAnchor: [0.8, 0.15],
            text: "", q: undefined,
            onClick(args) {
                // insta claim
                if (isQuestComplete(this.q) && this.q != undefined && quests[this.q].instaclaim && !isQuestClaimed(this.q)) {
                    claimQuest(this.q);
                }
            }
        }))

        questText.push(controls.label({
            anchor: [0.12, 0.15 + (a * 0.16)],
            align: "left", fontSize: 48, fill: "black",
            text: "", // name
            alpha: 1,
        }));
        questText.push(controls.label({
            anchor: [0.12, 0.2 + (a * 0.16)],
            align: "left", fontSize: 32, fill: "black",
            text: "", // description
            alpha: 1,
        }));
        questText.push(controls.label({
            anchor: [0.12, 0.25 + (a * 0.16)],
            align: "left", fontSize: 32, fill: "black",
            text: "", // progress
            alpha: 1,
        }));

        questText.push(controls.label({
            anchor: [0.875, 0.15 + (a * 0.16)],
            align: "right", fontSize: 32, fill: "black",
            text: "", // ID
            alpha: 1,
        }));
        questText.push(controls.label({
            anchor: [0.875, 0.25 + (a * 0.16)],
            align: "right", fontSize: 32, fill: "black",
            text: "", // time
            alpha: 1,
        }));

        questText.push(controls.image({
            anchor: [0.05, 0.15 + (a * 0.16)], offset: [0, 32],
            sizeOffset: [64, 64],
            source: "items/scroll", alpha: 0
        }));
    }

    removeNotification("quest");
    fadeIn(1000 / 3, true);

    return {
        // Pre-render function
        preRender(ctx, delta) {
            let jj = 0;
            let k = 0;
            let quest;

            for (let q = 0; q < 5; q++) {
                k = q * 6; // things per button

                questText[0 + k].text = "";
                questText[1 + k].text = "";
                questText[2 + k].text = "";

                questText[3 + k].text = "";
                questText[4 + k].text = "";

                questText[5 + k].source = "";
                questText[5 + k].snip = false;
                questText[5 + k].alpha = 0;

                questButtons[q].q = undefined;
                questButtons[q].fillTop = colors.topcolor;
                questButtons[q].fillBottom = colors.bottomcolor;
            }

            for (let qq = 5 * questPage; jj < 5; qq++) {
                let q = Object.keys(quests)[qq]
                if (q == undefined) break;
                if (quests[q] != undefined && game.quests[q] != undefined) {
                    quest = quests[q];
                    quest.id = (jj + 1);

                    // skip claimed quests
                    if (isQuestClaimed(q)) {
                        continue;
                    }

                    // update texts
                    k = 6 * jj;
                    questText[0 + k].text = quest.name;
                    questText[1 + k].text = quest.description;

                    if (!isQuestComplete(q)) questText[2 + k].text = game.quests[q][0] + "/" + quest.goal[2] + " (" + (getQuestProgress(q) * 100).toFixed(0) + "%)";
                    else if (!isQuestClaimed(q)) {
                        if (quest.instaclaim) questText[2 + k].text = "Complete. Click to claim" + (quests.items != undefined ? Object.keys(quest[q].items.length) + " items" : "");
                        else questText[2 + k].text = "Complete. Go back to the NPC to claim";
                    }
                    else questText[2 + k].text = "* Claimed *";

                    questText[3 + k].text = "Nr. " + (quest.id + questPage * 5);
                    questText[4 + k].text = isQuestClaimed(q) ? getTime(calcQuestDuration(q)) : "-";

                    questText[5 + k].source = quest.source != undefined ? quest.source : "items/scroll";
                    questText[5 + k].snip = quest.snip != undefined ? quest.snip : false;
                    questText[5 + k].alpha = 1;

                    questButtons[jj].q = q;
                    if (isQuestComplete(q)) {
                        questButtons[jj].fillTop = colors.buttontopgreen;
                        questButtons[jj].fillBottom = colors.buttonbottomgreen;
                    }
                    else {
                        questButtons[jj].fillTop = colors.buttontop;
                        questButtons[jj].fillBottom = colors.buttonbottom;
                    }

                    jj++;
                }
            }
        },
        // Controls
        controls: [
            ...background, ...pageButtons, ...questButtons, ...questText
        ],
        name: "questscene"
    }
}