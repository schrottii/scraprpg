# ScrapRPG
## v1.0 (2025-08-13)
- Release 



## v1.0.1 (2025-08-14)
-> Maps:
- Bricky Town: expanded to the right side, with a Shop building!
- This first shop sells Very Small Potions, Energy Drinks, and at lvl 2 Small Potions
- Bricky Forest 3 (brfr3): Reduced max. enemies from 30 to 16
- Bricky Forest 3 (brfr3): New enemies can now spawn here
- Removed two stray tiles

-> Enemies:
- Enemies no longer spawn near you (4 tiles in every direction)
- After a fight, enemies near you despawn
- Evil Peter: EVA 20 -> 10, ACC 50 -> 70
- Living Hay: EVA 50 -> 10, ACC 70 -> 60
- Living Hay Map Enemy: moves far less often

-> Difficulty balancing:
- EXP gains: x8/x1/x0.5 -> x1.5/x1/x2
- Wrenches: x4/x1/x0.5 -> x2/x1/x3
- Bricks: x10/x1/x1 -> x2/x1/x3

-> Other:
- After going Game Over, you now get fully healed
- Inventory: Your Wrenches and Bricks are now visible
- Changed .ogg files to .mp3 to avoid iOS issues
- Fixed an issue that caused too high Wrench gains



-> Internal:
- Map Maker: added dialogue script Open Shop
- Made it easier for me to go into testing mode



## v1.0.2 (2025-08-15)
-> New content:
- New Map: Bricky Forest - Mill
- Here you can find Myllermit, who gives a quest
- New Quest: Unhealthy Diet
- The reward is the first story item (you can't use it, but later it will be needed for something)
- Added Inns, where for 10 Bricks you can regenerate your HP and EP fully

-> Maps:
- Bricky Town: The huge building is an Inn
- Bricky Forest 3 (brfr3): added connection to the new map

-> EP:
- Defeating an enemy now gives 1 EP, +1 for every 20 HP they have
- EP are fully regenerated in an Inn
- Level ups regenerate EP too

-> Enemies:
- Enemies no longer spawn on water
- Reduced size of forest map enemies

-> Equipment:
- Equipped items you have 0 remaining of are displayed
- Clicking equipped items (green) always unequips them
- The equipment preview (on the character) can be clicked to unequip too (but has wonky hitboxes)

-> Shops:
- Items that require a higher Customer level are shown as locked (rather than not at all)
- Bricky Town Shop no longer sells limited amount of Small Potions

-> Other:
- Game keeps track of what songs you have heard, for a potential later Jukebox feature
- Inventory: (right side) images can be clicked through and are properly centered
- Fixed possibility of leader (the one visible on map) being someone locked
- Fixed funny space bar crash



## v1.0.3 (2025-08-16)
-> Items:
- Your items: improved rendering and handling of non-usable / story items
- Descriptions of non-usable items can now be seen
- Improved current mode text
- Page buttons disappear when irrelevant (same for magic and equipment)
- Story Items are no longer visible in fights
- Added circles under items too (blue)

-> Fights:
- DEF does something now: flat subtracts that much damage (after other calculations)
- Attacks can no longer deal 0 damage (min. 1)

-> Other:
- Doubled max EP scaling (ie Bleu lvl 10: 4 -> 6)
- Fixed single enemy spell crash



-> Internal (Map Maker):
- Easier access for project members
- Default mode is now move rather than move+place
- Dialogues can be deleted
- NPCs can be deleted
- Tile Picker correctly highlights in the prepicker
- Tile Maker: added Rotate
- Added support for rotated tiles



## v1.0.4 (2025-08-22)
-> New Maps:
- New map: Bricky Forest - brfr4 (by tomekbet)
- 1 quest
- New map: Oxbow Lake (by tomekbet)
- 1 quest, and find someone special here!
- New map: Bricky Forest - brfr5 (by Schrottii)
- first map with higher level enemies
- New map: Mythical Plains (by Meowy)
- 2 quests, largest map

-> Maps:
- Hay Maze: added some grass and trees to the left side
- brfr3: removed stronger enemies, now that they can appear in later maps

-> Other:
- Added the 4 new quests, and 3 new items connected to them
- Added tomekbet and Meowy to credits
- Enemies can no longer move when you can't move
- Fixed medusa bug



-> Internal (Maps):
- Added Creator to the existing maps (11x Schrottii, 2x tomekbet, 1x Meowy)
- Removed 2 typo dialogues

-> Internal (Map Maker):
- Map Info: Added button to set the map's Creator
- NPC Maker: Added condition (same as tiles)
- Dialogue Scripts: added Add Protagonist and Rem Protagonist
- Prepicked tiles are now kept after testing
- When loading a map, you get moved to its bottom right corner if you were far away
- Fixed issues with transparent NPCs and enemies
- Fixed issues when loading from a file (ie wrong ID)
- Fixed map level range issue



## v1.0.5 (2025-08-27)
-> Maps:
- New map: Plain Town
- South of Mythical Forest, relatively small, has Cows
- New map: Plain Town (inside)
- has a Shop, an INN and 3 NPCs
- 16 Maps total
- Mythical Forest: added a new Quest, at the bridge, which now unlocks the bottom path instead
- Mythical Forest: added more OOB deco, and another house

-> Notifications
- Added notifications, which help guide you (they look like a red square)
- They can appear for Quests, Items, Magic and the Monster Book
- Quests: when you get a new Quest or completed one you can directly claim
- Items: getting an item you did not have before
- Magic: getting a spell from a book (no other way to get spells yet)
- Monster Book: having killed an enemy for the first time, or scanning it
- Go into the respective menu to make it disappear

-> Fights:
- Increased size of protagonists and enemies by 50%
- Slide in/out for buttons, actions and inventory now all take 300ms (previously 500ms, except for buttons in)
- Fight log: added [P], [E], [I] depending on if a protagonist or enemy did it, or it's just info
- Fight log: changed start text when a battle starts
- Fight log: removed redundant EXP gain text
- Stats of selected protagonist now disappear when unselecting
- Fixed unavailable attacks briefly showing up when sliding out the actions

-> Other:
- Made paths (sand and stone) smoother



-> Internal:
- Added notifications
- Fights: added support for different grid/pos sizes
- Map Maker: added dialogue script for INN



## v1.0.6 (2025-09-24)
-> Stats:
- Added stats scene (accessible from inventory)
- Here all stats are visible
- Following stats already existed since release: 
- Play time, Wrenches, Bricks, Tiles walked, Times teleported, Total fights, Fights fled, Fights lost, Fights won, Saves, Auto saves, Game opened
- Following stats were added now: 
- Inventory opened, NPCs talked to, Items used, Items dropped, Items bought, Items sold

-> Other:
- Prettier loading bar (water and sand)
- Quests: added pages
- Title: added glow & slight moving animation for the game logo
- Title: brought back flying star particles
- Title: fixed text being misplaced after loading a save
- Title: fixed some stuff being misplaced after going to settings and back



## v1.0.7 (2025-11-06)
-> New Map:
- New map: Bricky Forest - brfr6 (by Schrottii)
- 2 quests: Lost Cards, Lost Cow

-> Items & Collecting:
- Added Chests system, allowing Chests and other containers to be actually opened
- Similar to items on the ground, Chests can only be opened once, and contain one Item each
- Put Items into the previously fake Chests on 3 maps (Castle, Castle, Bricky Town Inside)
- Put Items from the ground into Chests on 3 maps (Split, Bricky Forest 3, Plain Town)
- Added popup when an Item is found on the ground or in a Chest, showing its name, description and amount
- It disappears after 3 seconds, but can be clicked away, which also gets rid of the notification
- New items: Plush, Poker Card, Ace Card

-> Daytime effects:
- Changed color palette, to be more realistic and easier on the eyes
- Fixed color jumping bug



-> Internal:
- New quest type: find items (findItem), triggered by items on ground and chests only
- Tile info mode: added button to add chest, remove item button now also removes chest
- Tile info mode: item on tile can show the tile's chest item, and specifies if it's on the ground or in a chest



## v1.1 (?)
indev name: v1.0.8

### PUBLIC WGGJ
-> WGGJ:
- Converted the entire game from its "new system" graphics to my WGGJ framework!
- They function similarly, but working with WGGJ is more comfortable and allows for adding more new stuff
- WGGJ v1.9 is co-developed alongside this update (symbiosis)
- Major structural & code back-end changes
- Most scenes have been replicated 1:1, but some have already received changes and improvements, see below:

-> WGGJ: Title & Pretitle:
- Updated copyright to 2026 and added Balnoom name
- For indev, added skip button
- Made stars more intense

-> WGGJ: Overworld:
- Dialogues now support multiple lines

-> WGGJ: Inventory:
- No changes so far

-> WGGJ: Formation:
- Grid is now shown differently if that setting is turned off
- Changed display of the row stats
- Macro Configuration now shows one rectangle for every option (selected in red)

-> WGGJ: Settings:
- Changed layout (less space for category buttons, cleaner design)
- Descriptions are now to the right of their Setting, instead of having to click it first
- Added smooth animations for category buttons
- Added animation for Save changes button

-> WGGJ: Credits:
- The two hotkeys are now shown at the top (and fade out)
- Colored people's names (red, green, blue, pink)
- Added joystick credit for ducdat
- Added motivator role/credit for tomekbet

-> WGGJ: Stats:
- Moved the two columns further apart
- Every second line now has a different color
- Added slight backgrounds behind lines

-> WGGJ: Save Manager:
- Moved current mode text to the top
- Moved export and import to the bottom (for consistency, they are modes)

-> WGGJ: Equipment:
- Added 6 equipment type buttons around the player
- Click one to filter for that equipment type
- They have a blinking animation when empty
- List only has 2 rows now (down from 3) but is longer and scrollable
- Moved stat overview and immunities to the left
- Combined "Total [stat] changed" into the stat overview
- Removed the piece texts ("Head: none" etc.)

-> WGGJ: Quests:
- Changed design of Quests
- Descriptions can now have multiple lines
- Completed Quests are no longer hidden, but instead moved to the bottom
- Replaced pages with scrolling

-> WGGJ: Status:
- No changes so far

-> WGGJ: Items:
- Redesigned item list (similar to equipment), 3 rows
- Replaced pages with scrolling
- Selected item info is now on the left, with proper space
- Removed mode selection, as there is now space to have them as buttons

-> WGGJ: Magic:
- Reworked UI, it is no longer a clone of the Items scene
- It makes it much easier to see and understand the different spells and how they work
- 10 different magic trees are on the right, 1 for misc. and 1 for every element, scrollable
- Since every element has 3 different sizes with 4 different targes, this makes it easy to overview them
- Opacity is low if nobody has this spell, medium if a different character has it, completely visible if it's the current character
- Clicking a spell shows the info on the left, and it can be used if not battle-only
- Added animation when clicking a spell
- Character EP are shown in the bottom left

-> WGGJ: Shop:
- Changed item background design and made it wider
- Added texts explaining the item numbers (i.e. amount owned, item name, costs)
- Added button to open items scene and pick an item to sell from there
- Yes/no buttons now disappear when clicking Buy or Sell
- Renamed Exit button to Leave
- Added open and close animations for items, their background, and buttons



### PUBLIC
-> Enemy behavior: 
- Added ability for certain enemies to swim
- NPCs and enemies can now walk half a step in worldmode
- Improved enemy spawning

-> Other:
- New button design
- New overworld action buttons design
- Improved design of the file loading menu (save manager)

-> Bug fixes:
- Fixed wrong character names in title screen
- Improved player/npc/enemy Y relative to the tiles
- brfr6: Fixed a chest issue
- Tried to fix randomly not being able to move sometimes



### PRIVATE WGGJ
-> Map Maker (pre-WGGJ):
- Repositioned buttons in the bottom left, moved info from bottom right to the bottom left
- The button for map info now shows "MAP" instead of "(i)" (to avoid confusion with "info")
- Updated images for toggle UI and show collisions buttons
- Improved code of toggle UI button and added elements that were not toggled before
- Recently used tiles no longer appear as gears at the start
- Fixed accidental tile placing after closing certain menus (tile maker, load map)
- Tile Info: added GO button to directly move to the selected tile
- Tile Info: selected tile is now highlighted

-> WGGJ: Map Maker:
- State/settings are now SAVED (entire mapmaker, dialoguemaker, etc. vars), so things like mode stay the same
- Moved info text (with coords, tile to place, etc.) onto the left side
- Zoom shows zoom level
- Undo/redo show how many actions can be undone/redone
- Optimized rendering of animation previews
- Improved undo/redo, duplicates are no longer saved
- Added visible NPC paths (if path movement type)
- Replaced ani:off button with shortcut to Settings (Map Maker category)

-> WGGJ: Maker Info 3.0:
- Globalism: can be inserted into any scene
- Improved design
- Image previews where applicable (with snip)
- Can now be dragged (X axis)
- Changed order of categories, all are visible now
- Added scrolling (gets saved)
- Added close button
- Added P0 button to get back to the top
- Dynamic generation of items

-> WGGJ: Tile Info:
- Globalism
- Improved design, moved to the right side (so you can still see things)
- Changed button order and texts
- Added buttons to switch between layers on the same position
- The info part (sprite, ani, etc.) is re-used in Tile Picker

-> WGGJ: Tile Picker:
- Turned into separate scene
- Added shortcut to open a tile in Tile Maker

-> WGGJ: Map Info:
- Turned into separate scene, acted as foundation for other MM scenes and design
- Usage of buttons is described with icons (pencil = write text, redo = cycle, paste = uses Maker Info)
- Displays current spawns and packs, along with spawn chance and amount of tiles in pack
- Duplicate packs are removed when opening Map Info

-> WGGJ: Tile Maker:
- Turned into separate scene
- Moved all new/load/save buttons to the top
- Added new Copy and Paste buttons (useful for common tiles)
- Replaced buttons for tile sprite and tileset with one to toggle type and one to set the source
- Improved snip buttons, no more out of bounds
- Added tileset preview on the right, highlighting the position of the snip, considering animation (makes it bigger)
- Added new image for Auto Layer (triangle instead of random wood-ish tile)
- Occupied is now called Walkable here and can be toggled with one click (instead of writing yes/no)
- Blocked directions are now handled via 4 toggleable triangle buttons
- Rotation and Swim can now be changed with a single click (no more typing)

-> Multi Picker:
- Added Multi picker to the Tile Maker
- Put tiles (from picker on left side) into a 5x5 grid and then place all those at once
- Added button to "put" delete tiles (clearing single tiles on the grid)
- Added button to clear the entire grid
- Added button to enable or disable
- Use the normal X button to go back to normal tile picking
- Middlei is larger while Multi Picker is active

-> WGGJ: NPC Maker:
- Turned into separate scene
- Same new/load/save buttons at the top as Tile Maker

-> WGGJ: Dialogue Maker:
- Turned into separate scene
- Same new/load/save buttons at the top as Tile Maker
- Added rectangles showing amount of lines and current line
- Current line is red, lines with text are green, otherwise black
- Added Preview feature, letting you directly test the dialogue
- NEW no longer adds a new line at the end, but instead after the one you are on
- DEL no longer deletes the last line, but instead the one you are on

-> WGGJ: Settings:
- Added Map Maker category
- Automatically selected when coming from Map Maker
- New Setting: Animations (same as ani:off button which is now ogone)
- New Setting: NPC Paths (to toggle the new NPC paths)
- New Setting: Show Entities (toggles NPCs, Items & Items in Chests)
- New Setting: Cinematic Filter (to try out blur, gray, sepia, or invert)



### PRIVATE
-> Hotkeys:
- Added Hotkeys.md, a documentational list of all available hotkeys
- Map Maker: added 16 hotkeys on top of WASD
- Tile Picker: added added 5 hotkeys (ESC, C, Z, M, T)
- Map Info, Tile Maker, Dialogue Maker, NPC Maker: added 2 hotkeys (ESC, T)

-> Files:
- Reworked file tree: assets folder (like old data folder), new data folder, data files split, and much more (800+ changes)
- Organized textures folder (all the images)
- Renamed game.js scene to overworld.js and added a separate game.js file for logic
- Added bars.js (for re-usable graphical bars like HP)
- Created scene subfolders inventory and mapmaker

-> Internal:
- Added resSpecifics, logging which types of files are getting loaded, and which files exactly fail to load, reporting to console every 5 seconds of loading time
- Top left now displays width x height
- Updated example_scene.js to include the new WGGJ format

-> PC version:
- Added scripts/node/nodemain.js, seperating it from the global main.js logic (PC version stuff)
- Blocked prompts in the PC version (to avoid crashes)