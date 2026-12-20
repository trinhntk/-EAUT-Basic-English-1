window.SPEAKING_DATA = window.SPEAKING_DATA || {};
window.SPEAKING_DATA[9] = [
  {
    title: 'Card 9.1 – Famous faces',
    roleA: {
      name: 'Student A', aboutPerson: 'Marie Curie',
      info: [['Name','Marie Curie'], ['Born','1867'], ['Place of birth','Warsaw, Poland'], ['Job','scientist'], ['Husband','Pierre Curie']],
      asksAbout: 'Charlie Chaplin',
      exchanges: [
        { q: "When was he born?", a: "He was born in 1889." },
        { q: "Where was he born?", a: "He was born in London, England." },
        { q: "What was his job?", a: "He was an actor and film director." },
        { q: "Was he famous in America?", a: "Yes, he was very famous." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Charlie Chaplin',
      info: [['Name','Charlie Chaplin'], ['Born','1889'], ['Place of birth','London, England'], ['Job','actor and film director'], ['Famous in America','yes, very famous']],
      asksAbout: 'Marie Curie',
      exchanges: [
        { q: "When was she born?", a: "She was born in 1867." },
        { q: "Where was she born?", a: "She was born in Warsaw, Poland." },
        { q: "What was her job?", a: "She was a scientist." },
        { q: "Who was her husband?", a: "Her husband was Pierre Curie." }
      ]
    }
  },
  {
    title: 'Card 9.2 – Voices from the past',
    roleA: {
      name: 'Student A', aboutPerson: 'Amelia Earhart',
      info: [['Name','Amelia Earhart'], ['Job','pilot'], ['1921','started flying lessons'], ['1932','crossed the Atlantic Ocean alone'], ['1937','disappeared over the Pacific Ocean']],
      asksAbout: 'Thomas Edison',
      exchanges: [
        { q: "What was his job?", a: "He was an inventor." },
        { q: "Where did he live?", a: "He lived in the USA." },
        { q: "What did he invent in 1879?", a: "He invented a new light bulb." },
        { q: "When did he die?", a: "He died in 1931." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Thomas Edison',
      info: [['Name','Thomas Edison'], ['Job','inventor'], ['Lived in','the USA'], ['1879','invented a new light bulb'], ['Died','in 1931']],
      asksAbout: 'Amelia Earhart',
      exchanges: [
        { q: "What was her job?", a: "She was a pilot." },
        { q: "When did she start flying lessons?", a: "She started flying lessons in 1921." },
        { q: "What did she do in 1932?", a: "She crossed the Atlantic Ocean alone." },
        { q: "What happened in 1937?", a: "She disappeared over the Pacific Ocean." }
      ]
    }
  },
  {
    title: 'Card 9.3 – Can you recommend a place?',
    roleA: {
      name: 'Student A', aboutPerson: "Kate's dinner",
      info: [['Name','Kate'], ['Last Saturday','at Luna Restaurant'], ['Ordered','fish and salad'], ['Food','delicious, but a bit expensive'], ['Recommendation','the chocolate cake']],
      asksAbout: "Tom's dinner",
      exchanges: [
        { q: "Where was he last Sunday?", a: "He was at Golden Dragon, a Chinese restaurant." },
        { q: "What did he order?", a: "He ordered noodles and soup." },
        { q: "How were the waiters?", a: "They were friendly and fast." },
        { q: "What does he recommend?", a: "He recommends the dumplings." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: "Tom's dinner",
      info: [['Name','Tom'], ['Last Sunday','at Golden Dragon, a Chinese restaurant'], ['Ordered','noodles and soup'], ['Waiters','friendly and fast'], ['Recommendation','the dumplings']],
      asksAbout: "Kate's dinner",
      exchanges: [
        { q: "Where was she last Saturday?", a: "She was at Luna Restaurant." },
        { q: "What did she order?", a: "She ordered fish and salad." },
        { q: "How was the food?", a: "It was delicious, but a bit expensive." },
        { q: "What does she recommend?", a: "She recommends the chocolate cake." }
      ]
    }
  }
];
