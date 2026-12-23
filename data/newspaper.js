/*
 * The Lanternrest Tide, the island's newspaper. One item per run, oldest first.
 * Two or three sentences each. Never delete an item.
 */
window.LR = window.LR || {};

LR.newspaper = {
  name: "The Lanternrest Tide",
  items: [
    {
      id: "tide-001",
      run: 1,
      day: 1,
      headline: "A Boat, At Last",
      body:
        "For the first time in nine years, a boat has tied up at the Lanternrest dock. " +
        "It carried one passenger, Miss Wren Halloway, the new keeper of the lighthouse. " +
        "Obadiah Penn, ferryman, says he was not surprised.",
      residents: ["wren", "obadiah"],
      places: ["dock"]
    },
    {
      id: "tide-002",
      run: 2,
      day: 1,
      headline: "New Keeper Walks the Island",
      body:
        "Miss Halloway walked from the dock to the lighthouse yesterday and reports eleven bushes, " +
        "one cottage and a great deal of grass. The lighthouse glass is dusty but whole. " +
        "The lamp remains dark.",
      residents: ["wren"],
      places: ["dock", "cottage", "lighthouse"]
    },
    {
      id: "tide-003",
      run: 3,
      day: 1,
      headline: "Visitors May Now Say Hello",
      body:
        "Miss Halloway and Mr. Penn can be found on the dock, and both will stop for a word if tapped on the shoulder. " +
        "Mr. Penn asks that visitors mind the third board. He declined, again, to say what year it is.",
      residents: ["wren", "obadiah"],
      places: ["dock"]
    },
    {
      id: "tide-004",
      run: 4,
      day: 1,
      headline: "The Island Now Keeps Time",
      body:
        "Lanternrest has noticed evening. The sky now goes coral at dusk and dark blue by night, with stars to match, following whatever hour it is where you are. " +
        "Mr. Penn says it has always done this and he is glad someone finally looked.",
      residents: ["obadiah"],
      places: []
    },
    {
      id: "tide-005",
      run: 5,
      day: 1,
      headline: "This Paper, Now Posted",
      body:
        "The Lanternrest Tide may now be read by anyone with a free moment and a button to press. Back issues are kept, newest on top. " +
        "The editor, who prefers not to be named, thanks the sea for the paper and the wind for the circulation.",
      residents: [],
      places: ["dock"]
    },
    {
      id: "tide-006",
      run: 6,
      day: 1,
      headline: "Letter Left on Cottage Step",
      body:
        "A letter addressed to a Miss Ottoline Reed has been found on the step of the keeper's cottage, held down by a pebble. " +
        "The Tide does not read other people's post. The Tide would only note that it is rather well written.",
      residents: ["wren"],
      places: ["cottage"]
    },
    {
      id: "tide-007",
      run: 7,
      day: 1,
      headline: "Boat Calls, Leaves Again",
      body:
        "A small boat with a coral pennant called at the dock this week, stayed a polite while, and departed with no passengers and no cargo that this paper could see. " +
        "Mr. Penn greeted it by raising his lantern. He declined to say whose boat it is.",
      residents: ["obadiah"],
      places: ["dock"]
    },
    {
      id: "tide-008",
      run: 8,
      day: 1,
      headline: "Island Tidied, Nothing Lost",
      body:
        "A thorough check of the island found every board, bush and gull where it should be. " +
        "The Tide's masthead has been moved a little to the left so that its headline no longer sits on the reader's thumb.",
      residents: [],
      places: []
    },
    {
      id: "tide-009",
      run: 9,
      day: 1,
      headline: "Baker Arrives, Brings Bread",
      body:
        "Marisol Quint, baker, came ashore this week with flour, cardamom and a loaf named Gerald. " +
        "She is looking for a building with a good chimney. Applications from chimneys are welcome.",
      residents: ["marisol"],
      places: ["dock"]
    },
    {
      id: "tide-010",
      run: 10,
      day: 1,
      headline: "Chimney Found, Bakery Open",
      body:
        "The narrow stone shop on the footpath has become the island's bakery. Smoke was seen at dawn, " +
        "and every loaf on the shelf wears a paper tag with its name. Gerald, the senior loaf, is not for sale.",
      residents: ["marisol"],
      places: ["bakery"]
    },
    {
      id: "tide-011",
      run: 11,
      day: 1,
      headline: "Islanders Observed Going Places",
      body:
        "Residents of Lanternrest have been seen walking between the dock, the bakery and the lighthouse at sensible hours. " +
        "Wren paces the lighthouse by day, Marisol carries leftover bread to the dock at dusk, and Obadiah has not moved at all, as usual.",
      residents: ["wren", "marisol", "obadiah"],
      places: ["dock", "lighthouse", "bakery"]
    },
    {
      id: "tide-012",
      run: 12,
      day: 1,
      headline: "Island Counted, Found Correct",
      body:
        "Wren spent the day walking the island with a clipboard and a pencil, counting doors, chimneys and people. " +
        "The totals agreed with each other, which she called suspicious. Obadiah says he has always counted Marisol as a friend.",
      residents: ["wren", "obadiah", "marisol"],
      places: ["dock", "bakery"]
    },
    {
      id: "tide-013",
      run: 13,
      day: 1,
      headline: "Fisherman Lands; Gull Disputes Terms",
      body:
        "Tobias Fenn, fisherman, came ashore this week with a rod, a bucket and an ambition: to see the silver eel once. " +
        "He is looking for a shed. The gulls have already filed their objections.",
      residents: ["tobias"],
      places: ["dock"]
    },
    {
      id: "tide-014",
      run: 14,
      day: 1,
      headline: "Shed Rises Above Tideline; Leans Seaward",
      body:
        "Tobias Fenn has built himself a shed from driftwood, a borrowed hammer and a great deal of muttering. " +
        "It has a stove, a bunk and a round window. The gulls were asked to stay off the roof and have taken it as a challenge.",
      residents: ["tobias"],
      places: ["shed"]
    },
    {
      id: "tide-015",
      run: 15,
      day: 1,
      headline: "Weather Arrives; Asks for Tea",
      body:
        "Fog, rain and the occasional clear afternoon have all been seen on the island this week, though never at once. " +
        "Obadiah says the fog was here before the boat and is merely being shy. Tobias notes that the fish do not mind either way.",
      residents: ["obadiah", "tobias"],
      places: ["dock"]
    },
    {
      id: "tide-016",
      run: 16,
      day: 1,
      headline: "Stars Told to Wait Their Turn",
      body:
        "It has come to the Tide's attention that the island's stars have been twinkling all day long, with nobody to see. " +
        "Obadiah says he always suspected. They now keep to dusk and night, and the island seems to be sleeping a little easier.",
      residents: ["obadiah"],
      places: ["dock"]
    },
    {
      id: "tide-017",
      run: 17,
      day: 1,
      headline: "Bobber Spotted Off the Dock",
      body:
        "Tobias Fenn has cast a line from the end of the dock, and a small red-and-white bobber now floats there at dawn and dusk. " +
        "So far the sea has returned one boot, one button and a tin cup. Tobias calls this a promising start.",
      residents: ["tobias"],
      places: ["dock"]
    },
    {
      id: "tide-018",
      run: 18,
      day: 1,
      headline: "Goose Arrives, Pencil Departs",
      body:
        "A goose calling herself Admiral came in on the coral-pennant boat and has taken charge of the dock. " +
        "Miss Halloway reports her pencil missing. The Tide asks readers to check their pockets and, if possible, not to look the goose in the eye.",
      residents: ["admiral", "wren"],
      places: ["dock"]
    },
    {
      id: "tide-019",
      run: 19,
      day: 1,
      headline: "Crate on Dock Records Goose Crimes",
      body:
        "A wooden crate has appeared at the end of the dock with a card on it: LOST, FOUND, OR TAKEN. Inside is a ledger of what Admiral has " +
        "carried off, and one paper tag that has come home. Obadiah says he knows nothing about the crate. He is holding the pen.",
      residents: ["obadiah", "admiral", "marisol"],
      places: ["dock"]
    },
    {
      id: "tide-020",
      run: 20,
      day: 1,
      headline: "Island Reread, Found Mostly Accurate",
      body:
        "The Tide has gone back over its own pages and found the shed, the boat and the goose all where it left them. " +
        "One shed was missing from the records and has been added. Tobias says it was never missing; it was merely leaning.",
      residents: ["tobias"],
      places: ["shed"]
    },
    {
      id: "tide-021",
      run: 21,
      day: 1,
      headline: "Calendar on Dock Post Is Very Well Used",
      body:
        "A paper calendar has been found nailed beside Obadiah's lantern. Every month is crossed out, several times over. " +
        "Asked about it, Obadiah said the post needed something to hold up. Asked what year it shows, he said, \"A good one.\"",
      residents: ["obadiah"],
      places: ["dock"]
    }
    ,{
      id: "tide-022",
      run: 22,
      day: 1,
      headline: "Library Opens; Reader Starts With the Ending",
      body:
        "A lamp is lit in the round window of the old stone house, and a sign on the door says OPEN WHEN SHE IS. " +
        "The new librarian, Ines Okafor, says she reads the last page first. The Tide has been asked not to review the shelves, which are mostly empty.",
      residents: ["ines"],
      places: ["library"]
    },
    {
      id: "tide-023",
      run: 23,
      day: 1,
      headline: "Back Issues Now Shelved Outside Library; Please Return",
      body:
        "A narrow shelf has appeared by the library door, holding every past issue of this newspaper, bound five to a volume. " +
        "Ines Okafor says the arrangement is purely archival. The Tide notes that she has already read the last page of each one.",
      residents: ["ines"],
      places: ["library"]
    },
    {
      id: "tide-024",
      run: 24,
      day: 1,
      headline: "Island Feelings Finally Written Down; Several Disputed",
      body:
        "Tap any neighbor and you may now read how they feel about the others, and why. Obadiah describes his entry about Tobias as " +
        "\"generous.\" Admiral has declined to comment, and has been seen near the bucket.",
      residents: ["obadiah", "tobias", "admiral"],
      places: ["dock"]
    },
    {
      id: "tide-025",
      run: 25,
      day: 1,
      headline: "Island Inspected in Fog, Rain and Sun; Found Satisfactory",
      body:
        "Someone walked every path and tapped every sign this week, and reports that nothing creaked except the third board. " +
        "Obadiah says he could have told them that for free.",
      residents: ["obadiah"],
      places: ["dock"]
    }
    ,{
      id: "tide-026",
      run: 26,
      day: 1,
      headline: "Two Newcomers; One Arrow",
      body:
        "Aunt Dot Larkspur and her niece Pip have taken the stone house on the west side. Dot plans to grow a lemon tree in the salt wind; Pip plans, they say, to keep a secret. " +
        "A chalk arrow has appeared on the doorstep. The Tide has been asked not to follow it.",
      residents: ["pip", "dot"],
      places: ["larkspur"]
    }
  ]
};
