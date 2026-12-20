window.SPEAKING_DATA = window.SPEAKING_DATA || {};
window.SPEAKING_DATA[5] = [
  {
    title: 'Card 5.1 – Free time',
    roleA: {
      name: 'Student A', aboutPerson: 'Paul Turner',
      info: [['Name','Paul Turner'], ['Free time','play the guitar'], ['Sport','tennis'], ['Tennis day','Saturday'], ['Like reading','no']],
      asksAbout: 'Nina Patel',
      exchanges: [
        { q: "What does she do in her free time?", a: "She paints pictures." },
        { q: "What sport does she do?", a: "She does swimming." },
        { q: "When does she go swimming?", a: "She goes swimming on Monday and Wednesday." },
        { q: "Does she like video games?", a: "Yes, she does." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Nina Patel',
      info: [['Name','Nina Patel'], ['Free time','paint pictures'], ['Sport','swimming'], ['Swimming days','Monday and Wednesday'], ['Like video games','yes']],
      asksAbout: 'Paul Turner',
      exchanges: [
        { q: "What does he do in his free time?", a: "He plays the guitar." },
        { q: "What sport does he play?", a: "He plays tennis." },
        { q: "When does he play tennis?", a: "He plays tennis on Saturday." },
        { q: "Does he like reading?", a: "No, he doesn't." }
      ]
    }
  },
  {
    title: 'Card 5.2 – Food and meals',
    roleA: {
      name: 'Student A', aboutPerson: 'David Lee',
      info: [['Name','David Lee'], ['Breakfast','rice and soup'], ['Lunch','at 12:30'], ['Fast food','never'], ['Coffee','always in the morning']],
      asksAbout: 'Grace Taylor',
      exchanges: [
        { q: "What does she have for breakfast?", a: "She has toast and eggs." },
        { q: "Where does she have lunch?", a: "She has lunch at her desk." },
        { q: "How often does she eat fish?", a: "She sometimes eats fish." },
        { q: "What time does she have dinner?", a: "She has dinner at 7:30 p.m." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Grace Taylor',
      info: [['Name','Grace Taylor'], ['Breakfast','toast and eggs'], ['Lunch','at her desk'], ['Fish','sometimes'], ['Dinner','at 7:30 p.m.']],
      asksAbout: 'David Lee',
      exchanges: [
        { q: "What does he have for breakfast?", a: "He has rice and soup." },
        { q: "What time does he have lunch?", a: "He has lunch at 12:30." },
        { q: "How often does he eat fast food?", a: "He never eats fast food." },
        { q: "When does he drink coffee?", a: "He always drinks coffee in the morning." }
      ]
    }
  },
  {
    title: 'Card 5.3 – Train and bus information',
    roleA: {
      name: 'Student A', aboutPerson: 'the train to Manchester',
      info: [['Trip','Train to Manchester'], ['Leaves','9:15 a.m.'], ['Ticket price','£24'], ['Platform','3'], ['Arrives','11:40 a.m.']],
      asksAbout: 'the bus to Oxford',
      exchanges: [
        { q: "What time does it leave?", a: "It leaves at 10:30 a.m." },
        { q: "How much is the ticket?", a: "It's £12." },
        { q: "Which bus stop does it leave from?", a: "It leaves from bus stop B." },
        { q: "What time does it arrive?", a: "It arrives at 12:00 p.m." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'the bus to Oxford',
      info: [['Trip','Bus to Oxford'], ['Leaves','10:30 a.m.'], ['Ticket price','£12'], ['Bus stop','B'], ['Arrives','12:00 p.m.']],
      asksAbout: 'the train to Manchester',
      exchanges: [
        { q: "What time does it leave?", a: "It leaves at 9:15 a.m." },
        { q: "How much is the ticket?", a: "It's £24." },
        { q: "Which platform does it leave from?", a: "It leaves from platform 3." },
        { q: "What time does it arrive?", a: "It arrives at 11:40 a.m." }
      ]
    }
  }
];
