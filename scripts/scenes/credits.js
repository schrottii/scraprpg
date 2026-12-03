scenes["credits"] = new Scene(
    () => {
        // Init
        createSquare("bg", 0, 0, 1, 1, "black");

        createButton("top_leave_btn", 0.89, 0.01, 0.1, 0.1, "button", () => {
            playSound("buttonClickSound");
            fadeOut(1000 / 3, true, () => loadScene(wggj.canvas.previousScene));
        }, { aText: { text: "X", size: 48, color: "black" } });

        createGroup("credit_texts", []);
        groups["credit_texts"].children = []; // to avoid speeding up every restart...

        createText("controls", 0.1, 0.2, "SPACE to go back", { size: 20, color: "white", align: "left" });
        createText("controls_2", 0.9, 0.2, "→ to go faster", { size: 20, color: "white", align: "right" });

        createAnimation("controls_hide", "controls", (t, d, a) => { t.alpha -= 0.3 * d }, 4, true);
        createAnimation("controls_hide2", "controls_2", (t, d, a) => { t.alpha -= 0.3 * d }, 4, true);

        // credit texts
        // START HEADERS
        createText("header_1", 0.5, 0.4, "ScrapRPG: Credits", { size: 52, color: "white" });
        createText("header_2", 0.5, 0.8, "ScrapRPG team / Toast Tech Team", { size: 48, color: "white" });
        createText("phase_1", 0.5, 0.85, "Phase 1: 2021 - 2023", { size: 36, color: "white" });
        groups["credit_texts"].addChild("header_1");
        groups["credit_texts"].addChild("header_2");
        groups["credit_texts"].addChild("phase_1");

        // left: Barduzzi
        createText("userheader_barduzzi", 0.2, 1, "Barduzzi", { size: 32, color: "rgb(100, 255, 100)" });
        createSmartText("userleft_barduzzi", 0.19, 1.05,
            "Roles |\nMap Maker\nIdea Planner\nGraphic Designer\n\nStory Writer",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_barduzzi", 0.21, 1.05,
            "| Contributions\nHelp with early maps\nLots of ideas\nEarly tiles, enemies, buttons,\n3D animations, concepts\nRough ideas",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_barduzzi");
        groups["credit_texts"].addChild("userleft_barduzzi");
        groups["credit_texts"].addChild("userright_barduzzi");

        // right: Decastar
        createText("userheader_decastar", 0.8, 1, "Decastar", { size: 32, color: "rgb(255, 100, 100)" });
        createSmartText("userleft_decastar", 0.79, 1.05,
            "Contributions |\nMany early core concepts and visions\nthe things that shaped ScrapRPG\nSome designs, sprites, characters\nConcepts and 20+ pages of story\n6 tracks: Battle Theme, Boss Battle\nTitle Ost, Town",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_decastar", 0.81, 1.05,
            "| Roles\nIdea Planner\n\nGraphic Designer\nStory Writer\nLead Composer",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_decastar");
        groups["credit_texts"].addChild("userleft_decastar");
        groups["credit_texts"].addChild("userright_decastar");

        // left: Citrine
        createText("userheader_citrine", 0.2, 1.5, "Citrine", { size: 32, color: "rgb(255, 100, 100)" });
        createSmartText("userleft_citrine", 0.19, 1.55,
            "Roles |\nGraphic Designer\nIdea Planner\nComposer",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_citrine", 0.21, 1.55,
            "| Contributions\nEarly tiles and more\nFeedback on ideas\n-",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_citrine");
        groups["credit_texts"].addChild("userleft_citrine");
        groups["credit_texts"].addChild("userright_citrine");

        // right: Zedoreku
        createText("userheader_zed", 0.8, 1.5, "Zedoreku", { size: 32, color: "rgb(100, 255, 100)" });
        createSmartText("userleft_zed", 0.79, 1.55,
            "Contributions |\nHouse door and window",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_zed", 0.81, 1.55,
            "| Roles\nGraphic Designer",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_zed");
        groups["credit_texts"].addChild("userleft_zed");
        groups["credit_texts"].addChild("userright_zed");

        // left: TheKingofTrash
        createText("userheader_TheKingofTrash", 0.2, 2, "TheKingofTrash", { size: 32, color: "rgb(100, 255, 100)" });
        createSmartText("userleft_TheKingofTrash", 0.19, 2.05,
            "Roles |\nGraphic Designer\nIdea Planner",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_TheKingofTrash", 0.21, 2.05,
            "| Contributions\nAll status effects, elements & some enemies\nHelp with RPG elements",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_TheKingofTrash");
        groups["credit_texts"].addChild("userleft_TheKingofTrash");
        groups["credit_texts"].addChild("userright_TheKingofTrash");

        // right: elmenda452
        createText("userheader_elmenda452", 0.8, 2, "elmenda452", { size: 32, color: "rgb(100, 100, 255)" });
        createSmartText("userleft_elmenda452", 0.79, 2.05,
            "Contributions |\neveryone's favorite",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_elmenda452", 0.81, 2.05,
            "| Roles\nMotivator",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_elmenda452");
        groups["credit_texts"].addChild("userleft_elmenda452");
        groups["credit_texts"].addChild("userright_elmenda452");

        // left: KGod
        createText("userheader_KGod", 0.2, 2.5, "KGod", { size: 32, color: "rgb(100, 255, 100)" });
        createSmartText("userleft_KGod", 0.19, 2.55,
            "Roles |\nGame Tester",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_KGod", 0.21, 2.55,
            "| Contributions\nVery early testing and feedback",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_KGod");
        groups["credit_texts"].addChild("userleft_KGod");
        groups["credit_texts"].addChild("userright_KGod");

        // right: DaGame
        createText("userheader_DaGame", 0.8, 2.5, "DaGame", { size: 32, color: "rgb(100, 100, 255)" });
        createSmartText("userleft_DaGame", 0.79, 2.55,
            "Contributions |\nDid not test\nToo inactive",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_DaGame", 0.81, 2.55,
            "| Roles\nGame Tester\nMotivator",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_DaGame");
        groups["credit_texts"].addChild("userleft_DaGame");
        groups["credit_texts"].addChild("userright_DaGame");

        // left: ducdat0507
        createText("userheader_ducdat0507", 0.2, 3, "ducdat0507", { size: 32, color: "rgb(100, 255, 100)" });
        createSmartText("userleft_ducdat0507", 0.19, 3.05,
            "Roles |\nProgrammer",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_ducdat0507", 0.21, 3.05,
            "| Contributions\ncore (new system up to v1.1)\nAsset loading\nJoystick",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_ducdat0507");
        groups["credit_texts"].addChild("userleft_ducdat0507");
        groups["credit_texts"].addChild("userright_ducdat0507");

        // right: ziemniakbiznesu
        createText("userheader_ziem", 0.8, 3, "ziemniakbiznesu", { size: 32, color: "rgb(255, 100, 100)" });
        createSmartText("userleft_ziem", 0.79, 3.05,
            "Contributions |\nNothing that was kept",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_ziem", 0.81, 3.05,
            "| Roles\nProgrammer",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_ziem");
        groups["credit_texts"].addChild("userleft_ziem");
        groups["credit_texts"].addChild("userright_ziem");

        // Schrottii
        createText("userheader_schrottii", 0.5, 3.5, "Schrottii", { size: 32, color: "rgb(255, 100, 232)" });
        createSmartText("userleft_schrottii", 0.49, 3.55,
            "Roles |\nLead Idea Planner\nLead Game Tester\nMain Developer\n\n\n",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_schrottii", 0.51, 3.55,
            "| Contributions\nMany ideas and turning them into reality\nTesting while deving\n95% - 99% of phase 1's code\nincluding most scenes, overworld, fights\nand since phase 1.5 the internal map maker (fully)\n+ particle system, save system & more",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_schrottii");
        groups["credit_texts"].addChild("userleft_schrottii");
        groups["credit_texts"].addChild("userright_schrottii");



        // Phase 2 - 3
        createText("header_3", 0.5, 4, "Solo/indie development", { size: 48, color: "white" });
        createText("phase_2", 0.5, 4.05, "Phases 2, 3, post-release: 2024 - Now", { size: 36, color: "white" });
        groups["credit_texts"].addChild("header_3");
        groups["credit_texts"].addChild("phase_2");

        // Schrottii
        createText("userheader_schrottii2", 0.5, 4.3, "Schrottii", { size: 32, color: "rgb(255, 100, 232)" });
        createSmartText("userleft_schrottii2", 0.49, 4.35,
            "Roles |\nMain Developer\n\n\n\nMap Maker\nAdding Content\n\nComposer",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_schrottii2", 0.51, 4.35,
            "| Contributions\nPlenty of minor improvements, polishing and qol\n(procrastinating from maps by doing other stuff instead)\ncredits scene, monster book, quest system\nv1.1 framework transition\nMost maps\n>100 items, >100 magic spells\nenemies, dialogues, tiles, etc."
            + "13 tracks:\nCrewdiss, Desperate Forest, Introer\nLex Alfred, Piasee, Subzero Ooga\nUgliest Tree Alive, Warmonger Walls, theme05",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_schrottii2");
        groups["credit_texts"].addChild("userleft_schrottii2");
        groups["credit_texts"].addChild("userright_schrottii2");

        // left: Meowy
        createText("userheader_Meowy", 0.2, 5, "Meowy", { size: 32, color: "rgb(255, 100, 100)" });
        createSmartText("userleft_Meowy", 0.19, 5.05,
            "Roles |\Map Maker",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_Meowy", 0.21, 5.05,
            "| Contributions\nMythical Plains map",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_Meowy");
        groups["credit_texts"].addChild("userleft_Meowy");
        groups["credit_texts"].addChild("userright_Meowy");

        // right: tomekbet
        createText("userheader_tomekbet", 0.8, 5, "tomekbet", { size: 32, color: "rgb(100, 255, 100)" });
        createSmartText("userleft_tomekbet", 0.79, 5.05,
            "Contributions |\n2 Maps\nv1.1 Motivation & feedback",
            { size: 24, color: "white", align: "right" });
        createSmartText("userright_tomekbet", 0.81, 5.05,
            "| Roles\nMap Maker\nMotivator",
            { size: 24, color: "white", align: "left" });
        groups["credit_texts"].addChild("userheader_tomekbet");
        groups["credit_texts"].addChild("userleft_tomekbet");
        groups["credit_texts"].addChild("userright_tomekbet");



        // final bits
        createText("final_1", 0.5, 5.35,
            "I tried to give everyone proper credits, let me know if something is missing",
            { size: 32, color: "white" });
        createText("final_2", 0.5, 5.4,
            "After >500 hours of my time, it is finally there... I am free...",
            { size: 32, color: "white" });
        createText("final_3", 0.5, 5.5,
            "ScrapRPG",
            { size: 64, color: "yellow" });
        groups["credit_texts"].addChild("final_1");
        groups["credit_texts"].addChild("final_2");
        groups["credit_texts"].addChild("final_3");




        // start up
        playMusic("bgm/credits");

        fadeIn(1000 / 3, true);
    },
    (tick) => {
        // Loop
        groups["credit_texts"].sub("y", 0.03 * tick); // movement speed

        if (currentKeys[" "]) {
            groups["credit_texts"].add("y", 0.3 * tick); // x (-9)

        }
        if (currentKeys["arrowright"]) {
            groups["credit_texts"].sub("y", 0.6 * tick); // x21
        }

        if (objects[groups["credit_texts"].children[groups["credit_texts"].children.length - 1]].y < 0) objects["top_leave_btn"].onClick();
    }
);

scenes.credits_OLD = () => {
    let BG = controls.rect({
        anchor: [0, 0], sizeAnchor: [1, 1],
        fill: "rgb(0, 0, 0)"
    });

    let backButton = controls.button({
        anchor: [0.89, 0.01], sizeAnchor: [0.1, 0.1], fontSize: 60,
        alpha: 1,
        onClick(args) {
            playSound("buttonClickSound");
            leaveCredits();
        },
        text: "X",
        fill: "white"
    });

    function leaveCredits() {
        if (previousScene == "settings") fadeOut(1000 / 3, true, () => setScene(scenes.inventory()));
        if (previousScene == "title") fadeOut(500, false, () => setScene(scenes.title()));
    }



    let creditTexts = [];

    creditTexts.push(controls.label({
        text: "ScrapRPG: Credits",
        anchor: [0.5, 0.4],
        fontSize: 52, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "ScrapRPG team / Toast Tech Team",
        anchor: [0.5, 0.8],
        fontSize: 48, fill: "yellow", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "(2021 - 2023, Phase 1)",
        anchor: [0.5, 0.85],
        fontSize: 36, fill: "yellow", alpha: 1,
    }));



    // Barduzzi (left)
    creditTexts.push(controls.label({
        text: "Barduzzi",
        anchor: [0.2, 1],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Roles |",
        anchor: [0.19, 1.05], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Contributions",
        anchor: [0.21, 1.05], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Map Maker",
        anchor: [0.19, 1.1], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "help with early maps",
        anchor: [0.21, 1.1], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Idea Planner",
        anchor: [0.19, 1.15], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "lots of ideas",
        anchor: [0.21, 1.15], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Graphic Designer",
        anchor: [0.19, 1.2], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "early tiles and enemies,",
        anchor: [0.21, 1.2], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "buttons, 3D animations, concepts",
        anchor: [0.21, 1.225], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Story Writer",
        anchor: [0.19, 1.25], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "rough ideas",
        anchor: [0.21, 1.25], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // Decastar (right)
    creditTexts.push(controls.label({
        text: "Decastar",
        anchor: [0.8, 1],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Contributions |",
        anchor: [0.79, 1.05], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Roles",
        anchor: [0.81, 1.05], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "many early core concepts and visions",
        anchor: [0.79, 1.1], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "the things that shaped ScrapRPG",
        anchor: [0.79, 1.125], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Idea Planner",
        anchor: [0.81, 1.1], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "some designs, sprites, characters",
        anchor: [0.79, 1.15], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Graphic Designer",
        anchor: [0.81, 1.15], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "concepts and 20+ pages of story",
        anchor: [0.79, 1.2], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Story Writer",
        anchor: [0.81, 1.2], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "6 tracks:",
        anchor: [0.79, 1.25], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Battle Theme, Boss Battle*",
        anchor: [0.79, 1.275], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Title OST, Town*",
        anchor: [0.79, 1.3], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Lead Composer",
        anchor: [0.81, 1.25], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // Citrine (left)
    creditTexts.push(controls.label({
        text: "Citrine",
        anchor: [0.2, 1.5],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Roles |",
        anchor: [0.19, 1.55], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Contributions",
        anchor: [0.21, 1.55], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Graphic Designer",
        anchor: [0.19, 1.6], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "early tiles and more",
        anchor: [0.21, 1.6], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Idea Planner",
        anchor: [0.19, 1.65], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "feedback on ideas",
        anchor: [0.21, 1.65], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Composer",
        anchor: [0.19, 1.7], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "-",
        anchor: [0.21, 1.7], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // Zedoreku (right)
    creditTexts.push(controls.label({
        text: "zedoreku",
        anchor: [0.8, 1.5],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Contributions |",
        anchor: [0.79, 1.55], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Roles",
        anchor: [0.81, 1.55], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "house door and window",
        anchor: [0.79, 1.6], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Graphic Designer",
        anchor: [0.81, 1.6], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // TheKingofTrash (left)
    creditTexts.push(controls.label({
        text: "TheKingofTrash",
        anchor: [0.2, 2],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Roles |",
        anchor: [0.19, 2.05], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Contributions",
        anchor: [0.21, 2.05], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Graphic Designer",
        anchor: [0.19, 2.1], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "few enemies, all status effects, elements",
        anchor: [0.21, 2.1], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Idea Planner",
        anchor: [0.19, 2.15], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "help with rpg elements",
        anchor: [0.21, 2.15], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // elmenda452 (right)
    creditTexts.push(controls.label({
        text: "elmenda452",
        anchor: [0.8, 2],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Contributions |",
        anchor: [0.79, 2.05], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Roles",
        anchor: [0.81, 2.05], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "everyone's favorite",
        anchor: [0.79, 2.1], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Motivator",
        anchor: [0.81, 2.1], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // KGod (left)
    creditTexts.push(controls.label({
        text: "KGod",
        anchor: [0.2, 2.5],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Roles |",
        anchor: [0.19, 2.55], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Contributions",
        anchor: [0.21, 2.55], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Game Tester",
        anchor: [0.19, 2.6], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "very early testing and feedback",
        anchor: [0.21, 2.6], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // DaGame (right)
    creditTexts.push(controls.label({
        text: "DaGame",
        anchor: [0.8, 2.5],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Contributions |",
        anchor: [0.79, 2.55], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Roles",
        anchor: [0.81, 2.55], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "didn't test",
        anchor: [0.79, 2.6], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Game Tester",
        anchor: [0.81, 2.6], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "too inactive",
        anchor: [0.79, 2.65], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Motivator",
        anchor: [0.81, 2.65], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // ducdat0507 (left)
    creditTexts.push(controls.label({
        text: "ducdat0507",
        anchor: [0.2, 3],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Roles |",
        anchor: [0.19, 3.05], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Contributions",
        anchor: [0.21, 3.05], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Programmer",
        anchor: [0.19, 3.1], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "core (new system), asset loading",
        anchor: [0.21, 3.1], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // ziemniakbiznesu (right)
    creditTexts.push(controls.label({
        text: "ziemniakbiznesu",
        anchor: [0.8, 3],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Contributions |",
        anchor: [0.79, 3.05], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Roles",
        anchor: [0.81, 3.05], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "nothing that was kept",
        anchor: [0.79, 3.1], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Programmer",
        anchor: [0.81, 3.1], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // Schrottii
    creditTexts.push(controls.label({
        text: "Schrottii",
        anchor: [0.5, 3.5],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Roles |",
        anchor: [0.49, 3.55], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Contributions",
        anchor: [0.51, 3.55], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Lead Idea Planner",
        anchor: [0.49, 3.6], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "many ideas and turning them into reality",
        anchor: [0.51, 3.6], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Lead Game Tester",
        anchor: [0.49, 3.65], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "testing while deving",
        anchor: [0.51, 3.65], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Main Developer",
        anchor: [0.49, 3.7], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "95% - 99% of phase 1's code",
        anchor: [0.51, 3.7], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "including most scenes, overworld, fights",
        anchor: [0.51, 3.725], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "and since phase 1.5 the internal map maker (fully)",
        anchor: [0.51, 3.75], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "+ particle system, save system & more",
        anchor: [0.51, 3.775], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    creditTexts.push(controls.label({
        text: "Solo development",
        anchor: [0.5, 4],
        fontSize: 48, fill: "yellow", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "(2024 - 2025, Phases 2, 3)",
        anchor: [0.5, 4.05],
        fontSize: 36, fill: "yellow", alpha: 1,
    }));



    // Schrottii
    creditTexts.push(controls.label({
        text: "Schrottii",
        anchor: [0.5, 4.2],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Roles |",
        anchor: [0.49, 4.25], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Contributions",
        anchor: [0.51, 4.25], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Developer",
        anchor: [0.49, 4.3], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "plenty of minor improvements, polishing and qol",
        anchor: [0.51, 4.3], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "(procrastinating from maps by doing other stuff instead)",
        anchor: [0.51, 4.325], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "credits scene, monster book, quest system",
        anchor: [0.51, 4.35], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Map Maker",
        anchor: [0.49, 4.4], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "all maps in the game (so far)",
        anchor: [0.51, 4.4], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Adding Content",
        anchor: [0.49, 4.5], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: ">100 items, >100 magic spells",
        anchor: [0.51, 4.5], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "enemies, dialogues, tiles, etc.",
        anchor: [0.51, 4.525], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Composer",
        anchor: [0.49, 4.6], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "13 tracks:",
        anchor: [0.51, 4.6], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Crewdiss, Desperate Forest, Introer",
        anchor: [0.51, 4.625], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Lex Alfred, Piasee*, Subzero Ooga*",
        anchor: [0.51, 4.65], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Ugliest Tree Alive*, Warmonger Walls*, theme05",
        anchor: [0.51, 4.675], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // Meowy (left)
    creditTexts.push(controls.label({
        text: "Meowy",
        anchor: [0.2, 5],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Roles |",
        anchor: [0.19, 5.05], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Contributions",
        anchor: [0.21, 5.05], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Map Maker",
        anchor: [0.19, 5.1], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Mythical Plains map",
        anchor: [0.21, 5.1], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // tomekbet (right)
    creditTexts.push(controls.label({
        text: "tomekbet",
        anchor: [0.8, 5],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "Contributions |",
        anchor: [0.79, 5.05], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "| Roles",
        anchor: [0.81, 5.05], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "2 maps",
        anchor: [0.79, 5.1], align: "right",
        fontSize: 24, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "Map Maker",
        anchor: [0.81, 5.1], align: "left",
        fontSize: 24, fill: "white", alpha: 1,
    }));



    // notes
    creditTexts.push(controls.label({
        text: "songs with * have an intro and loop version",
        anchor: [0.5, 5.3],
        fontSize: 32, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "I tried to give everyone proper credits, let me know if something is missing",
        anchor: [0.5, 5.35],
        fontSize: 32, fill: "white", alpha: 1,
    }));
    creditTexts.push(controls.label({
        text: "After >500 hours of my time, it is finally there... I am free...",
        anchor: [0.5, 5.4],
        fontSize: 32, fill: "white", alpha: 1,
    }));

    creditTexts.push(controls.label({
        text: "ScrapRPG",
        anchor: [0.5, 5.5],
        fontSize: 64, fill: "yellow", alpha: 1,
    }));



    playMusic("bgm/credits");

    fadeIn(1000 / 3, true);

    return {
        // Pre-render function
        preRender(ctx, delta) {
            for (let ct in creditTexts) {
                creditTexts[ct].anchor[1] -= 0.00003 * delta; // move speed
            }

            if (currentKeys[" "]) {
                for (let ct in creditTexts) {
                    creditTexts[ct].anchor[1] += 0.0003 * delta; // - x9
                }
            }
            if (currentKeys["arrowright"]) {
                for (let ct in creditTexts) {
                    creditTexts[ct].anchor[1] -= 0.0006 * delta; // x21
                }
            }

            if (creditTexts[creditTexts.length - 1].anchor[1] < 0) leaveCredits();
        },
        // Controls
        controls: [
            BG, backButton, ...creditTexts
        ],
        name: "credits"
    }
}