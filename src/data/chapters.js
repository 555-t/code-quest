export const chapters = [
  {
    id: 0,
    concept: "Variables",
    conceptSlug: "variables",
    title: "Chapter 1: The Magic Jar",
    badgeSlug: "variable_master",
    scene: "You arrive at the village of Bytewood. A friendly wizard named Zara greets you at the gate.",
    characters: [
      {
        name: "Zara",
        avatar: "wizard",
        color: "#EEEDFE",
        dialogue: "Welcome, young adventurer! Our village is in trouble — the Dragon of Bugs has stolen all our memories! To defeat it, you must learn the ancient art of coding. Let us start with variables — magical jars that hold information!"
      }
    ],
    conceptExplain: "A variable is like a labelled jar. You give it a name and put something inside. Later, you can look inside or change what's there.",
    code: `playerName = "Alex"\nplayerAge = 10\ncoins = 50`,
    question: "Zara has a jar labelled coins with 50 gold pieces. She adds 10 more. Which jar now holds 60?",
    options: [
      { text: "The jar called gold", correct: false },
      { text: "The jar called coins", correct: true },
      { text: "A brand new jar", correct: false },
      { text: "Zara's pocket", correct: false }
    ],
    feedbackCorrect: "Exactly! The variable 'coins' still holds the value — it just updates to 60. Variables keep their name but can change their contents.",
    feedbackWrong: "Not quite! The jar is still called 'coins' — we just update what's inside it. Variables keep the same name even when their value changes.",
    soundEffect: "sparkle",
    backgroundScene: "village"
  },
  {
    id: 1,
    concept: "Conditions (if/else)",
    conceptSlug: "conditions",
    title: "Chapter 2: The Drawbridge",
    badgeSlug: "condition_knight",
    scene: "You reach a castle with a magic drawbridge. A grumpy guard troll named Grob blocks your way.",
    characters: [
      {
        name: "Grob",
        avatar: "troll",
        color: "#E1F5EE",
        dialogue: "HALT! Only those with a secret password may cross. My bridge uses a condition spell — IF you say the right word, THEN it opens. ELSE, you stay outside. Ha!"
      }
    ],
    conceptExplain: "A condition checks if something is true or false. If it is true, one thing happens. Else (otherwise), something different happens.",
    code: `if password == "dragonfire":\n    bridge.open()\nelse:\n    bridge.stay_closed()`,
    question: "You say 'dragonfire'. What does the bridge do?",
    options: [
      { text: "Stays closed — the condition is false", correct: false },
      { text: "Opens — the condition is true", correct: true },
      { text: "Nothing happens", correct: false },
      { text: "The troll runs away", correct: false }
    ],
    feedbackCorrect: "You got it! 'dragonfire' matches the password, so the condition is TRUE and the bridge opens!",
    feedbackWrong: "The password 'dragonfire' matches exactly, so the condition IS true — and the bridge opens.",
    soundEffect: "gate_open",
    backgroundScene: "castle"
  },
  {
    id: 2,
    concept: "Loops",
    conceptSlug: "loops",
    title: "Chapter 3: The Enchanted Forest",
    badgeSlug: "loop_master",
    scene: "Inside the forest, a wise fairy named Pip needs to water 5 magical flowers.",
    characters: [
      {
        name: "Pip",
        avatar: "fairy",
        color: "#FAEEDA",
        dialogue: "Oh dear! I must water each flower one by one. Without a loop spell, I would have to write the same watering instruction 5 whole times. But a loop lets me say 'do this 5 times' in just 2 lines!"
      }
    ],
    conceptExplain: "A loop repeats an action many times without writing it out over and over. It saves time and keeps code short and tidy.",
    code: `for flower in flowers:\n    flower.water()`,
    question: "Pip has 100 flowers to water. Which is the best approach?",
    options: [
      { text: "Write flower.water() 100 times", correct: false },
      { text: "Use a loop that repeats 100 times", correct: true },
      { text: "Give up — that's too many flowers", correct: false },
      { text: "Water only the first flower", correct: false }
    ],
    feedbackCorrect: "Perfect! Loops are like magic — instead of writing the same line 100 times, a loop does the hard work for us!",
    feedbackWrong: "Imagine writing the same thing 100 times! A loop repeats the action automatically. It's much shorter and much smarter.",
    soundEffect: "nature",
    backgroundScene: "forest"
  },
  {
    id: 3,
    concept: "Functions",
    conceptSlug: "functions",
    title: "Chapter 4: The Spell Workshop",
    badgeSlug: "function_wizard",
    scene: "You reach the royal spell workshop. Inventor gnome Cogsworth has a problem.",
    characters: [
      {
        name: "Cogsworth",
        avatar: "gnome",
        color: "#FAECE7",
        dialogue: "Oh bother! Every time I need a fireball I write the whole spell from scratch. Could I wrap the spell in a function and just call its name whenever I need it?"
      }
    ],
    conceptExplain: "A function is a named recipe of instructions. You write it once, give it a name, then call that name whenever you need it.",
    code: `def cast_fireball():\n    charge_energy()\n    aim()\n    fire()\n\ncast_fireball()`,
    question: "Cogsworth wants to cast a fireball 3 times. He has a function called cast_fireball(). What should he write?",
    options: [
      { text: "Write the full spell 3 times", correct: false },
      { text: "cast_fireball() three times", correct: true },
      { text: "Functions can only be used once", correct: false },
      { text: "Delete the function and start over", correct: false }
    ],
    feedbackCorrect: "Spot on! Write once, use many times. Just call the name and the code inside runs automatically.",
    feedbackWrong: "That's the beauty of functions! Just call cast_fireball() each time you need it.",
    soundEffect: "magic_cast",
    backgroundScene: "workshop"
  },
  {
    id: 4,
    concept: "Objects & Data",
    conceptSlug: "objects",
    title: "Chapter 5: The Final Battle",
    badgeSlug: "dragon_slayer",
    scene: "You face the Dragon of Bugs! Your hero has many properties grouped in one object.",
    characters: [
      {
        name: "The Dragon",
        avatar: "dragon",
        color: "#E6F1FB",
        dialogue: "Grr! You think you can defeat me? You're just a bunch of variables, loops, and functions! ...Oh wait. That's actually quite powerful."
      }
    ],
    conceptExplain: "An object groups related data and abilities together under one name. Your hero's name, health, and powers are all stored in one tidy hero object.",
    code: `hero = {\n  "name": "Alex",\n  "health": 100,\n  "power": "fireball"\n}\n\nhero["health"] -= 20`,
    question: `The dragon hits your hero for 20 damage. What is hero["health"] after the hit?`,
    options: [
      { text: "100", correct: false },
      { text: "80", correct: true },
      { text: "20", correct: false },
      { text: "The hero disappears", correct: false }
    ],
    feedbackCorrect: "You did it! 100 minus 20 equals 80. Objects let you keep all your hero's info in one tidy place!",
    feedbackWrong: "100 health minus 20 damage = 80. We changed just the 'health' field inside the hero object.",
    soundEffect: "victory",
    backgroundScene: "dungeon"
  }
];
