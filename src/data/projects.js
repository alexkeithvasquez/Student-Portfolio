// src/data/projects.js
export const projects = [
    {
      id: '1',
      title: 'WalangBrownout',
      description: 'An inventory management system built for a real appliance business case study, with ABC categorization at its core.',
      fullDescription: 'React + Tailwind CSS Inventory Control Center. I led the architecture and ABC categorization strategy — items are classified by consumption value to prioritize stock control. The Purchasing Dashboard is the most complete page so far, with stat cards, reorder alerts, a bar chart, and a donut chart for category breakdown. Built as part of a multi-page ADLC project with a full team.',
      image: '📦',
      tags: ['React', 'Tailwind CSS', 'Chart.js', 'ABC Analysis'],
      github: 'https://github.com/example/walangbrownout',
      demo: 'https://walangbrownout.demo.com'
    },
    {
      id: '2',
      title: 'Dungeon Breaker',
      description: 'A text-based RPG with turn-based combat, class hierarchies, and a full progression loop.',
      fullDescription: 'A Java OOP project built with the Code Crusader team. Features a Fighter/Mage/Monster class hierarchy, turn-based battle system, a town hub, an EXP/level-up system, and random encounters. I handled the programming while teammates covered documentation. Heavily inspired by the tactical combat and progression systems in Path of Exile.',
      image: '⚔️',
      tags: ['Java', 'OOP', 'Inheritance', 'Turn-Based Combat'],
      github: 'https://github.com/example/dungeon-breaker',
      demo: 'https://dungeon-breaker.demo.com'
    },
    {
      id: '3',
      title: 'Spell Book Management System',
      description: 'A Filipino-themed spell management app exploring affinities, ranks, and object-oriented design.',
      fullDescription: 'A multi-class C# console application built to practice OOP concepts — inheritance, access modifiers, and array-plus-count patterns. Spells are organized by elemental affinity (apoy, tubig, lupa, hangin) and caster rank, from bagito to beterano. Built as a CSP108 lab activity.',
      image: '🔮',
      tags: ['C#', 'OOP', 'Console App', '.NET'],
      github: 'https://github.com/example/spell-book',
      demo: 'https://spell-book.demo.com'
    },
    {
      id: '4',
      title: 'TaskTrackr',
      description: 'A PHP task management app with priority tagging, built and shipped under real Git constraints.',
      fullDescription: 'Collaborative PHP task manager where I owned Priority Tagging as Developer A. Implemented priority badge features and worked through Git authentication issues on a restricted school computer — a good lesson in shipping code under real infrastructure limits, not just ideal conditions.',
      image: '✅',
      tags: ['PHP', 'MySQL', 'Git', 'Docker'],
      github: 'https://github.com/example/tasktrackr',
      demo: 'https://tasktrackr.demo.com'
    },
    {
      id: '5',
      title: 'REMNANT PROTOCOL',
      description: 'A sci-fi RPG concept exploring game systems design outside of pure code.',
      fullDescription: 'A game concept and systems design paper built for CSP108 and CSEG1, covering narrative structure, level design, and core mechanics for a sci-fi RPG. Drew on design analysis from Warframe, Cyberpunk 2077, and Fallout 76 to inform its systems. Less about shipping code, more about proving I can design a coherent game loop on paper first.',
      image: '🛰️',
      tags: ['Game Design', 'MDA Framework', 'Systems Design'],
      github: 'https://github.com/example/remnant-protocol',
      demo: 'https://remnant-protocol.demo.com'
    },
    {
      id: '6',
      title: 'Gacha Web Game',
      description: 'A gacha-style pull mechanic built from scratch in PHP to understand probability-driven game loops.',
      fullDescription: 'A Docker-based PHP web game recreating the gacha pull system found in games like Warframe and Path of Exile. Focused on weighted randomization, rarity tiers, and a simple front-end to visualize pulls — a hands-on way to understand the mechanics behind loot systems I already enjoy as a player.',
      image: '🎰',
      tags: ['PHP', 'Docker', 'MySQL', 'Probability Systems'],
      github: 'https://github.com/example/gacha-game',
      demo: 'https://gacha-game.demo.com'
    },
    {
      id: '7',
      title: 'Ink & Ember',
      description: 'My personal portfolio site — the one this project list lives on — built with an RPG-inspired visual identity.',
      fullDescription: 'A React portfolio built around an "Ink & Ember" color scheme: dark ink backgrounds, ember-orange accents, and inventory-style project cards with a rarity glow tied to tech stack complexity. Every project listed is real, pulled straight from coursework and side projects rather than filler content. Built to look and feel like something out of the games that shaped how I think about design.',
      image: '🖋️',
      tags: ['React', 'Tailwind CSS', 'UI Design', 'Vite'],
      github: 'https://github.com/example/ink-and-ember',
      demo: 'https://ink-and-ember.demo.com'
    },
    {
      id: '8',
      title: 'Mini Compiler',
      description: 'A lexical analyzer that tokenizes source code — my first real step into how programming languages actually work.',
      fullDescription: 'A C# lexical analyzer built for CSP108 (Programming Languages). Scans raw source code and breaks it down into tokens — identifiers, keywords, operators, literals — as the first stage of a compiler pipeline. Less about building something flashy, more about understanding what happens before code even starts running.',
      image: '🧩',
      tags: ['C#', 'Compiler Design', 'Lexical Analysis', 'Tokenization'],
      github: 'https://github.com/example/mini-compiler',
      demo: 'https://mini-compiler.demo.com'
    },
    {
      id: '9',
      title: 'Library Book Management System',
      description: 'A library catalog system built on a hand-rolled doubly linked list, no built-in collections allowed.',
      fullDescription: 'A Java application for CCS107 (Data Structures & Algorithms) that manages a library\'s book catalog using a doubly linked list I implemented from scratch. Supports adding, searching, and removing books, with careful handling of pointer logic and node deletion edge cases — the kind of low-level detail that\'s easy to skip with a built-in ArrayList but worth understanding properly.',
      image: '📚',
      tags: ['Java', 'Data Structures', 'Doubly Linked List', 'Algorithms'],
      github: 'https://github.com/example/library-management',
      demo: 'https://library-management.demo.com'
    }
  ];