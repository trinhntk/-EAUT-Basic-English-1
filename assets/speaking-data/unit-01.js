window.SPEAKING_DATA = window.SPEAKING_DATA || {};
window.SPEAKING_DATA[1] = [
  {
    title: 'Card 1.1 – Where are you from?',
    roleA: {
      name: 'Student A', aboutPerson: 'Ana Silva',
      info: [['Name','Ana Silva'], ['Country','Brazil'], ['City','Rio de Janeiro'], ['Job','doctor'], ['Phone number','093 518 4627']],
      asksAbout: 'Kenji Sato',
      exchanges: [
        { q: "Where's Kenji from?", a: "He's from Japan." },
        { q: "What's his job?", a: "He's an engineer." },
        { q: "How do you spell his surname?", a: "S-A-T-O." },
        { q: "What's his phone number?", a: "It's 081 726 304." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Kenji Sato',
      info: [['Name','Kenji Sato'], ['Country','Japan'], ['Job','engineer'], ["Surname spelling",'S-A-T-O'], ['Phone number','081 726 304']],
      asksAbout: 'Ana Silva',
      exchanges: [
        { q: "Where's Ana from?", a: "She's from Brazil." },
        { q: "Which city is she from?", a: "She's from Rio de Janeiro." },
        { q: "What's her job?", a: "She's a doctor." },
        { q: "What's her phone number?", a: "It's 093 518 4627." }
      ]
    }
  },
  {
    title: 'Card 1.2 – How are you?',
    roleA: {
      name: 'Student A', aboutPerson: 'Lucas Moreau',
      info: [['Name','Lucas Moreau'], ['Country','France'], ['Job','chef'], ['Today','happy'], ['Phone number','076 239 15']],
      asksAbout: 'Mei Chen',
      exchanges: [
        { q: "Where's Mei from?", a: "She's from China." },
        { q: "What's her job?", a: "She's a student." },
        { q: "How is she today?", a: "She's tired." },
        { q: "How do you spell her surname?", a: "C-H-E-N." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Mei Chen',
      info: [['Name','Mei Chen'], ['Country','China'], ['Job','student'], ['Today','tired'], ['Surname spelling','C-H-E-N']],
      asksAbout: 'Lucas Moreau',
      exchanges: [
        { q: "Where's Lucas from?", a: "He's from France." },
        { q: "What's his job?", a: "He's a chef." },
        { q: "How is he today?", a: "He's happy." },
        { q: "What's his phone number?", a: "It's 076 239 15." }
      ]
    }
  },
  {
    title: 'Card 1.3 – Is he a doctor?',
    roleA: {
      name: 'Student A', aboutPerson: 'Carlos Ruiz',
      info: [['Name','Carlos Ruiz'], ['Country','Mexico'], ['Job','taxi driver'], ['Surname spelling','R-U-I-Z'], ['Phone number','052 847 1963']],
      asksAbout: 'Emma Wilson',
      exchanges: [
        { q: "Is she from Australia?", a: "No, she isn't. She's from the UK." },
        { q: "What's her job?", a: "She's an actor." },
        { q: "How do you spell her surname?", a: "W-I-L-S-O-N." },
        { q: "What's her phone number?", a: "It's 044 207 5813." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Emma Wilson',
      info: [['Name','Emma Wilson'], ['Country','the UK'], ['Job','actor'], ['Surname spelling','W-I-L-S-O-N'], ['Phone number','044 207 5813']],
      asksAbout: 'Carlos Ruiz',
      exchanges: [
        { q: "Where's Carlos from?", a: "He's from Mexico." },
        { q: "Is he a doctor?", a: "No, he isn't. He's a taxi driver." },
        { q: "How do you spell his surname?", a: "R-U-I-Z." },
        { q: "What's his phone number?", a: "It's 052 847 1963." }
      ]
    }
  }
];
