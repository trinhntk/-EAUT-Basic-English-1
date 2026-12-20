window.SPEAKING_DATA = window.SPEAKING_DATA || {};
window.SPEAKING_DATA[3] = [
  {
    title: "Card 3.1 – What's in the bag?",
    roleA: {
      name: 'Student A', aboutPerson: 'Peter',
      info: [['Owner','Peter'], ['Bag color','black'], ['In his bag','a laptop, a phone and some pens'], ['Pens','four'], ['Phone color','red']],
      asksAbout: 'Lily',
      exchanges: [
        { q: "What color is her bag?", a: "It's green." },
        { q: "What's in her bag?", a: "There's an umbrella, a book and a wallet in it." },
        { q: "What color is her umbrella?", a: "It's yellow." },
        { q: "How many keys does she have?", a: "She has two." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Lily',
      info: [['Owner','Lily'], ['Bag color','green'], ['In her bag','an umbrella, a book and a wallet'], ['Umbrella color','yellow'], ['Keys','two']],
      asksAbout: 'Peter',
      exchanges: [
        { q: "What color is his bag?", a: "It's black." },
        { q: "What's in his bag?", a: "There's a laptop, a phone and some pens in it." },
        { q: "How many pens does he have?", a: "He has four." },
        { q: "What color is his phone?", a: "It's red." }
      ]
    }
  },
  {
    title: 'Card 3.2 – My family',
    roleA: {
      name: 'Student A', aboutPerson: 'Daniel Kim',
      info: [['Name','Daniel Kim'], ['Sisters','two'], ["Sisters' names",'Mina and Sora'], ['Brothers','one'], ['Pet','a dog']],
      asksAbout: 'Laura Green',
      exchanges: [
        { q: "How many brothers does she have?", a: "She has three brothers." },
        { q: "Does she have any sisters?", a: "No, she doesn't have any sisters." },
        { q: "Does she have any children?", a: "Yes, she has two sons." },
        { q: "Does she have a pet?", a: "Yes, she has a cat." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Laura Green',
      info: [['Name','Laura Green'], ['Brothers','three'], ['Sisters','no'], ['Children','two sons'], ['Pet','a cat']],
      asksAbout: 'Daniel Kim',
      exchanges: [
        { q: "How many sisters does he have?", a: "He has two sisters." },
        { q: "What are his sisters' names?", a: "They're Mina and Sora." },
        { q: "Does he have any brothers?", a: "Yes, he has one brother." },
        { q: "Does he have a pet?", a: "Yes, he has a dog." }
      ]
    }
  },
  {
    title: 'Card 3.3 – Guess who',
    roleA: {
      name: 'Student A', aboutPerson: 'Jack Miller',
      info: [['Name','Jack Miller'], ['Age','30 years old'], ['Hair','short, black'], ['Eyes','brown'], ['Height','tall']],
      asksAbout: 'Sofia Rossi',
      exchanges: [
        { q: "How old is she?", a: "She's 25 years old." },
        { q: "What color is her hair?", a: "It's long and blond." },
        { q: "What color are her eyes?", a: "They're blue." },
        { q: "Does she have glasses?", a: "Yes, she does." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Sofia Rossi',
      info: [['Name','Sofia Rossi'], ['Age','25 years old'], ['Hair','long, blond'], ['Eyes','blue'], ['Glasses','yes']],
      asksAbout: 'Jack Miller',
      exchanges: [
        { q: "How old is he?", a: "He's 30 years old." },
        { q: "What color is his hair?", a: "It's short and black." },
        { q: "What color are his eyes?", a: "They're brown." },
        { q: "Is he tall?", a: "Yes, he is." }
      ]
    }
  }
];
