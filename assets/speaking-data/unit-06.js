window.SPEAKING_DATA = window.SPEAKING_DATA || {};
window.SPEAKING_DATA[6] = [
  {
    title: 'Card 6.1 – Around town',
    roleA: {
      name: 'Student A', aboutPerson: 'Riverton',
      info: [['Town','Riverton'], ['Park','yes, a big park'], ['Cafés','two'], ['Bank','no'], ['Museums','no']],
      asksAbout: 'Greenhill',
      exchanges: [
        { q: "Is there a hospital?", a: "Yes, there is. There's one." },
        { q: "Are there any restaurants?", a: "Yes, there are. There are a lot." },
        { q: "Where's the train station?", a: "It's near the river." },
        { q: "Is there a shopping mall?", a: "No, there isn't." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'Greenhill',
      info: [['City','Greenhill'], ['Hospital','yes, one'], ['Restaurants','yes, a lot'], ['Train station','near the river'], ['Shopping mall','no']],
      asksAbout: 'Riverton',
      exchanges: [
        { q: "Is there a park?", a: "Yes, there is. It's a big park." },
        { q: "How many cafés are there?", a: "There are two." },
        { q: "Is there a bank?", a: "No, there isn't." },
        { q: "Are there any museums?", a: "No, there aren't any." }
      ]
    }
  },
  {
    title: 'Card 6.2 – A place to rent',
    roleA: {
      name: 'Student A', aboutPerson: 'the apartment on River Road',
      info: [['Home','apartment on River Road'], ['Bedrooms','two'], ['Garden','no, but there is a balcony'], ['Living room','a sofa and a TV'], ['Rent','$500 a month']],
      asksAbout: 'the house on Oak Street',
      exchanges: [
        { q: "How many bedrooms are there?", a: "There are three." },
        { q: "How many bathrooms are there?", a: "There is one." },
        { q: "Is there a dishwasher in the kitchen?", a: "No, there isn't. But there is a fridge." },
        { q: "How much is the rent?", a: "It's $750 a month." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'the house on Oak Street',
      info: [['Home','house on Oak Street'], ['Bedrooms','three'], ['Bathrooms','one'], ['Kitchen','a fridge, no dishwasher'], ['Rent','$750 a month']],
      asksAbout: 'the apartment on River Road',
      exchanges: [
        { q: "How many bedrooms are there?", a: "There are two." },
        { q: "Is there a garden?", a: "No, there isn't. But there is a balcony." },
        { q: "What's in the living room?", a: "There's a sofa and a TV." },
        { q: "How much is the rent?", a: "It's $500 a month." }
      ]
    }
  },
  {
    title: 'Card 6.3 – Left or right?',
    roleA: {
      name: 'Student A', aboutPerson: 'places near Sunny Hotel',
      info: [['Train station',"go straight on, turn left; it's on the right"], ['Bank','next to the hotel'], ['Pharmacy','opposite the park'], ['Café','yes, between the cinema and the bookshop']],
      asksAbout: 'places near City Museum',
      exchanges: [
        { q: "Where's the bus stop?", a: "It's in front of the museum." },
        { q: "How do I get to the post office?", a: "Go straight on, then turn right. It's on the left." },
        { q: "Where's the supermarket?", a: "It's next to the bank." },
        { q: "Is there a restaurant near here?", a: "Yes, there is. It's opposite the post office." }
      ]
    },
    roleB: {
      name: 'Student B', aboutPerson: 'places near City Museum',
      info: [['Bus stop','in front of the museum'], ['Post office',"go straight on, turn right; it's on the left"], ['Supermarket','next to the bank'], ['Restaurant','yes, opposite the post office']],
      asksAbout: 'places near Sunny Hotel',
      exchanges: [
        { q: "How do I get to the train station?", a: "Go straight on, then turn left. It's on the right." },
        { q: "Where's the bank?", a: "It's next to the hotel." },
        { q: "Where's the pharmacy?", a: "It's opposite the park." },
        { q: "Is there a café near here?", a: "Yes, there is. It's between the cinema and the bookshop." }
      ]
    }
  }
];
