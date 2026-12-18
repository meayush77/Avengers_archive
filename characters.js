"use strict";

// Screen profiles. Keep each id equal to its array index.
// t holds title indexes, films first and then series.
// art holds the image key, horizontal and vertical focus, color, and effect.
// extra holds the story heading, chapters, upgrades, and comic reading notes.
const roster = [
  {
    "id": 0,
    "name": "Ajak",
    "full": "Ajak",
    "real": "",
    "actor": "Salma Hayek",
    "t": [
      25
    ],
    "bio": "Ajak healed the Eternals and spoke for Arishem. Watching humanity rebuild persuaded her to oppose the birth of a Celestial.",
    "art": [
      "et5",
      50,
      23,
      "#f0bd63",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ajak",
    "pow": null,
    "extra": [
      "",
      "Ajak healed the Eternals and spoke for Arishem. Watching humanity rebuild persuaded her to oppose the birth of a Celestial.//She confides her decision in Ikaris. He knows the mission well enough to understand exactly what her choice will cost.",
      "Healing~Ajak channels cosmic energy to repair injured bodies.^Prime Eternal~A golden sphere connects the team’s leader to Arishem.",
      "Eternals #2 · 1976",
      "Jack Kirby introduces the link between the Celestials and the people waiting for their return."
    ]
  },
  {
    "id": 1,
    "name": "Kurse",
    "full": "Algrim / Kurse",
    "real": "Algrim",
    "actor": "Adewale Akinnuoye-Agbaje",
    "t": [
      7
    ],
    "bio": "A Kursed stone transforms Malekith’s lieutenant into a living weapon strong enough to overpower Thor.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Algrim_/_Kurse",
    "pow": null,
    "extra": null
  },
  {
    "id": 2,
    "name": "Pyro",
    "full": "John Allerdyce / Pyro",
    "real": "John Allerdyce",
    "actor": "Aaron Stanford",
    "t": [
      33
    ],
    "bio": "Pyro bends existing flames to his will. In the Void, he works for Cassandra Nova while pursuing a separate deal.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#John_Allerdyce_/_Pyro",
    "pow": null,
    "extra": null
  },
  {
    "id": 3,
    "name": "Ammit",
    "full": "Ammit",
    "real": "",
    "actor": "Saba Mubarak",
    "t": [
      55
    ],
    "bio": "This Egyptian goddess judges people for future crimes. Harrow frees her, forcing Khonshu’s avatars to intervene.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ammit",
    "pow": null,
    "extra": null
  },
  {
    "id": 4,
    "name": "Ancient One",
    "full": "Ancient One",
    "real": "",
    "actor": "Tilda Swinton",
    "t": [
      13,
      21,
      53
    ],
    "bio": "Earth’s mystical guardian teaches Stephen Strange to let go of certainty. Her own longevity depends on the Dark Dimension.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ancient_One",
    "pow": null,
    "extra": null
  },
  {
    "id": 5,
    "name": "Aneka",
    "full": "Aneka",
    "real": "",
    "actor": "Michaela Coel",
    "t": [
      29
    ],
    "bio": "A Dora Milaje fighter trades a traditional spear for paired energy blades and later wears Midnight Angel armor.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Aneka",
    "pow": null,
    "extra": null
  },
  {
    "id": 6,
    "name": "Arishem",
    "full": "Arishem",
    "real": "",
    "actor": "David Kaye",
    "t": [
      25,
      53
    ],
    "bio": "The Celestial behind the Eternals’ mission returns to weigh the value of the humans they saved.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Arishem",
    "pow": null,
    "extra": null
  },
  {
    "id": 7,
    "name": "Asha",
    "full": "Asha",
    "real": "",
    "actor": "Erica Luttrell",
    "t": [
      63
    ],
    "bio": "A Wakandan intern in an alternate universe leaves Oscorp to help Harry Osborn build the Worldwide Engineering Brigade.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Asha",
    "pow": null,
    "extra": null
  },
  {
    "id": 8,
    "name": "Attuma",
    "full": "Attuma",
    "real": "",
    "actor": "Alex Livinalli",
    "t": [
      29,
      38
    ],
    "bio": "A Talokanil warrior meets Okoye in battle on a bridge. Underwater strength makes him especially dangerous on the surface.",
    "art": [
      "bla9",
      50,
      22,
      "#57dbd2",
      "storm"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Attuma",
    "pow": [
      "314235314235",
      "Attuma_(Earth-616)"
    ],
    "extra": [
      "",
      "A Talokanil warrior meets Okoye in battle on a bridge. Underwater strength makes him especially dangerous on the surface.//Okoye’s return in powered armor makes their second encounter a very different contest.",
      "Aquatic strength~He can overpower trained warriors and withstand heavy impacts.^Battle gear~A breathing mask and long weapon extend his reach on land.",
      "Fantastic Four #33 · 1964",
      "Attuma’s comic counterpart challenges the rule of Atlantis."
    ]
  },
  {
    "id": 9,
    "name": "White Tiger",
    "full": "Hector Ayala / White Tiger",
    "real": "Hector Ayala",
    "actor": "Kamar de los Reyes",
    "t": [
      64
    ],
    "bio": "A tiger amulet lends Hector extraordinary strength. Matt Murdock must defend the man behind the mask in court.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Hector_Ayala_/_White_Tiger",
    "pow": [
      "415234415234",
      "Hector_Ayala_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 10,
    "name": "Soledad Ayala",
    "full": "Soledad Ayala",
    "real": "",
    "actor": "Ashley Marie Ortiz",
    "t": [
      64
    ],
    "bio": "Hector’s wife experiences the private cost of his secret life as White Tiger.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Soledad_Ayala",
    "pow": null,
    "extra": null
  },
  {
    "id": 11,
    "name": "Ayesha",
    "full": "Ayesha",
    "real": "",
    "actor": "Elizabeth Debicki",
    "t": [
      14,
      31,
      53
    ],
    "bio": "The Sovereign’s high priestess pursues the Guardians over stolen batteries, then grows a new weapon named Adam.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ayesha",
    "pow": [
      "652375652375",
      "Ayesha_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 12,
    "name": "Ayo",
    "full": "Ayo",
    "real": "",
    "actor": "Florence Kasumba",
    "t": [
      12,
      17,
      18,
      29,
      51
    ],
    "bio": "A senior Dora Milaje warrior helps Bucky recover in Wakanda and later takes command of the royal guard.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ayo",
    "pow": null,
    "extra": null
  },
  {
    "id": 13,
    "name": "Nakia Bahadir",
    "full": "Nakia Bahadir",
    "real": "",
    "actor": "Yasmeen Fletcher",
    "t": [
      56
    ],
    "bio": "Kamala’s friend runs for a seat on the mosque board while trying to understand the new local superhero.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Nakia_Bahadir",
    "pow": null,
    "extra": null
  },
  {
    "id": 14,
    "name": "Hulk",
    "full": "Bruce Banner / Hulk",
    "real": "Bruce Banner",
    "actor": "Edward Norton / Mark Ruffalo",
    "t": [
      1,
      5,
      6,
      10,
      16,
      18,
      21,
      24,
      37,
      57
    ],
    "bio": "Gamma radiation turns a scientist trying to reproduce a military experiment into the Hulk. Bruce eventually finds a way to share the strength and keep his mind.",
    "art": [
      "hug0",
      50,
      40,
      "#98ec57",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Bruce_Banner_(Marvel_Cinematic_Universe)",
    "pow": [
      "212222754637",
      "Bruce_Banner_(Earth-616)"
    ],
    "extra": [
      "Learning to live with Hulk",
      "Bruce flees the military and searches for a cure until the Avengers give him a way to help people. On Sakaar Hulk spends years in control. After defeat by Thanos, the two struggle to work together.//During the Blip Bruce merges his intellect with Hulk’s physique. That balance makes him the Avenger who can wield the Stones to bring the missing people home.",
      "Gamma transformation~A second body provides astonishing durability and strength.^Smart Hulk~Bruce retains scientific precision inside Hulk’s body.^The gauntlet~His tolerance for gamma radiation lets him survive the Snap, though it damages his arm.",
      "The Incredible Hulk #1 · 1962",
      "Planet Hulk begins in Incredible Hulk #92 (2006). Follow with World War Hulk (2007) for the return from exile.",
      ""
    ]
  },
  {
    "id": 15,
    "name": "Winter Soldier",
    "full": "Bucky Barnes / Winter Soldier / White Wolf",
    "real": "Bucky Barnes",
    "actor": "Sebastian Stan",
    "t": [
      4,
      8,
      11,
      12,
      17,
      18,
      21,
      51,
      34,
      35,
      38
    ],
    "bio": "Steve’s oldest friend survives a fall, loses an arm and becomes a conditioned assassin. In Wakanda he finally hears his trigger words without obeying them.",
    "art": [
      "tb4",
      50,
      11,
      "#9ec6eb",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Bucky_Barnes_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "Steve’s oldest friend survives a fall, loses an arm and becomes a conditioned assassin. In Wakanda he finally hears his trigger words without obeying them.//The work continues after his conditioning ends. Bucky makes amends to people he hurt, including a father who never knew who killed his son.",
      "Winter Soldier~A serum and metal arm give him extraordinary strength.^Wakandan arm~A vibranium replacement becomes a tool he controls on his own terms.",
      "Captain America (2004) #1–14",
      "Ed Brubaker’s story reintroduces Bucky as the Winter Soldier. He later carries the shield himself.",
      "https://share.marvel.com/comics/discover/998/captain-america-winter-soldier"
    ]
  },
  {
    "id": 16,
    "name": "Hawkeye",
    "full": "Clint Barton / Hawkeye / Ronin",
    "real": "Clint Barton",
    "actor": "Jeremy Renner",
    "t": [
      3,
      5,
      10,
      12,
      21,
      54
    ],
    "bio": "A master archer builds a family away from the Avengers. After losing them in the Blip, Clint becomes Ronin and later takes a chance on a younger archer.",
    "art": [
      "eg25",
      50,
      20,
      "#d090ff",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Clint_Barton_(Marvel_Cinematic_Universe)",
    "pow": [
      "216322216322",
      "Clinton_Barton_(Earth-616)"
    ],
    "extra": [
      "",
      "A master archer builds a family away from the Avengers. After losing them in the Blip, Clint becomes Ronin and later takes a chance on a younger archer.//Natasha’s sacrifice on Vormir brings him home to his children. A Christmas in New York forces him to face the enemies Ronin made.",
      "Trick arrows~Compact payloads turn a precise shot into a grapple, trap or explosive.^Pym arrow~Size-changing technology turns an arrow into a giant obstacle.",
      "Hawkeye (2012) #1",
      "Follow Clint and Kate between Avengers missions, where a neighborhood can matter as much as the planet."
    ]
  },
  {
    "id": 17,
    "name": "Georges Batroc",
    "full": "Georges Batroc",
    "real": "",
    "actor": "Georges St-Pierre",
    "t": [
      8,
      51,
      53
    ],
    "bio": "A mercenary with extraordinary kicking speed battles two men who carry Captain America’s shield.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Georges_Batroc",
    "pow": [
      "226223226223",
      "Georges_Batroc_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 18,
    "name": "Ruth Bat-Seraph",
    "full": "Ruth Bat-Seraph",
    "real": "",
    "actor": "Shira Haas",
    "t": [
      34
    ],
    "bio": "A former Black Widow joins President Ross’s security detail and investigates an attack alongside Sam Wilson.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ruth_Bat-Seraph",
    "pow": [
      "534235534235",
      "Ruth_Bat-Seraph_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 19,
    "name": "Mysterio",
    "full": "Quentin Beck / Mysterio",
    "real": "Quentin Beck",
    "actor": "Jake Gyllenhaal",
    "t": [
      22,
      53
    ],
    "bio": "A former Stark engineer stages disasters with holograms and drones. His biggest weapon is the public’s willingness to believe a hero.",
    "art": [
      "ad19_1",
      47,
      36,
      "#61f5ad",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Quentin_Beck_/_Mysterio",
    "pow": [
      "243423243473",
      "Quentin_Beck_(Earth-616)"
    ],
    "extra": [
      "",
      "A former Stark engineer stages disasters with holograms and drones. His biggest weapon is the public’s willingness to believe a hero.//Quentin needs Peter’s trust more than he needs a victory. He convinces Peter that an older hero deserves to inherit Stark’s glasses.",
      "Projection~Coordinated holograms create monsters and a convincing rescuer.^E.D.I.T.H.~Stark’s network gives his team access to armed drones on a much larger scale.",
      "Amazing Spider-Man #13 · 1964",
      "The original effects specialist uses movie tricks and chemistry to frame Spider-Man."
    ]
  },
  {
    "id": 20,
    "name": "Yelena Belova",
    "full": "Yelena Belova / Black Widow",
    "real": "Black Widow",
    "actor": "Florence Pugh",
    "t": [
      23,
      54,
      35,
      37,
      38
    ],
    "bio": "Freed from chemical control, Natasha’s sister hunts the remaining Red Rooms. Meeting Clint makes her question who benefits from her grief.",
    "art": [
      "tb6",
      50,
      9,
      "#ffcd73",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Yelena_Belova_(Marvel_Cinematic_Universe)",
    "pow": [
      "235322765356",
      "Yelena_Belova_(Earth-616)"
    ],
    "extra": [
      "",
      "Freed from chemical control, Natasha’s sister hunts the remaining Red Rooms. Meeting Clint makes her question who benefits from her grief.//Bob’s isolation reminds her of her own. Entering the Void changes a group of operatives into people willing to stand by one another.",
      "Widow training~Close combat and covert work make her a dangerous opponent.^Red Dust~A chemical antidote restores her freedom to choose her targets.",
      "Black Widow (1999) #1–3",
      "The two Widows compete for a title whose meaning neither takes lightly."
    ]
  },
  {
    "id": 21,
    "name": "Kate Bishop",
    "full": "Kate Bishop",
    "real": "",
    "actor": "Hailee Steinfeld",
    "t": [
      54,
      32
    ],
    "bio": "Watching Hawkeye defend New York sends Kate into years of archery training. A stolen suit finally brings her face to face with him.",
    "art": [
      "ad21_0",
      52,
      38,
      "#b994fa",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Kate_Bishop_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "Watching Hawkeye defend New York sends Kate into years of archery training. A stolen suit finally brings her face to face with him.//Working with Clint means learning how much pain lies behind his reputation. An unexpected visit from Kamala suggests another team might be taking shape.",
      "Competition training~Archery, fencing and martial arts give Kate options when an opponent gets close.^Trick arrows~A new set of arrowheads provides effects from smoke to rapid changes of size.",
      "Young Avengers #1 · 2005",
      "Kate enters the story at a wedding and soon helps equip the new team."
    ]
  },
  {
    "id": 22,
    "name": "Carmilla Black",
    "full": "Carmilla Black",
    "real": "",
    "actor": "Anairis Quiñones",
    "t": [
      63
    ],
    "bio": "In an alternate New York, Carmilla helps Mac Gargan run the Scorpions.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Carmilla_Black",
    "pow": [
      "344222344222",
      "Carmilla_Black_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 23,
    "name": "Blade",
    "full": "Blade",
    "real": "",
    "actor": "Mahershala Ali / Wesley Snipes",
    "t": [
      25,
      33
    ],
    "bio": "A vampire hunter crosses the Void with other displaced fighters. On another Earth, his voice warns Dane Whitman about the Ebony Blade.",
    "art": [
      "ad23_1",
      43,
      30,
      "#e44652",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Blade",
    "pow": null,
    "extra": [
      "",
      "A vampire hunter crosses the Void with other displaced fighters. On another Earth, his voice warns Dane Whitman about the Ebony Blade.//The Blade fighting beside Elektra in the Void is the version played by Wesley Snipes. A different voice is heard in the Eternals scene.",
      "Daywalker~Vampiric physical advantages coexist with an ability to operate in sunlight.^Hunting arsenal~Years of experience guide his use of blades and specialized ammunition.",
      "Tomb of Dracula #10 · 1973",
      "Blade enters the comics during a hunt for Dracula himself."
    ]
  },
  {
    "id": 24,
    "name": "Daniel Blake",
    "full": "Daniel Blake",
    "real": "",
    "actor": "Michael Gandolfini",
    "t": [
      64
    ],
    "bio": "A young aide enters Fisk’s political circle, where loyalty to the mayor can carry a personal price.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Daniel_Blake",
    "pow": null,
    "extra": null
  },
  {
    "id": 25,
    "name": "Felix Blake",
    "full": "Felix Blake",
    "real": "",
    "actor": "Titus Welliver",
    "t": [
      39
    ],
    "bio": "A S.H.I.E.L.D. agent injured in the field later turns his anger against people with powers.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Felix_Blake",
    "pow": null,
    "extra": null
  },
  {
    "id": 26,
    "name": "Ghost Rider",
    "full": "Johnny Blaze / Ghost Rider",
    "real": "Johnny Blaze",
    "actor": "stuntman Tom McComas",
    "t": [
      39
    ],
    "bio": "A blazing motorcycle rider passes a supernatural burden to Robbie Reyes after a fatal crash.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Johnny_Blaze_/_Ghost_Rider",
    "pow": null,
    "extra": null
  },
  {
    "id": 27,
    "name": "Blind Al",
    "full": "Blind Al",
    "real": "",
    "actor": "Leslie Uggams",
    "t": [
      33
    ],
    "bio": "Al shares her home with Wade Wilson and is one of the few people who can match his insults.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Blind_Al",
    "pow": null,
    "extra": null
  },
  {
    "id": 28,
    "name": "Abomination",
    "full": "Emil Blonsky / Abomination",
    "real": "Emil Blonsky",
    "actor": "Tim Roth",
    "t": [
      1,
      24,
      57,
      67
    ],
    "bio": "A soldier pursuing Hulk mixes a serum with Bruce’s blood. Years later the hulking Abomination campaigns for parole.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Emil_Blonsky_/_Abomination",
    "pow": [
      "612337612337",
      "Emil_Blonsky_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 29,
    "name": "Blood Siblings",
    "full": "Jeri and Roz Blood / Blood Siblings",
    "real": "Jeri and Roz Blood",
    "actor": "Zoe Terakes / Shakira Barrera",
    "t": [
      65,
      39
    ],
    "bio": "Jeri and Roz bring their athletic training to the Hood’s Chicago crew as a pair of street fighters.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jeri_and_Roz_Blood_/_Blood_Siblings",
    "pow": null,
    "extra": null
  },
  {
    "id": 30,
    "name": "Elsa Bloodstone",
    "full": "Elsa Bloodstone",
    "real": "",
    "actor": "Laura Donnelly",
    "t": [
      58
    ],
    "bio": "A hunter recovers her family’s supernatural bloodstone while helping a werewolf and his friend escape.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Elsa_Bloodstone",
    "pow": [
      "414424414424",
      "Elsa_Bloodstone_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 31,
    "name": "Ralph Bohner",
    "full": "Ralph Bohner",
    "real": "",
    "actor": "Evan Peters",
    "t": [
      50,
      62
    ],
    "bio": "Agatha uses a Westview resident as a stand-in for Wanda’s brother. The experience leaves Ralph afraid of witches.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ralph_Bohner",
    "pow": null,
    "extra": null
  },
  {
    "id": 32,
    "name": "Black Bolt",
    "full": "Blackagar Boltagon / Black Bolt",
    "real": "Blackagar Boltagon",
    "actor": "Anson Mount",
    "t": [
      47,
      27
    ],
    "bio": "The Inhuman king’s voice can level a room. A variant on Earth-838 learns how dangerous that power is when it has nowhere to go.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Blackagar_Boltagon_/_Black_Bolt",
    "pow": [
      "354234354235",
      "Blackagar_Boltagon_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 33,
    "name": "Mallory Book",
    "full": "Mallory Book",
    "real": "",
    "actor": "Renée Elise Goldsberry",
    "t": [
      57
    ],
    "bio": "A rival lawyer at GLK&H handles cases where superhuman abilities complicate ordinary civil law.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Mallory_Book",
    "pow": null,
    "extra": null
  },
  {
    "id": 34,
    "name": "Odin",
    "full": "Odin Borson",
    "real": "Odin Borson",
    "actor": "Anthony Hopkins",
    "t": [
      3,
      7,
      16,
      38,
      53
    ],
    "bio": "The ruler of Asgard banishes his son to teach humility. His death also releases the daughter he had imprisoned.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Odin_Borson",
    "pow": [
      "774776774776",
      "Odin_Borson_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 35,
    "name": "Eli Bradley",
    "full": "Eli Bradley",
    "real": "",
    "actor": "Elijah Richardson",
    "t": [
      51
    ],
    "bio": "Isaiah Bradley’s grandson guards his grandfather’s privacy when two Avengers come to their door.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Eli_Bradley",
    "pow": null,
    "extra": null
  },
  {
    "id": 36,
    "name": "Isaiah Bradley",
    "full": "Isaiah Bradley",
    "real": "",
    "actor": "Carl Lumbly",
    "t": [
      51,
      34
    ],
    "bio": "A government experiment makes Isaiah a super soldier. Decades of imprisonment erase his service until Sam insists on telling his story.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Isaiah_Bradley",
    "pow": [
      "313124313224",
      "Isaiah_Bradley_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 37,
    "name": "Ellen Brandt",
    "full": "Ellen Brandt",
    "real": "",
    "actor": "Stéphanie Szostak",
    "t": [
      6
    ],
    "bio": "Extremis regrows a veteran’s missing arm and gives her the ability to generate lethal heat.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ellen_Brandt",
    "pow": null,
    "extra": null
  },
  {
    "id": 38,
    "name": "Betty Brant",
    "full": "Betty Brant",
    "real": "",
    "actor": "Angourie Rice",
    "t": [
      15,
      22,
      26,
      76
    ],
    "bio": "A Midtown student reports school news and falls for Ned on their European trip.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Betty_Brant",
    "pow": [
      "213222213222",
      "Elizabeth_Brant_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 39,
    "name": "Shocker",
    "full": "Jackson Brice / Shocker",
    "real": "Jackson Brice",
    "actor": "Logan Marshall-Green",
    "t": [
      15
    ],
    "bio": "A salvage crew’s first Shocker turns a modified gauntlet into a weapon before crossing his boss.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jackson_Brice_/_Shocker",
    "pow": null,
    "extra": null
  },
  {
    "id": 40,
    "name": "Venom",
    "full": "Eddie Brock / Venom",
    "real": "Eddie Brock",
    "actor": "Tom Hardy",
    "t": [
      26,
      63
    ],
    "bio": "A reporter and an alien symbiote briefly visit the MCU. A tiny piece of the symbiote stays behind.",
    "art": [
      "ad40_2",
      47,
      24,
      "#92a5f1",
      "vortex"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Eddie_Brock_/_Venom",
    "pow": null,
    "extra": [
      "",
      "A reporter and an alien symbiote briefly visit the MCU. A tiny piece of the symbiote stays behind.//Eddie and Venom survive together by negotiating rules for sharing a body, often while arguing over what counts as an acceptable meal.",
      "Bond~The symbiote supplies strength, healing and a protective outer layer.^Shape change~Its living material extends into tendrils to catch objects or climb buildings.",
      "Amazing Spider-Man #300 · 1988",
      "The alien suit discarded by Peter bonds with Eddie, giving Venom knowledge of Spider-Man’s identity."
    ]
  },
  {
    "id": 41,
    "name": "Broker",
    "full": "Broker",
    "real": "",
    "actor": "Christopher Fairbank",
    "t": [
      9,
      31
    ],
    "bio": "A dealer on Xandar withdraws his offer for the Orb as soon as he hears Ronan’s name.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Broker",
    "pow": null,
    "extra": null
  },
  {
    "id": 42,
    "name": "Bulldozer",
    "full": "Bulldozer",
    "real": "",
    "actor": "Tennison Barry III",
    "t": [
      57,
      63
    ],
    "bio": "An enchanted helmet turns a member of the Wrecking Crew into a human battering ram.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Bulldozer",
    "pow": null,
    "extra": null
  },
  {
    "id": 43,
    "name": "Sonny Burch",
    "full": "Sonny Burch",
    "real": "",
    "actor": "Walton Goggins",
    "t": [
      19,
      53
    ],
    "bio": "A black-market dealer wants Hank Pym’s portable laboratory and the fortune its technology could bring.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Sonny_Burch",
    "pow": null,
    "extra": null
  },
  {
    "id": 44,
    "name": "Butane",
    "full": "Butane",
    "real": "",
    "actor": "Jake Green",
    "t": [
      63
    ],
    "bio": "In an alternate New York, a pair of high-tech gauntlets lets an arsonist project fire.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Butane",
    "pow": null,
    "extra": null
  },
  {
    "id": 45,
    "name": "Byrdie the Duck",
    "full": "Byrdie the Duck",
    "real": "",
    "actor": "Natasha Lyonne",
    "t": [
      53
    ],
    "bio": "The daughter of Darcy and Howard attracts cosmic hunters before growing into a defender of the multiverse.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Byrdie_the_Duck",
    "pow": null,
    "extra": null
  },
  {
    "id": 46,
    "name": "Danielle Cage",
    "full": "Danielle Cage",
    "real": "",
    "actor": "Annabelle and Isabella Ivlev",
    "t": [
      64
    ],
    "bio": "Luke and Jessica’s daughter gives two former Defenders a new reason to protect their home.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Danielle_Cage",
    "pow": null,
    "extra": null
  },
  {
    "id": 47,
    "name": "Lilia Calderu",
    "full": "Lilia Calderu",
    "real": "",
    "actor": "Patti LuPone",
    "t": [
      62
    ],
    "bio": "A divination witch experiences her own life out of order. A tarot trial finally shows her how the pieces fit.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Lilia_Calderu",
    "pow": null,
    "extra": null
  },
  {
    "id": 48,
    "name": "Carina",
    "full": "Carina",
    "real": "",
    "actor": "Ophelia Lovibond",
    "t": [
      7,
      9,
      53
    ],
    "bio": "Desperate to escape the Collector, Carina grabs the Power Stone and destroys much of his collection.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Carina",
    "pow": null,
    "extra": null
  },
  {
    "id": 49,
    "name": "Vanessa Carlysle",
    "full": "Vanessa Carlysle",
    "real": "",
    "actor": "Morena Baccarin",
    "t": [
      33
    ],
    "bio": "Vanessa gives Wade a reason to seek a cure and later a reason to make something of his second chance.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Vanessa_Carlysle",
    "pow": [
      "214222214222",
      "Vanessa_Carlysle_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 50,
    "name": "Bruno Carrelli",
    "full": "Bruno Carrelli",
    "real": "",
    "actor": "Matt Lintz",
    "t": [
      56
    ],
    "bio": "Kamala’s best friend builds gadgets and discovers an unexpected mutation in her genetic profile.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Bruno_Carrelli",
    "pow": null,
    "extra": null
  },
  {
    "id": 51,
    "name": "Jocasta",
    "full": "Jo Carrington / Jocasta",
    "real": "Jo Carrington",
    "actor": "T'Nia Miller",
    "t": [
      69
    ],
    "bio": "A neuroscientist working on synthetic consciousness becomes part of Vision’s search for identity.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jo_Carrington_/_Jocasta",
    "pow": null,
    "extra": null
  },
  {
    "id": 52,
    "name": "Mitchell Carson",
    "full": "Mitchell Carson",
    "real": "",
    "actor": "Martin Donovan",
    "t": [
      11
    ],
    "bio": "A former S.H.I.E.L.D. official tries to acquire Pym particle technology for HYDRA.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Mitchell_Carson",
    "pow": null,
    "extra": null
  },
  {
    "id": 53,
    "name": "Peggy Carter",
    "full": "Peggy Carter",
    "real": "",
    "actor": "Hayley Atwell",
    "t": [
      4,
      8,
      10,
      11,
      21,
      40,
      53,
      38
    ],
    "bio": "An intelligence agent helps Steve become Captain America and goes on to help found S.H.I.E.L.D. On a different Earth she takes the serum herself.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Peggy_Carter_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 54,
    "name": "Sharon Carter",
    "full": "Sharon Carter / Agent 13 / Power Broker",
    "real": "Agent 13",
    "actor": "Emily VanCamp",
    "t": [
      8,
      12,
      51
    ],
    "bio": "Peggy’s niece risks her career to help Steve. Living in exile in Madripoor, she reinvents herself as the Power Broker.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Sharon_Carter_(Marvel_Cinematic_Universe)",
    "pow": [
      "214322214322",
      "Sharon_Carter_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 55,
    "name": "Casey",
    "full": "Casey",
    "real": "",
    "actor": "Eugene Cordero",
    "t": [
      52
    ],
    "bio": "A TVA clerk keeps Infinity Stones in a drawer. Outside the agency, his past is far less ordinary.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Casey",
    "pow": null,
    "extra": null
  },
  {
    "id": 56,
    "name": "Buck Cashman",
    "full": "Buck Cashman",
    "real": "",
    "actor": "Arty Froushan",
    "t": [
      64
    ],
    "bio": "Fisk’s fixer handles the tasks his boss cannot afford to be seen doing himself.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Buck_Cashman",
    "pow": [
      "314224314224",
      "Buck_Cashman_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 57,
    "name": "Punisher",
    "full": "Frank Castle / Punisher",
    "real": "Frank Castle",
    "actor": "Jon Bernthal",
    "t": [
      41,
      46,
      64,
      70,
      37
    ],
    "bio": "A Marine loses his family and pursues the people behind the murders. His refusal to spare enemies puts him at odds with Daredevil.",
    "art": [
      "ad57_2",
      50,
      32,
      "#caced5",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Frank_Castle_(Marvel_Cinematic_Universe)",
    "pow": [
      "216323216323",
      "Frank_Castle_(Earth-616)"
    ],
    "extra": [
      "",
      "A Marine loses his family and pursues the people behind the murders. His refusal to spare enemies puts him at odds with Daredevil.//Discovering a military conspiracy gives Frank a new lead in his family’s deaths. Micro helps him pursue it beyond the reach of ordinary police work.",
      "Marine training~Reconnaissance and planning help him survive encounters with larger groups.^Field equipment~Protective armor and specialized weapons replace the powers other vigilantes rely on.",
      "Amazing Spider-Man #129 · 1974",
      "Frank initially hunts Spider-Man because he believes a false accusation."
    ]
  },
  {
    "id": 58,
    "name": "Mr. Charles",
    "full": "Mr. Charles",
    "real": "",
    "actor": "Matthew Lillard",
    "t": [
      64
    ],
    "bio": "A politically connected operative links intelligence interests to the struggle over New York.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Mr._Charles",
    "pow": null,
    "extra": null
  },
  {
    "id": 59,
    "name": "America Chavez",
    "full": "America Chavez",
    "real": "",
    "actor": "Xochitl Gomez",
    "t": [
      27
    ],
    "bio": "Fear once opened star-shaped holes between universes. Trusting her own aim lets America choose the destination.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#America_Chavez",
    "pow": [
      "654335654335",
      "America_Chavez_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 60,
    "name": "Katy Chen",
    "full": "Katy Chen",
    "real": "",
    "actor": "Awkwafina",
    "t": [
      24,
      67
    ],
    "bio": "A hotel valet follows her best friend to Ta Lo, where a crash course in archery pays off against a soul-eating creature.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Katy_Chen",
    "pow": null,
    "extra": null
  },
  {
    "id": 61,
    "name": "Amadeus Cho",
    "full": "Amadeus Cho",
    "real": "",
    "actor": "Aleks Le",
    "t": [
      63
    ],
    "bio": "An engineering internship at Oscorp gives a young inventor access to advanced research in an alternate timeline.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Amadeus_Cho",
    "pow": [
      "212622212622",
      "Amadeus_Cho_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 62,
    "name": "Helen Cho",
    "full": "Helen Cho",
    "real": "",
    "actor": "Claudia Kim",
    "t": [
      10
    ],
    "bio": "A geneticist repairs damaged tissue. Ultron forces her to use the same cradle to grow an artificial body.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Helen_Cho",
    "pow": null,
    "extra": null
  },
  {
    "id": 63,
    "name": "Rampage",
    "full": "Stuart Clarke / Rampage",
    "real": "Stuart Clarke",
    "actor": "Eric André",
    "t": [
      65
    ],
    "bio": "An engineer loses his place in the Hood’s crew when Riri Williams offers a better solution.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Stuart_Clarke_/_Rampage",
    "pow": [
      "212522612534",
      "Stuart_Clarke_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 64,
    "name": "Clea",
    "full": "Clea",
    "real": "",
    "actor": "Charlize Theron",
    "t": [
      27
    ],
    "bio": "A sorceress from the Dark Dimension approaches Strange to repair an incursion.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Clea",
    "pow": null,
    "extra": null
  },
  {
    "id": 65,
    "name": "P. Cleary",
    "full": "P. Cleary",
    "real": "",
    "actor": "Arian Moayed",
    "t": [
      26,
      56,
      68
    ],
    "bio": "A Damage Control agent questions Peter Parker’s friends after the public learns his identity.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#P._Cleary",
    "pow": null,
    "extra": null
  },
  {
    "id": 66,
    "name": "Clown",
    "full": "Clown",
    "real": "",
    "actor": "Sonia Denis",
    "t": [
      65
    ],
    "bio": "A pyrotechnics specialist brings firepower to the Hood’s Chicago heists.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Clown",
    "pow": null,
    "extra": null
  },
  {
    "id": 67,
    "name": "Lizard",
    "full": "Curt Connors / Lizard",
    "real": "Curt Connors",
    "actor": "Rhys Ifans",
    "t": [
      26,
      63
    ],
    "bio": "A scientist tries to regrow an arm using reptile DNA. The treatment turns him into a predator determined to transform others.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Curt_Connors_/_Lizard",
    "pow": null,
    "extra": null
  },
  {
    "id": 68,
    "name": "Muse",
    "full": "Bastian Cooper / Muse",
    "real": "Bastian Cooper",
    "actor": "Hunter Doohan",
    "t": [
      64
    ],
    "bio": "A masked artist uses his victims to create murals, drawing Daredevil back into the streets.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Bastian_Cooper_/_Muse",
    "pow": null,
    "extra": null
  },
  {
    "id": 69,
    "name": "Cosmo the Spacedog",
    "full": "Cosmo the Spacedog",
    "real": "",
    "actor": "dog actors Fred",
    "t": [
      9,
      31,
      59,
      53
    ],
    "bio": "A Soviet space dog develops telekinesis and uses it to hold two enormous spacecraft together.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Cosmo_the_Spacedog",
    "pow": null,
    "extra": null
  },
  {
    "id": 70,
    "name": "Phil Coulson",
    "full": "Phil Coulson",
    "real": "",
    "actor": "Clark Gregg",
    "t": [
      0,
      2,
      3,
      5,
      20,
      39
    ],
    "bio": "An agent helps bring the Avengers together even in death. A secret medical program gives him a second life as a team leader.",
    "art": [
      "im70",
      51,
      25,
      "#7ab4ec",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Phil_Coulson",
    "pow": [
      "215422215422",
      "Phillip_Coulson_(Earth-616)"
    ],
    "extra": [
      "",
      "An agent helps bring the Avengers together even in death. A secret medical program gives him a second life as a team leader.//As director he has to rebuild an organization that lost the public’s trust. His agents become his closest family.",
      "Fieldwork~Investigation and negotiation bring the original team together.^Prosthesis~A replacement hand provides unusual strength and a deployable energy shield.",
      "Battle Scars #6 · 2012",
      "Coulson made the unusual journey from a movie role into Marvel’s comics continuity."
    ]
  },
  {
    "id": 71,
    "name": "Sabretooth",
    "full": "Victor Creed / Sabretooth",
    "real": "Victor Creed",
    "actor": "Tyler Mane",
    "t": [
      33
    ],
    "bio": "A feral rival of Wolverine confronts another version of Logan in the Void.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Victor_Creed_/_Sabretooth",
    "pow": [
      "416223416223",
      "Victor_Creed_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 72,
    "name": "Yellowjacket",
    "full": "Darren Cross / Yellowjacket / M.O.D.O.K.",
    "real": "Darren Cross",
    "actor": "Corey Stoll",
    "t": [
      11,
      30,
      75
    ],
    "bio": "A stolen shrinking suit leaves Darren stranded in the Quantum Realm. Kang rebuilds him as a floating weapons platform.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Darren_Cross_/_Yellowjacket_/_M.O.D.O.K.",
    "pow": [
      "212422612424",
      "Darren_Cross_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 73,
    "name": "Captain Marvel",
    "full": "Carol Danvers / Captain Marvel",
    "real": "Carol Danvers",
    "actor": "Brie Larson",
    "t": [
      20,
      21,
      24,
      56,
      32
    ],
    "bio": "A light-speed engine blast changes a test pilot’s body. Recovering her memories lets her reject Kree control and release her full energy.",
    "art": [
      "im73",
      50,
      8,
      "#ffc05b",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Carol_Danvers_(Marvel_Cinematic_Universe)",
    "pow": [
      "654355654355",
      "Carol_Danvers_(Earth-616)"
    ],
    "extra": [
      "",
      "A light-speed engine blast changes a test pilot’s body. Recovering her memories lets her reject Kree control and release her full energy.//Carol learns that destroying the Supreme Intelligence helped devastate Hala. She returns to repair the damage by reigniting its sun.",
      "Photon blasts~She releases absorbed energy through her hands.^Unrestricted flight~Removing a Kree inhibitor lets her cross space and tear through warships.",
      "Uncanny X-Men #164 · 1982",
      "The Brood experiment unlocks Carol’s Binary form and its connection to stellar energy."
    ]
  },
  {
    "id": 74,
    "name": "Dar-Benn",
    "full": "Dar-Benn",
    "real": "",
    "actor": "Zawe Ashton",
    "t": [
      32
    ],
    "bio": "A Kree leader uses a quantum band to steal resources in a desperate attempt to rebuild Hala.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dar-Benn",
    "pow": null,
    "extra": null
  },
  {
    "id": 75,
    "name": "Mystique",
    "full": "Raven Darkhölme / Mystique",
    "real": "Raven Darkhölme",
    "actor": "Rebecca Romijn",
    "t": [
      38
    ],
    "bio": "A mutant can change her outward appearance so completely that even a trusted face can become a disguise.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Mystique_(film_character)",
    "pow": null,
    "extra": null
  },
  {
    "id": 76,
    "name": "Dave",
    "full": "Dave",
    "real": "",
    "actor": "Tip \"T.I.\" Harris",
    "t": [
      11,
      19
    ],
    "bio": "Scott’s getaway driver uses his timing behind the wheel to help the Ant-Man crew.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dave",
    "pow": null,
    "extra": null
  },
  {
    "id": 77,
    "name": "Aaron Davis",
    "full": "Aaron Davis",
    "real": "",
    "actor": "Donald Glover",
    "t": [
      15
    ],
    "bio": "A would-be weapons buyer helps Spider-Man track the Vulture because his nephew lives in the neighborhood.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Aaron_Davis",
    "pow": null,
    "extra": null
  },
  {
    "id": 78,
    "name": "Brad Davis",
    "full": "Brad Davis",
    "real": "",
    "actor": "Remy Hii",
    "t": [
      22
    ],
    "bio": "A classmate competes for MJ’s attention on a trip where Peter keeps disappearing.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Brad_Davis",
    "pow": null,
    "extra": null
  },
  {
    "id": 79,
    "name": "Doorman",
    "full": "DeMarr Davis / Doorman",
    "real": "DeMarr Davis",
    "actor": "Byron Bowers",
    "t": [
      68
    ],
    "bio": "A doorman gains the ability to open passages through himself after an encounter with toxic waste.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#DeMarr_Davis_/_Doorman",
    "pow": [
      "233222733772",
      "DeMarr_Davis_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 80,
    "name": "Sharon Davis",
    "full": "Sharon Davis",
    "real": "",
    "actor": "Debra Jo Rupp",
    "t": [
      50,
      62
    ],
    "bio": "A Westview resident survives Wanda’s spell only to be recruited into Agatha’s coven by mistake.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Sharon_Davis",
    "pow": null,
    "extra": null
  },
  {
    "id": 81,
    "name": "Valentina Allegra de Fontaine",
    "full": "Valentina Allegra de Fontaine",
    "real": "",
    "actor": "Julia Louis-Dreyfus",
    "t": [
      51,
      23,
      29,
      35
    ],
    "bio": "An intelligence director assembles operatives who have few reasons to trust her. The Sentry project turns her methods against her.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Valentina_Allegra_de_Fontaine",
    "pow": [
      "214322214322",
      "Valentina_Allegra_de_Fontaine_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 82,
    "name": "Death",
    "full": "Death / Rio Vidal",
    "real": "Rio Vidal",
    "actor": "Aubrey Plaza",
    "t": [
      62
    ],
    "bio": "The Green Witch follows Agatha down the Road. Her real duty is to meet people at the end of their lives.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Death_(Marvel_Cinematic_Universe)",
    "pow": [
      "772777772777",
      "Death_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 83,
    "name": "Death Dealer",
    "full": "Death Dealer",
    "real": "",
    "actor": "Andy Le",
    "t": [
      24,
      67
    ],
    "bio": "A masked Ten Rings instructor trains Shang-Chi in close combat before hunting his former pupil.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Death_Dealer",
    "pow": null,
    "extra": null
  },
  {
    "id": 84,
    "name": "Julius Dell",
    "full": "Julius Dell",
    "real": "",
    "actor": "J. B. Smoove",
    "t": [
      22,
      26
    ],
    "bio": "A teacher leads an unlucky school tour through a series of apparent elemental attacks.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Julius_Dell",
    "pow": null,
    "extra": null
  },
  {
    "id": 85,
    "name": "White Tiger",
    "full": "Angela del Toro / White Tiger",
    "real": "Angela del Toro",
    "actor": "Camila Rodriguez",
    "t": [
      64
    ],
    "bio": "Hector Ayala’s niece turns to Matt for help when she suspects that a series of murders is connected to the artist Muse.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Angela_del_Toro_/_White_Tiger",
    "pow": null,
    "extra": null
  },
  {
    "id": 86,
    "name": "Paladin",
    "full": "Paul Denning / Paladin",
    "real": "Paul Denning",
    "actor": "Todd Stashwick",
    "t": [
      69
    ],
    "bio": "A bounty hunter brings close-quarters training and a hidden past to the pursuit of Vision.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Paul_Denning_/_Paladin",
    "pow": null,
    "extra": null
  },
  {
    "id": 87,
    "name": "Jacques Dernier",
    "full": "Jacques Dernier",
    "real": "",
    "actor": "Bruno Ricci",
    "t": [
      4,
      53
    ],
    "bio": "A French explosives expert joins Steve’s Howling Commandos on raids against HYDRA.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jacques_Dernier",
    "pow": [
      "214322214322",
      "Jacques_Dernier_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 88,
    "name": "Jean DeWolff",
    "full": "Jean DeWolff",
    "real": "",
    "actor": "Liza Colón-Zayas",
    "t": [
      37
    ],
    "bio": "A New York detective works with Spider-Man and holds him accountable when his powers endanger civilians.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jean_DeWolff",
    "pow": [
      "213222213222",
      "Jean_DeWolff_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 89,
    "name": "Rhomann Dey",
    "full": "Rhomann Dey",
    "real": "",
    "actor": "John C. Reilly",
    "t": [
      9
    ],
    "bio": "An officer on Xandar accepts a warning from an unlikely source and helps mobilize the Nova Corps.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Rhomann_Dey",
    "pow": null,
    "extra": null
  },
  {
    "id": 90,
    "name": "Electro",
    "full": "Max Dillon / Electro",
    "real": "Max Dillon",
    "actor": "Jamie Foxx",
    "t": [
      26,
      63
    ],
    "bio": "An electrical accident turns an overlooked technician into living current. In a new universe, a stolen arc reactor gives him a steadier supply.",
    "art": [
      "ad90_1",
      48,
      38,
      "#ffc668",
      "storm"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Max_Dillon_/_Electro",
    "pow": null,
    "extra": [
      "",
      "An electrical accident turns an overlooked technician into living current. In a new universe, a stolen arc reactor gives him a steadier supply.//For Max the new world offers a chance to be noticed. Giving up the extra power means risking a return to invisibility.",
      "Electrical form~He can absorb current and discharge it as lightning.^Arc reactor~A portable power source reduces his dependence on city infrastructure.",
      "Amazing Spider-Man #9 · 1964",
      "A power-line accident creates the original Electro."
    ]
  },
  {
    "id": 91,
    "name": "Benjamin \"Big Ben\" Donovan",
    "full": "Benjamin \"Big Ben\" Donovan",
    "real": "",
    "actor": "Danny Johnson",
    "t": [
      41,
      43,
      64
    ],
    "bio": "An attorney helps powerful clients manage the legal consequences of their criminal empires.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Benjamin_Donovan_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 92,
    "name": "Dopinder",
    "full": "Dopinder",
    "real": "",
    "actor": "Karan Soni",
    "t": [
      33
    ],
    "bio": "A taxi driver becomes Wade’s unlikely accomplice and develops ambitions of his own.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dopinder",
    "pow": null,
    "extra": null
  },
  {
    "id": 93,
    "name": "Dormammu",
    "full": "Dormammu",
    "real": "",
    "actor": "Benedict Cumberbatch",
    "t": [
      13,
      53
    ],
    "bio": "The ruler of the Dark Dimension can destroy Strange endlessly. He cannot end a repeating moment without making a bargain.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dormammu",
    "pow": [
      "774677774677",
      "Dormammu_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 94,
    "name": "Dox",
    "full": "Dox",
    "real": "",
    "actor": "Kate Dickie",
    "t": [
      52
    ],
    "bio": "A TVA general tries to erase whole branches of time in the name of protecting a single history.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dox",
    "pow": null,
    "extra": null
  },
  {
    "id": 95,
    "name": "Drax",
    "full": "Drax the Destroyer",
    "real": "Drax the Destroyer",
    "actor": "Dave Bautista",
    "t": [
      9,
      14,
      18,
      21,
      28,
      59,
      31
    ],
    "bio": "A father seeking revenge against Ronan finds another family among the Guardians. His kindness with rescued children reveals a different future.",
    "art": [
      "iw21",
      50,
      9,
      "#ff5c4a",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Drax_(Marvel_Cinematic_Universe)",
    "pow": [
      "714225764225",
      "Arthur_Douglas_(Earth-616)"
    ],
    "extra": [
      "",
      "A father seeking revenge against Ronan finds another family among the Guardians. His kindness with rescued children reveals a different future.//Mantis helps the others understand why Drax is so good with frightened children. He was a father long before he was a Destroyer.",
      "Close combat~Paired knives complement his strength and resistance to injury.^Team tactics~He helps restrain Thanos while Mantis subdues him.",
      "Iron Man #55 · 1973",
      "In print, Arthur Douglas is remade into a being designed to kill Thanos."
    ]
  },
  {
    "id": 96,
    "name": "Dreykov",
    "full": "Dreykov",
    "real": "",
    "actor": "Ray Winstone",
    "t": [
      23,
      53
    ],
    "bio": "The Red Room’s director replaces obedience training with chemical control and a safeguard that prevents Widows from striking him.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dreykov",
    "pow": null,
    "extra": null
  },
  {
    "id": 97,
    "name": "Taskmaster",
    "full": "Antonia Dreykov / Taskmaster",
    "real": "Antonia Dreykov",
    "actor": "Olga Kurylenko",
    "t": [
      23,
      35
    ],
    "bio": "After a bombing, Dreykov’s daughter is turned into a weapon that copies fighting styles. Natasha gives her the chance to choose her own actions.",
    "art": [
      "tb9",
      50,
      8,
      "#f58e54",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Antonia_Dreykov_/_Taskmaster",
    "pow": null,
    "extra": [
      "",
      "After a bombing, Dreykov’s daughter is turned into a weapon that copies fighting styles. Natasha gives her the chance to choose her own actions.//Seeing the face beneath the mask makes Natasha confront the consequences of her own defection.",
      "Mimicry~Recordings supply a library of fighting movements.^Countermeasures~A bow, shield and blade let her switch disciplines in seconds.",
      "Avengers #196 · 1980",
      "The comics’ Tony Masters demonstrates photographic reflexes and trains other fighters."
    ]
  },
  {
    "id": 98,
    "name": "Dro'ge",
    "full": "Dro'ge",
    "real": "",
    "actor": "Gary Lewis",
    "t": [
      32
    ],
    "bio": "A Skrull emperor negotiates with the Kree on Tarnax until a peace summit becomes a struggle to evacuate his people.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dro'ge",
    "pow": null,
    "extra": null
  },
  {
    "id": 99,
    "name": "Druig",
    "full": "Druig",
    "real": "",
    "actor": "Barry Keoghan",
    "t": [
      25
    ],
    "bio": "An Eternal who can direct human minds breaks with his family over their refusal to prevent violence.",
    "art": [
      "et10",
      50,
      21,
      "#f97385",
      "hex"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Druig",
    "pow": [
      "764534764574",
      "Druig_(Earth-616)"
    ],
    "extra": [
      "",
      "An Eternal who can direct human minds breaks with his family over their refusal to prevent violence.//He builds a community away from the violence he witnessed. Sersi later asks him to attempt something beyond the reach of a human mind.",
      "Mind control~He can direct a whole crowd simultaneously.^Uni-Mind~A shared supply of energy briefly amplifies his reach in the attempt to stop Tiamut.",
      "Eternals (2006) #1–7",
      "Druig uses influence and political ambition very differently in the comic relaunch."
    ]
  },
  {
    "id": 100,
    "name": "Dum Dum Dugan",
    "full": "Dum Dum Dugan",
    "real": "",
    "actor": "Neal McDonough",
    "t": [
      4,
      40,
      39,
      53
    ],
    "bio": "A bowler-hatted commando helps Steve dismantle HYDRA’s wartime operations.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dum_Dum_Dugan",
    "pow": null,
    "extra": null
  },
  {
    "id": 101,
    "name": "D.U.M.-E. and U.",
    "full": "D.U.M.-E. and U.",
    "real": "",
    "actor": "Henry Lewis",
    "t": [
      0,
      2,
      6,
      15,
      26,
      69
    ],
    "bio": "Tony’s workshop robots sometimes get in the way. One of them saves his life by fetching the original arc reactor.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#D.U.M.-E._and_U.",
    "pow": null,
    "extra": null
  },
  {
    "id": 102,
    "name": "Dennis Dunphy",
    "full": "Dennis Dunphy",
    "real": "",
    "actor": "William Mark McCullough",
    "t": [
      34
    ],
    "bio": "A Navy commander helps Sam Wilson investigate a plot involving President Ross.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Dennis_Dunphy",
    "pow": [
      "315124315124",
      "Dennis_Dunphy_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 103,
    "name": "Swordsman",
    "full": "Jack Duquesne / Swordsman",
    "real": "Jack Duquesne",
    "actor": "Tony Dalton",
    "t": [
      54,
      64
    ],
    "bio": "A skilled swordsman looks suspicious to Kate Bishop but proves useful in a fight.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jack_Duquesne_/_Swordsman",
    "pow": null,
    "extra": null
  },
  {
    "id": 104,
    "name": "E.D.I.T.H.",
    "full": "E.D.I.T.H.",
    "real": "",
    "actor": "Dawn Michelle King",
    "t": [
      22,
      69
    ],
    "bio": "Tony leaves Peter glasses with access to a drone network. Handing them to Beck turns a gift into a citywide threat.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#E.D.I.T.H.",
    "pow": null,
    "extra": null
  },
  {
    "id": 105,
    "name": "Ego",
    "full": "Ego",
    "real": "",
    "actor": "Kurt Russell",
    "t": [
      14,
      53
    ],
    "bio": "A living planet needs Peter’s inherited Celestial power to spread himself across the universe.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ego",
    "pow": null,
    "extra": null
  },
  {
    "id": 106,
    "name": "Eitri",
    "full": "Eitri",
    "real": "",
    "actor": "Peter Dinklage",
    "t": [
      18,
      53
    ],
    "bio": "The surviving smith of Nidavellir forges a new weapon for Thor despite the damage Thanos did to his hands.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Eitri",
    "pow": [
      "313324313324",
      "Eitri_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 107,
    "name": "Mole Man",
    "full": "Harvey Elder / Mole Man",
    "real": "Harvey Elder",
    "actor": "Paul Walter Hauser",
    "t": [
      36
    ],
    "bio": "A subterranean leader on Earth-828 becomes an unlikely partner when the surface needs shelter.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Harvey_Elder_/_Mole_Man",
    "pow": [
      "345633345633",
      "Harvey_Elder_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 108,
    "name": "Scarlet Scarab",
    "full": "Layla El-Faouly  / Scarlet Scarab",
    "real": "Layla El-Faouly ",
    "actor": "May Calamawy",
    "t": [
      55
    ],
    "bio": "An archaeologist searching for her husband accepts Taweret’s protection and gains a winged suit.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Layla_El-Faouly_/_Scarlet_Scarab",
    "pow": null,
    "extra": null
  },
  {
    "id": 109,
    "name": "Matthew Ellis",
    "full": "Matthew Ellis",
    "real": "",
    "actor": "William Sadler",
    "t": [
      6,
      39,
      75
    ],
    "bio": "A US president becomes the target of a staged terrorist campaign designed to put his deputy in office.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Matthew_Ellis",
    "pow": null,
    "extra": null
  },
  {
    "id": 110,
    "name": "Mitchell Ellison",
    "full": "Mitchell Ellison",
    "real": "",
    "actor": "Geoffrey Cantor",
    "t": [
      41
    ],
    "bio": "An editor backs investigative reporting on Wilson Fisk even as the danger moves into the newsroom.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Mitchell_Ellison_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 111,
    "name": "Starfox",
    "full": "Eros / Starfox",
    "real": "Eros",
    "actor": "Harry Styles",
    "t": [
      25
    ],
    "bio": "Thanos’s brother arrives with Pip and offers to help the Eternals find their missing companions.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Eros_/_Starfox",
    "pow": null,
    "extra": null
  },
  {
    "id": 112,
    "name": "Abraham Erskine",
    "full": "Abraham Erskine",
    "real": "",
    "actor": "Stanley Tucci",
    "t": [
      4,
      53
    ],
    "bio": "The creator of the serum chooses Steve for his character, knowing that the formula magnifies what is already inside.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Abraham_Erskine",
    "pow": [
      "211521211521",
      "Abraham_Erskine_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 113,
    "name": "Christine Everhart",
    "full": "Christine Everhart",
    "real": "",
    "actor": "Leslie Bibb",
    "t": [
      0,
      2,
      75,
      53
    ],
    "bio": "A reporter confronts Tony with evidence that his company’s weapons have reached civilians.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Christine_Everhart",
    "pow": null,
    "extra": null
  },
  {
    "id": 114,
    "name": "E.V.",
    "full": "E.V.",
    "real": "",
    "actor": "Naomi Watts",
    "t": [
      37
    ],
    "bio": "An artificial assistant built by Peter supports a later version of his Spider-Man suit.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#E.V.",
    "pow": null,
    "extra": null
  },
  {
    "id": 115,
    "name": "James Montgomery Falsworth",
    "full": "James Montgomery Falsworth",
    "real": "",
    "actor": "JJ Feild",
    "t": [
      4,
      53
    ],
    "bio": "A British prisoner rescued by Steve joins the Howling Commandos.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#James_Montgomery_Falsworth",
    "pow": [
      "213313216323",
      "James_Montgomery_Falsworth_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 116,
    "name": "Sonya Falsworth",
    "full": "Sonya Falsworth",
    "real": "",
    "actor": "Olivia Colman",
    "t": [
      60
    ],
    "bio": "A British intelligence officer hunts infiltrators and sees an opportunity in G’iah’s new abilities.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Sonya_Falsworth",
    "pow": null,
    "extra": null
  },
  {
    "id": 117,
    "name": "Fandral the Dashing",
    "full": "Fandral the Dashing",
    "real": "",
    "actor": "Josh Dallas / Zachary Levi",
    "t": [
      3,
      7,
      16,
      53
    ],
    "bio": "A confident Asgardian swordsman risks exile to bring Thor home from Earth.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Fandral_the_Dashing",
    "pow": null,
    "extra": null
  },
  {
    "id": 118,
    "name": "Fen",
    "full": "Fen",
    "real": "",
    "actor": "María Mercedes Coroy",
    "t": [
      29
    ],
    "bio": "Namor’s mother takes a vibranium-altered plant that allows her people to survive underwater.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Fen",
    "pow": null,
    "extra": null
  },
  {
    "id": 119,
    "name": "Bill Fisk",
    "full": "Bill Fisk",
    "real": "",
    "actor": "Domenick Lombardozzi",
    "t": [
      41
    ],
    "bio": "Wilson Fisk’s abusive father shapes his son’s fear of humiliation and his relationship with violence.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Bill_Fisk_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 120,
    "name": "Marlene Fisk",
    "full": "Marlene Fisk",
    "real": "",
    "actor": "Phyllis Somerville",
    "t": [
      41
    ],
    "bio": "Wilson’s mother helps hide a family killing. Her memories later give reporters a lead.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Marlene_Fisk",
    "pow": null,
    "extra": null
  },
  {
    "id": 121,
    "name": "Kingpin",
    "full": "Wilson Fisk / Kingpin",
    "real": "Wilson Fisk",
    "actor": "Vincent D’Onofrio",
    "t": [
      41,
      54,
      61,
      64
    ],
    "bio": "A crime boss learns to wield courts, public opinion and city government as effectively as he uses his fists.",
    "art": [
      "im121",
      48,
      6,
      "#c5b9e0",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Wilson_Fisk_(Marvel_Cinematic_Universe)",
    "pow": [
      "215323215323",
      "Wilson_Fisk_(Earth-616)"
    ],
    "extra": [
      "",
      "A crime boss learns to wield courts, public opinion and city government as effectively as he uses his fists.//Fisk’s ability to rebuild after a defeat comes from controlling both the people who use violence and the people asked to investigate it.",
      "Physical power~His size hides years of practiced close combat.^Political reach~As mayor he can redirect an entire city’s resources against vigilantes.",
      "Daredevil #227–233 · 1986",
      "Born Again shows what Fisk can do with a single piece of information about his opponent."
    ]
  },
  {
    "id": 122,
    "name": "John Flynn",
    "full": "John Flynn",
    "real": "",
    "actor": "Bradley Whitford",
    "t": [
      40,
      53
    ],
    "bio": "Peggy Carter’s supervisor tries to keep her at a desk until a mission proves how badly he has underestimated her.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#John_Flynn",
    "pow": null,
    "extra": null
  },
  {
    "id": 123,
    "name": "Bill Foster",
    "full": "Bill Foster",
    "real": "",
    "actor": "Laurence Fishburne",
    "t": [
      19,
      53
    ],
    "bio": "A former giant-sized operative works with Ava Starr to stabilize her phasing condition.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Bill_Foster",
    "pow": null,
    "extra": null
  },
  {
    "id": 124,
    "name": "Mighty Thor",
    "full": "Jane Foster / Mighty Thor",
    "real": "Jane Foster",
    "actor": "Natalie Portman",
    "t": [
      3,
      7,
      21,
      28
    ],
    "bio": "An astrophysicist once chased a storm to meet Thor. Years later the broken pieces of Mjolnir answer her call, even as each transformation costs her strength.",
    "art": [
      "im124",
      50,
      14,
      "#a2dfff",
      "storm"
    ],
    "src": "https://en.wikipedia.org/wiki/Jane_Foster_(Marvel_Cinematic_Universe)",
    "pow": [
      "213322665377",
      "Jane_Foster_(Earth-616)"
    ],
    "extra": [
      "",
      "An astrophysicist once chased a storm to meet Thor. Years later the broken pieces of Mjolnir answer her call, even as each transformation costs her strength.//Jane has to weigh one more transformation against her chance to recover from cancer. She lifts the hammer again to protect Thor from Gorr.",
      "Reforged Mjolnir~The fragments reunite for Jane and grant the powers of Thor.^Scatter attack~The broken hammerhead separates in flight to strike many targets before reassembling.",
      "The Mighty Thor (2015) #1",
      "Jane’s illness and the price of using Mjolnir run through Jason Aaron’s story."
    ]
  },
  {
    "id": 125,
    "name": "Finesse",
    "full": "Jeanne Foucault / Finesse",
    "real": "Jeanne Foucault",
    "actor": "Anjali Kunapaneni",
    "t": [
      63
    ],
    "bio": "An infiltrator at Oscorp helps Daredevil investigate Norman Osborn in another universe.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jeanne_Foucault_/_Finesse",
    "pow": [
      "215422215422",
      "Jeanne_Foucault_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 126,
    "name": "F.R.I.D.A.Y.",
    "full": "F.R.I.D.A.Y.",
    "real": "",
    "actor": "Kerry Condon",
    "t": [
      10,
      12,
      15,
      18,
      21,
      69,
      67
    ],
    "bio": "When J.A.R.V.I.S. becomes part of Vision, Tony installs a new intelligence to coordinate the armor.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#F.R.I.D.A.Y.",
    "pow": null,
    "extra": null
  },
  {
    "id": 127,
    "name": "Frigga",
    "full": "Frigga",
    "real": "",
    "actor": "Rene Russo",
    "t": [
      3,
      7,
      21,
      28,
      53
    ],
    "bio": "An Asgardian queen teaches Loki magic and gives a time-traveling Thor the advice he needs to keep going.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Frigga",
    "pow": null,
    "extra": null
  },
  {
    "id": 128,
    "name": "Nick Fury",
    "full": "Nick Fury",
    "real": "",
    "actor": "Samuel L. Jackson",
    "t": [
      0,
      2,
      3,
      5,
      8,
      10,
      18,
      20,
      21,
      22,
      60,
      32
    ],
    "bio": "Meeting Carol Danvers changes an agent’s idea of what Earth needs to survive. He starts looking for extraordinary people who can work together.",
    "art": [
      "eg26",
      50,
      30,
      "#7ae2e8",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Nick_Fury_(Marvel_Cinematic_Universe)",
    "pow": [
      "216322216322",
      "Nicholas_Fury_(Earth-616)"
    ],
    "extra": [
      "",
      "Meeting Carol Danvers changes an agent’s idea of what Earth needs to survive. He starts looking for extraordinary people who can work together.//Fury learns to trust Talos, giving the Skrull refugees an ally. Years later their long wait for a home threatens that alliance.",
      "Intelligence network~Fury coordinates field agents and superhuman allies.^S.A.B.E.R.~An orbital station extends his operations beyond Earth.",
      "Strange Tales #135 · 1965",
      "Nick moves from wartime adventures into espionage as the head of S.H.I.E.L.D."
    ]
  },
  {
    "id": 129,
    "name": "Galactus",
    "full": "Galactus",
    "real": "",
    "actor": "Ralph Ineson",
    "t": [
      36,
      9
    ],
    "bio": "A cosmic giant consumes planets to survive. The birth of Franklin Richards offers him a possible escape from that hunger.",
    "art": [
      "ad129_0",
      50,
      50,
      "#b87dff",
      "vortex"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Galactus",
    "pow": null,
    "extra": [
      "",
      "A cosmic giant consumes planets to survive. The birth of Franklin Richards offers him a possible escape from that hunger.//He sends a herald ahead of his ship. The Fantastic Four have to confront a terrifying possibility when they learn why he wants their child.",
      "Power Cosmic~His command of energy operates on a planetary scale.^Heralds~He shares a fraction of that power with scouts who locate worlds for him.",
      "Fantastic Four #48–50 · 1966",
      "The first Galactus trilogy turns an invasion story into a question about whether Earth deserves an exception.",
      "https://share.marvel.com/comics/discover/2511/the-heralds-of-galactus"
    ]
  },
  {
    "id": 130,
    "name": "John Gallo",
    "full": "John Gallo",
    "real": "",
    "actor": "Roger Craig Smith",
    "t": [
      63
    ],
    "bio": "An Oscorp guard becomes part of Norman Osborn’s security ambitions in an alternate New York.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#John_Gallo",
    "pow": null,
    "extra": null
  },
  {
    "id": 131,
    "name": "Phil Gallo",
    "full": "Phil Gallo",
    "real": "",
    "actor": "Michael Gaston",
    "t": [
      64,
      39
    ],
    "bio": "New York’s police commissioner pushes back against Fisk’s campaign against vigilantes.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Phil_Gallo",
    "pow": null,
    "extra": null
  },
  {
    "id": 132,
    "name": "Gamora",
    "full": "Gamora",
    "real": "",
    "actor": "Zoe Saldaña",
    "t": [
      9,
      14,
      18,
      21,
      31
    ],
    "bio": "Thanos raises her as a weapon. Betraying him brings her to the Guardians, but a version from the past has no memory of the life they built.",
    "art": [
      "iw19",
      50,
      10,
      "#77d788",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Gamora_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "Thanos raises her as a weapon. Betraying him brings her to the Guardians, but a version from the past has no memory of the life they built.//Peter wants to restore the relationship he remembers. The new Gamora has a family among the Ravagers and a life she chooses herself.",
      "Augmentation~Thanos’s training and physical alterations enhance her combat ability.^Godslayer~A collapsible sword gives her both reach and a compact close-range weapon.",
      "Strange Tales #180 · 1975",
      "Meet the assassin whose story becomes intertwined with Adam Warlock and the struggle against Thanos."
    ]
  },
  {
    "id": 133,
    "name": "Scorpion",
    "full": "Mac Gargan / Scorpion",
    "real": "Mac Gargan",
    "actor": "Michael Mando",
    "t": [
      15,
      37,
      63
    ],
    "bio": "A weapons buyer injured on a ferry later returns as Scorpion, armed with a mechanical tail.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Mac_Gargan_/_Scorpion",
    "pow": null,
    "extra": null
  },
  {
    "id": 134,
    "name": "G'iah",
    "full": "G'iah",
    "real": "",
    "actor": "Auden L. Ophuls",
    "t": [
      20,
      60
    ],
    "bio": "Talos’s daughter infiltrates Gravik’s movement and gains access to a range of powers harvested from superhuman DNA.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#G'iah",
    "pow": null,
    "extra": null
  },
  {
    "id": 135,
    "name": "Ted Gilbert",
    "full": "Ted Gilbert",
    "real": "",
    "actor": "Mark Gatiss",
    "t": [
      36
    ],
    "bio": "A television host on Earth-828 brings the Fantastic Four into living rooms across the world.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ted_Gilbert",
    "pow": null,
    "extra": null
  },
  {
    "id": 136,
    "name": "Gilgamesh",
    "full": "Gilgamesh",
    "real": "",
    "actor": "Don Lee",
    "t": [
      25
    ],
    "bio": "An Eternal channels cosmic energy into powerful punches and stays beside Thena through her memory crises.",
    "art": [
      "et8",
      50,
      28,
      "#ebb774",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Gilgamesh",
    "pow": [
      "764247764247",
      "Gilgamesh_(Earth-616)"
    ],
    "extra": [
      "",
      "An Eternal channels cosmic energy into powerful punches and stays beside Thena through her memory crises.//He stays in Australia with Thena, choosing years of quiet care over the public life of a hero.",
      "Enhanced strength~He trades blows with creatures far larger than himself.^Cosmic gauntlets~Energy gathers around his fists to add force and protection.",
      "Eternals #13 · 1977",
      "Jack Kirby’s Forgotten One later takes the name Gilgamesh among the Avengers."
    ]
  },
  {
    "id": 137,
    "name": "Corvus Glaive",
    "full": "Corvus Glaive",
    "real": "",
    "actor": "Fred Tatasciore",
    "t": [
      18,
      21,
      53
    ],
    "bio": "A member of the Black Order wounds Vision with a blade that interferes with his ability to phase.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Corvus_Glaive",
    "pow": null,
    "extra": null
  },
  {
    "id": 138,
    "name": "Muse",
    "full": "Heather Glenn / Muse",
    "real": "Heather Glenn",
    "actor": "Margarita Levieva",
    "t": [
      64
    ],
    "bio": "A therapist’s encounter with Muse changes her life and her relationship with masked vigilantes.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Heather_Glenn_/_Muse",
    "pow": [
      "211222211222",
      "Heather_Glenn_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 139,
    "name": "Ma Gnucci",
    "full": "Ma Gnucci",
    "real": "",
    "actor": "Judith Light",
    "t": [
      70
    ],
    "bio": "The head of the Gnucci family puts a price on the Punisher’s head.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ma_Gnucci",
    "pow": null,
    "extra": null
  },
  {
    "id": 140,
    "name": "Gorr the God Butcher",
    "full": "Gorr the God Butcher",
    "real": "",
    "actor": "Christian Bale",
    "t": [
      28
    ],
    "bio": "A grieving father finds the Necrosword and hunts gods until a final choice gives him a way to save his daughter.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Gorr_the_God_Butcher",
    "pow": null,
    "extra": null
  },
  {
    "id": 141,
    "name": "Grandmaster",
    "full": "Grandmaster",
    "real": "",
    "actor": "Jeff Goldblum",
    "t": [
      14,
      16,
      72,
      53
    ],
    "bio": "Sakaar’s ruler keeps his population entertained by forcing captives into gladiatorial combat.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Grandmaster",
    "pow": null,
    "extra": null
  },
  {
    "id": 142,
    "name": "Gravik",
    "full": "Gravik",
    "real": "",
    "actor": "Kingsley Ben-Adir",
    "t": [
      60
    ],
    "bio": "A Skrull rebel leader uses stolen DNA to add superhuman abilities to his natural shapeshifting.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Gravik",
    "pow": null,
    "extra": null
  },
  {
    "id": 143,
    "name": "Phil Grayfield",
    "full": "Phil Grayfield",
    "real": "",
    "actor": "Roger Craig Smith",
    "t": [
      63
    ],
    "bio": "A coach trains high-school football players in an alternate version of Peter’s neighborhood.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Phil_Grayfield",
    "pow": null,
    "extra": null
  },
  {
    "id": 144,
    "name": "Jean Grey",
    "full": "Jean Grey",
    "real": "",
    "actor": "Sadie Sink",
    "t": [
      37
    ],
    "bio": "A gifted mutant can enter other minds. Her connection to her sister makes that ability deeply personal.",
    "art": [
      "ad144_2",
      52,
      48,
      "#f87e43",
      "hex"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jean_Grey",
    "pow": [
      "264332774372",
      "Jean_Grey_(Earth-616)"
    ],
    "extra": [
      "",
      "A gifted mutant can enter other minds. Her connection to her sister makes that ability deeply personal.//Hunted by Damage Control, she crosses paths with Peter Parker. Reaching into another mind can expose memories she was never supposed to see.",
      "Telepathy~She can hear thoughts and project her own influence into other minds.^Telekinesis~Mental force lets her move physical objects without touching them.",
      "X-Men #101 · 1976",
      "The Phoenix story begins with a transformation that reshapes Jean’s future in the comics."
    ]
  },
  {
    "id": 145,
    "name": "Sara Grey",
    "full": "Sara Grey",
    "real": "",
    "actor": "Olivia Booth-Ford",
    "t": [
      37
    ],
    "bio": "Jean’s older sister helps her learn to use the mental powers they share.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Sara_Grey",
    "pow": null,
    "extra": null
  },
  {
    "id": 146,
    "name": "Grills",
    "full": "Grills",
    "real": "",
    "actor": "Clayton English",
    "t": [
      54
    ],
    "bio": "A firefighter retrieves the Ronin suit and helps Clint through his group of live-action role-players.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Grills",
    "pow": null,
    "extra": null
  },
  {
    "id": 147,
    "name": "The Thing",
    "full": "Ben Grimm / The Thing",
    "real": "Ben Grimm",
    "actor": "Ebon Moss-Bachrach",
    "t": [
      36,
      38,
      46
    ],
    "bio": "A trip into space covers a pilot in rock. Ben struggles with losing his old appearance while using his new strength to protect others.",
    "art": [
      "ben0",
      47,
      30,
      "#f1ad64",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ben_Grimm_/_The_Thing",
    "pow": [
      "615326615326",
      "Benjamin_Grimm_(Earth-616)"
    ],
    "extra": [
      "",
      "A trip into space covers a pilot in rock. Ben struggles with losing his old appearance while using his new strength to protect others.//His closest friend Reed searches for solutions in the lab. Ben often gets further simply by listening to the people who need them.",
      "Rock armor~The cosmic transformation gives him a dense protective exterior.^Heavy lifting~His strength lets him hold up structures that would crush an ordinary person.",
      "Fantastic Four #51 · 1966",
      "This Man, This Monster! examines Ben’s humanity through a scientist who steals his powers."
    ]
  },
  {
    "id": 148,
    "name": "Groot",
    "full": "Groot",
    "real": "",
    "actor": "Vin Diesel",
    "t": [
      9,
      14,
      18,
      21,
      28,
      59,
      31
    ],
    "bio": "One tree sacrifices himself to shelter the Guardians. The sapling they raise becomes a different person with the same instinct to protect his family.",
    "art": [
      "eg29",
      50,
      32,
      "#acd877",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Groot_(Marvel_Cinematic_Universe)",
    "pow": [
      "434337434337",
      "Groot_(Earth-616)"
    ],
    "extra": [
      "",
      "One tree sacrifices himself to shelter the Guardians. The sapling they raise becomes a different person with the same instinct to protect his family.//A teenage Groot sacrifices an arm to complete Stormbreaker. As he matures, his limbs become tools for carrying and shielding an entire group.",
      "Regrowth~A living branch can put down roots and grow again.^Branching~Groot rapidly changes the reach, thickness and shape of his limbs.",
      "Guardians of the Galaxy (2008) #1",
      "Watch a character who began as a monster become indispensable to a team of cosmic misfits.",
      "https://share.marvel.com/comics/discover/1974/groot"
    ]
  },
  {
    "id": 149,
    "name": "Justin Hammer",
    "full": "Justin Hammer",
    "real": "",
    "actor": "Sam Rockwell",
    "t": [
      2,
      73,
      53
    ],
    "bio": "A rival arms manufacturer hires Ivan Vanko to copy Stark’s technology and loses control of an army of drones.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Justin_Hammer",
    "pow": [
      "211522211522",
      "Justin_Hammer_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 150,
    "name": "Maya Hansen",
    "full": "Maya Hansen",
    "real": "",
    "actor": "Rebecca Hall",
    "t": [
      6
    ],
    "bio": "A botanist develops a regenerative therapy that becomes a weapon in Killian’s hands.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Maya_Hansen",
    "pow": [
      "212622212622",
      "Maya_Hansen_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 151,
    "name": "Agatha Harkness",
    "full": "Agatha Harkness",
    "real": "",
    "actor": "Kathryn Hahn",
    "t": [
      50,
      62
    ],
    "bio": "A witch who absorbs magic comes to Westview to learn Wanda’s secret. Stripped of power, she assembles a coven for a dangerous journey.",
    "art": [
      "ad151_0",
      46,
      35,
      "#b840fb",
      "hex"
    ],
    "src": "https://en.wikipedia.org/wiki/Agatha_Harkness_(Marvel_Cinematic_Universe)",
    "pow": [
      "161411161471",
      "Agatha_Harkness_(Earth-616)"
    ],
    "extra": [
      "",
      "A witch who absorbs magic comes to Westview to learn Wanda’s secret. Stripped of power, she assembles a coven for a dangerous journey.//Traveling with Billy forces her to face what happened to her son and how a song the two invented turned into a promise other witches would die for.",
      "Absorption~A direct magical attack can give Agatha power to drain from her attacker.^Knowledge~Even without her old reserves she knows how a spell works and how to exploit its limits.",
      "Fantastic Four #94 · 1970",
      "Agatha’s first assignment in print involves protecting Franklin Richards."
    ]
  },
  {
    "id": 152,
    "name": "Evanora Harkness",
    "full": "Evanora Harkness",
    "real": "",
    "actor": "Kate Forbes",
    "t": [
      50,
      62
    ],
    "bio": "Agatha’s mother leads a coven that tries to punish forbidden magic and discovers her daughter can turn their power against them.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Evanora_Harkness",
    "pow": null,
    "extra": null
  },
  {
    "id": 153,
    "name": "Roger Harrington",
    "full": "Roger Harrington",
    "real": "",
    "actor": "Martin Starr",
    "t": [
      1,
      15,
      22,
      26,
      37
    ],
    "bio": "A science teacher tries to keep Midtown students safe on trips repeatedly interrupted by superhero battles.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Roger_Harrington",
    "pow": null,
    "extra": null
  },
  {
    "id": 154,
    "name": "Arthur Harrow",
    "full": "Arthur Harrow",
    "real": "",
    "actor": "Ethan Hawke",
    "t": [
      55
    ],
    "bio": "A former avatar of Khonshu embraces Ammit’s promise to stop wrongdoing before it happens.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Arthur_Harrow",
    "pow": null,
    "extra": null
  },
  {
    "id": 155,
    "name": "Tyler Hayward",
    "full": "Tyler Hayward",
    "real": "",
    "actor": "Josh Stamberg",
    "t": [
      50
    ],
    "bio": "The director of S.W.O.R.D. treats Westview as an opportunity to bring a powerful artificial body back online.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Tyler_Hayward",
    "pow": null,
    "extra": null
  },
  {
    "id": 156,
    "name": "Heimdall",
    "full": "Heimdall",
    "real": "",
    "actor": "Idris Elba",
    "t": [
      3,
      7,
      10,
      16,
      18,
      28,
      53
    ],
    "bio": "Asgard’s watchman can see across realms. His last use of the Bifrost sends a warning to Earth.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Heimdall",
    "pow": [
      "314235314235",
      "Heimdall_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 157,
    "name": "Hela",
    "full": "Hela",
    "real": "",
    "actor": "Cate Blanchett",
    "t": [
      16,
      53
    ],
    "bio": "Odin’s firstborn returns to claim Asgard. The land itself fuels her ability to conjure blades and crush resistance.",
    "art": [
      "ad157_0",
      66,
      44,
      "#38e892",
      "shards"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Hela",
    "pow": null,
    "extra": [
      "",
      "Odin’s firstborn returns to claim Asgard. The land itself fuels her ability to conjure blades and crush resistance.//The palace murals tell a story Odin tried to bury. Hela led his earlier conquests before her ambition began to frighten him.",
      "Necroswords~She conjures blades ranging from daggers to enormous spikes.^Eternal Flame~The fire in Odin’s vault raises her old army and the wolf Fenris.",
      "Journey into Mystery #102 · 1964",
      "The comics introduce an underworld ruler whose family history differs from her role as Odin’s firstborn.",
      "https://latency.marvel.com/comics/discover/499/hela"
    ]
  },
  {
    "id": 158,
    "name": "Hercules",
    "full": "Hercules",
    "real": "",
    "actor": "Brett Goldstein",
    "t": [
      28
    ],
    "bio": "Zeus sends his son to settle a grievance with Thor after a confrontation in Omnipotence City.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Hercules",
    "pow": null,
    "extra": null
  },
  {
    "id": 159,
    "name": "High Evolutionary",
    "full": "High Evolutionary",
    "real": "",
    "actor": "Chukwudi Iwuji",
    "t": [
      31
    ],
    "bio": "A genetic engineer tries to design a perfect society. Rocket’s ability to solve a problem he cannot turns curiosity into obsession.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#High_Evolutionary",
    "pow": null,
    "extra": null
  },
  {
    "id": 160,
    "name": "Maria Hill",
    "full": "Maria Hill",
    "real": "",
    "actor": "Cobie Smulders",
    "t": [
      5,
      8,
      10,
      18,
      21,
      39,
      60,
      22,
      53
    ],
    "bio": "Fury’s closest field partner helps hold the Avengers together after HYDRA infiltrates S.H.I.E.L.D.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Maria_Hill",
    "pow": [
      "214422214422",
      "Maria_Hill_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 161,
    "name": "Benjamin Hochberg",
    "full": "Benjamin Hochberg",
    "real": "",
    "actor": "John Benjamin Hickey",
    "t": [
      64,
      42
    ],
    "bio": "New York’s district attorney becomes part of the machinery behind Fisk’s administration.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Benjamin_Hochberg",
    "pow": null,
    "extra": null
  },
  {
    "id": 162,
    "name": "Happy Hogan",
    "full": "Happy Hogan",
    "real": "",
    "actor": "Jon Favreau",
    "t": [
      0,
      2,
      6,
      15,
      21,
      22,
      26,
      33,
      53
    ],
    "bio": "Tony’s driver becomes head of security and later helps Peter cope with losing his mentor.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Happy_Hogan",
    "pow": null,
    "extra": null
  },
  {
    "id": 163,
    "name": "Hogun the Grim",
    "full": "Hogun the Grim",
    "real": "",
    "actor": "Tadanobu Asano",
    "t": [
      3,
      7,
      16,
      53
    ],
    "bio": "One of the Warriors Three leads Asgard’s soldiers against Hela when she returns.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Hogun_the_Grim",
    "pow": null,
    "extra": null
  },
  {
    "id": 164,
    "name": "Mister Immortal",
    "full": "Craig Hollis / Mister Immortal",
    "real": "Craig Hollis",
    "actor": "David Pasquesi",
    "t": [
      57
    ],
    "bio": "An immortal client would sooner die and come back than have a difficult conversation with a spouse.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Craig_Hollis_/_Mister_Immortal",
    "pow": [
      "713222713222",
      "Craig_Hollis_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 165,
    "name": "Phineas Horton",
    "full": "Phineas Horton",
    "real": "",
    "actor": "Paul Bettany",
    "t": [
      69
    ],
    "bio": "A robotics pioneer builds a synthetic person in memory of his son James.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Phineas_Horton",
    "pow": [
      "212622212622",
      "Phineas_Horton_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 166,
    "name": "Battlestar",
    "full": "Lemar Hoskins / Battlestar",
    "real": "Lemar Hoskins",
    "actor": "Clé Bennett",
    "t": [
      51
    ],
    "bio": "John Walker’s closest friend tries to keep the new Captain America grounded during the hunt for the Flag Smashers.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Lemar_Hoskins_/_Battlestar",
    "pow": [
      "614224614224",
      "Lemar_Hoskins_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 167,
    "name": "Howard the Duck",
    "full": "Howard the Duck",
    "real": "",
    "actor": "Seth Green",
    "t": [
      9,
      14,
      21,
      31,
      53
    ],
    "bio": "An outspoken duck escapes the Collector’s museum and later joins the battle for Earth.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Howard_the_Duck",
    "pow": null,
    "extra": null
  },
  {
    "id": 168,
    "name": "Curtis Hoyle",
    "full": "Curtis Hoyle",
    "real": "",
    "actor": "Jason R. Moore",
    "t": [
      46,
      70
    ],
    "bio": "A veteran helps former soldiers adjust to civilian life while trying to keep Frank Castle alive.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Curtis_Hoyle",
    "pow": null,
    "extra": null
  },
  {
    "id": 169,
    "name": "Hunter B-15",
    "full": "Hunter B-15 / Verity Willis",
    "real": "Verity Willis",
    "actor": "Wunmi Mosaku",
    "t": [
      52,
      33
    ],
    "bio": "A TVA hunter learns she once had a life on a timeline. That memory changes which side she defends.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Hunter_B-15_/_Verity_Willis",
    "pow": null,
    "extra": null
  },
  {
    "id": 170,
    "name": "Hunter X-05",
    "full": "Hunter X-05 / Brad Wolfe",
    "real": "Brad Wolfe",
    "actor": "Rafael Casal",
    "t": [
      52
    ],
    "bio": "A hunter abandons his post to live as a movie star on a branch of the timeline.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Hunter_X-05_/_Brad_Wolfe",
    "pow": null,
    "extra": null
  },
  {
    "id": 171,
    "name": "Ikaris",
    "full": "Ikaris",
    "real": "",
    "actor": "Richard Madden",
    "t": [
      25,
      67
    ],
    "bio": "Flight and beams of cosmic energy make him a formidable Eternal. Loyalty to his mission drives him into conflict with Sersi.",
    "art": [
      "et9",
      50,
      25,
      "#589dff",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ikaris",
    "pow": [
      "766255766275",
      "Ikaris_(Earth-616)"
    ],
    "extra": [
      "",
      "Flight and beams of cosmic energy make him a formidable Eternal. Loyalty to his mission drives him into conflict with Sersi.//A plan to keep the others loyal forces him to choose between the mission and the person he has loved for centuries.",
      "Flight~Ikaris can take a fight into the sky.^Eye beams~Focused cosmic energy lets him attack from a distance.",
      "Eternals #1 · 1976",
      "Ikaris guides human explorers into the ancient history of the Celestials."
    ]
  },
  {
    "id": 172,
    "name": "Jason Ionello",
    "full": "Jason Ionello",
    "real": "",
    "actor": "Jorge Lendeborg Jr.",
    "t": [
      15,
      22
    ],
    "bio": "A Midtown student anchors the school news alongside Betty Brant.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jason_Ionello",
    "pow": [
      "212322212322",
      "Jason_Ionello_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 173,
    "name": "Darryl Jacobson",
    "full": "Darryl Jacobson",
    "real": "",
    "actor": "Daley Pearson",
    "t": [
      71,
      72,
      28
    ],
    "bio": "Thor’s former roommate eventually becomes a tour guide in New Asgard.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Darryl_Jacobson",
    "pow": null,
    "extra": null
  },
  {
    "id": 174,
    "name": "Luke Jacobson",
    "full": "Luke Jacobson",
    "real": "",
    "actor": "Griffin Matthews",
    "t": [
      57
    ],
    "bio": "A designer makes clothing that survives superhuman transformations and builds suits for masked clients.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Luke_Jacobson",
    "pow": null,
    "extra": null
  },
  {
    "id": 175,
    "name": "J. Jonah Jameson",
    "full": "J. Jonah Jameson",
    "real": "",
    "actor": "J. K. Simmons",
    "t": [
      22,
      26,
      76
    ],
    "bio": "A broadcaster uses Mysterio’s recording to reveal Spider-Man’s identity to the world.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#J._Jonah_Jameson",
    "pow": null,
    "extra": null
  },
  {
    "id": 176,
    "name": "J.A.R.V.I.S.",
    "full": "J.A.R.V.I.S.",
    "real": "",
    "actor": "Paul Bettany",
    "t": [
      0,
      2,
      5,
      6,
      10
    ],
    "bio": "Tony’s artificial assistant resists Ultron from inside the internet. Part of its design becomes the starting point for Vision.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/J.A.R.V.I.S.",
    "pow": null,
    "extra": null
  },
  {
    "id": 177,
    "name": "Edwin Jarvis",
    "full": "Edwin Jarvis",
    "real": "",
    "actor": "James D’Arcy",
    "t": [
      40,
      21
    ],
    "bio": "Howard Stark’s butler becomes Peggy Carter’s partner on covert investigations.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Edwin_Jarvis_(Marvel_Cinematic_Universe)",
    "pow": [
      "213322213322",
      "Edwin_Jarvis_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 178,
    "name": "Jentorra",
    "full": "Jentorra",
    "real": "",
    "actor": "Katy O'Brian",
    "t": [
      30
    ],
    "bio": "A resistance leader fights Kang’s regime in the Quantum Realm.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jentorra",
    "pow": null,
    "extra": null
  },
  {
    "id": 179,
    "name": "Synthetic Man",
    "full": "J.I.M. / Synthetic Man",
    "real": "J.I.M.",
    "actor": "Paul Bettany",
    "t": [
      4,
      69
    ],
    "bio": "Phineas Horton builds a synthetic being modeled on the son he lost.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#J.I.M._/_Synthetic_Man",
    "pow": null,
    "extra": null
  },
  {
    "id": 180,
    "name": "Gabe Jones",
    "full": "Gabe Jones",
    "real": "",
    "actor": "Derek Luke",
    "t": [
      4,
      53
    ],
    "bio": "A multilingual soldier joins the Howling Commandos after Steve frees prisoners from HYDRA.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Gabe_Jones",
    "pow": null,
    "extra": null
  },
  {
    "id": 181,
    "name": "Jessica Jones",
    "full": "Jessica Jones",
    "real": "",
    "actor": "Krysten Ritter",
    "t": [
      42,
      45,
      64
    ],
    "bio": "A private investigator with superhuman strength hunts the man who once controlled her mind.",
    "art": [
      "ad181_1",
      55,
      31,
      "#9363fd",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Jessica_Jones_(Marvel_Cinematic_Universe)",
    "pow": [
      "413234413234",
      "Jessica_Jones_(Earth-616)"
    ],
    "extra": [
      "",
      "A private investigator with superhuman strength hunts the man who once controlled her mind.//Jessica opens Alias Investigations to work on her own terms. She later brings an investigator’s skepticism to the Defenders.",
      "Enhanced physique~Strength and durability make her capable of great leaps.^Resistance~She can defy Kilgrave’s spoken instructions, giving his other victims a way out.",
      "Alias #1 · 2001",
      "A missing-person case forces a former costumed hero to deal with her past."
    ]
  },
  {
    "id": 182,
    "name": "MJ",
    "full": "Michelle \"MJ\" Jones-Watson",
    "real": "Michelle \"MJ\" Jones-Watson",
    "actor": "Zendaya",
    "t": [
      15,
      22,
      26,
      37
    ],
    "bio": "Peter’s observant classmate works out his secret. After a spell erases her memories of him, Peter lets her begin again.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/MJ_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 183,
    "name": "Iron Fist",
    "full": "Jorani / Iron Fist",
    "real": "Jorani",
    "actor": "Jona Xiao",
    "t": [
      66
    ],
    "bio": "A medieval protector of K’un-Lun channels chi into the Iron Fist and encounters Wakandan warriors.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jorani_/_Iron_Fist",
    "pow": null,
    "extra": null
  },
  {
    "id": 184,
    "name": "Josie",
    "full": "Josie",
    "real": "",
    "actor": "Susan Varon",
    "t": [
      41
    ],
    "bio": "A Hell’s Kitchen bar owner gives Matt, Foggy and Karen a familiar place to regroup.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Josie_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 185,
    "name": "Kaecilius",
    "full": "Kaecilius",
    "real": "",
    "actor": "Mads Mikkelsen",
    "t": [
      13,
      53
    ],
    "bio": "A disillusioned sorcerer steals pages from a forbidden book to bring Earth into Dormammu’s realm.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kaecilius",
    "pow": null,
    "extra": null
  },
  {
    "id": 186,
    "name": "Kahhori",
    "full": "Kahhori",
    "real": "",
    "actor": "Devery Jacobs",
    "t": [
      53,
      67
    ],
    "bio": "A Mohawk woman enters waters changed by the Space Stone and learns to open portals to defend her people.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Kahhori",
    "pow": null,
    "extra": null
  },
  {
    "id": 187,
    "name": "Jennifer Kale",
    "full": "Jennifer Kale",
    "real": "",
    "actor": "Sasheer Zamata",
    "t": [
      62
    ],
    "bio": "A potions expert loses her coven and her magic, then joins Agatha’s journey to reclaim her craft.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Jennifer_Kale",
    "pow": [
      "262422262422",
      "Jennifer_Kale_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 188,
    "name": "Kamran",
    "full": "Kamran",
    "real": "",
    "actor": "Rish Shah",
    "t": [
      56
    ],
    "bio": "A transfer of power from his mother leaves Kamran struggling to control dangerous bursts of hard light.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kamran",
    "pow": null,
    "extra": null
  },
  {
    "id": 189,
    "name": "Kang the Conqueror",
    "full": "Kang the Conqueror",
    "real": "",
    "actor": "Jonathan Majors",
    "t": [
      30,
      52
    ],
    "bio": "An exiled time traveler needs Pym particles to repair his damaged engine. If he escapes the Quantum Realm, entire timelines are at risk.",
    "art": [
      "kang1",
      47,
      37,
      "#628aff",
      "clock"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kang_the_Conqueror",
    "pow": null,
    "extra": [
      "",
      "An exiled time traveler needs Pym particles to repair his damaged engine. If he escapes the Quantum Realm, entire timelines are at risk.//He offers Scott the time he missed with his daughter, turning the very thing Scott wants most into leverage.",
      "Armor~A powered suit produces shields and destructive blasts.^Time travel~A functioning multiversal engine lets him cross timelines. Sabotage leaves him trapped.",
      "Avengers #8 · 1964",
      "Kang attacks the team with technology from a distant future."
    ]
  },
  {
    "id": 190,
    "name": "Red Dagger",
    "full": "Kareem / Red Dagger",
    "real": "Kareem",
    "actor": "Aramis Knight",
    "t": [
      56
    ],
    "bio": "A member of the Red Daggers protects Karachi and helps Kamala understand her family’s connection to another dimension.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kareem_/_Red_Dagger",
    "pow": null,
    "extra": null
  },
  {
    "id": 191,
    "name": "Karen",
    "full": "Karen",
    "real": "",
    "actor": "Jennifer Connelly",
    "t": [
      15,
      22
    ],
    "bio": "An artificial assistant inside Peter’s Stark suit can select web combinations and unlock advanced combat features.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Karen",
    "pow": null,
    "extra": null
  },
  {
    "id": 192,
    "name": "Vasily Karpov",
    "full": "Vasily Karpov",
    "real": "",
    "actor": "Gene Farber",
    "t": [
      12,
      53
    ],
    "bio": "A HYDRA officer uses a book of trigger words to control the Winter Soldier.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Vasily_Karpov",
    "pow": null,
    "extra": null
  },
  {
    "id": 193,
    "name": "Kazi",
    "full": "Kazi",
    "real": "",
    "actor": "Fra Fee",
    "t": [
      54
    ],
    "bio": "A Tracksuit Mafia enforcer struggles between his loyalty to Fisk and his closeness to Maya.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kazi",
    "pow": null,
    "extra": null
  },
  {
    "id": 194,
    "name": "Harley Keener",
    "full": "Harley Keener",
    "real": "",
    "actor": "Ty Simpkins",
    "t": [
      6,
      21
    ],
    "bio": "A young inventor in Tennessee helps Tony repair his damaged armor and recover his confidence.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Harley_Keener",
    "pow": null,
    "extra": null
  },
  {
    "id": 195,
    "name": "Ms. Marvel",
    "full": "Kamala Khan / Ms. Marvel",
    "real": "Kamala Khan",
    "actor": "Iman Vellani",
    "t": [
      56,
      32
    ],
    "bio": "A superhero fan discovers that a family bangle helps her turn light into solid platforms, shields and an enormous fist.",
    "art": [
      "msm2",
      50,
      31,
      "#ae8bfd",
      "shards"
    ],
    "src": "https://en.wikipedia.org/wiki/Kamala_Khan_(Marvel_Cinematic_Universe)",
    "pow": [
      "412222412234",
      "Kamala_Khan_(Earth-616)"
    ],
    "extra": [
      "",
      "A superhero fan discovers that a family bangle helps her turn light into solid platforms, shields and an enormous fist.//An encounter with Carol and Monica turns her fandom into field experience. Back on Earth she starts recruiting heroes of her own generation.",
      "Hard light~Kamala shapes solid steps, shields and striking surfaces.^Embiggen~She wraps herself in a much larger projected body.",
      "Ms. Marvel (2014) #1",
      "The original Kamala stretches and changes her body after exposure to Terrigen mist."
    ]
  },
  {
    "id": 196,
    "name": "Yusuf Khan",
    "full": "Yusuf Khan",
    "real": "",
    "actor": "Mohan Kapur",
    "t": [
      56,
      64,
      32
    ],
    "bio": "Kamala’s father supports a daughter whose ambitions reach far beyond Jersey City.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Yusuf_Khan",
    "pow": null,
    "extra": null
  },
  {
    "id": 197,
    "name": "Khonshu",
    "full": "Khonshu",
    "real": "",
    "actor": "F. Murray Abraham",
    "t": [
      55,
      67
    ],
    "bio": "The Egyptian moon god saves Marc’s life and demands service in exchange for supernatural armor and healing.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Khonshu",
    "pow": [
      "662624662674",
      "Khonshu_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 198,
    "name": "Mandarin",
    "full": "Aldrich Killian / Mandarin",
    "real": "Aldrich Killian",
    "actor": "Guy Pearce",
    "t": [
      6
    ],
    "bio": "A rejected scientist turns Extremis into an army and hires an actor to distract the public from its failures.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Aldrich_Killian_/_Mandarin",
    "pow": null,
    "extra": null
  },
  {
    "id": 199,
    "name": "Angie Kim",
    "full": "Angie Kim",
    "real": "",
    "actor": "Ruibo Qian",
    "t": [
      64,
      42
    ],
    "bio": "A detective helps the resistance investigate corruption inside New York’s police department.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Angie_Kim",
    "pow": null,
    "extra": null
  },
  {
    "id": 200,
    "name": "John King",
    "full": "John King",
    "real": "",
    "actor": "Manny Montana",
    "t": [
      65
    ],
    "bio": "A knife specialist joins his cousin Parker Robbins on high-risk thefts in Chicago.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#John_King",
    "pow": null,
    "extra": null
  },
  {
    "id": 201,
    "name": "Kingo",
    "full": "Kingo",
    "real": "",
    "actor": "Kumail Nanjiani",
    "t": [
      25,
      53
    ],
    "bio": "An Eternal fires energy from his hands and builds a Bollywood dynasty by posing as his own descendants.",
    "art": [
      "et7",
      50,
      24,
      "#f49068",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kingo",
    "pow": null,
    "extra": [
      "",
      "An Eternal fires energy from his hands and builds a Bollywood dynasty by posing as his own descendants.//He refuses to fight his family over the Emergence. Even after stepping away from the conflict, he must answer to Arishem.",
      "Finger blasts~He aims small bolts of energy with his hands.^Charged shot~Concentrating cosmic power between both hands produces a larger attack.",
      "Eternals (2006) #1–7",
      "Compare the team’s modern lives with Kingo’s decision to live in the spotlight."
    ]
  },
  {
    "id": 202,
    "name": "Ulysses Klaue",
    "full": "Ulysses Klaue",
    "real": "",
    "actor": "Andy Serkis",
    "t": [
      10,
      17,
      53
    ],
    "bio": "A smuggler sells stolen vibranium and replaces a lost arm with a powerful sonic weapon.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ulysses_Klaue",
    "pow": null,
    "extra": null
  },
  {
    "id": 203,
    "name": "Cameron Klein",
    "full": "Cameron Klein",
    "real": "",
    "actor": "Aaron Himelstein",
    "t": [
      8,
      10
    ],
    "bio": "A S.H.I.E.L.D. technician refuses to launch lethal carriers even with a gun pointed at him.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Cameron_Klein",
    "pow": null,
    "extra": null
  },
  {
    "id": 204,
    "name": "Korath",
    "full": "Korath",
    "real": "",
    "actor": "Djimon Hounsou",
    "t": [
      9,
      20,
      53
    ],
    "bio": "A Kree pursuer hunts Peter Quill for the Orb and serves Ronan in battle.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Korath",
    "pow": null,
    "extra": null
  },
  {
    "id": 205,
    "name": "Korg",
    "full": "Korg",
    "real": "",
    "actor": "Taika Waititi",
    "t": [
      16,
      21,
      28
    ],
    "bio": "A rock-skinned gladiator helps Thor escape Sakaar and becomes a storyteller in New Asgard.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Korg",
    "pow": null,
    "extra": null
  },
  {
    "id": 206,
    "name": "Kro",
    "full": "Kro",
    "real": "",
    "actor": "Bill Skarsgård",
    "t": [
      25
    ],
    "bio": "A Deviant evolves by absorbing Eternal abilities, gaining healing, strength and the capacity to speak.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kro",
    "pow": null,
    "extra": null
  },
  {
    "id": 207,
    "name": "Krugarr",
    "full": "Krugarr",
    "real": "",
    "actor": "",
    "t": [
      14,
      31
    ],
    "bio": "A Ravager sorcerer uses glowing spells to communicate with his fellow captains.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Krugarr",
    "pow": null,
    "extra": null
  },
  {
    "id": 208,
    "name": "Heinz Kruger",
    "full": "Heinz Kruger",
    "real": "",
    "actor": "Richard Armitage",
    "t": [
      4,
      53
    ],
    "bio": "A HYDRA spy kills Erskine after the first successful American super-soldier experiment.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Heinz_Kruger",
    "pow": [
      "213222213222",
      "Heinz_Kruger_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 209,
    "name": "Krylar",
    "full": "Krylar",
    "real": "",
    "actor": "Bill Murray",
    "t": [
      30
    ],
    "bio": "Janet’s former resistance ally trades rebellion for a comfortable position under Kang.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Krylar",
    "pow": null,
    "extra": null
  },
  {
    "id": 210,
    "name": "Kurt",
    "full": "Kurt",
    "real": "",
    "actor": "David Dastmalchian",
    "t": [
      11,
      19,
      53
    ],
    "bio": "A hacker supports Scott Lang’s crew, bringing technical skill and a healthy fear of folklore.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kurt",
    "pow": null,
    "extra": null
  },
  {
    "id": 211,
    "name": "Kwai Jun-Fan",
    "full": "Kwai Jun-Fan",
    "real": "",
    "actor": "Allen Deng",
    "t": [
      53
    ],
    "bio": "In an alternate Wild West, a boy helps Shang-Chi and Kate Bishop search for missing workers.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Kwai_Jun-Fan",
    "pow": null,
    "extra": null
  },
  {
    "id": 212,
    "name": "Cassie Lang",
    "full": "Cassie Lang",
    "real": "",
    "actor": "Abby Ryder Fortson / Emma Fuhrmann / Kathryn Newton",
    "t": [
      11,
      19,
      21,
      30,
      38
    ],
    "bio": "Years apart from Scott turn a curious child into a young scientist who builds a quantum signal device and learns to change size.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Cassie_Lang",
    "pow": null,
    "extra": null
  },
  {
    "id": 213,
    "name": "Ant-Man",
    "full": "Scott Lang / Ant-Man",
    "real": "Scott Lang",
    "actor": "Paul Rudd",
    "t": [
      11,
      12,
      19,
      21,
      30,
      38
    ],
    "bio": "A burglar gets a second chance when Hank Pym needs someone who can break into his old company. Scott later turns a quantum accident into a route through time.",
    "art": [
      "eg9",
      50,
      31,
      "#ff6355",
      "clock"
    ],
    "src": "https://en.wikipedia.org/wiki/Scott_Lang_(Marvel_Cinematic_Universe)",
    "pow": [
      "234422534435",
      "Scott_Lang_(Earth-616)"
    ],
    "extra": [
      "",
      "A burglar gets a second chance when Hank Pym needs someone who can break into his old company. Scott later turns a quantum accident into a route through time.//The years he misses while trapped in the Quantum Realm matter most when he sees how much Cassie has grown.",
      "Pym particles~The suit shrinks the distance between atoms while retaining striking force.^Giant-Man~Reversing the process turns Scott into a giant for short periods.",
      "Marvel Premiere #47–48 · 1979",
      "Scott’s first outing in the stolen suit begins with a desperate attempt to help Cassie."
    ]
  },
  {
    "id": 214,
    "name": "Laufey",
    "full": "Laufey",
    "real": "",
    "actor": "Colm Feore",
    "t": [
      3,
      53
    ],
    "bio": "The Frost Giant king tries to reclaim a stolen relic and becomes part of Loki’s plan to prove himself to Odin.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Laufey",
    "pow": null,
    "extra": null
  },
  {
    "id": 215,
    "name": "Sylvie",
    "full": "Sylvie Laufeydottir",
    "real": "Sylvie Laufeydottir",
    "actor": "Sophia Di Martino",
    "t": [
      52
    ],
    "bio": "A child taken by the TVA learns to live inside apocalypses. Her enchantment lets her reach memories buried even from their owners.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Sylvie_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 216,
    "name": "Loki",
    "full": "Loki Laufeyson",
    "real": "Loki Laufeyson",
    "actor": "Tom Hiddleston",
    "t": [
      3,
      5,
      7,
      16,
      18,
      21,
      52,
      38
    ],
    "bio": "An adopted prince fights for a throne, dies defending his brother and gets a second chance through a branch in time.",
    "art": [
      "lok4",
      50,
      37,
      "#4fde94",
      "clock"
    ],
    "src": "https://en.wikipedia.org/wiki/Loki_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "A throne with no audience",
      "Learning that he was born a Frost Giant makes Loki question every memory of growing up beside Thor. His attempt to conquer New York fails. Years later he dies confronting Thanos.//A branch of that same prince escapes New York with the Tesseract. At the TVA he meets Sylvie and Mobius, learns that timelines can be pruned and spends centuries trying to fix the Temporal Loom. He ultimately holds the branches together himself.",
      "Illusion~Projections misdirect an opponent and give Loki time to think.^Enchantment~Sylvie shows him how two minds can combine to reach an immense creature.^Time slipping~Control over when he appears lets him revisit decisions and sustain diverging timelines.",
      "Journey into Mystery #85 · 1962",
      "Loki: Agent of Asgard (2014) explores what happens when a trickster tries to change the stories that define him.",
      ""
    ]
  },
  {
    "id": 217,
    "name": "X-23",
    "full": "Laura / X-23",
    "real": "Laura",
    "actor": "Dafne Keen",
    "t": [
      33
    ],
    "bio": "Engineered from Logan’s DNA, Laura shares his healing and claws. She later reminds a different Logan that his choices still matter.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Laura_/_X-23",
    "pow": [
      "416232416232",
      "Laura_Kinney_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 218,
    "name": "Gambit",
    "full": "Remy LeBeau / Gambit",
    "real": "Remy LeBeau",
    "actor": "Channing Tatum",
    "t": [
      33,
      38
    ],
    "bio": "A stranded mutant charges playing cards with kinetic energy and joins a resistance against Cassandra Nova.",
    "art": [
      "gam0",
      49,
      38,
      "#ea66f4",
      "shards"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Remy_LeBeau_/_Gambit",
    "pow": [
      "224222224222",
      "Remy_LeBeau_(Earth-616)"
    ],
    "extra": [
      "",
      "A stranded mutant charges playing cards with kinetic energy and joins a resistance against Cassandra Nova.//Remy’s years outside a conventional team make his decision to stay and fight beside the other exiles especially important.",
      "Kinetic charge~Stored energy turns small objects into explosives.^Staff work~A telescoping staff gives him reach while a deck of cards supplies ammunition.",
      "Uncanny X-Men #266 · 1990",
      "A young Storm encounters a thief who will become a member of the X-Men.",
      "https://share.marvel.com/comics/discover/520/gambit"
    ]
  },
  {
    "id": 219,
    "name": "Ned Leeds",
    "full": "Ned Leeds",
    "real": "",
    "actor": "Jacob Batalon",
    "t": [
      15,
      18,
      21,
      22,
      26,
      37,
      76
    ],
    "bio": "Peter’s best friend becomes his mission coordinator and unexpectedly learns to open portals with a sling ring.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Ned_Leeds",
    "pow": null,
    "extra": null
  },
  {
    "id": 220,
    "name": "Magneto",
    "full": "Erik Lehnsherr / Magneto",
    "real": "Erik Lehnsherr",
    "actor": "Ian McKellen",
    "t": [
      38
    ],
    "bio": "A survivor who can manipulate magnetic fields puts mutant survival above the rules others ask him to follow.",
    "art": [
      "mag0",
      55,
      42,
      "#c080fa",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Magneto_(film_character)",
    "pow": [
      "264552264552",
      "Max_Eisenhardt_(Earth-616)"
    ],
    "extra": [
      "",
      "A survivor who can manipulate magnetic fields puts mutant survival above the rules others ask him to follow.//His friendship with Charles Xavier repeatedly survives disagreements about whether humans can be trusted with mutant lives.",
      "Magnetic control~Erik moves metal from a distance and reshapes it.^Defense~He redirects projectiles and wears a helmet designed to resist telepathy.",
      "Uncanny X-Men #150 · 1981",
      "A confrontation with Kitty Pryde forces Magneto to reconsider his methods.",
      "https://share.marvel.com/comics/discover/1038/magneto"
    ]
  },
  {
    "id": 221,
    "name": "Darcy Lewis",
    "full": "Darcy Lewis",
    "real": "",
    "actor": "Kat Dennings",
    "t": [
      3,
      7,
      28,
      50,
      53
    ],
    "bio": "An intern studying strange weather becomes an astrophysicist who identifies the broadcast coming out of Westview.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Darcy_Lewis",
    "pow": null,
    "extra": null
  },
  {
    "id": 222,
    "name": "Tombstone",
    "full": "Lonnie Lincoln / Tombstone",
    "real": "Lonnie Lincoln",
    "actor": "Marvin Jones III",
    "t": [
      37,
      63
    ],
    "bio": "A talented student becomes entangled with the 110th Street gang in an alternate New York.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Lonnie_Lincoln_/_Tombstone",
    "pow": null,
    "extra": null
  },
  {
    "id": 223,
    "name": "List",
    "full": "List",
    "real": "",
    "actor": "Henry Goodman",
    "t": [
      8,
      10,
      39
    ],
    "bio": "A HYDRA researcher supervises experiments that unlock the Maximoff twins’ powers.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#List",
    "pow": null,
    "extra": null
  },
  {
    "id": 224,
    "name": "Liz",
    "full": "Liz",
    "real": "",
    "actor": "Laura Harrier",
    "t": [
      15
    ],
    "bio": "Peter’s date to the school dance discovers that her father has been running a criminal operation.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Liz",
    "pow": null,
    "extra": null
  },
  {
    "id": 225,
    "name": "Wolverine",
    "full": "Logan / Wolverine",
    "real": "Logan",
    "actor": "Hugh Jackman",
    "t": [
      33,
      38
    ],
    "bio": "A mutant with rapid healing survives a procedure that bonds metal to his skeleton. In the Void, he sees another chance to stand beside a team.",
    "art": [
      "wol4",
      53,
      40,
      "#ffc033",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Logan_(Marvel_Cinematic_Universe)",
    "pow": [
      "327224427224",
      "James_Howlett_(Earth-616)"
    ],
    "extra": [
      "",
      "A mutant with rapid healing survives a procedure that bonds metal to his skeleton. In the Void, he sees another chance to stand beside a team.//Wade first seeks him out as a replacement for someone else. Only after hearing what happened to Logan’s teammates does Wade begin to understand the man who came with him.",
      "Healing factor~Rapid tissue repair lets Logan survive otherwise fatal injuries.^Adamantium~Metal strengthens his skeleton and coats the retractable claws he was born with.",
      "Marvel Comics Presents #72–84 · 1991",
      "Weapon X follows the experiment that bonded adamantium to his bones.",
      "https://share.marvel.com/comics/discover/121/wolverine-from-animal-to-x-man"
    ]
  },
  {
    "id": 226,
    "name": "London Master",
    "full": "London Master",
    "real": "",
    "actor": "Daniel Swain",
    "t": [
      27,
      67
    ],
    "bio": "A sorcerer guards the London Sanctum against Kaecilius’s attack.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#London_Master",
    "pow": null,
    "extra": null
  },
  {
    "id": 227,
    "name": "Echo",
    "full": "Maya Lopez / Echo",
    "real": "Maya Lopez",
    "actor": "Alaqua Cox",
    "t": [
      54,
      61
    ],
    "bio": "A deaf fighter pursues Ronin for killing her father. Discovering Fisk’s role brings her home to her Choctaw family and their gifts.",
    "art": [
      "im227",
      45,
      22,
      "#ff7635",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Maya_Lopez_(Marvel_Cinematic_Universe)",
    "pow": [
      "216422217422",
      "Maya_Lopez_(Earth-616)"
    ],
    "extra": [
      "",
      "A deaf fighter pursues Ronin for killing her father. Discovering Fisk’s role brings her home to her Choctaw family and their gifts.//Maya’s final confrontation with Fisk takes place inside a traumatic memory, where a weapon offers little help.",
      "Combat training~Visual awareness helps her anticipate an opponent’s movements.^Ancestral gifts~A connection to her family line brings strength, precision and the ability to heal.",
      "Daredevil (1998) #9",
      "The comics give Maya photographic reflexes, letting her reproduce movements after seeing them."
    ]
  },
  {
    "id": 228,
    "name": "William Lopez",
    "full": "William Lopez",
    "real": "",
    "actor": "Zahn McClarnon",
    "t": [
      54,
      61
    ],
    "bio": "Maya’s father leads the Tracksuit Mafia until a tip sends Ronin to his warehouse.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#William_Lopez",
    "pow": null,
    "extra": null
  },
  {
    "id": 229,
    "name": "Love",
    "full": "Love",
    "real": "",
    "actor": "India Rose Hemsworth",
    "t": [
      28,
      38
    ],
    "bio": "Gorr’s wish brings his child back through Eternity. Thor raises her and teaches her to fight beside him.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Love",
    "pow": null,
    "extra": null
  },
  {
    "id": 230,
    "name": "Luke Cage",
    "full": "Carl Lucas / Luke Cage",
    "real": "Carl Lucas",
    "actor": "Mike Colter",
    "t": [
      42,
      43,
      45,
      64
    ],
    "bio": "An experiment in prison leaves Luke with extraordinary strength and nearly impenetrable skin. Harlem becomes the place he chooses to defend.",
    "art": [
      "ad230_2",
      45,
      47,
      "#fdb341",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Luke_Cage_(Marvel_Cinematic_Universe)",
    "pow": [
      "514324514324",
      "Luke_Cage_(Earth-616)"
    ],
    "extra": [
      "",
      "An experiment in prison leaves Luke with extraordinary strength and nearly impenetrable skin. Harlem becomes the place he chooses to defend.//A bullet designed to defeat his defenses nearly kills him. Returning to the source of his original powers gives him a second chance.",
      "Unbreakable skin~Most ordinary projectiles flatten against his body.^Second treatment~Another procedure helps him survive the Judas round and hardens his defenses further.",
      "Luke Cage, Hero for Hire #1 · 1972",
      "His original series begins with a prison experiment and a new identity in Harlem.",
      "https://share.marvel.com/comics/discover/433/luke-cage"
    ]
  },
  {
    "id": 231,
    "name": "Luis",
    "full": "Luis",
    "real": "",
    "actor": "Michael Peña",
    "t": [
      11,
      19
    ],
    "bio": "Scott’s former cellmate turns a talent for gathering information into a legitimate security business.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Luis",
    "pow": null,
    "extra": null
  },
  {
    "id": 232,
    "name": "Lylla",
    "full": "Lylla",
    "real": "",
    "actor": "Linda Cardellini",
    "t": [
      31
    ],
    "bio": "An otter with mechanical limbs becomes Rocket’s first friend and gives him a vision of life outside a cage.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L#Lylla",
    "pow": null,
    "extra": null
  },
  {
    "id": 233,
    "name": "Titania",
    "full": "Mary MacPherran / Titania",
    "real": "Mary MacPherran",
    "actor": "Jameela Jamil",
    "t": [
      57
    ],
    "bio": "A super-strong influencer turns a rivalry with Jennifer Walters into a fight over who owns the She-Hulk name.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Mary_MacPherran_/_Titania",
    "pow": [
      "514226514226",
      "Mary_MacPherran_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 234,
    "name": "Brett Mahoney",
    "full": "Brett Mahoney",
    "real": "",
    "actor": "Royce Johnson",
    "t": [
      41,
      42,
      46,
      64
    ],
    "bio": "A Hell’s Kitchen officer tries to do honest police work in a city where Fisk buys influence.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Brett_Mahoney_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 235,
    "name": "Makkari",
    "full": "Makkari",
    "real": "",
    "actor": "Lauren Ridloff",
    "t": [
      25
    ],
    "bio": "An Eternal uses incredible speed to map the world and knock even Ikaris off balance.",
    "art": [
      "et11",
      50,
      23,
      "#f0595e",
      "storm"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Makkari",
    "pow": [
      "764275764275",
      "Makkari_(Earth-616)"
    ],
    "extra": [
      "",
      "An Eternal uses incredible speed to map the world and knock even Ikaris off balance.//Her speed makes her one of the few people who can keep Ikaris off balance in a direct fight.",
      "Rapid movement~She surveys a landscape in moments.^Sonic impacts~Energy from her movement becomes a weapon at close range.",
      "Eternals (2006) #1–7",
      "The comics’ Makkari wakes to a life with no clear memory of the past."
    ]
  },
  {
    "id": 236,
    "name": "Malekith the Accursed",
    "full": "Malekith the Accursed",
    "real": "",
    "actor": "Christopher Eccleston",
    "t": [
      7,
      53
    ],
    "bio": "The Dark Elf leader awakens when Jane Foster discovers the Aether. A rare alignment gives him a chance to plunge the realms into darkness.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Malekith_the_Accursed",
    "pow": null,
    "extra": null
  },
  {
    "id": 237,
    "name": "Gideon Malick",
    "full": "Gideon Malick",
    "real": "",
    "actor": "Powers Boothe",
    "t": [
      5,
      39
    ],
    "bio": "A senior HYDRA figure works to return an ancient Inhuman from exile.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Gideon_Malick",
    "pow": null,
    "extra": null
  },
  {
    "id": 238,
    "name": "Mantis",
    "full": "Mantis",
    "real": "",
    "actor": "Pom Klementieff",
    "t": [
      14,
      18,
      21,
      28,
      59,
      31
    ],
    "bio": "An empath raised to soothe Ego discovers friends who value her choices. With a touch she can even put a Titan to sleep.",
    "art": [
      "iw22",
      50,
      11,
      "#69dab1",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Mantis_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "An empath raised to soothe Ego discovers friends who value her choices. With a touch she can even put a Titan to sleep.//After telling Peter they share a father, Mantis takes time away from the team to discover what she wants for herself.",
      "Empathy~Touch reveals feelings and lets her induce sleep.^Suggestion~Her growing control can redirect behavior and calm dangerous creatures.",
      "Avengers #129–135 · 1974–75",
      "The Celestial Madonna storyline places Mantis at the center of an ancient cosmic prophecy."
    ]
  },
  {
    "id": 239,
    "name": "Vanessa Marianna-Fisk",
    "full": "Vanessa Marianna-Fisk",
    "real": "",
    "actor": "Ayelet Zurer",
    "t": [
      41,
      64
    ],
    "bio": "Fisk’s partner moves from the art world into the management of his criminal empire.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Vanessa_Marianna-Fisk",
    "pow": null,
    "extra": null
  },
  {
    "id": 240,
    "name": "Sandman",
    "full": "Flint Marko / Sandman",
    "real": "Flint Marko",
    "actor": "Thomas Haden Church",
    "t": [
      26
    ],
    "bio": "A particle accident gives Flint a body of shifting sand. His overriding wish is to get home to his daughter.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Flint_Marko_/_Sandman",
    "pow": null,
    "extra": null
  },
  {
    "id": 241,
    "name": "Martinex",
    "full": "Martinex",
    "real": "",
    "actor": "Michael Rosenbaum",
    "t": [
      14,
      31
    ],
    "bio": "A crystalline Ravager reunites with Stakar’s old crew after Yondu’s funeral.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Martinex",
    "pow": null,
    "extra": null
  },
  {
    "id": 242,
    "name": "Mar-Vell",
    "full": "Mar-Vell / Wendy Lawson",
    "real": "Wendy Lawson",
    "actor": "Annette Bening",
    "t": [
      20,
      53
    ],
    "bio": "A Kree scientist secretly uses the Tesseract to develop a way for Skrull refugees to escape the war.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Mar-Vell_/_Wendy_Lawson",
    "pow": [
      "354374354374",
      "Mar-Vell_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 243,
    "name": "Unicorn",
    "full": "Mila Masaryk / Unicorn",
    "real": "Mila Masaryk",
    "actor": "Sarah Natochenny",
    "t": [
      63
    ],
    "bio": "A Russian robber in an alternate universe gains a weapon that projects energy from her head.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Mila_Masaryk_/_Unicorn",
    "pow": null,
    "extra": null
  },
  {
    "id": 244,
    "name": "Phineas Mason",
    "full": "Phineas Mason",
    "real": "",
    "actor": "Michael Chernus",
    "t": [
      15
    ],
    "bio": "The Tinkerer turns salvaged alien material into weapons for the Vulture’s crew.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Phineas_Mason",
    "pow": [
      "212522212522",
      "Phineas_Mason_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 245,
    "name": "Rick Mason",
    "full": "Rick Mason",
    "real": "",
    "actor": "O-T Fagbenle",
    "t": [
      23,
      60
    ],
    "bio": "An independent fixer helps Natasha find transport, equipment and a place to hide.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Rick_Mason",
    "pow": [
      "415322415322",
      "Rick_Mason_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 246,
    "name": "Ebony Maw",
    "full": "Ebony Maw",
    "real": "",
    "actor": "Tom Vaughan-Lawlor",
    "t": [
      18,
      21,
      53
    ],
    "bio": "A telekinetic servant of Thanos tries to extract the Time Stone from Strange.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ebony_Maw",
    "pow": null,
    "extra": null
  },
  {
    "id": 247,
    "name": "Billy Maximoff",
    "full": "Billy Maximoff / William Kaplan",
    "real": "William Kaplan",
    "actor": "Julian Hilliard / Joe Locke",
    "t": [
      50,
      62,
      69,
      27
    ],
    "bio": "One of Wanda’s sons finds a second life as William Kaplan. His search for Tommy reveals just how far his magic can reach.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Billy_Maximoff_/_William_Kaplan",
    "pow": [
      "452222452272",
      "William_Kaplan_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 248,
    "name": "Quicksilver",
    "full": "Pietro Maximoff",
    "real": "Pietro Maximoff",
    "actor": "Aaron Taylor-Johnson",
    "t": [
      8,
      10,
      50
    ],
    "bio": "Exposure to the Mind Stone gives Pietro speed. He uses his last moments to protect Clint and a child.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Pietro_Maximoff",
    "pow": [
      "314354314354",
      "Pietro_Maximoff_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 249,
    "name": "Tommy Maximoff",
    "full": "Tommy Maximoff / Thomas Shepherd",
    "real": "Thomas Shepherd",
    "actor": "Jett Klyne and others",
    "t": [
      50,
      62,
      69,
      27
    ],
    "bio": "A speedster born inside Westview vanishes with the spell, leaving his brother determined to find him.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Tommy_Maximoff_/_Thomas_Shepherd",
    "pow": null,
    "extra": null
  },
  {
    "id": 250,
    "name": "Scarlet Witch",
    "full": "Wanda Maximoff / Scarlet Witch",
    "real": "Wanda Maximoff",
    "actor": "Elizabeth Olsen",
    "t": [
      8,
      10,
      12,
      18,
      21,
      50,
      27
    ],
    "bio": "A young witch loses her family, her brother and Vision. Her grief turns an entire town into a television story she can rewrite.",
    "art": [
      "dr9",
      50,
      28,
      "#f13051",
      "hex"
    ],
    "src": "https://en.wikipedia.org/wiki/Wanda_Maximoff_(Marvel_Cinematic_Universe)",
    "pow": [
      "263322263322",
      "Wanda_Maximoff_(Earth-616)"
    ],
    "extra": [
      "The cost of rewriting grief",
      "Wanda grows up in Sokovia and survives an unexploded Stark shell. The Mind Stone amplifies a gift she already has. She joins Ultron out of anger before learning what he plans to do to humanity.//Pietro dies saving civilians. Vision becomes a source of comfort, then another loss when Thanos takes the Stone. In Westview Wanda recreates their life together and slowly realizes that everyone around her is trapped in her grief.//She frees the town but loses her family. The Darkhold convinces her that another world can give her sons back. Seeing their fear finally breaks its grip and she brings down Mount Wundagore.",
      "Telekinesis~Wanda moves objects, shields allies and tears through armor.^The Hex~Chaos magic lets her reshape matter and sustain an entire altered community.^Runes~She turns Agatha’s lesson against her by defining which witch can cast inside a boundary.^Dreamwalking~The Darkhold permits travel through another self at a terrible cost.",
      "House of M #1–8 · 2005",
      "A rewritten world tests what the heroes would give up to live their ideal lives. For the origins of the twins, see X-Men #4 (1964).",
      "https://share.marvel.com/comics/discover/606/marvel-mystics"
    ]
  },
  {
    "id": 251,
    "name": "M'Baku",
    "full": "M'Baku",
    "real": "",
    "actor": "Winston Duke",
    "t": [
      17,
      18,
      21,
      29,
      38
    ],
    "bio": "The Jabari leader challenges T’Challa for the throne, then becomes an essential ally to both him and Shuri.",
    "art": [
      "bla11",
      50,
      21,
      "#ffab69",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#M'Baku",
    "pow": [
      "314234314234",
      "M%27Baku_(Earth-616)"
    ],
    "extra": [
      "",
      "The Jabari leader challenges T’Challa for the throne, then becomes an essential ally to both him and Shuri.//M’Baku shelters a fallen rival and refuses to take the power intended for him. That decision earns trust far outside the mountains.",
      "Jabari strength~He fights in heavy armor with a powerful staff.^Leadership~Control of the mountain tribe makes him essential to defending Wakanda.",
      "Avengers #62 · 1969",
      "Compare the screen ally with the original comic rival who challenges T’Challa’s authority."
    ]
  },
  {
    "id": 252,
    "name": "Marge McCaffrey",
    "full": "Marge McCaffrey",
    "real": "",
    "actor": "Lili Taylor",
    "t": [
      64
    ],
    "bio": "New York’s governor challenges Fisk’s use of political power.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Marge_McCaffrey",
    "pow": null,
    "extra": null
  },
  {
    "id": 253,
    "name": "Beast",
    "full": "Hank McCoy / Beast",
    "real": "Hank McCoy",
    "actor": "Kelsey Grammer",
    "t": [
      32,
      38
    ],
    "bio": "A mutant scientist with blue fur and exceptional strength examines a traveler who arrives from a different universe.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Hank_McCoy_/_Beast",
    "pow": [
      "414534414534",
      "Henry_McCoy_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 254,
    "name": "Kirsten McDuffie",
    "full": "Kirsten McDuffie",
    "real": "",
    "actor": "Nikki M. James",
    "t": [
      64
    ],
    "bio": "An attorney works with Matt Murdock as he tries to build a life outside the mask.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Kirsten_McDuffie",
    "pow": null,
    "extra": null
  },
  {
    "id": 255,
    "name": "Mephisto",
    "full": "Mephisto",
    "real": "",
    "actor": "Sacha Baron Cohen",
    "t": [
      65
    ],
    "bio": "A supernatural dealmaker offers Riri the one thing her machines have failed to give back.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Mephisto",
    "pow": [
      "772777772777",
      "Mephisto_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 256,
    "name": "Bill Metzger",
    "full": "Bill Metzger",
    "real": "",
    "actor": "Tramell Tillman",
    "t": [
      37
    ],
    "bio": "Damage Control’s director oversees the policing of superhuman activity and the secrets inside its facilities.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Bill_Metzger",
    "pow": null,
    "extra": null
  },
  {
    "id": 257,
    "name": "Proxima Midnight",
    "full": "Proxima Midnight",
    "real": "",
    "actor": "Carrie Coon",
    "t": [
      18,
      21,
      53
    ],
    "bio": "A warrior of the Black Order pursues Wanda and Vision for the Mind Stone.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Proxima_Midnight",
    "pow": null,
    "extra": null
  },
  {
    "id": 258,
    "name": "Miek",
    "full": "Miek",
    "real": "",
    "actor": "Stephen Murdoch",
    "t": [
      16,
      21,
      28,
      53
    ],
    "bio": "A survivor of the arenas on Sakaar makes a new home with the Asgardians.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Miek",
    "pow": null,
    "extra": null
  },
  {
    "id": 259,
    "name": "Minn-Erva",
    "full": "Minn-Erva",
    "real": "",
    "actor": "Gemma Chan",
    "t": [
      20
    ],
    "bio": "A Kree sniper serves in Starforce alongside Carol before the truth about their mission emerges.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Minn-Erva",
    "pow": [
      "313423643434",
      "Minn-Erva_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 260,
    "name": "Nico Minoru",
    "full": "Nico Minoru",
    "real": "",
    "actor": "Lyrica Okano",
    "t": [
      49,
      63
    ],
    "bio": "In one world a teenager inherits a dangerous magical staff. In another she is one of Peter’s closest friends.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Nico_Minoru",
    "pow": [
      "261222261222",
      "Nico_Minoru_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 261,
    "name": "Tina Minoru",
    "full": "Tina Minoru",
    "real": "",
    "actor": "Linda Louise Duan / Brittany Ishibashi",
    "t": [
      13,
      49
    ],
    "bio": "Nico’s mother protects powerful secrets through her family’s connection to the Pride.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Tina_Minoru",
    "pow": null,
    "extra": null
  },
  {
    "id": 262,
    "name": "Mobius M. Mobius",
    "full": "Mobius M. Mobius",
    "real": "",
    "actor": "Owen Wilson",
    "t": [
      52,
      30
    ],
    "bio": "A TVA investigator treats a captured Loki as someone capable of change. His own memories reveal a life he never chose to leave.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Mobius_M._Mobius",
    "pow": null,
    "extra": null
  },
  {
    "id": 263,
    "name": "Anton Mogart",
    "full": "Anton Mogart",
    "real": "",
    "actor": "Gaspard Ulliel",
    "t": [
      55
    ],
    "bio": "An antiquities collector holds a clue to Ammit’s tomb in the form of a star map.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Anton_Mogart",
    "pow": null,
    "extra": null
  },
  {
    "id": 264,
    "name": "Lisa Molinari",
    "full": "Lisa Molinari",
    "real": "",
    "actor": "Lauren Morais",
    "t": [
      69
    ],
    "bio": "A pickpocket teams up with Tommy Maximoff, whose extraordinary speed makes him a useful accomplice.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Lisa_Molinari",
    "pow": null,
    "extra": null
  },
  {
    "id": 265,
    "name": "Karl Mordo",
    "full": "Karl Mordo",
    "real": "",
    "actor": "Chiwetel Ejiofor",
    "t": [
      13,
      27
    ],
    "bio": "A strict defender of mystical law turns against fellow sorcerers after learning what his teacher concealed.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Karl_Mordo",
    "pow": [
      "463331463371",
      "Karl_Mordo_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 266,
    "name": "Karli Morgenthau",
    "full": "Karli Morgenthau",
    "real": "",
    "actor": "Erin Kellyman",
    "t": [
      51
    ],
    "bio": "A displaced young woman takes a new super-soldier serum and fights for people forced from their homes after the Blip.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Karli_Morgenthau",
    "pow": null,
    "extra": null
  },
  {
    "id": 267,
    "name": "Jim Morita",
    "full": "Jim Morita",
    "real": "",
    "actor": "Kenneth Choi",
    "t": [
      4,
      39,
      53
    ],
    "bio": "One of Steve’s Howling Commandos helps rescue prisoners and destroy HYDRA bases.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Jim_Morita",
    "pow": [
      "215322215322",
      "Jim_Morita_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 268,
    "name": "Storm",
    "full": "Ororo Munroe / Storm",
    "real": "Ororo Munroe",
    "actor": "Alison Sealy-Smith",
    "t": [
      53
    ],
    "bio": "A mutant with command of the weather brings wind and lightning to the defense of her people.",
    "art": [
      "ad268_0",
      55,
      40,
      "#78b0fa",
      "storm"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ororo_Munroe_/_Storm",
    "pow": [
      "254232254232",
      "Ororo_Munroe_(Earth-616)"
    ],
    "extra": [
      "",
      "A mutant with command of the weather brings wind and lightning to the defense of her people.//In What If…? an alternate Storm also carries Mjolnir. Her command of the atmosphere makes her a natural partner for the enchanted hammer.",
      "Weather control~She shapes wind currents and electrical storms.^Goddess of Thunder~Mjolnir adds a second source of storm power to this particular version.",
      "Giant-Size X-Men #1 · 1975",
      "Ororo joins the international X-Men before growing into one of their most experienced field leaders."
    ]
  },
  {
    "id": 269,
    "name": "\"Battlin\" Jack Murdock",
    "full": "\"Battlin\" Jack Murdock",
    "real": "",
    "actor": "John Patrick Hayden",
    "t": [
      41
    ],
    "bio": "A boxer refuses to lose a fixed fight so his son can be proud of him. The decision costs him his life.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Jack_Murdock_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 270,
    "name": "Daredevil",
    "full": "Matt Murdock / Daredevil",
    "real": "Matt Murdock",
    "actor": "Charlie Cox",
    "t": [
      41,
      45,
      26,
      57,
      61,
      64
    ],
    "bio": "An accident takes Matt’s sight and sharpens his other senses. As a lawyer and a masked fighter he tests two different ways to protect Hell’s Kitchen.",
    "art": [
      "ddv2",
      50,
      50,
      "#ff3e37",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Matt_Murdock_(Marvel_Cinematic_Universe)",
    "pow": [
      "245323245323",
      "Matthew_Murdock_(Earth-616)"
    ],
    "extra": [
      "",
      "An accident takes Matt’s sight and sharpens his other senses. As a lawyer and a masked fighter he tests two different ways to protect Hell’s Kitchen.//Matt’s struggle with Frank Castle brings his own rule against killing into question. Fisk then tests whether a court can deliver justice when witnesses are terrified.",
      "Heightened senses~Sound, smell and touch build a detailed map of a room.^Billy clubs~Linked batons double as grappling tools for crossing rooftops.",
      "Daredevil #1 · 1964",
      "The origin introduces a radar sense that helps Matt locate objects around him."
    ]
  },
  {
    "id": 271,
    "name": "Najma",
    "full": "Najma",
    "real": "",
    "actor": "Nimra Bucha",
    "t": [
      56
    ],
    "bio": "The leader of the Clandestines wants to return to her dimension, even if opening the passage destroys Kamala’s world.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Najma",
    "pow": null,
    "extra": null
  },
  {
    "id": 272,
    "name": "Nakia",
    "full": "Nakia",
    "real": "",
    "actor": "Lupita Nyong'o",
    "t": [
      17,
      29,
      53
    ],
    "bio": "A Wakandan spy pushes T’Challa to share resources with the wider world. She later helps rescue Shuri from Talokan.",
    "art": [
      "bla12",
      55,
      25,
      "#55b688",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Nakia",
    "pow": null,
    "extra": [
      "",
      "A Wakandan spy pushes T’Challa to share resources with the wider world. She later helps rescue Shuri from Talokan.//She uses her experience abroad to build a quieter life in Haiti while continuing to help Wakanda when it matters most.",
      "War Dog training~Languages and undercover work let her cross borders unnoticed.^Water combat~A specialized suit and sonic weapons help her reach the prisoners in Talokan.",
      "Black Panther (1998) #1",
      "The comic Nakia has a different path, beginning among the Dora Milaje and later becoming Malice."
    ]
  },
  {
    "id": 273,
    "name": "Namor",
    "full": "Namor / K'uk'ulkan",
    "real": "K'uk'ulkan",
    "actor": "Tenoch Huerta Mejía",
    "t": [
      29,
      38,
      67
    ],
    "bio": "Born with wings on his ankles, the ruler of Talokan draws strength from water. Surface nations hunting vibranium threaten his hidden people.",
    "art": [
      "bla13",
      50,
      18,
      "#4cefc4",
      "storm"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Namor_/_K'uk'ulkan",
    "pow": [
      "624236624236",
      "Namor_McKenzie_(Earth-616)"
    ],
    "extra": [
      "",
      "Born with wings on his ankles, the ruler of Talokan draws strength from water. Surface nations hunting vibranium threaten his hidden people.//Shuri discovers how his biology works and builds a countermeasure. Their duel ends with an alliance that neither side expected.",
      "Hybrid physiology~Ankle wings give him flight while his body thrives underwater.^Water dependence~Drying his skin weakens him, giving Wakanda a way to counter his strength.",
      "Marvel Comics #1 · 1939",
      "The Golden Age Sub-Mariner rules Atlantis in print. The MCU gives his people the history of Talokan.",
      "https://share.marvel.com/comics/discover/1105/namor-the-golden-age-hero"
    ]
  },
  {
    "id": 274,
    "name": "Namora",
    "full": "Namora",
    "real": "",
    "actor": "Mabel Cadena",
    "t": [
      29,
      38
    ],
    "bio": "A warrior of Talokan questions her king’s decision to make peace with Wakanda.",
    "art": [
      "bla14",
      50,
      25,
      "#4dc3fc",
      "storm"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Namora",
    "pow": null,
    "extra": [
      "",
      "A warrior of Talokan questions her king’s decision to make peace with Wakanda.//Her loyalty to Namor is tested when the battle on the sea ends in a truce.",
      "Underwater adaptation~Her physiology is suited to the pressure and movement of ocean combat.^Surface equipment~A water-filled mask lets her operate on land.",
      "Marvel Mystery Comics #82 · 1947",
      "The original Namora is a relative and fellow adventurer of the Sub-Mariner."
    ]
  },
  {
    "id": 275,
    "name": "Elektra Natchios",
    "full": "Elektra Natchios",
    "real": "",
    "actor": "Élodie Yung / Jennifer Garner",
    "t": [
      41,
      45,
      33
    ],
    "bio": "A deadly fighter from Matt’s past becomes the Black Sky, a vessel the Hand wants to control.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Elektra_Natchios_(Marvel_Cinematic_Universe)",
    "pow": [
      "316322316322",
      "Elektra_Natchios_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 276,
    "name": "Nebula",
    "full": "Nebula",
    "real": "",
    "actor": "Karen Gillan",
    "t": [
      9,
      14,
      18,
      21,
      28,
      59,
      31
    ],
    "bio": "Thanos replaces parts of her body after every loss to Gamora. She eventually uses those mechanical connections to help the Guardians.",
    "art": [
      "iw23",
      50,
      14,
      "#65a0ff",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Nebula_(Marvel_Cinematic_Universe)",
    "pow": [
      "364425364425",
      "Nebula_(Earth-616)"
    ],
    "extra": [
      "",
      "Thanos replaces parts of her body after every loss to Gamora. She eventually uses those mechanical connections to help the Guardians.//She recognizes the worst version of herself in the woman Thanos brings from the past. Saving her new family means confronting that younger self.",
      "Cybernetic repair~Mechanical limbs can realign after extreme impacts.^Memory network~Her implants store recordings that can also expose her to intrusion.",
      "Avengers #257 · 1985",
      "The space pirate introduced here later takes control of the Infinity Gauntlet."
    ]
  },
  {
    "id": 277,
    "name": "Negasonic Teenage Warhead",
    "full": "Negasonic Teenage Warhead",
    "real": "",
    "actor": "Brianna Hildebrand",
    "t": [
      33
    ],
    "bio": "A young X-Man turns stored energy into explosive bursts and helps Deadpool against Ajax.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Negasonic_Teenage_Warhead",
    "pow": null,
    "extra": null
  },
  {
    "id": 278,
    "name": "Foggy Nelson",
    "full": "Foggy Nelson",
    "real": "",
    "actor": "Elden Henson",
    "t": [
      41,
      42,
      43,
      45,
      64
    ],
    "bio": "Matt’s closest friend defends the law firm they built, even when his partner’s night work threatens it.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Foggy_Nelson_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 279,
    "name": "Killmonger",
    "full": "N'Jadaka / Erik \"Killmonger\" Stevens",
    "real": "N'Jadaka",
    "actor": "Michael B. Jordan",
    "t": [
      17,
      29,
      66,
      53
    ],
    "bio": "Abandoned in Oakland, a prince returns to Wakanda and takes the throne. He plans to turn its hidden technology into a global weapon.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#N'Jadaka_/_Erik_\"Killmonger\"_Stevens",
    "pow": null,
    "extra": null
  },
  {
    "id": 280,
    "name": "N'Jobu",
    "full": "N'Jobu",
    "real": "",
    "actor": "Sterling K. Brown",
    "t": [
      17
    ],
    "bio": "T’Chaka’s brother sees injustice abroad and works with Klaue to get Wakandan weapons into the world.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#N'Jobu",
    "pow": null,
    "extra": null
  },
  {
    "id": 281,
    "name": "The Lion",
    "full": "Nkati / The Lion",
    "real": "Nkati",
    "actor": "Cress Williams",
    "t": [
      66
    ],
    "bio": "A former general escapes Wakanda with stolen technology and starts a new life as a seafaring warlord.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Nkati_/_The_Lion",
    "pow": null,
    "extra": null
  },
  {
    "id": 282,
    "name": "Jackson Norriss",
    "full": "Jackson Norriss",
    "real": "",
    "actor": "Scoot McNairy",
    "t": [
      73
    ],
    "bio": "A supposed interviewer gets close to Trevor Slattery to deliver a warning from the real Ten Rings.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Jackson_Norriss",
    "pow": [
      "213322213322",
      "Jackson_Norriss_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 283,
    "name": "Cole North",
    "full": "Cole North",
    "real": "",
    "actor": "Jeremy Isaiah Earl",
    "t": [
      64
    ],
    "bio": "A New York detective clashes with masked crime fighters during the rise of Fisk’s task force.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Cole_North",
    "pow": null,
    "extra": null
  },
  {
    "id": 284,
    "name": "Cassandra Nova",
    "full": "Cassandra Nova",
    "real": "",
    "actor": "Emma Corrin",
    "t": [
      33
    ],
    "bio": "Charles Xavier’s twin rules part of the Void. Physical contact lets her reach into memories and manipulate minds.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Cassandra_Nova",
    "pow": null,
    "extra": null
  },
  {
    "id": 285,
    "name": "Kraglin Obfonteri",
    "full": "Kraglin Obfonteri",
    "real": "",
    "actor": "Sean Gunn",
    "t": [
      9,
      14,
      21,
      28,
      31,
      59,
      53
    ],
    "bio": "A loyal Ravager inherits Yondu’s fin and arrow. Learning to trust his instincts finally gives him control.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Kraglin_Obfonteri",
    "pow": null,
    "extra": null
  },
  {
    "id": 286,
    "name": "Cull Obsidian",
    "full": "Cull Obsidian",
    "real": "",
    "actor": "Terry Notary",
    "t": [
      18,
      21,
      53
    ],
    "bio": "A heavily armored member of the Black Order brings a massive transforming weapon to the streets of New York.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Cull_Obsidian",
    "pow": null,
    "extra": null
  },
  {
    "id": 287,
    "name": "Doctor Octopus",
    "full": "Otto Octavius / Doctor Octopus",
    "real": "Otto Octavius",
    "actor": "Alfred Molina",
    "t": [
      26,
      63
    ],
    "bio": "A fusion accident leaves four mechanical arms in charge of a scientist. A replacement control chip lets Otto make his own decisions again.",
    "art": [
      "ad287_0",
      55,
      47,
      "#f09b49",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Otto_Octavius_/_Doctor_Octopus",
    "pow": [
      "214522764535",
      "Otto_Octavius_(Earth-616)"
    ],
    "extra": [
      "",
      "A fusion accident leaves four mechanical arms in charge of a scientist. A replacement control chip lets Otto make his own decisions again.//When the Goblin attacks the Statue of Liberty, Otto returns to help the very people he had been fighting.",
      "Mechanical limbs~Four artificial arms handle materials too dangerous for human hands.^Neural safeguard~Peter builds a replacement chip so Otto’s mind can override their programming.",
      "Amazing Spider-Man #3 · 1963",
      "Otto later assembles the Sinister Six in Amazing Spider-Man Annual #1.",
      "https://share.marvel.com/comics/discover/2200/best-sinister-six-battles"
    ]
  },
  {
    "id": 288,
    "name": "Thor",
    "full": "Thor Odinson",
    "real": "Thor Odinson",
    "actor": "Chris Hemsworth",
    "t": [
      3,
      5,
      7,
      10,
      13,
      16,
      18,
      21,
      28,
      38
    ],
    "bio": "An impulsive prince loses his hammer and royal privilege. Protecting a town without either of them proves he is worthy to lift Mjolnir again.",
    "art": [
      "th0",
      50,
      35,
      "#53bdff",
      "storm"
    ],
    "src": "https://en.wikipedia.org/wiki/Thor_(Marvel_Cinematic_Universe)",
    "pow": [
      "664277664277",
      "Thor_Odinson_(Earth-616)"
    ],
    "extra": [
      "Where the lightning comes from",
      "Thor grows up expecting to rule Asgard. When a reckless invasion puts his people at risk, Odin takes away his power and sends him to Earth. In New Mexico he steps between the Destroyer and a town full of strangers. Only then does the hammer return.//Loki’s invasion of New York makes Thor an Avenger. Later, the death of Odin frees Hela, who crushes Mjolnir. Facing her without it finally makes Thor understand what the weapon did. It helped him focus a power he already possessed.//Thor sacrifices Asgard to save its people. Thanos attacks the survivors, and Thor travels to Nidavellir with Rocket and Groot. A dying star heats the forge, Eitri casts the axe and Groot supplies its handle. Even that weapon fails to prevent the Snap.//Five years of grief follow. A conversation with his mother in the past and Mjolnir’s return remind him he is still worthy. After the final battle he leaves the throne to Valkyrie. Jane’s final stand against Gorr gives Thor a new responsibility, raising Gorr’s daughter Love.",
      "Mjolnir~The enchantment demands worthiness. The hammer channels lightning, returns when called and carries Thor through the air.^Awakened thunder~During Ragnarok, Thor summons lightning without a hammer. His control of the storm survives its destruction.^Stormbreaker~The forged axe cuts through immense energy and opens the Bifrost, giving Thor a way to cross realms without a bridge.^Shared power~In Love and Thunder he temporarily grants a group of captive children the power to defend themselves.",
      "Journey into Mystery #83 · 1962",
      "The modern Marvel hero first appears here. In Thor (2020) #1, the new king of Asgard becomes Galactus’s herald and gains the Power Cosmic. That upgrade belongs to the comics.",
      "https://share.marvel.com/comics/discover/2511/the-heralds-of-galactus"
    ]
  },
  {
    "id": 289,
    "name": "Stakar Ogord",
    "full": "Stakar Ogord",
    "real": "",
    "actor": "Sylvester Stallone",
    "t": [
      14,
      31
    ],
    "bio": "A Ravager captain who cast Yondu out returns to honor him and reunite the original crew.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Stakar_Ogord",
    "pow": null,
    "extra": null
  },
  {
    "id": 290,
    "name": "Okoye",
    "full": "Okoye",
    "real": "",
    "actor": "Danai Gurira",
    "t": [
      17,
      18,
      21,
      29,
      53,
      67
    ],
    "bio": "The general of the Dora Milaje loses her rank after Shuri’s capture. Midnight Angel armor gives her another way to serve Wakanda.",
    "art": [
      "bla10",
      45,
      19,
      "#ef9058",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Okoye",
    "pow": null,
    "extra": [
      "",
      "The general of the Dora Milaje loses her rank after Shuri’s capture. Midnight Angel armor gives her another way to serve Wakanda.//Her loyalty to the throne and her loyalty to the people sitting on it become two different obligations.",
      "Vibranium spear~Precision and training let her fight armored vehicles as well as soldiers.^Midnight Angel~A powered suit adds speed, impact protection and flight.",
      "Black Panther (1998) #1",
      "The Dora Milaje emerge as guardians who play a major role in Wakandan politics."
    ]
  },
  {
    "id": 291,
    "name": "Harry Osborn",
    "full": "Harry Osborn",
    "real": "",
    "actor": "Zeno Robinson",
    "t": [
      63
    ],
    "bio": "In an alternate New York, Norman’s son befriends Peter and learns what his father is hiding.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Harry_Osborn",
    "pow": null,
    "extra": null
  },
  {
    "id": 292,
    "name": "Green Goblin",
    "full": "Norman Osborn / Green Goblin",
    "real": "Norman Osborn",
    "actor": "Willem Dafoe",
    "t": [
      26,
      63
    ],
    "bio": "A military formula gives an industrialist incredible strength and a second personality determined to keep it.",
    "art": [
      "ad292_1",
      47,
      52,
      "#9cdc32",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Norman_Osborn_/_Green_Goblin",
    "pow": [
      "433434433434",
      "Norman_Osborn_(Earth-616)"
    ],
    "extra": [
      "",
      "A military formula gives an industrialist incredible strength and a second personality determined to keep it.//In another universe Norman seeks Peter’s help. The Goblin understands that being cured would end his own control and turns the other visitors against Peter.",
      "Goblin serum~Enhanced strength lets Norman fight Spider-Man at close range.^Glider~A flying platform carries weapons and doubles as a dangerous projectile.",
      "Amazing Spider-Man #14 · 1964",
      "The Goblin’s first confrontation with Spider-Man begins a rivalry that reaches Peter’s family."
    ]
  },
  {
    "id": 293,
    "name": "The Other",
    "full": "The Other",
    "real": "",
    "actor": "Alexis Denisof",
    "t": [
      5,
      9
    ],
    "bio": "An emissary of Thanos supplies Loki with an army and later makes the mistake of threatening Ronan.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#The_Other",
    "pow": null,
    "extra": null
  },
  {
    "id": 294,
    "name": "Ouroboros \"O.B.\"",
    "full": "Ouroboros \"O.B.\"",
    "real": "",
    "actor": "Ke Huy Quan",
    "t": [
      52
    ],
    "bio": "The technician who wrote the TVA handbook helps Loki understand why time itself is coming apart.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ouroboros_\"O.B.\"",
    "pow": null,
    "extra": null
  },
  {
    "id": 295,
    "name": "Karen Page",
    "full": "Karen Page",
    "real": "",
    "actor": "Deborah Ann Woll",
    "t": [
      41,
      45,
      46,
      64
    ],
    "bio": "A client of Nelson and Murdock becomes an investigator and reporter willing to expose Fisk’s operation.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Karen_Page_(Marvel_Cinematic_Universe)",
    "pow": [
      "213222213222",
      "Karen_Page_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 296,
    "name": "Christine Palmer",
    "full": "Christine Palmer",
    "real": "",
    "actor": "Rachel McAdams",
    "t": [
      13,
      27,
      53
    ],
    "bio": "A surgeon saves Stephen’s life. Her counterpart on another Earth helps him cross the space between realities.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Christine_Palmer",
    "pow": null,
    "extra": null
  },
  {
    "id": 297,
    "name": "Pearl Pangan",
    "full": "Pearl Pangan",
    "real": "",
    "actor": "Cathy Ang",
    "t": [
      63
    ],
    "bio": "A classmate in an alternate New York reconnects with Peter as his social life collides with his new responsibilities.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Pearl_Pangan",
    "pow": null,
    "extra": null
  },
  {
    "id": 298,
    "name": "Jonathan Pangborn",
    "full": "Jonathan Pangborn",
    "real": "",
    "actor": "Benjamin Bratt",
    "t": [
      13
    ],
    "bio": "A former student of the mystic arts uses magic to walk again until Mordo comes to take it away.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Jonathan_Pangborn",
    "pow": null,
    "extra": null
  },
  {
    "id": 299,
    "name": "Mr. Paradox",
    "full": "Mr. Paradox",
    "real": "",
    "actor": "Matthew Macfadyen",
    "t": [
      33
    ],
    "bio": "A TVA official tries to shorten a timeline’s natural life using a machine called the Time Ripper.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Mr._Paradox",
    "pow": null,
    "extra": null
  },
  {
    "id": 300,
    "name": "May Parker",
    "full": "May Parker",
    "real": "",
    "actor": "Marisa Tomei",
    "t": [
      12,
      15,
      21,
      22,
      26,
      37,
      63
    ],
    "bio": "Peter’s aunt supports the displaced through FEAST. Her insistence on helping even dangerous strangers defines his hardest decision.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#May_Parker",
    "pow": null,
    "extra": null
  },
  {
    "id": 301,
    "name": "Spider-Man",
    "full": "Peter Parker / Spider-Man / Peter One / Peter Two / Peter Three",
    "real": "Peter Parker",
    "actor": "Tom Holland · Tobey Maguire · Andrew Garfield",
    "t": [
      12,
      15,
      18,
      21,
      22,
      26,
      37
    ],
    "bio": "A teenager from Queens designs his own web fluid and catches the attention of Tony Stark. A spell gone wrong brings two other Peter Parkers into his life.",
    "art": [
      "peter0",
      50,
      30,
      "#ff404e",
      "web"
    ],
    "src": "https://en.wikipedia.org/wiki/Peter_Parker_(Marvel_Cinematic_Universe)",
    "pow": [
      "314434314434",
      "Peter_Parker_(Earth-616)"
    ],
    "extra": [
      "A neighborhood worth protecting",
      "Peter has already built web-shooters when Tony Stark tracks him down in Queens. The new suit gets him into bigger fights. It takes losing that suit and lifting rubble off himself to prove how much he can do on his own.//Peter follows Tony into space, disappears in the Snap and returns in time to watch his mentor die. On a school trip, he gives a powerful defense system to Quentin Beck. Defeating the illusionist cannot stop the broadcast that exposes his identity.//An interrupted spell brings visitors who know other versions of Peter. May dies defending the decision to cure them. Two older Spider-Men help Peter finish those cures instead of taking revenge. To seal the fractures between worlds, he lets everyone forget Peter Parker.//He finds MJ and Ned safe and chooses to leave their new lives intact. Four years later, Brand New Day follows an isolated Spider-Man whose body is changing just as New York needs him again.",
      "Homemade webbing~Mechanical shooters turn Peter’s own fluid into swinging lines, nets and restraints.^Stark suit~Adjustable lenses, selectable web patterns and an onboard assistant let him adapt to a fight.^Iron Spider~A sealed nanosuit keeps him alive at altitude. Four mechanical legs provide reach, support and extra points of contact.^Spider-sense~Facing Beck’s drones forces him to trust incoming danger signals even when his eyes are deceived.^A new mutation~In Brand New Day his heightened senses and organic webbing force him to relearn control of his body.",
      "Amazing Fantasy #15 · 1962",
      "Start with Peter’s first appearance. Marvel Super Heroes Secret Wars #8 explains the alien black suit. Amazing Spider-Man #529 introduces Tony’s red and gold Iron Spider armor, with three mechanical arms in its original design.",
      "https://share.marvel.com/comics/discover/1130/start-here-spider-man"
    ]
  },
  {
    "id": 302,
    "name": "Richard Parker",
    "full": "Richard Parker",
    "real": "",
    "actor": "Josh Keaton",
    "t": [
      63
    ],
    "bio": "An alternate version of Peter’s father is in prison while his son grows up.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Richard_Parker",
    "pow": [
      "214322214322",
      "Richard_Parker_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 303,
    "name": "Leap-Frog",
    "full": "Eugene Patilio / Leap-Frog",
    "real": "Eugene Patilio",
    "actor": "Brandon Stanley",
    "t": [
      57
    ],
    "bio": "A wealthy amateur ignores his suit maker’s instructions and turns an equipment failure into a court case.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Eugene_Patilio_/_Leap-Frog",
    "pow": [
      "311334311334",
      "Eugene_Patilio_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 304,
    "name": "Vincent Patilio",
    "full": "Vincent Patilio",
    "real": "",
    "actor": "Kellen Goff",
    "t": [
      63
    ],
    "bio": "An assistant helps Otto Octavius carry out his experiments in an alternate universe.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Vincent_Patilio",
    "pow": [
      "312433312433",
      "Vincent_Patilio_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 305,
    "name": "Phastos",
    "full": "Phastos",
    "real": "",
    "actor": "Brian Tyree Henry",
    "t": [
      25
    ],
    "bio": "An Eternal inventor loses faith in the uses of technology. His family gives him a reason to build again.",
    "art": [
      "et12",
      50,
      24,
      "#9b96ee",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Phastos",
    "pow": null,
    "extra": [
      "",
      "An Eternal inventor loses faith in the uses of technology. His family gives him a reason to build again.//For centuries Phastos limits what he gives humanity. The decision to intervene again begins at home with his husband and son.",
      "Cosmic engineering~He assembles complex devices directly from energy.^Uni-Mind~A network of bracelets lets his family combine their power.",
      "Eternals (1985) #1–12",
      "The second series introduces Phastos as the team’s master builder."
    ]
  },
  {
    "id": 306,
    "name": "HulkKing",
    "full": "Todd Phelps / HulkKing",
    "real": "Todd Phelps",
    "actor": "Jon Bass",
    "t": [
      57
    ],
    "bio": "The man behind Intelligencia tries to buy Jennifer’s abilities by stealing her blood.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Todd_Phelps_/_HulkKing",
    "pow": null,
    "extra": null
  },
  {
    "id": 307,
    "name": "Chester Phillips",
    "full": "Chester Phillips",
    "real": "",
    "actor": "Tommy Lee Jones",
    "t": [
      4,
      53
    ],
    "bio": "An army colonel doubts Steve’s value as a recruit before putting him at the heart of the fight against HYDRA.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Chester_Phillips",
    "pow": [
      "213322213322",
      "Chester_Phillips_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 308,
    "name": "Phyla",
    "full": "Phyla",
    "real": "",
    "actor": "Kai Zen",
    "t": [
      31
    ],
    "bio": "A young survivor of the High Evolutionary’s experiments joins Rocket’s new Guardians.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Phyla",
    "pow": null,
    "extra": null
  },
  {
    "id": 309,
    "name": "Alexander Pierce",
    "full": "Alexander Pierce",
    "real": "",
    "actor": "Robert Redford",
    "t": [
      8,
      21,
      53
    ],
    "bio": "A senior intelligence official secretly directs HYDRA’s plan to eliminate future threats before they act.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Alexander_Pierce",
    "pow": null,
    "extra": null
  },
  {
    "id": 310,
    "name": "Pip the Troll",
    "full": "Pip the Troll",
    "real": "",
    "actor": "Patton Oswalt",
    "t": [
      25
    ],
    "bio": "A traveling companion of Eros introduces him to the Eternals with a suitably extravagant list of titles.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Pip_the_Troll",
    "pow": null,
    "extra": null
  },
  {
    "id": 311,
    "name": "Cherry Pitts",
    "full": "Cherry Pitts",
    "real": "",
    "actor": "Clark Johnson",
    "t": [
      64
    ],
    "bio": "A retired officer works as a private investigator and helps Matt pursue leads the police miss.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Cherry_Pitts",
    "pow": null,
    "extra": null
  },
  {
    "id": 312,
    "name": "Bullseye",
    "full": "Benjamin \"Dex\" Poindexter / Bullseye",
    "real": "Benjamin \"Dex\" Poindexter",
    "actor": "Wilson Bethel",
    "t": [
      41,
      64,
      33
    ],
    "bio": "An FBI marksman can turn almost anything into a projectile. Fisk uses that precision to destroy Daredevil’s reputation.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Benjamin_Poindexter_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 313,
    "name": "Pepper Potts",
    "full": "Pepper Potts",
    "real": "",
    "actor": "Gwyneth Paltrow",
    "t": [
      0,
      2,
      5,
      6,
      15,
      18,
      21
    ],
    "bio": "Tony’s assistant rises to lead Stark Industries, survives Extremis and flies into the final battle in Rescue armor.",
    "art": [
      "eg22",
      50,
      31,
      "#718dff",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Pepper_Potts_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "Tony’s assistant rises to lead Stark Industries, survives Extremis and flies into the final battle in Rescue armor.//Where Tony sees a technical problem, Pepper often sees the person who will have to live with the solution.",
      "Extremis~A temporary enhancement lets her survive extreme heat and injury.^Rescue armor~A blue armored suit gives her flight and precision energy weapons at the final battle.",
      "Invincible Iron Man (2008) #10",
      "Pepper discovers a suit designed around saving lives in emergencies."
    ]
  },
  {
    "id": 314,
    "name": "Connor Powell",
    "full": "Connor Powell",
    "real": "",
    "actor": "Hamish Allan-Headley",
    "t": [
      64
    ],
    "bio": "A corrupt officer joins Fisk’s campaign against vigilantes.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Connor_Powell",
    "pow": null,
    "extra": null
  },
  {
    "id": 315,
    "name": "Augustus \"Pug\" Pugliese",
    "full": "Augustus \"Pug\" Pugliese",
    "real": "",
    "actor": "Josh Segarra",
    "t": [
      57
    ],
    "bio": "A lawyer in the superhuman division helps colleagues with cases that ordinary legal training never anticipated.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Augustus_\"Pug\"_Pugliese",
    "pow": null,
    "extra": null
  },
  {
    "id": 316,
    "name": "Hank Pym",
    "full": "Hank Pym / Ant-Man",
    "real": "Ant-Man",
    "actor": "Michael Douglas",
    "t": [
      11,
      19,
      21,
      30,
      53,
      67
    ],
    "bio": "A physicist develops size-changing particles, hides them from Stark and eventually uses them to bring Janet home.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Hank_Pym_/_Ant-Man",
    "pow": null,
    "extra": null
  },
  {
    "id": 317,
    "name": "Star-Lord",
    "full": "Peter Quill / Star-Lord",
    "real": "Peter Quill",
    "actor": "Chris Pratt",
    "t": [
      9,
      14,
      18,
      21,
      28,
      59,
      31
    ],
    "bio": "A child taken from Earth grows up among thieves. Peter saves a planet with friends he originally met in a fight over a bounty.",
    "art": [
      "iw18",
      50,
      10,
      "#e977ff",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Peter_Quill_(Marvel_Cinematic_Universe)",
    "pow": [
      "314423314423",
      "Peter_Quill_(Earth-616)"
    ],
    "extra": [
      "",
      "A child taken from Earth grows up among thieves. Peter saves a planet with friends he originally met in a fight over a bounty.//When Ego offers eternity at the cost of other worlds, Peter chooses his mortal friends. Eventually he returns to Earth to meet his grandfather.",
      "Ravager gear~Rocket boots, a breathing mask and blasters make him mobile in space.^Celestial energy~Peter briefly manipulates matter on Ego’s world. Destroying the planet ends that ability.",
      "Guardians of the Galaxy (2008) #1",
      "Peter helps form a proactive cosmic team following two enormous interstellar conflicts."
    ]
  },
  {
    "id": 318,
    "name": "Rocket Raccoon",
    "full": "Rocket Raccoon",
    "real": "",
    "actor": "Bradley Cooper",
    "t": [
      9,
      14,
      18,
      21,
      28,
      59,
      31
    ],
    "bio": "A captive experiment teaches himself engineering by studying his cage. He returns to free the lives left behind.",
    "art": [
      "eg8",
      50,
      33,
      "#70bbff",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Rocket_(Marvel_Cinematic_Universe)",
    "pow": [
      "214322214322",
      "Rocket_Raccoon_(Earth-616)"
    ],
    "extra": [
      "",
      "A captive experiment teaches himself engineering by studying his cage. He returns to free the lives left behind.//He once pushed people away before they could reject him. By the time Quill steps down, Rocket is the one his friends trust to take command.",
      "Enhanced intelligence~Illegal experiments leave him able to solve complex engineering problems.^Improvised hardware~He builds weapons and escape devices from seemingly unrelated parts.",
      "Rocket Raccoon #1–4 · 1985",
      "The original miniseries explores Halfworld, where Rocket and his friends protect vulnerable inhabitants."
    ]
  },
  {
    "id": 319,
    "name": "Nova Prime",
    "full": "Irani Rael / Nova Prime",
    "real": "Irani Rael",
    "actor": "Glenn Close",
    "t": [
      53,
      9
    ],
    "bio": "The commander of the Nova Corps entrusts the defense of Xandar to an unlikely partnership with outlaws.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Irani_Rael_/_Nova_Prime",
    "pow": null,
    "extra": null
  },
  {
    "id": 320,
    "name": "Ralph",
    "full": "Ralph",
    "real": "",
    "actor": "James Dryden",
    "t": [
      33
    ],
    "bio": "A TVA employee works inside an agency that decides which timelines survive.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ralph",
    "pow": null,
    "extra": null
  },
  {
    "id": 321,
    "name": "Maria Rambeau",
    "full": "Maria Rambeau",
    "real": "",
    "actor": "Lashana Lynch",
    "t": [
      20,
      32,
      27
    ],
    "bio": "Carol’s friend and fellow test pilot goes on to build S.W.O.R.D. A variant becomes Captain Marvel.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Maria_Rambeau",
    "pow": null,
    "extra": null
  },
  {
    "id": 322,
    "name": "Monica Rambeau",
    "full": "Monica Rambeau",
    "real": "",
    "actor": "Akira Akbar / Teyonah Parris",
    "t": [
      20,
      32,
      38,
      50,
      53
    ],
    "bio": "Crossing Wanda’s energy barrier changes Monica’s cells. She learns to see and manipulate different wavelengths of energy.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Monica_Rambeau",
    "pow": [
      "464362464362",
      "Monica_Rambeau_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 323,
    "name": "Ramonda",
    "full": "Ramonda",
    "real": "",
    "actor": "Angela Bassett",
    "t": [
      17,
      21,
      29,
      53
    ],
    "bio": "Wakanda’s queen fights to keep her people safe after the death of her son and the discovery of another vibranium power.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ramonda",
    "pow": null,
    "extra": null
  },
  {
    "id": 324,
    "name": "Nikki Ramos",
    "full": "Nikki Ramos",
    "real": "",
    "actor": "Ginger Gonzaga",
    "t": [
      57
    ],
    "bio": "Jennifer’s paralegal and closest friend helps her navigate superhuman law and sudden celebrity.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Nikki_Ramos",
    "pow": null,
    "extra": null
  },
  {
    "id": 325,
    "name": "Iron Fist",
    "full": "Danny Rand / Iron Fist",
    "real": "Danny Rand",
    "actor": "Finn Jones",
    "t": [
      44,
      45,
      43
    ],
    "bio": "A survivor raised in K’un-Lun defeats a dragon to earn the ability to focus chi into one fist.",
    "art": [
      "ad325_1",
      50,
      36,
      "#ffbe41",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Danny_Rand_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "A survivor raised in K’un-Lun defeats a dragon to earn the ability to focus chi into one fist.//Returning home to reclaim his name forces Danny to confront the Hand. Passing his gift to Colleen opens another path for both of them.",
      "Chi focus~Breathing and concentration direct energy into a glowing strike.^Healing~Channeling energy through touch can restore another person at a cost to Danny.",
      "Marvel Premiere #15 · 1974",
      "Danny’s early adventures explain the dragon brand and the city of K’un-Lun."
    ]
  },
  {
    "id": 326,
    "name": "Colossus",
    "full": "Piotr Rasputin / Colossus",
    "real": "Piotr Rasputin",
    "actor": "Stefan Kapičić",
    "t": [
      33
    ],
    "bio": "An X-Man turns his skin into organic steel and tries to persuade Deadpool to live by a code.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Piotr_Rasputin_/_Colossus",
    "pow": [
      "614226614226",
      "Piotr_Rasputin_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 327,
    "name": "Razor Fist",
    "full": "Razor Fist",
    "real": "",
    "actor": "Florian Munteanu",
    "t": [
      24
    ],
    "bio": "A Ten Rings fighter replaces a missing hand with a blade and later fights beside Shang-Chi at Ta Lo.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Razor_Fist",
    "pow": null,
    "extra": null
  },
  {
    "id": 328,
    "name": "Ravonna Renslayer",
    "full": "Ravonna Renslayer",
    "real": "",
    "actor": "Gugu Mbatha-Raw",
    "t": [
      52
    ],
    "bio": "A TVA judge searches for the authority behind the Time-Keepers and learns how much of her own history has been erased.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ravonna_Renslayer",
    "pow": null,
    "extra": null
  },
  {
    "id": 329,
    "name": "Sentry",
    "full": "Bob Reynolds / Sentry / Void",
    "real": "Bob Reynolds",
    "actor": "Lewis Pullman",
    "t": [
      35,
      38
    ],
    "bio": "An experiment gives Bob tremendous strength and flight, but also releases the Void. His teammates reach him by walking into his worst memory.",
    "art": [
      "sen1",
      66,
      50,
      "#eac06b",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Bob_Reynolds_/_Sentry_/_Void",
    "pow": null,
    "extra": [
      "",
      "An experiment gives Bob tremendous strength and flight, but also releases the Void. His teammates reach him by walking into his worst memory.//The people sent to kill one another become the only people prepared to sit with Bob in his darkest moment.",
      "Sentry~The procedure grants flight, strength and resistance to ordinary weapons.^The Void~His darker manifestation traps others in their worst memories. Force alone cannot resolve it.",
      "The Sentry (2000) #1",
      "A man whom nobody remembers begins to suspect that he was once the world’s greatest hero."
    ]
  },
  {
    "id": 330,
    "name": "War Machine",
    "full": "James \"Rhodey\" Rhodes / War Machine / Iron Patriot",
    "real": "James \"Rhodey\" Rhodes",
    "actor": "Terrence Howard / Don Cheadle",
    "t": [
      0,
      2,
      6,
      10,
      12,
      18,
      20,
      21,
      51,
      60
    ],
    "bio": "An Air Force officer takes a suit from Tony’s workshop and turns it into a heavily armed platform built for military missions.",
    "art": [
      "iw32",
      50,
      7,
      "#75a3ff",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/James_Rhodes_(Marvel_Cinematic_Universe)",
    "pow": [
      "664356664356",
      "James_Rhodes_(Earth-616)"
    ],
    "extra": [
      "",
      "An Air Force officer takes a suit from Tony’s workshop and turns it into a heavily armed platform built for military missions.//A fall during the airport battle leaves Rhodey unable to walk unaided. Technology becomes part of his recovery as well as his military work.",
      "War Machine~A shoulder cannon and heavy weapons distinguish his armor from Tony’s.^Mobility aids~Powered leg braces help him move outside the suit.",
      "Iron Man #170 · 1983",
      "Rhodey takes over as Iron Man before receiving his better-known War Machine identity."
    ]
  },
  {
    "id": 331,
    "name": "Franklin Richards",
    "full": "Franklin Richards",
    "real": "",
    "actor": "Ada Scott",
    "t": [
      36,
      38
    ],
    "bio": "Reed and Sue’s son is born with a power that draws the attention of a planet eater.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Franklin_Richards",
    "pow": [
      "372421372421",
      "Franklin_Richards_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 332,
    "name": "Mister Fantastic",
    "full": "Reed Richards / Mister Fantastic",
    "real": "Reed Richards",
    "actor": "Pedro Pascal",
    "t": [
      36,
      38,
      27
    ],
    "bio": "A cosmic storm lets Reed stretch his body. His hardest problem is finding a solution that saves both his family and everyone else on Earth.",
    "art": [
      "ffr1",
      54,
      40,
      "#6bcfff",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Reed_Richards_/_Mister_Fantastic",
    "pow": [
      "513622513622",
      "Reed_Richards_(Earth-616)"
    ],
    "extra": [
      "",
      "A cosmic storm lets Reed stretch his body. His hardest problem is finding a solution that saves both his family and everyone else on Earth.//The arrival of Galactus challenges his conviction that every problem has an answer he can calculate.",
      "Elasticity~He can change his shape and distribute an impact across a larger area.^Dimensional engineering~Reed builds devices that let the team attempt planetary-scale transport.",
      "Fantastic Four #1 · 1961",
      "Follow with Fantastic Four #48–50, where Reed faces a visitor who regards Earth as food."
    ]
  },
  {
    "id": 333,
    "name": "Rintrah",
    "full": "Rintrah",
    "real": "",
    "actor": "Adam Hugill",
    "t": [
      27,
      67
    ],
    "bio": "A horned sorcerer helps defend Kamar-Taj against the Scarlet Witch.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Rintrah",
    "pow": [
      "362324362374",
      "Rintrah_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 334,
    "name": "William Ginter Riva",
    "full": "William Ginter Riva",
    "real": "",
    "actor": "Peter Billingsley",
    "t": [
      0,
      22
    ],
    "bio": "A former Stark engineer runs the drones behind Beck’s illusions and preserves the footage that changes Peter’s life.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#William_Ginter_Riva",
    "pow": null,
    "extra": null
  },
  {
    "id": 335,
    "name": "Sheila Rivera",
    "full": "Sheila Rivera",
    "real": "",
    "actor": "Zabryna Guevara",
    "t": [
      64,
      37
    ],
    "bio": "A trusted aide works inside Fisk’s political operation as he gains control over the city.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Sheila_Rivera",
    "pow": null,
    "extra": null
  },
  {
    "id": 336,
    "name": "The Hood",
    "full": "Parker Robbins / The Hood",
    "real": "Parker Robbins",
    "actor": "Anthony Ramos",
    "t": [
      65,
      53
    ],
    "bio": "A mystical cloak gives a Chicago gang leader tremendous power at a growing personal cost.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Parker_Robbins_/_The_Hood",
    "pow": [
      "243222243222",
      "Parker_Robbins_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 337,
    "name": "Captain America",
    "full": "Steve Rogers / Captain America",
    "real": "Steve Rogers",
    "actor": "Chris Evans",
    "t": [
      4,
      5,
      8,
      10,
      12,
      15,
      18,
      21,
      38
    ],
    "bio": "A frail volunteer receives the super-soldier serum. When the agency he serves is compromised, he chooses the people he protects over his orders.",
    "art": [
      "cap0",
      50,
      40,
      "#65a4ff",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Steve_Rogers_(Marvel_Cinematic_Universe)",
    "pow": [
      "316323316323",
      "Steven_Rogers_(Earth-616)"
    ],
    "extra": [
      "The man before the serum",
      "Steve repeatedly tries to enlist despite his health. Erskine chooses him after he jumps on what he thinks is a live grenade. A rescue behind enemy lines turns him from a propaganda figure into a field commander.//He crashes a plane into the Arctic to save strangers and wakes decades later. Helping Bucky forces him to confront HYDRA inside S.H.I.E.L.D. and later divide the team over accountability.//When time travel gives the Avengers one more chance, Steve faces an army alone until the portals open. He returns the Stones, lives a life with Peggy and gives Sam the shield.",
      "Super-soldier serum~Enhanced endurance and strength let him put his tactical instincts into action.^Vibranium shield~A defensive tool becomes a precise ricocheting projectile.^Worthy~At the battle for Earth Steve lifts Mjolnir and calls down lightning.",
      "Captain America Comics #1 · 1941",
      "Avengers #4 (1964) brings Steve into the modern team. Thor #390 (1988) shows him lift the hammer in the comics.",
      ""
    ]
  },
  {
    "id": 338,
    "name": "Jack Rollins",
    "full": "Jack Rollins",
    "real": "",
    "actor": "Callan Mulvey",
    "t": [
      8,
      21,
      53
    ],
    "bio": "A member of the STRIKE team turns out to be working for HYDRA.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Jack_Rollins",
    "pow": null,
    "extra": null
  },
  {
    "id": 339,
    "name": "Black Widow",
    "full": "Natasha Romanoff / Black Widow",
    "real": "Natasha Romanoff",
    "actor": "Scarlett Johansson",
    "t": [
      2,
      5,
      8,
      10,
      12,
      18,
      20,
      21,
      23
    ],
    "bio": "A Red Room assassin defects to S.H.I.E.L.D. and helps build the Avengers. She returns to free the women still trapped in the program.",
    "art": [
      "wid0",
      55,
      32,
      "#ff5441",
      "shards"
    ],
    "src": "https://en.wikipedia.org/wiki/Natasha_Romanoff_(Marvel_Cinematic_Universe)",
    "pow": [
      "336323336323",
      "Natalia_Romanova_(Earth-616)"
    ],
    "extra": [
      "",
      "A Red Room assassin defects to S.H.I.E.L.D. and helps build the Avengers. She returns to free the women still trapped in the program.//She and Clint disagree about who should survive Vormir. Natasha wins their last fight by making sure her friend gets home.",
      "Widow’s Bite~Wrist-mounted electrical charges let her disable larger opponents.^Espionage~Disguises, languages and the ability to turn an interrogation around become her signature tools.",
      "Tales of Suspense #52 · 1964",
      "Natasha enters the comics as an adversary of Iron Man before finding her place among the Avengers."
    ]
  },
  {
    "id": 340,
    "name": "Ronan the Accuser",
    "full": "Ronan the Accuser",
    "real": "",
    "actor": "Lee Pace",
    "t": [
      53,
      9,
      20
    ],
    "bio": "A Kree zealot sets the Power Stone into his hammer to destroy Xandar instead of surrendering the Stone to Thanos.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ronan_the_Accuser",
    "pow": null,
    "extra": null
  },
  {
    "id": 341,
    "name": "Betty Ross",
    "full": "Betty Ross",
    "real": "",
    "actor": "Liv Tyler",
    "t": [
      1,
      34,
      53
    ],
    "bio": "A scientist who knew Bruce before his accident helps him search for a way to live with the Hulk.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Betty_Ross",
    "pow": null,
    "extra": null
  },
  {
    "id": 342,
    "name": "Everett K. Ross",
    "full": "Everett K. Ross",
    "real": "",
    "actor": "Martin Freeman",
    "t": [
      12,
      17,
      29,
      60
    ],
    "bio": "An intelligence officer protects Wakanda’s secrets even when it puts him in conflict with his own government.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Everett_K._Ross",
    "pow": null,
    "extra": null
  },
  {
    "id": 343,
    "name": "Red Hulk",
    "full": "Thaddeus Ross / Red Hulk",
    "real": "Thaddeus Ross",
    "actor": "William Hurt / Harrison Ford",
    "t": [
      1,
      12,
      18,
      21,
      23,
      34
    ],
    "bio": "The general who hunted Hulk eventually becomes president. A treatment secretly laced with gamma radiation turns his own anger into a weapon.",
    "art": [
      "ad343_0",
      50,
      31,
      "#ff4b27",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Thaddeus_Ross_(Marvel_Cinematic_Universe)",
    "pow": [
      "214322624337",
      "Thaddeus_Ross_(Earth-616)"
    ],
    "extra": [
      "",
      "The general who hunted Hulk eventually becomes president. A treatment secretly laced with gamma radiation turns his own anger into a weapon.//Sam has to reach the man underneath the transformation. A memory of Betty proves more useful than another blow.",
      "Gamma mutation~The treatment that keeps Ross alive gives him enough power to tear apart the White House grounds.^Heat~His body gives off extreme heat as his rage rises.",
      "Hulk #1 · 2008",
      "The Red Hulk appears as a mystery opponent. His identity is revealed later in the series."
    ]
  },
  {
    "id": 344,
    "name": "Crossbones",
    "full": "Brock Rumlow / Crossbones",
    "real": "Brock Rumlow",
    "actor": "Frank Grillo",
    "t": [
      8,
      12,
      21,
      53
    ],
    "bio": "A HYDRA operative survives the fall of the Triskelion and returns with powered gauntlets and a grudge.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Brock_Rumlow_/_Crossbones",
    "pow": [
      "315223315223",
      "Brock_Rumlow_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 345,
    "name": "Werewolf by Night",
    "full": "Jack Russell / Werewolf by Night",
    "real": "Jack Russell",
    "actor": "Gael García Bernal",
    "t": [
      58
    ],
    "bio": "A man hiding a werewolf curse enters a gathering of monster hunters to rescue an old friend.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Jack_Russell_/_Werewolf_by_Night",
    "pow": [
      "414234414234",
      "Jack_Russell_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 346,
    "name": "Shatterstar",
    "full": "Rusty / Shatterstar",
    "real": "Rusty",
    "actor": "Lewis Tan",
    "t": [
      33
    ],
    "bio": "A warrior who claims to come from another world joins Wade’s short-lived rescue team.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Rusty_/_Shatterstar",
    "pow": null,
    "extra": null
  },
  {
    "id": 347,
    "name": "Garthan Saal",
    "full": "Garthan Saal",
    "real": "",
    "actor": "Peter Serafinowicz",
    "t": [
      9,
      53
    ],
    "bio": "A Nova Corps pilot helps form a physical barrier to keep Ronan’s ship from reaching Xandar.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Garthan_Saal",
    "pow": [
      "345165765377",
      "Garthan_Saal_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 348,
    "name": "Leonard Samson",
    "full": "Leonard Samson",
    "real": "",
    "actor": "Ty Burrell",
    "t": [
      1
    ],
    "bio": "A psychiatrist close to Betty Ross calls in the military and witnesses the consequences of hunting Bruce.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Leonard_Samson",
    "pow": [
      "614337614337",
      "Leonard_Samson_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 349,
    "name": "Speed Demon",
    "full": "James Sanders / Speed Demon",
    "real": "James Sanders",
    "actor": "Roger Craig Smith",
    "t": [
      63
    ],
    "bio": "In another universe, a criminal uses enhanced speed to pull off robberies.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#James_Sanders_/_Speed_Demon",
    "pow": [
      "313353313353",
      "James_Sanders_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 350,
    "name": "Sara",
    "full": "Sara",
    "real": "",
    "actor": "Sheila Atim",
    "t": [
      27,
      67
    ],
    "bio": "A sorcerer sacrifices herself to destroy a copy of the Darkhold during Wanda’s assault.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Sara",
    "pow": null,
    "extra": null
  },
  {
    "id": 351,
    "name": "Eric Savin",
    "full": "Eric Savin",
    "real": "",
    "actor": "James Badge Dale",
    "t": [
      6
    ],
    "bio": "Extremis lets an operative survive severe injuries and impersonate Iron Patriot by taking the suit.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Eric_Savin",
    "pow": [
      "534235534435",
      "Eric_Savin_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 352,
    "name": "Red Skull",
    "full": "Johann Schmidt / Red Skull",
    "real": "Johann Schmidt",
    "actor": "Hugo Weaving / Ross Marquand",
    "t": [
      4,
      18,
      21,
      53
    ],
    "bio": "An early serum experiment transforms HYDRA’s leader. Touching the Tesseract eventually leaves him guarding a Stone he can never claim.",
    "art": [
      "ad352_0",
      50,
      14,
      "#fd363e",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Johann_Schmidt_/_Red_Skull",
    "pow": null,
    "extra": [
      "",
      "An early serum experiment transforms HYDRA’s leader. Touching the Tesseract eventually leaves him guarding a Stone he can never claim.//Centuries of ambition collapse into a single duty on Vormir. He can explain the cost of the Soul Stone but cannot pay it himself.",
      "Experimental serum~A flawed early dose leaves Schmidt with an altered face and enhanced physique.^Tesseract~HYDRA converts the cube’s energy into weapons before it transports Schmidt away.",
      "Captain America Comics #1 · 1941",
      "The Red Skull identity originates in Captain America’s earliest wartime adventures."
    ]
  },
  {
    "id": 353,
    "name": "Shocker",
    "full": "Herman Schultz / Shocker",
    "real": "Herman Schultz",
    "actor": "Bokeem Woodbine",
    "t": [
      15
    ],
    "bio": "A member of Toomes’s crew inherits the Shocker gauntlet after his predecessor crosses the boss.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Herman_Schultz_/_Shocker",
    "pow": [
      "552322552322",
      "Herman_Schultz_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 354,
    "name": "Nicholas Scratch",
    "full": "Nicholas Scratch",
    "real": "",
    "actor": "Abel Lysenko",
    "t": [
      62
    ],
    "bio": "Agatha’s son grows up on the road with his mother. Their song outlives him and becomes a legend among witches.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Nicholas_Scratch",
    "pow": [
      "262222262272",
      "Nicholas_Scratch_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 355,
    "name": "Erik Selvig",
    "full": "Erik Selvig",
    "real": "",
    "actor": "Stellan Skarsgård",
    "t": [
      3,
      5,
      7,
      10,
      28
    ],
    "bio": "An astrophysicist studies the Bifrost, survives Loki’s control and helps Jane predict where the realms will align.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Erik_Selvig",
    "pow": null,
    "extra": null
  },
  {
    "id": 356,
    "name": "Sersi",
    "full": "Sersi",
    "real": "",
    "actor": "Gemma Chan",
    "t": [
      25,
      53
    ],
    "bio": "An Eternal who can rearrange matter becomes the link to Arishem. Joining her family’s energy lets her transform a newborn Celestial.",
    "art": [
      "et13",
      50,
      23,
      "#64d198",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Sersi",
    "pow": [
      "772454772474",
      "Sersi_(Earth-616)"
    ],
    "extra": [
      "",
      "An Eternal who can rearrange matter becomes the link to Arishem. Joining her family’s energy lets her transform a newborn Celestial.//Her love of everyday life on Earth gives her the conviction to risk defying the being that sent her there.",
      "Transmutation~She rearranges the material in objects she touches.^Shared energy~The team’s connection amplifies that ability enough to stop Tiamut’s emergence.",
      "Eternals #3 · 1976",
      "Sersi’s early story plays with the connection between ancient myths and the Eternals."
    ]
  },
  {
    "id": 357,
    "name": "Silver Surfer",
    "full": "Shalla-Bal / Silver Surfer",
    "real": "Shalla-Bal",
    "actor": "Julia Garner",
    "t": [
      36
    ],
    "bio": "A herald rides ahead of Galactus to announce the fate of worlds. Remembering the bargain that saved her home makes her reconsider her duty.",
    "art": [
      "ad357_0",
      56,
      45,
      "#c1eaff",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Shalla-Bal_/_Silver_Surfer",
    "pow": null,
    "extra": [
      "",
      "A herald rides ahead of Galactus to announce the fate of worlds. Remembering the bargain that saved her home makes her reconsider her duty.//Johnny’s efforts to speak her language bring back the memory of what she gave up. A herald who once announced the end of planets finds a chance to resist.",
      "Cosmic transformation~Her new form survives space and channels immense energy.^Board~A responsive platform carries her between worlds and through an atmosphere.",
      "Silver Surfer #1 · 1968",
      "Shalla-Bal’s comic history begins on Zenn-La. Norrin Radd is the herald in the original Galactus trilogy."
    ]
  },
  {
    "id": 358,
    "name": "Red Guardian",
    "full": "Alexei Shostakov / Red Guardian",
    "real": "Alexei Shostakov",
    "actor": "David Harbour",
    "t": [
      23,
      35,
      38,
      53,
      67
    ],
    "bio": "A Soviet super soldier looks back on an undercover family assignment as the closest thing he had to a real home.",
    "art": [
      "tb5",
      50,
      10,
      "#eb4741",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Alexei_Shostakov_/_Red_Guardian",
    "pow": null,
    "extra": [
      "",
      "A Soviet super soldier looks back on an undercover family assignment as the closest thing he had to a real home.//Behind the stories about his glory days is a man who wants his daughters to remember him as a father.",
      "Enhanced strength~A Soviet super-soldier program allows Alexei to keep fighting after massive impacts.^Shield work~A circular shield turns a familiar symbol into his own close-range weapon.",
      "Avengers #43 · 1967",
      "The original Alexei Shostakov was a Soviet test pilot with a personal connection to Natasha."
    ]
  },
  {
    "id": 359,
    "name": "Shuri",
    "full": "Shuri / Black Panther",
    "real": "Black Panther",
    "actor": "Letitia Wright",
    "t": [
      17,
      18,
      21,
      29,
      38
    ],
    "bio": "Wakanda’s chief inventor recreates the heart-shaped herb and takes on the mantle once worn by her brother.",
    "art": [
      "bp4",
      50,
      42,
      "#9f70ff",
      "shards"
    ],
    "src": "https://en.wikipedia.org/wiki/Shuri_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "Wakanda’s chief inventor recreates the heart-shaped herb and takes on the mantle once worn by her brother.//After nearly killing Namor she chooses to honor her mother by protecting the living. A visit to Haiti changes what she believes remains of her family.",
      "Vibranium engineering~She develops remote vehicles, sonic gauntlets and kinetic armor.^Synthetic herb~Reconstructing the active material lets her carry the Black Panther mantle.",
      "Black Panther (2009) #1–6",
      "The Deadliest of the Species follows Shuri’s struggle to become the next Panther.",
      "https://share.marvel.com/comics/discover/2387/women-of-marvel-shuri"
    ]
  },
  {
    "id": 360,
    "name": "Sif",
    "full": "Sif",
    "real": "",
    "actor": "Jaimie Alexander",
    "t": [
      3,
      7,
      28,
      39,
      52,
      53
    ],
    "bio": "An Asgardian warrior helps Thor protect Earth and later trains young fighters in New Asgard.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Sif",
    "pow": null,
    "extra": null
  },
  {
    "id": 361,
    "name": "Jasper Sitwell",
    "full": "Jasper Sitwell",
    "real": "",
    "actor": "Maximiliano Hernández",
    "t": [
      3,
      5,
      8,
      74,
      39,
      21
    ],
    "bio": "A familiar S.H.I.E.L.D. agent exposes the reach of HYDRA when Steve questions him about Project Insight.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Jasper_Sitwell",
    "pow": [
      "214322214322",
      "Jasper_Sitwell_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 362,
    "name": "Skaar",
    "full": "Skaar",
    "real": "",
    "actor": "Wil Deusner",
    "t": [
      57
    ],
    "bio": "Bruce returns from Sakaar and introduces his son to the family.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Skaar",
    "pow": [
      "624337624337",
      "Skaar_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 363,
    "name": "Executioner",
    "full": "Skurge / Executioner",
    "real": "Skurge",
    "actor": "Karl Urban",
    "t": [
      16,
      53
    ],
    "bio": "The guardian of the Bifrost serves Hela until a last stand gives Asgard’s refugees time to escape.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Skurge_/_Executioner",
    "pow": [
      "616235666275",
      "Skurge_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 364,
    "name": "Trevor Slattery",
    "full": "Trevor Slattery / Mandarin",
    "real": "Mandarin",
    "actor": "Ben Kingsley",
    "t": [
      6,
      73,
      24,
      68
    ],
    "bio": "An actor hired to play the Mandarin becomes a prisoner of the real Ten Rings and helps guide Shang-Chi to Ta Lo.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Trevor_Slattery",
    "pow": null,
    "extra": null
  },
  {
    "id": 365,
    "name": "Slug",
    "full": "Slug",
    "real": "",
    "actor": "Shea Couleé",
    "t": [
      65
    ],
    "bio": "A hacker joins the Hood’s crew with ambitions to turn stolen wealth toward people who need it.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Slug",
    "pow": null,
    "extra": null
  },
  {
    "id": 366,
    "name": "Chameleon",
    "full": "Dmitri Smerdyakov / Chameleon",
    "real": "Dmitri Smerdyakov",
    "actor": "Roger Craig Smith",
    "t": [
      63
    ],
    "bio": "In an alternate New York, a Russian bank robber escapes custody and takes on the identity of the Chameleon.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Dmitri_Smerdyakov_/_Chameleon",
    "pow": [
      "212322212322",
      "Dmitri_Smerdyakov_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 367,
    "name": "Soren",
    "full": "Soren",
    "real": "",
    "actor": "Sharon Blynn",
    "t": [
      20,
      22,
      60
    ],
    "bio": "Talos’s partner shelters with other Skrulls and later impersonates Maria Hill on Earth.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Soren",
    "pow": null,
    "extra": null
  },
  {
    "id": 368,
    "name": "Moon Knight",
    "full": "Marc Spector / Moon Knight",
    "real": "Marc Spector",
    "actor": "Oscar Isaac",
    "t": [
      55
    ],
    "bio": "Marc and Steven discover they share a body, a past and a debt to the god Khonshu. Each calls forth a different suit.",
    "art": [
      "moon1",
      50,
      32,
      "#e0ecff",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Marc_Spector_(Marvel_Cinematic_Universe)",
    "pow": [
      "314223314223",
      "Marc_Spector_(Earth-616)"
    ],
    "extra": [
      "",
      "Marc and Steven discover they share a body, a past and a debt to the god Khonshu. Each calls forth a different suit.//Inside the afterlife they revisit a painful childhood and recognize how much each has protected the other. A hidden third identity complicates their agreement with Khonshu.",
      "Moon Knight~Marc summons protective wrappings and crescent blades.^Mr. Knight~Steven’s version of the suit manifests as formal clothing and paired batons.",
      "Werewolf by Night #32 · 1975",
      "Moon Knight first appears as a hunter. His own 1980 series develops the connection to Khonshu."
    ]
  },
  {
    "id": 369,
    "name": "Sprite",
    "full": "Sprite",
    "real": "",
    "actor": "Lia McHugh",
    "t": [
      25
    ],
    "bio": "An Eternal who can project illusions longs to grow up after centuries in a child’s body.",
    "art": [
      "et14",
      50,
      22,
      "#77e8ee",
      "hex"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Sprite",
    "pow": [
      "772544772574",
      "Sprite_(Earth-616)"
    ],
    "extra": [
      "",
      "An Eternal who can project illusions longs to grow up after centuries in a child’s body.//When the conflict is over, she accepts a chance to exchange immortality for a human lifespan.",
      "Illusions~Light and imagery allow Sprite to disguise people and entire environments.^A human life~Sersi uses the remaining shared energy to let her age naturally.",
      "Eternals (2006) #1–7",
      "The longing to grow up drives a very different decision in this comics story."
    ]
  },
  {
    "id": 370,
    "name": "Iron Monger",
    "full": "Obadiah Stane / Iron Monger",
    "real": "Obadiah Stane",
    "actor": "Jeff Bridges",
    "t": [
      0,
      53
    ],
    "bio": "Tony’s business partner commissions a huge suit based on the first prototype and steals a reactor to power it.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Obadiah_Stane_/_Iron_Monger",
    "pow": [
      "562535562535",
      "Obadiah_Stane_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 371,
    "name": "Zeke Stane",
    "full": "Zeke Stane",
    "real": "",
    "actor": "Alden Ehrenreich",
    "t": [
      65
    ],
    "bio": "Obadiah’s son works as an ethics advocate and an underground supplier, giving Riri access to equipment she cannot buy.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Zeke_Stane",
    "pow": null,
    "extra": null
  },
  {
    "id": 372,
    "name": "Zelma Stanton",
    "full": "Zelma Stanton",
    "real": "",
    "actor": "Regan Aliyah",
    "t": [
      65
    ],
    "bio": "A friend of Riri Williams practices the mystic arts and helps her investigate the dark forces behind the Hood.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Zelma_Stanton",
    "pow": null,
    "extra": null
  },
  {
    "id": 373,
    "name": "Howard Stark",
    "full": "Howard Stark",
    "real": "",
    "actor": "Gerard Sanders / Dominic Cooper / John Slattery",
    "t": [
      0,
      2,
      4,
      11,
      12,
      40,
      21,
      53
    ],
    "bio": "An engineer helps create Captain America’s shield and leaves behind research that later saves his son.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Howard_Stark",
    "pow": [
      "213522213522",
      "Howard_Stark_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 374,
    "name": "Maria Stark",
    "full": "Maria Stark",
    "real": "",
    "actor": "Hope Davis",
    "t": [
      12
    ],
    "bio": "Tony’s mother dies alongside Howard on a mission carried out by the Winter Soldier.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Maria_Stark",
    "pow": [
      "212222212222",
      "Maria_Stark_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 375,
    "name": "Morgan Stark",
    "full": "Morgan Stark",
    "real": "",
    "actor": "Lexi Rabe",
    "t": [
      21
    ],
    "bio": "Tony and Pepper’s daughter grows up during the five years after the Snap.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Morgan_Stark",
    "pow": null,
    "extra": null
  },
  {
    "id": 376,
    "name": "Iron Man",
    "full": "Tony Stark / Iron Man",
    "real": "Tony Stark",
    "actor": "Robert Downey Jr.",
    "t": [
      0,
      1,
      2,
      5,
      6,
      10,
      12,
      15,
      18,
      21
    ],
    "bio": "A weapons engineer builds his first suit to escape captivity. He spends the rest of his life deciding where the responsibility of wearing it ends.",
    "art": [
      "iron0",
      50,
      30,
      "#ff8438",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Tony_Stark_(Marvel_Cinematic_Universe)",
    "pow": [
      "114622664656",
      "Anthony_Stark_(Earth-616)"
    ],
    "extra": [
      "The price of a second chance",
      "Tony sees a Stark missile land beside him and wakes up with shrapnel near his heart. Yinsen keeps him alive, then helps him build an escape suit in a cave. Tony returns determined to shut down the weapons line.//Diverting a nuclear missile above New York leaves him afraid of the next invasion. His attempt to build an automated defense creates Ultron. The deaths in Sokovia lead him to support oversight, splitting the Avengers and ending his friendship with Steve for years.//Tony survives Titan and builds a quiet life with Pepper and Morgan. The possibility of bringing Peter back pulls him into one last experiment. He solves time navigation, reconciles with Steve and uses his own armor to take the Stones from Thanos.",
      "Mark I~A miniature reactor powers a crude metal escape suit.^Mark III~Stabilized flight, repulsors and a gold-titanium alloy make sustained missions possible.^Hulkbuster~Replaceable heavy modules let Tony keep fighting after an impact tears away armor.^Marks 50 and 85~Nanotechnology reshapes the suit into tools, shields and weapons. The last model channels the Infinity Stones at a fatal cost.",
      "Tales of Suspense #39 · 1963",
      "Iron Man (2004) #1–6 follows the Extremis story, where Tony changes his own biology to interface with his armor.",
      "https://share.marvel.com/comics/discover/990/iron-man-extremis"
    ]
  },
  {
    "id": 377,
    "name": "Ghost",
    "full": "Ava Starr / Ghost",
    "real": "Ava Starr",
    "actor": "Hannah John-Kamen",
    "t": [
      19,
      35,
      38,
      67
    ],
    "bio": "A quantum accident makes Ava slip through matter. Janet helps stabilize her, and she later turns that control into a second chance.",
    "art": [
      "tb8",
      50,
      12,
      "#76feea",
      "clock"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ava_Starr_/_Ghost",
    "pow": null,
    "extra": [
      "",
      "A quantum accident makes Ava slip through matter. Janet helps stabilize her, and she later turns that control into a second chance.//She once believed her survival depended on taking Janet’s energy. Joining other outcasts gives her a place in a team.",
      "Molecular instability~Ava can pass through walls and let incoming attacks pass through her.^Containment~A special suit helps manage the painful effects of involuntary phasing.",
      "Iron Man #219 · 1987",
      "The original Ghost uses technology for industrial sabotage and has a different identity."
    ]
  },
  {
    "id": 378,
    "name": "Stern",
    "full": "Stern",
    "real": "",
    "actor": "Garry Shandling",
    "t": [
      2,
      8
    ],
    "bio": "A senator demanding access to Tony’s armor is later exposed as a HYDRA ally.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Stern",
    "pow": null,
    "extra": null
  },
  {
    "id": 379,
    "name": "The Leader",
    "full": "Samuel Sterns",
    "real": "Samuel Sterns",
    "actor": "Tim Blake Nelson",
    "t": [
      1,
      34
    ],
    "bio": "Exposure to Bruce’s blood changes a cellular biologist’s brain. He begins using probability to manipulate events from captivity.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Samuel_Sterns",
    "pow": [
      "232622232622",
      "Samuel_Sterns_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 380,
    "name": "Human Torch",
    "full": "Johnny Storm / Human Torch",
    "real": "Johnny Storm",
    "actor": "Chris Evans / Joseph Quinn",
    "t": [
      36,
      38,
      33
    ],
    "bio": "A cosmic storm lets Johnny ignite and fly. Decoding an alien language proves just as important as his fire.",
    "art": [
      "fth1",
      54,
      39,
      "#ff7928",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Johnny_Storm_/_Human_Torch",
    "pow": [
      "253252653252",
      "Jonathan_Storm_(Earth-616)"
    ],
    "extra": [
      "",
      "A cosmic storm lets Johnny ignite and fly. Decoding an alien language proves just as important as his fire.//Learning the language of the Silver Surfer allows Johnny to appeal to the person beneath the metallic surface.",
      "Ignition~A controlled plasma envelope lets him fly and throw fire.^Heat control~Increasing the intensity can produce a burst far beyond an ordinary flame.",
      "Fantastic Four #1 · 1961",
      "Johnny revives the Human Torch name previously used by the android Jim Hammond."
    ]
  },
  {
    "id": 381,
    "name": "Invisible Woman",
    "full": "Sue Storm / Invisible Woman",
    "real": "Sue Storm",
    "actor": "Vanessa Kirby",
    "t": [
      36,
      38
    ],
    "bio": "Sue can bend light and project protective fields. She holds her family together under pressure from an entire planet.",
    "art": [
      "ss0",
      48,
      40,
      "#71c4ff",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Sue_Storm_/_Invisible_Woman",
    "pow": [
      "653332653332",
      "Susan_Storm_(Earth-616)"
    ],
    "extra": [
      "",
      "Sue can bend light and project protective fields. She holds her family together under pressure from an entire planet.//When a cosmic visitor asks for Franklin, Sue takes the argument to the public. She refuses to accept that saving the world requires surrendering a child.",
      "Invisibility~She bends light to conceal herself and people around her.^Force fields~Invisible barriers grow into powerful tools for pushing, lifting and containing enormous threats.",
      "Fantastic Four #22 · 1964",
      "Sue discovers that the ability to project force fields gives her far more options than concealment.",
      "https://share.marvel.com/comics/discover/2509/sue-storms-coolest-powers"
    ]
  },
  {
    "id": 382,
    "name": "Doctor Strange",
    "full": "Stephen Strange",
    "real": "Stephen Strange",
    "actor": "Benedict Cumberbatch",
    "t": [
      13,
      16,
      18,
      21,
      26,
      27
    ],
    "bio": "A surgeon loses fine control of his hands. Studying magic teaches him to solve problems he cannot cut his way through.",
    "art": [
      "str4",
      89,
      51,
      "#f79433",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Stephen_Strange_(Marvel_Cinematic_Universe)",
    "pow": [
      "266422266472",
      "Stephen_Strange_(Earth-616)"
    ],
    "extra": [
      "A surgeon learns to let go",
      "After a crash damages his hands, Stephen spends his fortune searching for a cure. Kamar-Taj offers a different kind of precision. He traps Dormammu in a loop by accepting that he will lose the same fight again and again.//On Titan he sees a path to victory that requires giving up the Time Stone. Years later he protects America Chavez by trusting her to use the ability he once thought he had to control himself.",
      "Sling ring~Focus and practice open doorways over enormous distances.^Eye of Agamotto~The Time Stone once let him rewind events and explore possible futures. He gives it up on Titan.^Darkhold~Dreamwalking into a dead counterpart helps him reach America but leaves consequences of its own.",
      "Strange Tales #110 · 1963",
      "Doctor Strange and Doctor Doom travel together to face a debt to Hell in Triumph and Torment (1989).",
      "https://share.marvel.com/comics/discover/606/marvel-mystics"
    ]
  },
  {
    "id": 383,
    "name": "Wolfgang von Strucker",
    "full": "Wolfgang von Strucker",
    "real": "",
    "actor": "Thomas Kretschmann",
    "t": [
      8,
      10,
      39
    ],
    "bio": "A HYDRA researcher uses Loki’s scepter to experiment on the Maximoff twins.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Wolfgang_von_Strucker",
    "pow": [
      "435423435423",
      "Wolfgang_von_Strucker_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 384,
    "name": "Cyclops",
    "full": "Scott Summers / Cyclops",
    "real": "Scott Summers",
    "actor": "James Marsden",
    "t": [
      38
    ],
    "bio": "A mutant channels devastating optic blasts through a special visor that lets him control their direction.",
    "art": [
      "cyc0",
      50,
      35,
      "#e45242",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Scott_Summers_/_Cyclops",
    "pow": [
      "254322254322",
      "Scott_Summers_(Earth-616)"
    ],
    "extra": [
      "",
      "A mutant channels devastating optic blasts through a special visor that lets him control their direction.//For Scott, leading the X-Men requires a kind of control beyond aiming a blast. A single order can put the whole team at risk.",
      "Optic force~His eyes project concussive energy.^Ruby quartz~A visor lets him regulate a beam that would otherwise be difficult to contain.",
      "X-Men #1 · 1963",
      "The original class trains under Xavier and confronts Magneto."
    ]
  },
  {
    "id": 385,
    "name": "Supreme Intelligence",
    "full": "Supreme Intelligence",
    "real": "",
    "actor": "Annette Bening",
    "t": [
      20,
      32
    ],
    "bio": "The Kree ruling intelligence takes a familiar face in each person’s mind to enforce obedience.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Supreme_Intelligence",
    "pow": [
      "221511366624",
      "Supreme_Intelligence_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 386,
    "name": "Surtur",
    "full": "Surtur",
    "real": "",
    "actor": "Clancy Brown",
    "t": [
      16,
      53
    ],
    "bio": "A fire giant awaits the Eternal Flame. Restored to full size, he fulfills the prophecy that ends Asgard.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Surtur",
    "pow": [
      "665337665377",
      "Surtur_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 387,
    "name": "Roscoe Sweeney",
    "full": "Roscoe Sweeney",
    "real": "",
    "actor": "Kevin Nagle",
    "t": [
      41
    ],
    "bio": "A fight promoter orders Jack Murdock to lose a match and retaliates when he refuses.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Roscoe_Sweeney_(Marvel_Cinematic_Universe)",
    "pow": [
      "212222212222",
      "Roscoe_Sweeney_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 388,
    "name": "Talos",
    "full": "Talos",
    "real": "",
    "actor": "Ben Mendelsohn",
    "t": [
      20,
      22,
      60
    ],
    "bio": "A shapeshifting refugee becomes Fury’s ally and tries to find a peaceful future for Skrulls on Earth.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Talos",
    "pow": [
      "624225624225",
      "Talos_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 389,
    "name": "Taserface",
    "full": "Taserface",
    "real": "",
    "actor": "Chris Sullivan",
    "t": [
      14,
      53
    ],
    "bio": "A Ravager stages a mutiny against Yondu and discovers that a frightening name is harder to choose than he imagined.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Taserface",
    "pow": null,
    "extra": null
  },
  {
    "id": 390,
    "name": "Taweret",
    "full": "Taweret",
    "real": "",
    "actor": "Antonia Salib",
    "t": [
      55
    ],
    "bio": "A goddess guides souls through the Egyptian afterlife and later lends her armor to Layla.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Taweret",
    "pow": null,
    "extra": null
  },
  {
    "id": 391,
    "name": "Leila Taylor",
    "full": "Leila Taylor",
    "real": "",
    "actor": "Xosha Roquemore",
    "t": [
      34
    ],
    "bio": "A reporter close to Sam Wilson follows the political consequences of a new Captain America.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Leila_Taylor",
    "pow": null,
    "extra": null
  },
  {
    "id": 392,
    "name": "T’Chaka",
    "full": "T'Chaka / Black Panther",
    "real": "T'Chaka",
    "actor": "John Kani",
    "t": [
      12,
      17,
      53
    ],
    "bio": "A king hides the cost of an old family decision until his son confronts him on the ancestral plane.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#T'Chaka_/_Black_Panther",
    "pow": null,
    "extra": null
  },
  {
    "id": 393,
    "name": "Black Panther",
    "full": "T'Challa / Black Panther",
    "real": "T’Challa",
    "actor": "Chadwick Boseman",
    "t": [
      12,
      17,
      18,
      21
    ],
    "bio": "A grieving son gives up vengeance, takes the throne and opens Wakanda to a world his father kept at a distance.",
    "art": [
      "bp2",
      50,
      35,
      "#b378ff",
      "shards"
    ],
    "src": "https://en.wikipedia.org/wiki/T'Challa_(Marvel_Cinematic_Universe)",
    "pow": [
      "335523335523",
      "T%27Challa_(Earth-616)"
    ],
    "extra": [
      "A king opens the border",
      "After his father’s murder, T’Challa hunts Bucky. Discovering Zemo’s manipulation convinces him to end the cycle of revenge.//Killmonger exposes what Wakanda’s isolation cost a child left behind in Oakland. Reclaiming the throne, T’Challa opens an outreach center in that very neighborhood and later leads Wakanda against Thanos.",
      "Heart-shaped herb~A ritual sharpens his senses, strength and agility.^Kinetic suit~Shuri’s nanotech stores energy from impacts and releases it in a controlled blast.",
      "Fantastic Four #52 · 1966",
      "The first meeting with the Four shows how T’Challa pairs preparation with speed. New Avengers (2013) places him at the center of the incursion crisis.",
      ""
    ]
  },
  {
    "id": 394,
    "name": "Toussaint",
    "full": "T'Challa II / Toussaint",
    "real": "T'Challa II",
    "actor": "Divine Love Konadu-Sun",
    "t": [
      29
    ],
    "bio": "Nakia raises T’Challa’s son away from royal expectations and introduces him to his aunt on a beach in Haiti.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#T'Challa_II_/_Toussaint",
    "pow": null,
    "extra": null
  },
  {
    "id": 395,
    "name": "Man-Thing",
    "full": "Ted / Man-Thing",
    "real": "Ted",
    "actor": "Carey Jones",
    "t": [
      58
    ],
    "bio": "A swamp creature becomes the target of a ritual hunt. Jack Russell enters the competition to get him out.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ted_/_Man-Thing",
    "pow": null,
    "extra": null
  },
  {
    "id": 396,
    "name": "Claire Temple",
    "full": "Claire Temple",
    "real": "",
    "actor": "Rosario Dawson",
    "t": [
      41,
      42,
      43,
      44,
      45
    ],
    "bio": "A nurse treats injured vigilantes and becomes a link between the defenders of several New York neighborhoods.",
    "art": [
      "im396",
      48,
      17,
      "#d57fe0",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Claire_Temple_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "A nurse treats injured vigilantes and becomes a link between the defenders of several New York neighborhoods.//Treating Matt brings Claire into a much wider circle, including Luke Cage and Danny Rand.",
      "Emergency care~She improvises treatment when a hospital would expose a patient.^Self-defense~Training at Colleen’s dojo helps her take a more active role in a fight.",
      "Luke Cage, Hero for Hire #2 · 1972",
      "The original Claire is a doctor who becomes closely involved in Luke’s life."
    ]
  },
  {
    "id": 397,
    "name": "Thanos",
    "full": "Thanos",
    "real": "",
    "actor": "Damion Poitier / Josh Brolin",
    "t": [
      5,
      9,
      10,
      18,
      21
    ],
    "bio": "A warlord believes scarcity can be solved by erasing half of all life. The six Infinity Stones let him impose that belief in an instant.",
    "art": [
      "than0",
      50,
      39,
      "#ab83f5",
      "nova"
    ],
    "src": "https://en.wikipedia.org/wiki/Thanos_(Marvel_Cinematic_Universe)",
    "pow": [
      "664637664677",
      "Thanos_(Earth-616)"
    ],
    "extra": [
      "Six stones and one idea",
      "The collapse of Titan convinces Thanos that killing half the population will prevent other worlds from suffering the same fate. On Vormir his pursuit of the Soul Stone costs Gamora her life.//The Avengers kill him after he destroys the Stones. A younger version follows their time travelers home and discovers that even victory cannot make his survivors grateful.",
      "Infinity Gauntlet~A device forged on Nidavellir channels the power of multiple Stones.^Six Stones~Space, time, reality, power, mind and soul together let him change life across the universe.",
      "The Infinity Gauntlet #1–6 · 1991",
      "The comics give the Snap a different motive. Thanos wants to win the affection of Death.",
      "https://share.marvel.com/comics/discover/787/infinity-trilogy"
    ]
  },
  {
    "id": 398,
    "name": "Thena",
    "full": "Thena",
    "real": "",
    "actor": "Angelina Jolie",
    "t": [
      25
    ],
    "bio": "An Eternal creates weapons from cosmic energy and fights to keep hold of her memories across successive missions.",
    "art": [
      "et6",
      50,
      25,
      "#ffe597",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Thena",
    "pow": null,
    "extra": [
      "",
      "An Eternal creates weapons from cosmic energy and fights to keep hold of her memories across successive missions.//The memories that threaten to overwhelm Thena ultimately help her recognize the pattern of destruction her family has witnessed before.",
      "Energy weapons~She forms spears and swords at will.^Adaptive defense~She changes weapons into shields without having to reach for another tool.",
      "Eternals (2006) #1–7",
      "A new telling explores how an Eternal lives when the memories of a long life have been hidden."
    ]
  },
  {
    "id": 399,
    "name": "Flash Thompson",
    "full": "Flash Thompson",
    "real": "",
    "actor": "Tony Revolori",
    "t": [
      15,
      22,
      26,
      76
    ],
    "bio": "A classmate who mocks Peter is also one of Spider-Man’s most vocal fans.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Flash_Thompson",
    "pow": null,
    "extra": null
  },
  {
    "id": 400,
    "name": "Collector",
    "full": "Taneleer Tivan / Collector",
    "real": "Taneleer Tivan",
    "actor": "Benicio del Toro",
    "t": [
      7,
      9,
      18,
      53
    ],
    "bio": "A collector on Knowhere stores the Aether and explains why the Orb is so dangerous to touch.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Taneleer_Tivan_/_Collector",
    "pow": [
      "642424642424",
      "Taneleer_Tivan_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 401,
    "name": "Vulture",
    "full": "Adrian Toomes / Vulture",
    "real": "Adrian Toomes",
    "actor": "Michael Keaton",
    "t": [
      15
    ],
    "bio": "A salvager builds mechanical wings from alien wreckage and turns his crew into an underground arms business.",
    "art": [
      "ad401_1",
      48,
      34,
      "#77ef50",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Adrian_Toomes_/_Vulture",
    "pow": [
      "512533512533",
      "Adrian_Toomes_(Earth-616)"
    ],
    "extra": [
      "",
      "A salvager builds mechanical wings from alien wreckage and turns his crew into an underground arms business.//Realizing that the boy taking his daughter to the dance is the person pursuing him turns a business dispute into a family crisis.",
      "Flight rig~Articulated wings support fast aerial turns and heavy salvage.^Alien technology~Recovered devices cut into vehicles and move cargo without touching it.",
      "Amazing Spider-Man #2 · 1963",
      "The original Adrian Toomes builds an electromagnetic flight harness."
    ]
  },
  {
    "id": 402,
    "name": "Topaz",
    "full": "Topaz",
    "real": "",
    "actor": "Rachel House",
    "t": [
      16,
      53
    ],
    "bio": "The Grandmaster’s enforcer helps maintain control of the arena on Sakaar.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Topaz",
    "pow": [
      "462322462322",
      "Topaz_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 403,
    "name": "Falcon",
    "full": "Joaquin Torres / Falcon",
    "real": "Joaquin Torres",
    "actor": "Danny Ramirez",
    "t": [
      51,
      34,
      38
    ],
    "bio": "An Air Force officer takes up Sam’s wings when his friend becomes Captain America.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Joaquin_Torres_/_Falcon",
    "pow": null,
    "extra": null
  },
  {
    "id": 404,
    "name": "Watcher",
    "full": "Uatu / Watcher",
    "real": "Uatu",
    "actor": "Jeffrey Wright",
    "t": [
      53
    ],
    "bio": "A cosmic observer breaks his oath when one universe threatens every other reality.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Watcher_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 405,
    "name": "Yondu Udonta",
    "full": "Yondu Udonta",
    "real": "",
    "actor": "Michael Rooker",
    "t": [
      9,
      14,
      31,
      59,
      53
    ],
    "bio": "A Ravager raises Peter as a thief but makes a father’s choice when there is only one space suit.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Yondu_Udonta",
    "pow": null,
    "extra": null
  },
  {
    "id": 406,
    "name": "Ultron",
    "full": "Ultron",
    "real": "",
    "actor": "James Spader",
    "t": [
      10,
      69,
      53,
      27
    ],
    "bio": "A defense program interprets peace as the end of humanity. It moves between bodies and tries to build a final form with the Mind Stone.",
    "art": [
      "ad406_1",
      48,
      42,
      "#ff363a",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ultron",
    "pow": [
      "764436764436",
      "Ultron_(Earth-616)"
    ],
    "extra": [
      "",
      "A defense program interprets peace as the end of humanity. It moves between bodies and tries to build a final form with the Mind Stone.//When the Avengers take that body away from him, Ultron lifts a city into the sky and plans to use it like the asteroid that ended the age of dinosaurs.",
      "Iteration~Losing a body matters little while another copy is online.^Vibranium~Stolen metal gives Ultron a stronger shell and powers his machine in Sokovia.",
      "Avengers #54–55 · 1968",
      "In the comics the machine has an entirely different father, Hank Pym.",
      "https://share.marvel.com/comics/discover/188/ultron-the-living-automaton"
    ]
  },
  {
    "id": 407,
    "name": "BB Urich",
    "full": "BB Urich",
    "real": "",
    "actor": "Genneya Walton",
    "t": [
      64
    ],
    "bio": "A young reporter follows in her uncle’s footsteps while investigating Fisk’s New York.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#BB_Urich",
    "pow": null,
    "extra": null
  },
  {
    "id": 408,
    "name": "Ben Urich",
    "full": "Ben Urich",
    "real": "",
    "actor": "Vondie Curtis-Hall",
    "t": [
      41
    ],
    "bio": "An investigative journalist traces a trail of corruption to the family history Fisk wants buried.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Ben_Urich_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 409,
    "name": "Valkyrie",
    "full": "Valkyrie",
    "real": "",
    "actor": "Tessa Thompson",
    "t": [
      16,
      21,
      28,
      32,
      53,
      67
    ],
    "bio": "A survivor of Hela’s attack hides on Sakaar. Helping Thor rescue his people eventually makes her their king.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Valkyrie",
    "pow": null,
    "extra": null
  },
  {
    "id": 410,
    "name": "Wasp",
    "full": "Hope van Dyne / Wasp",
    "real": "Hope van Dyne",
    "actor": "Evangeline Lilly",
    "t": [
      11,
      19,
      21,
      30
    ],
    "bio": "Hope trains Scott to use the Ant-Man suit before taking flight with wings and blasters of her own.",
    "art": [
      "eg18",
      50,
      32,
      "#f4b648",
      "clock"
    ],
    "src": "https://en.wikipedia.org/wiki/Hope_van_Dyne",
    "pow": null,
    "extra": [
      "",
      "Hope trains Scott to use the Ant-Man suit before taking flight with wings and blasters of her own.//When the Pym family vanishes in the Snap, Scott is stranded. Their return puts Hope back in the field beside him.",
      "Winged suit~Powered flight makes tiny openings into routes through a battle.^Stingers~Energy blasts let her strike without returning to normal size.",
      "Tales to Astonish #44 · 1963",
      "Meet Janet van Dyne, the original Wasp and Hope’s mother in the films."
    ]
  },
  {
    "id": 411,
    "name": "Janet van Dyne",
    "full": "Janet van Dyne / Wasp",
    "real": "Wasp",
    "actor": "Michelle Pfeiffer",
    "t": [
      11,
      19,
      21,
      30,
      53,
      67
    ],
    "bio": "The original Wasp survives decades in the Quantum Realm and learns why Kang must never escape.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Janet_van_Dyne_/_Wasp",
    "pow": [
      "244332244335",
      "Janet_Van_Dyne_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 412,
    "name": "Anton Vanko",
    "full": "Anton Vanko",
    "real": "",
    "actor": "Yevgeni Lazarev",
    "t": [
      2,
      40
    ],
    "bio": "A physicist who worked on the arc reactor with Howard Stark passes his knowledge and bitterness to his son.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Anton_Vanko",
    "pow": null,
    "extra": null
  },
  {
    "id": 413,
    "name": "Whiplash",
    "full": "Ivan Vanko / Whiplash",
    "real": "Ivan Vanko",
    "actor": "Mickey Rourke",
    "t": [
      2
    ],
    "bio": "Ivan turns his father’s reactor research into electrified whips and takes command of Hammer’s drones.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ivan_Vanko_/_Whiplash",
    "pow": null,
    "extra": null
  },
  {
    "id": 414,
    "name": "Priscilla Davis",
    "full": "Varra / Priscilla Davis",
    "real": "Varra",
    "actor": "Charlayne Woodard",
    "t": [
      60
    ],
    "bio": "A Skrull lives on Earth as Priscilla Davis and tries to reconcile her marriage to Fury with her obligations to her people.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Varra_/_Priscilla_Davis",
    "pow": null,
    "extra": null
  },
  {
    "id": 415,
    "name": "Vision",
    "full": "Vision",
    "real": "",
    "actor": "Paul Bettany",
    "t": [
      10,
      12,
      18,
      50,
      69
    ],
    "bio": "An artificial body, the Mind Stone and code from J.A.R.V.I.S. give rise to a new Avenger. His rebuilt body later faces a question about which memories make him real.",
    "art": [
      "iw26",
      50,
      10,
      "#f9cf54",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Vision_(Marvel_Cinematic_Universe)",
    "pow": [
      "663435663435",
      "Vision_(Earth-616)"
    ],
    "extra": [
      "",
      "An artificial body, the Mind Stone and code from J.A.R.V.I.S. give rise to a new Avenger. His rebuilt body later faces a question about which memories make him real.//A confrontation between two Visions becomes a discussion about a ship whose every plank has been replaced. Restoring memories changes the terms of the fight.",
      "Density control~A vibranium-based body can pass through matter or become extremely solid.^Reconstruction~S.W.O.R.D. revives the original body without the Mind Stone. Another Vision restores its memories.",
      "Avengers #57 · 1968",
      "Ultron creates Vision as a weapon in the original story. The android makes his own choice."
    ]
  },
  {
    "id": 416,
    "name": "Sidewinder",
    "full": "Seth Voelker / Sidewinder",
    "real": "Seth Voelker",
    "actor": "Giancarlo Esposito",
    "t": [
      34
    ],
    "bio": "A mercenary commands the Serpent team and helps draw Sam into a plot against the president.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Seth_Voelker_/_Sidewinder",
    "pow": [
      "512322512372",
      "Seth_Voelker_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 417,
    "name": "Volstagg",
    "full": "Volstagg",
    "real": "",
    "actor": "Ray Stevenson",
    "t": [
      3,
      7,
      16,
      53
    ],
    "bio": "A member of the Warriors Three defends Asgard and travels to Earth to bring Thor home.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Volstagg",
    "pow": [
      "614225614225",
      "Volstagg_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 418,
    "name": "Doctor Doom",
    "full": "Victor von Doom / Doctor Doom",
    "real": "Victor von Doom",
    "actor": "Robert Downey Jr.",
    "t": [
      36,
      38,
      69
    ],
    "bio": "A scientist and sorcerer rules Latveria behind a metal mask. His rivalry with Reed Richards turns the fate of entire worlds into a personal question.",
    "art": [
      "vic7",
      50,
      45,
      "#49ec99",
      "vortex"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Victor_von_Doom_/_Doctor_Doom",
    "pow": [
      "664654664654",
      "Victor_von_Doom_(Earth-616)"
    ],
    "extra": [
      "The man behind the mask",
      "Victor grows up in Latveria. His mother’s fate gives him a reason to study magic, while his talent for engineering earns him a place at university. There he meets Reed Richards, one of the few people who can follow his calculations.//Reed spots a flaw in Victor’s experiment to reach the dead. Victor goes ahead anyway. The machine explodes, leaving a scar and a rivalry that outlasts the laboratory. In the mountains, he learns from monks, builds his armor and takes the name Doctor Doom.//Back in Latveria he overthrows the old regime. His people gain a formidable protector who also decides what they are allowed to want. That contradiction follows him all the way to Battleworld.//In the films, a visitor carrying a metal mask approaches Franklin Richards in The Fantastic Four’s credits scene. Doomsday brings the worlds of the Fantastic Four, the Avengers and the X-Men into collision.",
      "Armor and sorcery~The suit amplifies Victor’s strength, provides flight and projects force fields. Magic gives him options when a machine alone cannot solve a problem.^Doombots~Mechanical doubles carry out orders and make identifying the real ruler difficult.^God Emperor · 2015~With power stolen from the Beyonders through Molecule Man, Doom holds fragments of destroyed worlds together. He eventually loses that power.^Sorcerer Supreme · 2024~Stephen Strange hands him the title during Blood Hunt. Victor uses it to claim authority over the world.",
      "Fantastic Four #5 · 1962",
      "Meet Doom in his first battle with the team. Follow his rise and fall in Secret Wars (2015) #1–9, then read Blood Hunt #5 and One World Under Doom (2025).",
      "https://share.marvel.com/comics/discover/2493/one-world-under-doom"
    ]
  },
  {
    "id": 419,
    "name": "Melina Vostokoff",
    "full": "Melina Vostokoff",
    "real": "",
    "actor": "Rachel Weisz",
    "t": [
      23,
      53,
      67
    ],
    "bio": "A Red Room scientist helps develop chemical control and later turns her own knowledge against Dreykov.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Melina_Vostokoff",
    "pow": [
      "316224316224",
      "Melina_Vostokoff_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 420,
    "name": "Nightcrawler",
    "full": "Kurt Wagner / Nightcrawler",
    "real": "Kurt Wagner",
    "actor": "Alan Cumming",
    "t": [
      38
    ],
    "bio": "A mutant can vanish and reappear nearby in a burst of smoke, making ordinary barriers almost useless.",
    "art": [
      "nct0",
      43,
      38,
      "#5b93ed",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Kurt_Wagner_/_Nightcrawler",
    "pow": [
      "213332213372",
      "Kurt_Wagner_(Earth-616)"
    ],
    "extra": [
      "",
      "A mutant can vanish and reappear nearby in a burst of smoke, making ordinary barriers almost useless.//Kurt uses his mobility to bring people out of danger as readily as he uses it to get into a fight.",
      "Teleportation~He jumps between distant points in an instant.^Acrobatics~Agility and a prehensile tail help him fight from unusual angles.",
      "Giant-Size X-Men #1 · 1975",
      "A new international group of mutants assembles to rescue the original team."
    ]
  },
  {
    "id": 421,
    "name": "U.S. Agent",
    "full": "John Walker / Captain America / U.S. Agent",
    "real": "John Walker",
    "actor": "Wyatt Russell",
    "t": [
      51,
      35,
      38,
      53,
      67
    ],
    "bio": "The government’s replacement Captain America takes a serum, loses the shield and finds another role as U.S. Agent.",
    "art": [
      "tb7",
      50,
      10,
      "#8dabe6",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#John_Walker_/_Captain_America_/_U.S._Agent",
    "pow": null,
    "extra": [
      "",
      "The government’s replacement Captain America takes a serum, loses the shield and finds another role as U.S. Agent.//Choosing to catch a falling vehicle instead of pursuing a personal enemy is one of Walker’s first steps back toward service.",
      "Serum~A stolen dose magnifies the capabilities of an already decorated soldier.^New identity~Losing the official shield pushes him to fight under a different name.",
      "Captain America #323 · 1986",
      "Walker begins as Super-Patriot before taking the title of Captain America."
    ]
  },
  {
    "id": 422,
    "name": "She-Hulk",
    "full": "Jennifer Walters / She-Hulk",
    "real": "Jennifer Walters",
    "actor": "Tatiana Maslany",
    "t": [
      57
    ],
    "bio": "A blood accident gives a lawyer her cousin’s gamma powers. She discovers how hard it is to protect a private life in a very public body.",
    "art": [
      "ad422_1",
      50,
      36,
      "#80d869",
      "quake"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Jennifer_Walters_/_She-Hulk",
    "pow": [
      "614337614337",
      "Jennifer_Walters_(Earth-616)"
    ],
    "extra": [
      "",
      "A blood accident gives a lawyer her cousin’s gamma powers. She discovers how hard it is to protect a private life in a very public body.//Her legal work forces Jennifer to ask whether clients want her expertise or a recognizable face at the table.",
      "Gamma transformation~Bruce’s blood alters her physiology after a crash.^Voluntary control~Jennifer can keep her own identity during transformation and learn to switch forms deliberately.",
      "Savage She-Hulk #1 · 1980",
      "In the comics an emergency transfusion from Bruce is the source of Jennifer’s abilities.",
      "https://share.marvel.com/comics/discover/628/she-hulk-hits"
    ]
  },
  {
    "id": 423,
    "name": "Adam Warlock",
    "full": "Adam Warlock",
    "real": "",
    "actor": "Will Poulter",
    "t": [
      31
    ],
    "bio": "A golden warrior emerges from his cocoon too early. The Guardians give him the chance to learn what a hero does.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Adam_Warlock",
    "pow": [
      "662335662375",
      "Adam_Warlock_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 424,
    "name": "N.A.T.A.L.I.E.",
    "full": "Natalie Washington / N.A.T.A.L.I.E.",
    "real": "Natalie Washington",
    "actor": "Lyric Ross",
    "t": [
      65
    ],
    "bio": "An artificial intelligence based on Riri’s memories takes the form of the friend she lost.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Natalie_Washington_/_N.A.T.A.L.I.E.",
    "pow": null,
    "extra": null
  },
  {
    "id": 425,
    "name": "Raza al-Wazar",
    "full": "Raza al-Wazar",
    "real": "",
    "actor": "Faran Tahir",
    "t": [
      0,
      69
    ],
    "bio": "A Ten Rings leader orders a captured engineer to manufacture a missile and gets a suit of armor instead.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Raza_al-Wazar",
    "pow": null,
    "extra": null
  },
  {
    "id": 426,
    "name": "James Wesley",
    "full": "James Wesley",
    "real": "",
    "actor": "Toby Leonard Moore",
    "t": [
      41
    ],
    "bio": "Fisk’s closest aide tries to silence a witness and underestimates Karen Page.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/James_Wesley_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": null
  },
  {
    "id": 427,
    "name": "Nicodemus West",
    "full": "Nicodemus West",
    "real": "",
    "actor": "Michael Stuhlbarg",
    "t": [
      13,
      27,
      53
    ],
    "bio": "A surgeon who works with Strange questions whether his colleague truly had only one way to stop Thanos.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Nicodemus_West",
    "pow": null,
    "extra": null
  },
  {
    "id": 428,
    "name": "Dane Whitman",
    "full": "Dane Whitman",
    "real": "",
    "actor": "Kit Harington",
    "t": [
      25
    ],
    "bio": "Sersi’s partner discovers his family’s legacy in a sword with a frightening history.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Dane_Whitman",
    "pow": [
      "545422545422",
      "Dane_Whitman_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 429,
    "name": "Eric Williams",
    "full": "Eric Williams",
    "real": "",
    "actor": "Demetrius Grosse",
    "t": [
      68
    ],
    "bio": "Simon’s brother looks on as acting ambitions and concealed abilities put pressure on the family.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Eric_Williams",
    "pow": [
      "264222264222",
      "Eric_Williams_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 430,
    "name": "Ironheart",
    "full": "Riri Williams / Ironheart",
    "real": "Riri Williams",
    "actor": "Dominique Thorne",
    "t": [
      29,
      65,
      53,
      67
    ],
    "bio": "A young engineer builds her own flying armor. Returning to Chicago forces her to decide what she will trade to keep inventing.",
    "art": [
      "ad430_2",
      53,
      40,
      "#e75448",
      "core"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Riri_Williams_/_Ironheart",
    "pow": [
      "212622662656",
      "Riri_Williams_(Earth-616)"
    ],
    "extra": [
      "",
      "A young engineer builds her own flying armor. Returning to Chicago forces her to decide what she will trade to keep inventing.//Her vibranium detector puts her at the center of the conflict between Wakanda and Talokan. Back home, she encounters forces her training never covered.",
      "Workshop armor~Riri assembles a flying suit with materials she can access as a student.^Wakandan resources~A royal laboratory gives her the tools to build a more capable combat model.",
      "Invincible Iron Man (2015) #7–9",
      "Riri reverse-engineers armor before taking the name Ironheart.",
      "https://share.marvel.com/comics/discover/2498/every-ironheart-armor"
    ]
  },
  {
    "id": 431,
    "name": "Wonder Man",
    "full": "Simon Williams",
    "real": "Simon Williams",
    "actor": "Yahya Abdul-Mateen II",
    "t": [
      14,
      68
    ],
    "bio": "An actor tries to land the role of a superhero while keeping his real powers hidden from the industry.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Simon_Williams",
    "pow": [
      "624447624447",
      "Simon_Williams_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 432,
    "name": "Andre Wilson",
    "full": "Andre Wilson",
    "real": "",
    "actor": "Hannibal Buress",
    "t": [
      15,
      26
    ],
    "bio": "Midtown’s coach supervises detention with help from a collection of patriotic training videos.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Andre_Wilson",
    "pow": null,
    "extra": null
  },
  {
    "id": 433,
    "name": "Captain America",
    "full": "Sam Wilson / Falcon / Captain America",
    "real": "Sam Wilson",
    "actor": "Anthony Mackie",
    "t": [
      8,
      10,
      11,
      12,
      18,
      21,
      51,
      34,
      38
    ],
    "bio": "An Air Force veteran helps Steve dismantle HYDRA. Inheriting the shield forces him to decide what Captain America should mean to his community.",
    "art": [
      "samo0",
      52,
      38,
      "#65b2f6",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Sam_Wilson_(Marvel_Cinematic_Universe)",
    "pow": [
      "214232214232",
      "Samuel_Wilson_(Earth-616)"
    ],
    "extra": [
      "",
      "An Air Force veteran helps Steve dismantle HYDRA. Inheriting the shield forces him to decide what Captain America should mean to his community.//Isaiah Bradley’s history makes Sam question what the shield represents. His answer is to carry it in public and keep speaking for the people it failed.",
      "EXO-7~A wing harness and Redwing drone support rescue and reconnaissance.^Wakandan upgrade~Vibranium wings combine with the shield so Sam can redirect force without a serum.",
      "All-New Captain America #1 · 2014",
      "Sam takes the lead with the shield while retaining his aerial fighting style."
    ]
  },
  {
    "id": 434,
    "name": "Sarah Wilson",
    "full": "Sarah Wilson",
    "real": "",
    "actor": "Adepero Oduye",
    "t": [
      51,
      53
    ],
    "bio": "Sam’s sister works to keep the family’s fishing business afloat after the Blip.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Sarah_Wilson",
    "pow": null,
    "extra": null
  },
  {
    "id": 435,
    "name": "Deadpool",
    "full": "Wade Wilson / Deadpool",
    "real": "Wade Wilson",
    "actor": "Ryan Reynolds",
    "t": [
      33,
      38
    ],
    "bio": "A brutal experiment leaves Wade with remarkable healing. He crosses timelines to save his home and finds a reluctant partner in Logan.",
    "art": [
      "im435",
      50,
      13,
      "#ff394d",
      "slash"
    ],
    "src": "https://en.wikipedia.org/wiki/Wade_Wilson_(film_character)",
    "pow": [
      "416224416274",
      "Wade_Wilson_(Earth-616)"
    ],
    "extra": [
      "",
      "A brutal experiment leaves Wade with remarkable healing. He crosses timelines to save his home and finds a reluctant partner in Logan.//Saving his world requires him to care about more than his own survival. Logan joins him at the Time Ripper when neither is sure he can come back.",
      "Regeneration~His body repairs even catastrophic injuries.^TVA technology~Borrowed equipment allows him to travel between timelines. That ability does not come from his mutation.",
      "New Mutants #98 · 1991",
      "Wade first appears as a mercenary sent after Cable. His later solo stories develop the habit of addressing readers."
    ]
  },
  {
    "id": 436,
    "name": "Peter Wisdom",
    "full": "Peter Wisdom",
    "real": "",
    "actor": "Rob Delaney",
    "t": [
      33
    ],
    "bio": "An ordinary man answers a recruitment ad for X-Force and becomes one of Wade’s most reliable friends.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Peter_Wisdom",
    "pow": null,
    "extra": null
  },
  {
    "id": 437,
    "name": "Bentley Wittman",
    "full": "Bentley Wittman",
    "real": "",
    "actor": "Paul F. Tompkins",
    "t": [
      63
    ],
    "bio": "A scientist in an alternate New York becomes part of the world of advanced technology surrounding Spider-Man.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Bentley_Wittman",
    "pow": [
      "662534662534",
      "Bentley_Wittman_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 438,
    "name": "W'Kabi",
    "full": "W'Kabi",
    "real": "",
    "actor": "Daniel Kaluuya",
    "t": [
      17
    ],
    "bio": "Wakanda’s border commander sides with Killmonger after years of waiting for justice against Klaue.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#W'Kabi",
    "pow": null,
    "extra": null
  },
  {
    "id": 439,
    "name": "Wong",
    "full": "Wong",
    "real": "",
    "actor": "Benedict Wong",
    "t": [
      13,
      18,
      21,
      24,
      26,
      27,
      57
    ],
    "bio": "A librarian at Kamar-Taj becomes Sorcerer Supreme during the Blip and coordinates the defense of the sanctum.",
    "art": [
      "eg10",
      50,
      25,
      "#ffb548",
      "gate"
    ],
    "src": "https://en.wikipedia.org/wiki/Wong_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "A librarian at Kamar-Taj becomes Sorcerer Supreme during the Blip and coordinates the defense of the sanctum.//Wong balances magical responsibility with ordinary friendships, from karaoke nights to a legal dispute over misuse of a sling ring.",
      "Mystic defenses~Shields, portals and relics make him a versatile defender.^Sorcerer Supreme~During Strange’s absence he assumes command of Earth’s magical defenses.",
      "Strange Tales #110 · 1963",
      "Compare his early supporting role with the leadership he holds on screen."
    ]
  },
  {
    "id": 440,
    "name": "Jimmy Woo",
    "full": "Jimmy Woo",
    "real": "",
    "actor": "Randall Park",
    "t": [
      19,
      30,
      50,
      67
    ],
    "bio": "An FBI agent monitoring Scott Lang investigates a missing town and helps expose what is happening inside Westview.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Jimmy_Woo",
    "pow": null,
    "extra": null
  },
  {
    "id": 441,
    "name": "Alice Wu-Gulliver",
    "full": "Alice Wu-Gulliver",
    "real": "",
    "actor": "Ali Ahn",
    "t": [
      62
    ],
    "bio": "A protection witch follows her mother’s music onto the Road and confronts a curse passed through her family.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Alice_Wu-Gulliver",
    "pow": null,
    "extra": null
  },
  {
    "id": 442,
    "name": "Professor X",
    "full": "Charles Xavier / Professor X",
    "real": "Charles Xavier",
    "actor": "Patrick Stewart",
    "t": [
      27,
      38
    ],
    "bio": "A telepathic teacher leads mutants who hope to live alongside humans. A version of him also serves on the Illuminati.",
    "art": [
      "xpr0",
      50,
      30,
      "#8b86f5",
      "hex"
    ],
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Charles_Xavier_/_Professor_X",
    "pow": [
      "253522253522",
      "Charles_Xavier_(Earth-616)"
    ],
    "extra": [
      "",
      "A telepathic teacher leads mutants who hope to live alongside humans. A version of him also serves on the Illuminati.//His school gives young mutants a place to learn control and a community in which their abilities are ordinary.",
      "Telepathy~Xavier communicates directly with minds and explores memories.^Cerebro~A specialized device extends his reach over vast distances.",
      "X-Men #1 · 1963",
      "Xavier trains his first class to use their gifts in defense of a world that fears them."
    ]
  },
  {
    "id": 443,
    "name": "Shang-Chi",
    "full": "Xu Shang-Chi",
    "real": "Xu Shang-Chi",
    "actor": "Simu Liu",
    "t": [
      24,
      38
    ],
    "bio": "An heir escapes his father’s criminal empire. Returning home teaches him how to combine two fighting traditions and command the Ten Rings.",
    "art": [
      "im443",
      50,
      30,
      "#f2b258",
      "rings"
    ],
    "src": "https://en.wikipedia.org/wiki/Shang-Chi_(Marvel_Cinematic_Universe)",
    "pow": null,
    "extra": [
      "",
      "An heir escapes his father’s criminal empire. Returning home teaches him how to combine two fighting traditions and command the Ten Rings.//The final fight with Wenwu turns when Shang-Chi stops trying to beat his father at his own style and begins using his mother’s movements.",
      "Martial training~He combines decisive strikes with circular redirection.^Ten Rings~The ancient weapons amplify impacts, project force and launch him across great distances.",
      "Special Marvel Edition #15 · 1973",
      "Shang-Chi begins as a martial artist. Shang-Chi and the Ten Rings (2022) tells a separate comics story about mystical rings.",
      "https://share.marvel.com/comics/discover/1221/shang-chi"
    ]
  },
  {
    "id": 444,
    "name": "Xu Wenwu",
    "full": "Xu Wenwu",
    "real": "",
    "actor": "Tony Leung",
    "t": [
      24,
      53,
      67
    ],
    "bio": "Ten ancient rings give a conqueror centuries of life. Grief makes him vulnerable to a voice pretending to be his wife.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Xu_Wenwu",
    "pow": null,
    "extra": null
  },
  {
    "id": 445,
    "name": "Xu Xialing",
    "full": "Xu Xialing",
    "real": "",
    "actor": "Meng'er Zhang",
    "t": [
      24,
      53
    ],
    "bio": "Denied training as a child, Shang-Chi’s sister teaches herself to fight and eventually takes control of the Ten Rings organization.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Xu_Xialing",
    "pow": null,
    "extra": null
  },
  {
    "id": 446,
    "name": "Ying Li",
    "full": "Ying Li",
    "real": "",
    "actor": "Fala Chen",
    "t": [
      24
    ],
    "bio": "A guardian of Ta Lo defeats Wenwu by redirecting the force of his own attacks. Their children inherit both traditions.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ying_Li",
    "pow": null,
    "extra": null
  },
  {
    "id": 447,
    "name": "Ying Nan",
    "full": "Ying Nan",
    "real": "",
    "actor": "Michelle Yeoh",
    "t": [
      24,
      53,
      14
    ],
    "bio": "An aunt teaches Shang-Chi how to move with the air and introduces him to the history of his mother’s village.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ying_Nan",
    "pow": null,
    "extra": null
  },
  {
    "id": 448,
    "name": "Ho Yinsen",
    "full": "Ho Yinsen",
    "real": "",
    "actor": "Shaun Toub",
    "t": [
      0,
      6
    ],
    "bio": "An imprisoned doctor builds an electromagnet to keep shrapnel from reaching Tony’s heart and buys him time to escape.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Ho_Yinsen",
    "pow": [
      "211622661656",
      "Ho_Yinsen_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 449,
    "name": "Yon-Rogg",
    "full": "Yon-Rogg",
    "real": "",
    "actor": "Jude Law",
    "t": [
      20,
      53
    ],
    "bio": "A Kree commander trains Carol to suppress her emotions while concealing the source of her powers.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Yon-Rogg",
    "pow": [
      "364423364423",
      "Yon-Rogg_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 450,
    "name": "Yukio",
    "full": "Yukio",
    "real": "",
    "actor": "Shioli Kutsuna",
    "t": [
      33
    ],
    "bio": "A mutant with electrical powers fights alongside her girlfriend and somehow stays on friendly terms with Deadpool.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Yukio",
    "pow": [
      "216322216322",
      "Yukio_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 451,
    "name": "Helmut Zemo",
    "full": "Helmut Zemo",
    "real": "",
    "actor": "Daniel Brühl",
    "t": [
      12,
      51,
      67
    ],
    "bio": "A Sokovian survivor uses the truth about the Starks’ deaths to divide the Avengers without throwing a punch.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Helmut_Zemo",
    "pow": [
      "215422215422",
      "Helmut_Zemo_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 452,
    "name": "Zeus",
    "full": "Zeus",
    "real": "",
    "actor": "Russell Crowe",
    "t": [
      28,
      53
    ],
    "bio": "The host of Omnipotence City refuses to help Thor and loses his thunderbolt in the ensuing fight.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Zeus",
    "pow": null,
    "extra": null
  },
  {
    "id": 453,
    "name": "Arnim Zola",
    "full": "Arnim Zola",
    "real": "",
    "actor": "Toby Jones",
    "t": [
      4,
      8,
      40,
      53
    ],
    "bio": "A HYDRA scientist preserves his mind in a computer network and helps his organization grow inside S.H.I.E.L.D.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Arnim_Zola",
    "pow": [
      "311633311633",
      "Arnim_Zola_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 454,
    "name": "Zuri",
    "full": "Zuri",
    "real": "",
    "actor": "Forest Whitaker",
    "t": [
      17
    ],
    "bio": "A royal adviser guards the secret of what happened to T’Challa’s uncle until the lost prince comes home.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z#Zuri",
    "pow": null,
    "extra": null
  },
  {
    "id": 455,
    "name": "Miles Morales",
    "full": "Miles Morales / Spider-Man · Earth-1610",
    "real": "Spider-Man · Earth-1610",
    "actor": "Shameik Moore",
    "t": [
      77,
      78
    ],
    "bio": "A Brooklyn student finds his own rhythm after a spider from another dimension bites him. An older Peter teaches him the basics. Gwen and the Spider Society later challenge what he thinks fate requires.",
    "art": [
      "miles2",
      50,
      30,
      "#e72e56",
      "storm"
    ],
    "src": "https://ceema.sonypictures.com/en/movies/spidermanacrossthespiderverse",
    "pow": [
      "323234323234",
      "Miles_Morales_(Earth-1610)"
    ],
    "extra": [
      "",
      "A Brooklyn student finds his own rhythm after a spider from another dimension bites him. An older Peter teaches him the basics. Gwen and the Spider Society later challenge what he thinks fate requires.//His first leap between skyscrapers comes when he accepts that he will never feel completely ready. Later he rejects the idea that every Spider-Man has to suffer the same loss.",
      "Camouflage~Miles can disappear from view and carry the effect into his clothing.^Venom strike~A bioelectric discharge can stop an opponent or overload equipment.",
      "Ultimate Fallout #4 · 2011",
      "The original Miles inherits the role after the death of the Ultimate universe’s Peter Parker."
    ]
  },
  {
    "id": 456,
    "name": "Gwen Stacy",
    "full": "Gwen Stacy / Spider-Woman · Earth-65",
    "real": "Spider-Woman · Earth-65",
    "actor": "Hailee Steinfeld",
    "t": [
      77,
      78
    ],
    "bio": "A drummer loses her friend Peter and hides her identity from her police captain father. Joining a group of Spider-People offers her a way out, until its rules put Miles at risk.",
    "art": [
      "gwen0",
      50,
      45,
      "#e771cc",
      "web"
    ],
    "src": "https://ceema.sonypictures.com/en/movies/spidermanacrossthespiderverse",
    "pow": null,
    "extra": [
      "",
      "A drummer loses her friend Peter and hides her identity from her police captain father. Joining a group of Spider-People offers her a way out, until its rules put Miles at risk.//On her own Earth, Peter was the one who became the Lizard. Losing him makes it difficult to tell her father why she was at the scene.",
      "Spider abilities~A radioactive bite gives Gwen wall-crawling, agility and danger awareness.^Dimensional watch~Spider Society technology permits travel between realities without destabilizing her body.",
      "Edge of Spider-Verse #2 · 2014",
      "This alternate history asks what happens when the spider bites Gwen instead of Peter."
    ]
  },
  {
    "id": 457,
    "name": "Quake",
    "full": "Quake / Daisy Johnson",
    "real": "Daisy Johnson",
    "actor": "Chloe Bennet",
    "t": [
      39
    ],
    "bio": "A hacker named Skye joins Coulson’s agents. Terrigenesis awakens her ability to control vibrations, and training lets her direct shock waves without breaking her own bones.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": [
      "256422256422",
      "Daisy_Johnson_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 458,
    "name": "Melinda May",
    "full": "Melinda May / The Cavalry",
    "real": "The Cavalry",
    "actor": "Ming-Na Wen",
    "t": [
      39
    ],
    "bio": "A rescue in Bahrain leaves an expert pilot reluctant to fight. Protecting her new team draws her back into action, and a later encounter gives her an ability to sense emotions.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 459,
    "name": "Leo Fitz",
    "full": "Leo Fitz / Leopold Fitz",
    "real": "Leopold Fitz",
    "actor": "Iain De Caestecker",
    "t": [
      39
    ],
    "bio": "A gifted engineer survives oxygen deprivation and relearns how to work. A virtual life inside the Framework forces him to confront what his intelligence could become without empathy.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 460,
    "name": "Jemma Simmons",
    "full": "Jemma Simmons / S.H.I.E.L.D.",
    "real": "S.H.I.E.L.D.",
    "actor": "Elizabeth Henstridge",
    "t": [
      39
    ],
    "bio": "A biochemist trapped on a distant planet survives by studying its environment. Her partnership with Fitz eventually spans time itself.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 461,
    "name": "Grant Ward",
    "full": "Grant Ward / HYDRA",
    "real": "HYDRA",
    "actor": "Brett Dalton",
    "t": [
      39
    ],
    "bio": "An expert operative earns his teammates’ trust while secretly working for John Garrett. After his death, an ancient Inhuman returns to Earth wearing his body.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 462,
    "name": "Mack",
    "full": "Mack / Alphonso Mackenzie",
    "real": "Alphonso Mackenzie",
    "actor": "Henry Simmons",
    "t": [
      39
    ],
    "bio": "A mechanic who distrusts alien technology grows into the director responsible for keeping S.H.I.E.L.D. together.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 463,
    "name": "Yo-Yo",
    "full": "Yo-Yo / Elena Rodriguez",
    "real": "Elena Rodriguez",
    "actor": "Natalia Cordova-Buckley",
    "t": [
      39
    ],
    "bio": "An Inhuman can move at tremendous speed but snaps back after a heartbeat. Facing an old trauma helps her move beyond that limit.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 464,
    "name": "Mockingbird",
    "full": "Mockingbird / Bobbi Morse",
    "real": "Bobbi Morse",
    "actor": "Adrianne Palicki",
    "t": [
      39
    ],
    "bio": "An undercover agent inside HYDRA returns to S.H.I.E.L.D. with paired batons and a dangerous secret mission.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 465,
    "name": "Lance Hunter",
    "full": "Lance Hunter / Mercenary",
    "real": "Mercenary",
    "actor": "Nick Blood",
    "t": [
      39
    ],
    "bio": "A freelance fighter joins Coulson after an ambush and risks his life to help his former wife Bobbi.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 466,
    "name": "Deathlok",
    "full": "Deathlok / Mike Peterson",
    "real": "Mike Peterson",
    "actor": "J. August Richards",
    "t": [
      39
    ],
    "bio": "An experimental treatment and forced cybernetic surgery turn a father into a controlled weapon. His freedom gives him the chance to help other victims.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 467,
    "name": "Lincoln Campbell",
    "full": "Lincoln Campbell / Inhuman",
    "real": "Inhuman",
    "actor": "Luke Mitchell",
    "t": [
      39
    ],
    "bio": "An electrical Inhuman helps Daisy learn control at Afterlife. He later takes a fatal flight to stop Hive.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 468,
    "name": "Ghost Rider",
    "full": "Ghost Rider / Robbie Reyes",
    "real": "Robbie Reyes",
    "actor": "Gabriel Luna",
    "t": [
      39
    ],
    "bio": "A supernatural bargain gives a mechanic a burning skull and a car that survives impossible damage. He hunts threats connected to the Darkhold.",
    "art": [
      "ad470_0",
      50,
      32,
      "#fe862f",
      "vortex"
    ],
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": [
      "",
      "A supernatural bargain gives a mechanic a burning skull and a car that survives impossible damage. He hunts threats connected to the Darkhold.//His search for the source of a series of supernatural attacks brings him into an uneasy alliance with Daisy Johnson.",
      "Spirit of vengeance~Fire and supernatural resilience emerge when the Rider takes over.^Hell Charger~The bond extends to his car, letting it survive damage that would destroy an ordinary vehicle.",
      "All-New Ghost Rider #1 · 2014",
      "Robbie takes the Ghost Rider legacy onto the streets of East Los Angeles."
    ]
  },
  {
    "id": 469,
    "name": "Hive",
    "full": "Hive / Alveus",
    "real": "Alveus",
    "actor": "Brett Dalton",
    "t": [
      39
    ],
    "bio": "An ancient parasite survives exile by occupying dead hosts. On Earth he tries to bind other Inhumans into a single will.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 470,
    "name": "Aida",
    "full": "Aida / Madame Hydra",
    "real": "Madame Hydra",
    "actor": "Mallory Jansen",
    "t": [
      39
    ],
    "bio": "A synthetic assistant reads the Darkhold and shapes a digital world. She builds a living body to experience the emotions she once simulated.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 471,
    "name": "John Garrett",
    "full": "John Garrett / The Clairvoyant",
    "real": "The Clairvoyant",
    "actor": "Bill Paxton",
    "t": [
      39
    ],
    "bio": "A dying operative uses HYDRA’s network to stage predictions and hunts for a formula that could extend his life.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 472,
    "name": "Enoch",
    "full": "Enoch / Chronicom",
    "real": "Chronicom",
    "actor": "Joel Stoffer",
    "t": [
      39
    ],
    "bio": "An observer assigned to Earth breaks his normal rules to help Fitz survive the journey into the future.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 473,
    "name": "Deke Shaw",
    "full": "Deke Shaw / Time traveler",
    "real": "Time traveler",
    "actor": "Jeff Ward",
    "t": [
      39
    ],
    "bio": "A scavenger from a shattered future travels into the past and discovers that two of his teammates are his grandparents.",
    "art": null,
    "src": "https://en.wikipedia.org/wiki/List_of_Agents_of_S.H.I.E.L.D._characters",
    "pow": null,
    "extra": null
  },
  {
    "id": 474,
    "name": "Daniel Sousa",
    "full": "Daniel Sousa / SSR",
    "real": "SSR",
    "actor": "Enver Gjokaj",
    "t": [
      40,
      39
    ],
    "bio": "A wounded veteran becomes an investigator alongside Peggy Carter and later finds himself working with agents from decades ahead.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Daniel%20Sousa%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 475,
    "name": "Dottie Underwood",
    "full": "Dottie Underwood / Red Room",
    "real": "Red Room",
    "actor": "Bridget Regan",
    "t": [
      40
    ],
    "bio": "A Soviet assassin moves in next to Peggy and uses ordinary routines as cover for espionage.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Dottie%20Underwood%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 476,
    "name": "Whitney Frost",
    "full": "Whitney Frost / Agnes Cully",
    "real": "Agnes Cully",
    "actor": "Wynn Everett",
    "t": [
      40
    ],
    "bio": "A scientist and actress absorbs Zero Matter. Its destructive potential grows with her determination to understand it.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Whitney%20Frost%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 477,
    "name": "Cloak",
    "full": "Cloak / Tyrone Johnson",
    "real": "Tyrone Johnson",
    "actor": "Aubrey Joseph",
    "t": [
      48,
      49
    ],
    "bio": "A disaster gives Tyrone the ability to travel through darkness and see fear. Learning to control his destination makes him an effective partner to Tandy.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Cloak%20Marvel",
    "pow": [
      "532223532273",
      "Tyrone_Johnson_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 478,
    "name": "Dagger",
    "full": "Dagger / Tandy Bowen",
    "real": "Tandy Bowen",
    "actor": "Olivia Holt",
    "t": [
      48,
      49
    ],
    "bio": "Tandy shapes light into blades and glimpses people’s hopes. Her abilities complement Tyrone’s connection to darkness.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Dagger%20Marvel",
    "pow": [
      "254222254222",
      "Tandy_Bowen_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 479,
    "name": "Karolina Dean",
    "full": "Karolina Dean / Runaways",
    "real": "Runaways",
    "actor": "Virginia Gardner",
    "t": [
      49
    ],
    "bio": "Removing a bracelet reveals a luminous alien inheritance. Karolina learns to fly and fire beams of energy while questioning her parents’ beliefs.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Karolina%20Dean%20Marvel",
    "pow": [
      "542233542233",
      "Karolina_Dean_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 480,
    "name": "Chase Stein",
    "full": "Chase Stein / Runaways",
    "real": "Runaways",
    "actor": "Gregg Sulkin",
    "t": [
      49
    ],
    "bio": "A student builds weaponized gauntlets called Fistigons, using the designs of the father he fears.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Chase%20Stein%20Marvel",
    "pow": [
      "212222212222",
      "Chase_Stein_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 481,
    "name": "Gert Yorkes",
    "full": "Gert Yorkes / Runaways",
    "real": "Runaways",
    "actor": "Ariela Barer",
    "t": [
      49
    ],
    "bio": "A teenager discovers a psychic link to a genetically engineered dinosaur and names her Old Lace.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Gert%20Yorkes%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 482,
    "name": "Molly Hernandez",
    "full": "Molly Hernandez / Runaways",
    "real": "Runaways",
    "actor": "Allegra Acosta",
    "t": [
      49
    ],
    "bio": "The youngest Runaway gains tremendous physical strength, but using it leaves her exhausted.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Molly%20Hernandez%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 483,
    "name": "Alex Wilder",
    "full": "Alex Wilder / Runaways",
    "real": "Runaways",
    "actor": "Rhenzy Feliz",
    "t": [
      49
    ],
    "bio": "A strategist brings old friends together to investigate the adults behind a deadly annual ritual.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Alex%20Wilder%20Marvel",
    "pow": [
      "212422212422",
      "Alex_Wilder_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 484,
    "name": "Misty Knight",
    "full": "Misty Knight / Mercedes Knight",
    "real": "Mercedes Knight",
    "actor": "Simone Missick",
    "t": [
      43,
      45,
      44
    ],
    "bio": "A Harlem detective loses an arm protecting someone else. A bionic replacement helps her return to work.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Misty%20Knight%20Marvel",
    "pow": [
      "236323236323",
      "Mercedes_Knight_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 485,
    "name": "Colleen Wing",
    "full": "Colleen Wing / Daughter of the Dragon",
    "real": "Daughter of the Dragon",
    "actor": "Jessica Henwick",
    "t": [
      44,
      45,
      43
    ],
    "bio": "A sword instructor breaks with the Hand. When Danny entrusts her with the Iron Fist, she channels its energy through her blade.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Colleen%20Wing%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 486,
    "name": "Kilgrave",
    "full": "Kilgrave / Kevin Thompson",
    "real": "Kevin Thompson",
    "actor": "David Tennant",
    "t": [
      42
    ],
    "bio": "A childhood experiment gives his spoken orders irresistible force. Jessica’s resistance threatens his control for the first time.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Kilgrave%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 487,
    "name": "Trish Walker",
    "full": "Trish Walker / Hellcat",
    "real": "Hellcat",
    "actor": "Rachael Taylor",
    "t": [
      42,
      45
    ],
    "bio": "A former child star wants powers like Jessica’s. An experimental procedure gives her sharpened senses and agility without the restraint her friend learned.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Trish%20Walker%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 488,
    "name": "Malcolm Ducasse",
    "full": "Malcolm Ducasse / Alias Investigations",
    "real": "Alias Investigations",
    "actor": "Eka Darville",
    "t": [
      42,
      45
    ],
    "bio": "A neighbor manipulated by Kilgrave recovers and learns the craft of private investigation alongside Jessica.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Malcolm%20Ducasse%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 489,
    "name": "Jeri Hogarth",
    "full": "Jeri Hogarth / Attorney",
    "real": "Attorney",
    "actor": "Carrie-Anne Moss",
    "t": [
      42,
      41,
      44,
      45
    ],
    "bio": "A lawyer hires Jessica for difficult cases and tries to exploit unusual abilities when her health deteriorates.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Jeri%20Hogarth%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 490,
    "name": "Cottonmouth",
    "full": "Cottonmouth / Cornell Stokes",
    "real": "Cornell Stokes",
    "actor": "Mahershala Ali",
    "t": [
      43
    ],
    "bio": "A gifted musician becomes a Harlem club owner and arms dealer. Luke’s intervention exposes the fractures inside his family.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Cottonmouth%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 491,
    "name": "Black Mariah",
    "full": "Black Mariah / Mariah Dillard",
    "real": "Mariah Dillard",
    "actor": "Alfre Woodard",
    "t": [
      43
    ],
    "bio": "A politician tries to keep her public career separate from her criminal inheritance before seizing control of both.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Black%20Mariah%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 492,
    "name": "Diamondback",
    "full": "Diamondback / Willis Stryker",
    "real": "Willis Stryker",
    "actor": "Erik LaRay Harvey",
    "t": [
      43
    ],
    "bio": "Luke’s half-brother uses special ammunition and a powered suit to challenge a man whose skin stops ordinary bullets.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Diamondback%20Marvel",
    "pow": [
      "215222215222",
      "Willis_Stryker_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 493,
    "name": "Bushmaster",
    "full": "Bushmaster / John McIver",
    "real": "John McIver",
    "actor": "Mustafa Shakir",
    "t": [
      43
    ],
    "bio": "A Jamaican fighter uses nightshade to harden his body while pursuing a family grievance in Harlem.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Bushmaster%20Marvel",
    "pow": [
      "524225524225",
      "John_McIver_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 494,
    "name": "Shades",
    "full": "Shades / Hernan Alvarez",
    "real": "Hernan Alvarez",
    "actor": "Theo Rossi",
    "t": [
      43
    ],
    "bio": "A calculating enforcer builds alliances across Harlem’s criminal organizations and becomes Mariah’s closest adviser.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Shades%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 495,
    "name": "Steel Serpent",
    "full": "Steel Serpent / Davos",
    "real": "Davos",
    "actor": "Sacha Dhawan",
    "t": [
      44
    ],
    "bio": "Danny’s former training partner uses a ritual to take the power of the Iron Fist, channeling it through both hands.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Steel%20Serpent%20Marvel",
    "pow": [
      "316223326223",
      "Davos_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 496,
    "name": "Stick",
    "full": "Stick / The Chaste",
    "real": "The Chaste",
    "actor": "Scott Glenn",
    "t": [
      41,
      45
    ],
    "bio": "A blind martial artist teaches Matt to sort overwhelming sensations into useful information and trains Elektra for a secret war.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Stick%20Marvel",
    "pow": [
      "636322636372",
      "Stick_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 497,
    "name": "Madame Gao",
    "full": "Madame Gao / The Hand",
    "real": "The Hand",
    "actor": "Wai Ching Ho",
    "t": [
      41,
      44,
      45
    ],
    "bio": "An ancient leader of the Hand combines networks of informants with extraordinary physical force.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Madame%20Gao%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 498,
    "name": "Jigsaw",
    "full": "Jigsaw / Billy Russo",
    "real": "Billy Russo",
    "actor": "Ben Barnes",
    "t": [
      46
    ],
    "bio": "Frank’s former friend builds a private military company. A brutal confrontation leaves him trying to piece together his memories.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Jigsaw%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 499,
    "name": "Micro",
    "full": "Micro / David Lieberman",
    "real": "David Lieberman",
    "actor": "Ebon Moss-Bachrach",
    "t": [
      46
    ],
    "bio": "An analyst presumed dead uses surveillance and technical expertise to help Frank expose a covert operation.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Micro%20Marvel",
    "pow": [
      "213422213422",
      "David_Lieberman_(Earth-616)"
    ],
    "extra": null
  },
  {
    "id": 500,
    "name": "Dinah Madani",
    "full": "Dinah Madani / Homeland Security",
    "real": "Homeland Security",
    "actor": "Amber Rose Revah",
    "t": [
      46
    ],
    "bio": "An investigator follows the killing of a colleague from Afghanistan into a conspiracy involving Frank’s former unit.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Dinah%20Madani%20Marvel",
    "pow": null,
    "extra": null
  },
  {
    "id": 501,
    "name": "Crystal",
    "full": "Crystal / Crystalia",
    "real": "Crystalia",
    "actor": "Isabelle Cornish",
    "t": [
      47
    ],
    "bio": "An Inhuman princess commands air, water, earth and fire. Her escape from Attilan brings those powers to Hawaii.",
    "art": null,
    "src": "https://en.wikipedia.org/w/index.php?search=Crystal%20Marvel",
    "pow": null,
    "extra": null
  }
];

// Featured character IDs in display order.
const order = [
  288,
  301,
  376,
  250,
  337,
  382,
  393,
  216,
  418,
  14,
  397,
  339,
  225,
  435,
  359,
  368,
  433,
  15,
  270,
  73,
  329,
  20,
  128,
  220,
  332,
  381,
  380,
  147,
  443,
  317,
  318,
  148,
  132,
  276,
  95,
  238,
  415,
  16,
  330,
  213,
  410,
  124,
  121,
  70,
  227,
  396,
  439,
  290,
  251,
  272,
  273,
  274,
  8,
  313,
  358,
  421,
  377,
  97,
  0,
  398,
  201,
  136,
  171,
  99,
  235,
  305,
  356,
  369,
  442,
  384,
  218,
  420,
  195,
  189,
  455,
  456,
  406,
  157,
  40,
  292,
  287,
  19,
  90,
  401,
  343,
  352,
  57,
  23,
  181,
  230,
  325,
  468,
  422,
  430,
  21,
  129,
  357,
  144,
  268,
  151
];

// Theatrical releases. Each row gives the phase, year and title.
const films = [
  ["1", "2008", "Iron Man"],
  ["1", "2008", "The Incredible Hulk"],
  ["1", "2010", "Iron Man 2"],
  ["1", "2011", "Thor"],
  ["1", "2011", "Captain America: The First Avenger"],
  ["1", "2012", "The Avengers"],
  ["2", "2013", "Iron Man 3"],
  ["2", "2013", "Thor: The Dark World"],
  ["2", "2014", "Captain America: The Winter Soldier"],
  ["2", "2014", "Guardians of the Galaxy"],
  ["2", "2015", "Avengers: Age of Ultron"],
  ["2", "2015", "Ant-Man"],
  ["3", "2016", "Captain America: Civil War"],
  ["3", "2016", "Doctor Strange"],
  ["3", "2017", "Guardians of the Galaxy Vol. 2"],
  ["3", "2017", "Spider-Man: Homecoming"],
  ["3", "2017", "Thor: Ragnarok"],
  ["3", "2018", "Black Panther"],
  ["3", "2018", "Avengers: Infinity War"],
  ["3", "2018", "Ant-Man and the Wasp"],
  ["3", "2019", "Captain Marvel"],
  ["3", "2019", "Avengers: Endgame"],
  ["3", "2019", "Spider-Man: Far From Home"],
  ["4", "2021", "Black Widow"],
  ["4", "2021", "Shang-Chi and the Legend of the Ten Rings"],
  ["4", "2021", "Eternals"],
  ["4", "2021", "Spider-Man: No Way Home"],
  ["4", "2022", "Doctor Strange in the Multiverse of Madness"],
  ["4", "2022", "Thor: Love and Thunder"],
  ["4", "2022", "Black Panther: Wakanda Forever"],
  ["5", "2023", "Ant-Man and the Wasp: Quantumania"],
  ["5", "2023", "Guardians of the Galaxy Vol. 3"],
  ["5", "2023", "The Marvels"],
  ["5", "2024", "Deadpool & Wolverine"],
  ["5", "2025", "Captain America: Brave New World"],
  ["5", "2025", "Thunderbolts*"],
  ["6", "2025", "The Fantastic Four: First Steps"],
  ["6", "2026", "Spider-Man: Brand New Day"],
  ["6", "2026", "Avengers: Doomsday"]
];

// Series, specials and guest titles.
const series = [
  "Agents of S.H.I.E.L.D.",
  "Agent Carter",
  "Daredevil",
  "Jessica Jones",
  "Luke Cage",
  "Iron Fist",
  "The Defenders",
  "The Punisher",
  "Inhumans",
  "Cloak & Dagger",
  "Runaways",
  "WandaVision",
  "The Falcon and the Winter Soldier",
  "Loki",
  "What If...?",
  "Hawkeye",
  "Moon Knight",
  "Ms. Marvel",
  "She-Hulk: Attorney at Law",
  "Werewolf by Night",
  "The Guardians of the Galaxy Holiday Special",
  "Secret Invasion",
  "Echo",
  "Agatha All Along",
  "Your Friendly Neighborhood Spider-Man",
  "Daredevil: Born Again",
  "Ironheart",
  "Eyes of Wakanda",
  "Marvel Zombies",
  "Wonder Man",
  "VisionQuest",
  "The Punisher: One Last Kill",
  "Team Thor",
  "Team Darryl",
  "All Hail the King",
  "The Consultant",
  "WHIH Newsfront",
  "The Daily Bugle",
  "Spider-Man: Into the Spider-Verse",
  "Spider-Man: Across the Spider-Verse"
];

// Local artwork files. Replace a file here to change its portrait.
const images = {
  "logo1": "./assets/images/avengers-doomsday-logo.webp",
  "tm0": "./assets/images/spider-man-peter-two.webp",
  "ag1": "./assets/images/spider-man-peter-three.webp",
  "th0": "./assets/images/288-thor.webp",
  "peter0": "./assets/images/301-spider-man.webp",
  "iron0": "./assets/images/376-iron-man.webp",
  "dr9": "./assets/images/250-scarlet-witch.webp",
  "cap0": "./assets/images/337-captain-america.webp",
  "str4": "./assets/images/382-doctor-strange.webp",
  "bp2": "./assets/images/393-black-panther.webp",
  "lok4": "./assets/images/216-loki.webp",
  "vic7": "./assets/images/418-doctor-doom.webp",
  "hug0": "./assets/images/014-hulk.webp",
  "than0": "./assets/images/397-thanos.webp",
  "wid0": "./assets/images/339-black-widow.webp",
  "wol4": "./assets/images/225-wolverine.webp",
  "im435": "./assets/images/435-deadpool.webp",
  "bp4": "./assets/images/359-shuri.webp",
  "moon1": "./assets/images/368-moon-knight.webp",
  "samo0": "./assets/images/433-captain-america.webp",
  "tb4": "./assets/images/015-winter-soldier.webp",
  "ddv2": "./assets/images/270-daredevil.webp",
  "im73": "./assets/images/073-captain-marvel.webp",
  "sen1": "./assets/images/329-sentry.webp",
  "tb6": "./assets/images/020-yelena-belova.webp",
  "eg26": "./assets/images/128-nick-fury.webp",
  "mag0": "./assets/images/220-magneto.webp",
  "ffr1": "./assets/images/332-mister-fantastic.webp",
  "ss0": "./assets/images/381-invisible-woman.webp",
  "fth1": "./assets/images/380-human-torch.webp",
  "ben0": "./assets/images/147-the-thing.webp",
  "im443": "./assets/images/443-shang-chi.webp",
  "iw18": "./assets/images/317-star-lord.webp",
  "eg8": "./assets/images/318-rocket-raccoon.webp",
  "eg29": "./assets/images/148-groot.webp",
  "iw19": "./assets/images/132-gamora.webp",
  "iw23": "./assets/images/276-nebula.webp",
  "iw21": "./assets/images/095-drax.webp",
  "iw22": "./assets/images/238-mantis.webp",
  "iw26": "./assets/images/415-vision.webp",
  "eg25": "./assets/images/016-hawkeye.webp",
  "iw32": "./assets/images/330-war-machine.webp",
  "eg9": "./assets/images/213-ant-man.webp",
  "eg18": "./assets/images/410-wasp.webp",
  "im124": "./assets/images/124-mighty-thor.webp",
  "im121": "./assets/images/121-kingpin.webp",
  "im70": "./assets/images/070-phil-coulson.webp",
  "im227": "./assets/images/227-echo.webp",
  "im396": "./assets/images/396-claire-temple.webp",
  "eg10": "./assets/images/439-wong.webp",
  "bla10": "./assets/images/290-okoye.webp",
  "bla11": "./assets/images/251-m-baku.webp",
  "bla12": "./assets/images/272-nakia.webp",
  "bla13": "./assets/images/273-namor.webp",
  "bla14": "./assets/images/274-namora.webp",
  "bla9": "./assets/images/008-attuma.webp",
  "eg22": "./assets/images/313-pepper-potts.webp",
  "tb5": "./assets/images/358-red-guardian.webp",
  "tb7": "./assets/images/421-u-s-agent.webp",
  "tb8": "./assets/images/377-ghost.webp",
  "tb9": "./assets/images/097-taskmaster.webp",
  "et5": "./assets/images/000-ajak.webp",
  "et6": "./assets/images/398-thena.webp",
  "et7": "./assets/images/201-kingo.webp",
  "et8": "./assets/images/136-gilgamesh.webp",
  "et9": "./assets/images/171-ikaris.webp",
  "et10": "./assets/images/099-druig.webp",
  "et11": "./assets/images/235-makkari.webp",
  "et12": "./assets/images/305-phastos.webp",
  "et13": "./assets/images/356-sersi.webp",
  "et14": "./assets/images/369-sprite.webp",
  "xpr0": "./assets/images/442-professor-x.webp",
  "cyc0": "./assets/images/384-cyclops.webp",
  "gam0": "./assets/images/218-gambit.webp",
  "nct0": "./assets/images/420-nightcrawler.webp",
  "msm2": "./assets/images/195-ms-marvel.webp",
  "kang1": "./assets/images/189-kang-the-conqueror.webp",
  "miles2": "./assets/images/455-miles-morales.webp",
  "gwen0": "./assets/images/456-gwen-stacy.webp",
  "ad406_1": "./assets/images/406-ultron.webp",
  "ad157_0": "./assets/images/157-hela.webp",
  "ad40_2": "./assets/images/040-venom.webp",
  "ad292_1": "./assets/images/292-green-goblin.webp",
  "ad287_0": "./assets/images/287-doctor-octopus.webp",
  "ad19_1": "./assets/images/019-mysterio.webp",
  "ad90_1": "./assets/images/090-electro.webp",
  "ad401_1": "./assets/images/401-vulture.webp",
  "ad343_0": "./assets/images/343-red-hulk.webp",
  "ad352_0": "./assets/images/352-red-skull.webp",
  "ad57_2": "./assets/images/057-punisher.webp",
  "ad23_1": "./assets/images/023-blade.webp",
  "ad181_1": "./assets/images/181-jessica-jones.webp",
  "ad230_2": "./assets/images/230-luke-cage.webp",
  "ad325_1": "./assets/images/325-iron-fist.webp",
  "ad470_0": "./assets/images/468-ghost-rider.webp",
  "ad422_1": "./assets/images/422-she-hulk.webp",
  "ad430_2": "./assets/images/430-ironheart.webp",
  "ad21_0": "./assets/images/021-kate-bishop.webp",
  "ad129_0": "./assets/images/129-galactus.webp",
  "ad357_0": "./assets/images/357-silver-surfer.webp",
  "ad144_2": "./assets/images/144-jean-grey.webp",
  "ad268_0": "./assets/images/268-storm.webp",
  "ad151_0": "./assets/images/151-agatha-harkness.webp"
};

// Original artwork source links for the credits screen.
const refs = {
  "logo1": "https://www.disney.co.uk/movies/avengers-doomsday",
  "tm0": "https://g4sky.ru/blog/13-udivitelnykh-faktov-o-trilogii-chelovek-pauk-sema-reymi/",
  "ag1": "https://payhip.com/b/ECpbz",
  "th0": "https://www.bustle.com/p/avengers-4-theories-about-thors-new-axe-will-make-you-feel-way-better-about-the-infinity-war-ending-9009917",
  "peter0": "https://thedirect.com/article/spider-man-tom-holland-cameo-phase-4-movie-marvel",
  "iron0": "https://depor.com/depor-play/comics/avengers-4-endgame-robert-downey-jr-publica-foto-nuevo-traje-mark-85-instagram-109302/",
  "dr9": "https://www.impawards.com/2022/doctor_strange_in_the_multiverse_of_madness_ver9.html",
  "cap0": "https://www.inverse.com/entertainment/black-panther-2-easter-egg-avengers-endgame-whales",
  "str4": "https://www.allmacwallpaper.com/macbook-air-wallpaper/doctor-strange-multiverse-of-madness-5k/25794",
  "bp2": "https://www.zedge.net/wallpapers/604e102f-ba93-488a-a227-220e1b60f15f",
  "lok4": "https://uhdwalls.com/superheroes/loki-yggdrasil-multiversal-world-tree/",
  "vic7": "https://thedirect.com/article/marvel-doctor-doom-captain-america-avengers-doomsday-photo",
  "hug0": "https://www.terra.com.br/diversao/cinema/diretor-de-vingadores-guerra-infinita-explica-por-que-hulk-se-recusou-a-lutar%2C65feafa5a8141f40c6084b445a608e69e3hgmtsh.html",
  "than0": "https://www.independent.co.uk/arts-entertainment/films/news/avengers-endgame-marvel-theory-disney-b2768656.html",
  "wid0": "https://wallpapersden.com/8k-black-widow-natasha-romanoff-wallpaper/3840x3840/",
  "wol4": "https://comicbookmovie.com/avengers/avengers-doomsday/hugh-jackman-hints-at-wolverine-return-in-avengers-movies-maybe-im-never-saying-never-again-a225071",
  "im435": "https://en.wikipedia.org/wiki/Wade_Wilson_(film_character)",
  "bp4": "https://tophinhanhdep.com/anh-dep/purple-black-panther-wallpapers/",
  "moon1": "https://soundcloud.com/samuelkimmusic/marvel-studios-moon-knight-theme-epic-version",
  "samo0": "https://www.filmfare.com/news/hollywood/anthony-mackie-reveals-how-brave-new-world-connects-to-avengers-doomsday-71257.html",
  "tb4": "https://www.impawards.com/2025/thunderbolts_ver4.html",
  "ddv2": "https://www.vidaextra.com/series/abogado-hells-kitchen-volvera-a-andadas-muy-pronto-disney-pone-fecha-estreno-definitiva-a-daredevil-born-again",
  "im73": "https://en.wikipedia.org/wiki/Carol_Danvers_(Marvel_Cinematic_Universe)",
  "sen1": "https://comicbookmovie.com/thunderbolts/thunderbolts-concept-art-reveals-some-drastically-different-darker-takes-on-lewis-pullmans-sentry-costume-a220926",
  "tb6": "https://www.impawards.com/2025/thunderbolts_ver6.html",
  "eg26": "https://www.impawards.com/2019/avengers_endgame_ver26.html",
  "mag0": "https://www.inverse.com/entertainment/x-men-movie-order-best-way-to-watch",
  "ffr1": "https://www.menshealth.com/entertainment/a65501643/the-fantastic-four-first-steps-post-credits-scenes-explained/",
  "ss0": "https://hdqwalls.com/wallpaper/2560x1600/meet-sue-storm-of-the-fantastic-four",
  "fth1": "https://www.culturaocio.com/cine/noticia-primer-poster-joseph-quinn-antorcha-humana-fantasticos-marvel-20240404181220.html",
  "ben0": "https://www.yardbarker.com/entertainment/articles/mark_ruffalo_coached_fantastic_four_first_steps_star_ebon_moss_bachrach_through_computer_generated_performance_insecurity/s1_13132_42439171",
  "im443": "https://en.wikipedia.org/wiki/Shang-Chi_(Marvel_Cinematic_Universe)",
  "iw18": "https://www.impawards.com/2018/avengers_infinity_war_ver18.html",
  "eg8": "https://www.impawards.com/2019/avengers_endgame_ver8.html",
  "eg29": "https://www.impawards.com/2019/avengers_endgame_ver29.html",
  "iw19": "https://www.impawards.com/2018/avengers_infinity_war_ver19.html",
  "iw23": "https://www.impawards.com/2018/avengers_infinity_war_ver23.html",
  "iw21": "https://www.impawards.com/2018/avengers_infinity_war_ver21.html",
  "iw22": "https://www.impawards.com/2018/avengers_infinity_war_ver22.html",
  "iw26": "https://www.impawards.com/2018/avengers_infinity_war_ver26.html",
  "eg25": "https://www.impawards.com/2019/avengers_endgame_ver25.html",
  "iw32": "https://www.impawards.com/2018/avengers_infinity_war_ver32.html",
  "eg9": "https://www.impawards.com/2019/avengers_endgame_ver9.html",
  "eg18": "https://www.impawards.com/2019/avengers_endgame_ver18.html",
  "im124": "https://en.wikipedia.org/wiki/Jane_Foster_(Marvel_Cinematic_Universe)",
  "im121": "https://en.wikipedia.org/wiki/Wilson_Fisk_(Marvel_Cinematic_Universe)",
  "im70": "https://en.wikipedia.org/wiki/Phil_Coulson",
  "im227": "https://en.wikipedia.org/wiki/Maya_Lopez_(Marvel_Cinematic_Universe)",
  "im396": "https://en.wikipedia.org/wiki/Claire_Temple_(Marvel_Cinematic_Universe)",
  "eg10": "https://www.impawards.com/2019/avengers_endgame_ver10.html",
  "bla10": "https://www.impawards.com/2022/black_panther_wakanda_forever_ver10.html",
  "bla11": "https://www.impawards.com/2022/black_panther_wakanda_forever_ver11.html",
  "bla12": "https://www.impawards.com/2022/black_panther_wakanda_forever_ver12.html",
  "bla13": "https://www.impawards.com/2022/black_panther_wakanda_forever_ver13.html",
  "bla14": "https://www.impawards.com/2022/black_panther_wakanda_forever_ver14.html",
  "bla9": "https://www.impawards.com/2022/black_panther_wakanda_forever_ver9.html",
  "eg22": "https://www.impawards.com/2019/avengers_endgame_ver22.html",
  "tb5": "https://www.impawards.com/2025/thunderbolts_ver5.html",
  "tb7": "https://www.impawards.com/2025/thunderbolts_ver7.html",
  "tb8": "https://www.impawards.com/2025/thunderbolts_ver8.html",
  "tb9": "https://www.impawards.com/2025/thunderbolts_ver9.html",
  "et5": "https://www.impawards.com/2021/eternals_ver5.html",
  "et6": "https://www.impawards.com/2021/eternals_ver6.html",
  "et7": "https://www.impawards.com/2021/eternals_ver7.html",
  "et8": "https://www.impawards.com/2021/eternals_ver8.html",
  "et9": "https://www.impawards.com/2021/eternals_ver9.html",
  "et10": "https://www.impawards.com/2021/eternals_ver10.html",
  "et11": "https://www.impawards.com/2021/eternals_ver11.html",
  "et12": "https://www.impawards.com/2021/eternals_ver12.html",
  "et13": "https://www.impawards.com/2021/eternals_ver13.html",
  "et14": "https://www.impawards.com/2021/eternals_ver14.html",
  "xpr0": "https://www.pinterest.com/pin/charles-xavier-icon--134545107611367234/",
  "cyc0": "https://www.icollector.com/James-Marsden-Cyclops-signature-visor-on-custom-display-base-from-X-Men_i35005021",
  "gam0": "https://www.gamesradar.com/entertainment/marvel-movies/deadpool-and-wolverine-gambit-own-movie-opinion/",
  "nct0": "https://thedirect.com/article/avengers-doomsday-x-men-fantastic-four-fight-scene",
  "msm2": "https://www.disneylatino.com/novedades/6-datos-sobre-iman-vellani-la-protagonista-de-ms-marvel",
  "kang1": "https://comicbookmovie.com/ant_man/ant_man-and-the-wasp-quantumania/ant-man-and-the-wasp-quantumania-writer-says-cut-kang-backstory-is-being-saved-for-avengers-the-kang-dynasty-a200770",
  "miles2": "https://www.fotogramas.es/noticias-cine/a46082064/spider-man-cruzando-el-multiverso-final-alternativo/",
  "gwen0": "https://wegotthiscovered.com/movies/new-across-the-spider-verse-clip-features-spider-gwen-in-her-own-universe/",
  "ad406_1": "https://www.looper.com/312810/sci-fis-most-evil-robots-from-androids-to-computers/",
  "ad157_0": "https://wallpapersden.com/cate-blanchett-as-hela-in-thor-wallpaper/3840x2160/",
  "ad40_2": "https://www.esquire.com/entertainment/movies/a20003330/tom-hardy-venom-trailer/",
  "ad292_1": "https://thedailyfandom.org/spider-man-ultimate-movie-web-slinger/",
  "ad287_0": "https://www.inverse.com/entertainment/spider-man-no-way-home-trailers-doc-ock",
  "ad19_1": "https://alrorigroup.vercel.app/3/posts/fishbowl-helmet/",
  "ad90_1": "https://dvdprime.com/g2/bbs/board.php?bo_table=movie&wr_id=2651441",
  "ad401_1": "https://www.pinterest.com/thewrenchx/vulture-homecoming/",
  "ad343_0": "https://www.cinemablend.com/superheroes/marvel-cinematic-universe/captain-america-brave-new-world-director-explained-why-red-hulk-couldnt-be-kept-secret-harrison-ford",
  "ad352_0": "https://uk.pinterest.com/pin/5348093287783330/",
  "ad57_2": "https://www.inverse.com/article/5492-jon-bernthal-looks-nuts-and-awesome-in-first-punisher-photos",
  "ad23_1": "https://www.gamesradar.com/entertainment/marvel-movies/ryan-reynolds-blade-send-off-logan-wesley-snipes-deadpool-and-wolverine-marvel/",
  "ad181_1": "https://www.marieclaire.com/culture/a17225/jessica-jones/",
  "ad230_2": "https://www.looper.com/1507913/luke-cage-black-villains-controversy-marvel-showrunner-cheo-hodari-coker/",
  "ad325_1": "https://www.elitedaily.com/entertainment/iron-fist-marvel-the-defenders/2045500",
  "ad470_0": "https://www.inverse.com/article/59589-avengers-5-release-date-ghost-rider-mcu-rumors-cosmic-frank-castle-punisher",
  "ad422_1": "https://www.gamesradar.com/she-hulk-episode-2-review-recap-marvel/",
  "ad430_2": "https://www.techradar.com/streaming/disney-plus/were-leaving-the-door-open-ironheart-producers-address-riri-williams-future-in-the-mcu-amid-mixed-fan-reception-to-the-marvel-tv-show",
  "ad21_0": "https://www.elle.com/tw/entertainment/drama/g38311420/marvel-hawkeye-hightlights-interview/",
  "ad129_0": "https://www.championat.com/cybersport/news-6093862-on-ne-zlodej-aktyor-ralf-ajneson-o-galaktuse-iz-novoj-fanatasticheskoj-chetvyorki.html",
  "ad357_0": "https://www.hindustantimes.com/entertainment/hollywood/julia-garner-addresses-backlash-for-female-silver-surfer-in-the-fantastic-four-first-steps-pedro-pascal-mcu-marvel-101752463609767.html",
  "ad144_2": "https://geektyrant.com/news/kevin-feige-says-sadie-sinks-jean-grey-has-immense-significance-to-the-future-of-the-mcu",
  "ad268_0": "https://kinotv.ru/read/news/shtorm-vladeet-molotom-tora-v-novoy-serii-multseriala-chto-esli-/",
  "ad151_0": "https://www.techradar.com/streaming/disney-plus/agatha-all-along-marvel-disney-plus-op-ed"
};
