window.SPEAKING_DATA = window.SPEAKING_DATA || {};
window.SPEAKING_DATA[10] = [
  {
    title: "Card 10.1 – Who built it?",
    roleA: {
      name: "Student A", aboutPerson: "the Eiffel Tower",
      info: [["Landmark","the Eiffel Tower"], ["Built","1889"], ["Built by","Gustave Eiffel"], ["Location","Paris, France"], ["Material","iron"], ["Visitors","about 7 million people every year"]],
      asksAbout: "the Statue of Liberty",
      exchanges: [
        { q: "When was it built?", a: "It was built in 1886." },
        { q: "Who gave it to the USA?", a: "France gave it to the USA." },
        { q: "Where is it?", a: "It's in New York, USA." },
        { q: "What is it made of?", a: "It's made of copper." }
      ]
    },
    roleB: {
      name: "Student B", aboutPerson: "the Statue of Liberty",
      info: [["Landmark","the Statue of Liberty"], ["Built","1886"], ["Given by","France, to the USA"], ["Location","New York, USA"], ["Material","copper"], ["Visitors","about 4 million people every year"]],
      asksAbout: "the Eiffel Tower",
      exchanges: [
        { q: "When was it built?", a: "It was built in 1889." },
        { q: "Who built it?", a: "Gustave Eiffel built it." },
        { q: "Where is it?", a: "It's in Paris, France." },
        { q: "How many people visit it every year?", a: "About 7 million people visit it every year." }
      ]
    }
  },
  {
    title: "Card 10.2 – A life story",
    roleA: {
      name: "Student A", aboutPerson: "Rosa Parks",
      info: [["Name","Rosa Parks"], ["Born","1913"], ["Job","seamstress and civil rights activist"], ["Famous for","she didn't give up her bus seat in 1955"], ["Died","in 2005"]],
      asksAbout: "Nelson Mandela",
      exchanges: [
        { q: "When was he born?", a: "He was born in 1918." },
        { q: "What was his job?", a: "He was a lawyer and president." },
        { q: "What did he become in 1994?", a: "He became President of South Africa." },
        { q: "When did he die?", a: "He died in 2013." }
      ]
    },
    roleB: {
      name: "Student B", aboutPerson: "Nelson Mandela",
      info: [["Name","Nelson Mandela"], ["Born","1918"], ["Job","lawyer and president"], ["Famous for","he became President of South Africa in 1994"], ["Died","in 2013"]],
      asksAbout: "Rosa Parks",
      exchanges: [
        { q: "When was she born?", a: "She was born in 1913." },
        { q: "What was her job?", a: "She was a seamstress and civil rights activist." },
        { q: "What happened in 1955?", a: "She didn't give up her seat on a bus." },
        { q: "When did she die?", a: "She died in 2005." }
      ]
    }
  },
  {
    title: "Card 10.3 – Life events",
    roleA: {
      name: "Student A", aboutPerson: "Mr. Tran",
      info: [["Name","Mr. Tran"], ["Born","in 1950"], ["Got married","in 1975"], ["Children","two, born in 1976 and 1979"], ["Started a business","in 1985"], ["Retired","in 2015"]],
      asksAbout: "Mrs. Hoa",
      exchanges: [
        { q: "When was she born?", a: "She was born in 1955." },
        { q: "When did she graduate from university?", a: "She graduated from university in 1977." },
        { q: "When did she move house to Da Nang?", a: "She moved house to Da Nang in 1990." },
        { q: "When did she retire?", a: "She retired in 2016." }
      ]
    },
    roleB: {
      name: "Student B", aboutPerson: "Mrs. Hoa",
      info: [["Name","Mrs. Hoa"], ["Born","in 1955"], ["Graduated","from university in 1977"], ["Got married","in 1978"], ["Moved house","to Da Nang in 1990"], ["Retired","in 2016"]],
      asksAbout: "Mr. Tran",
      exchanges: [
        { q: "When was he born?", a: "He was born in 1950." },
        { q: "When did he start his business?", a: "He started his business in 1985." },
        { q: "How many children did he have?", a: "He had two children, born in 1976 and 1979." },
        { q: "When did he retire?", a: "He retired in 2015." }
      ]
    }
  }
];
