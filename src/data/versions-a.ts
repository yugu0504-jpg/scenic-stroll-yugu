// Child and teen reading versions + quick-check questions for pins 1–13.
// AI-written (Claude, 12 Dec 2026) from each pin's expert summary, using only facts in that summary.
// Status: draft for review — not yet checked by a reviewer.
import type { PinVersions } from './types';

export const VERSIONS_A: Record<number, PinVersions> = {
  1: {
    child:
      'This group of old buildings was once where Hong Kong kept law and order. Police worked here, judges decided cases in a court, and prisoners were locked up in a prison. The buildings were built a long time ago, from the 1800s to the early 1900s. When the police and prison moved out, people disagreed about what to do with the land. In the end the old buildings were fixed up, two new ones were added, and it opened as Tai Kwun in 2018.',
    teen:
      'For more than a hundred years, this walled compound was the centre of law and order in Hong Kong. It had three parts: the Central Police Station, a court called the Central Magistracy, and Victoria Prison. It was built step by step from the mid-1800s to the early 1900s, and it is the only group of buildings from that time left in the city centre. It became a protected monument in 1995.\n\nAfter the police station and prison closed in the 2000s, there was a debate from 2003 to 2008. Some people saw the valuable land as a way to make money; others wanted it kept for history, culture and the community. The government and the Hong Kong Jockey Club restored 15 historic buildings and added an art gallery and an auditorium. Tai Kwun opened in stages from May 2018.',
    childQuestions: [
      { prompt: 'What was this place used for in the past?', options: ['A school and a library', 'A police station, a court and a prison', 'A market for fish'], answer: 1, why: 'Police worked here, judges heard cases in the court, and prisoners were kept in the prison.' },
    ],
    questions: [
      { prompt: 'Which three parts made up the compound?', options: ['A police station, a court and a prison', 'A church, a school and a hospital', 'A bank, a market and a pier'], answer: 0, why: 'The compound had the Central Police Station, the Central Magistracy (a court) and Victoria Prison.' },
      { prompt: 'What did the 2003–2008 debate weigh up?', options: ['Whether to build a new MTR station', 'Making money from the land versus keeping it for history and the community', 'Which language the signs should use'], answer: 1, why: 'One side saw the land as a way to make money; the other wanted it kept for history, culture and the community.' },
    ],
  },
  2: {
    child:
      'Central is built on a steep hill. In 1993 the government opened a long chain of covered moving stairs and moving walkways, so people could walk up and down the hill more easily instead of taking cars. It is about 800 metres long. There is only room for one direction at a time: it goes down in the morning, from 6 to 10 am, and up for the rest of the day until midnight.',
    teen:
      'In October 1993 the government opened a chain of covered escalators and moving walkways linking Queen\'s Road Central with Conduit Road in Mid-Levels. The aim was to get people walking and reduce car trips up and down the hill. It is about 800 metres long, crosses 13 streets and climbs about 135 metres, using 16 escalators and 3 moving walkways.\n\nThere was no room for two lines, so it runs one way at a time: downhill from 6 to 10 am for people going to work, and uphill from 10 am to midnight. About 99,000 trips a day were reported in late 2024. The escalator also changed the streets around it: old shops and upper floors came back into use, and the area now called SoHo grew into a busy dining district.',
    childQuestions: [
      { prompt: 'Why does the escalator go only one way at a time?', options: ['There is no room for two lines', 'It is broken half the day', 'It saves the batteries'], answer: 0, why: 'The street is narrow, so there is only room for one line, and it changes direction during the day.' },
    ],
    questions: [
      { prompt: 'Which way does the escalator run between 6 and 10 am?', options: ['Uphill', 'Downhill', 'It is closed'], answer: 1, why: 'It runs downhill in the morning for people going to work, then uphill from 10 am to midnight.' },
      { prompt: 'What was one aim of building the escalator?', options: ['To get more people walking and reduce car trips', 'To carry goods to the harbour', 'To replace the trams'], answer: 0, why: 'It was meant to encourage walking and reduce vehicle trips between Central and Mid-Levels.' },
    ],
  },
  3: {
    child:
      'When a busy road has tall buildings on both sides, it is called a "street canyon". The air cannot blow away easily, so smoke from buses and lorries stays near the ground, where people walk. Scientists measured the air on three roads in Central. The dirtiest air was not on the road with the most cars, but on Des Voeux Road Central, which has tall buildings and many diesel buses.',
    teen:
      'A busy road between rows of tall buildings forms a "street canyon": air cannot flow out easily, so exhaust builds up near the ground, where people walk and breathe. In 2013, scientists measured pollution on three parallel roads in Central. Connaught Road Central, wide and open to the harbour, carried about ten times more vehicles than Des Voeux Road Central. Yet the dirtiest air was on Des Voeux Road Central, a four-lane street walled in by towers, where diesel buses made up about 36–43% of traffic.\n\nThe lesson: what kind of vehicle passes, and how easily the air can escape, matter more than how many cars pass. On the pavement, the number of ultrafine particles was as high as on the road or slightly higher. These particles are small enough to go deep into the lungs, so targeting the dirtiest vehicles may work better than cutting all traffic.',
    childQuestions: [
      { prompt: 'What is a "street canyon"?', options: ['A busy road with tall buildings on both sides', 'A river under the road', 'A road with no cars'], answer: 0, why: 'Tall buildings on both sides of a busy road trap the air, like the walls of a canyon.' },
    ],
    questions: [
      { prompt: 'Which road had the dirtiest air in the 2013 study?', options: ['Connaught Road Central, which had the most vehicles', 'Des Voeux Road Central, walled in by towers', 'Queen\'s Road Central'], answer: 1, why: 'Des Voeux Road Central had the worst air even though Connaught Road Central carried about ten times more vehicles.' },
      { prompt: 'What mattered more than the number of cars?', options: ['The colour of the cars', 'The kind of vehicle and how easily the air can escape', 'The time of year only'], answer: 1, why: 'Diesel vehicles and the trapped air of the canyon mattered more than total traffic.' },
    ],
  },
  4: {
    child:
      'The sea once came up to this spot, and two piers stood here: the Star Ferry Pier and Queen\'s Pier. When the shore was moved further out, the government took the piers down in 2006 and 2007. Many people, many of them young, did not want the piers removed. They felt the piers were part of the city\'s shared memories.',
    teen:
      'The sea once reached this spot, where the Central Star Ferry Pier and Queen\'s Pier stood until a reclamation project moved the shoreline further out. The government removed the Star Ferry Pier in 2006 and Queen\'s Pier in 2007, and many people, many of them young, protested with petitions, sit-ins and hunger strikes, calling for people to have a say in city planning.\n\nThis was a turning point. In the 1970s, a campaign to save the old railway station in Tsim Sha Tsui won little public support, and only its clock tower survived. Thirty years later, the pier campaign drew far more people. Newspapers collected residents\' memories of the pier. The story shows how ordinary places can become part of a city\'s shared memory.',
    childQuestions: [
      { prompt: 'What used to stand at this spot?', options: ['Two piers by the sea', 'A football stadium', 'A big shopping mall'], answer: 0, why: 'The Star Ferry Pier and Queen\'s Pier stood here when the sea came up to this spot.' },
    ],
    questions: [
      { prompt: 'Why were the piers removed?', options: ['A reclamation project moved the shoreline further out', 'They were damaged in a typhoon', 'The ferries stopped running'], answer: 0, why: 'Reclamation moved the shore out, and the piers were taken down in 2006 and 2007.' },
      { prompt: 'How was the pier campaign different from the 1970s railway station campaign?', options: ['It drew far more people', 'It had no supporters', 'It happened in Kowloon'], answer: 0, why: 'The 1970s campaign won little support; thirty years later the pier campaign drew far more people.' },
    ],
  },
  5: {
    child:
      'This is one of Hong Kong\'s last open-air street markets. Stalls on the slope sell fruit, vegetables, meat and dried seafood. People have sold things here since 1841! Long ago the sea was much closer, so fish was the main thing sold. In 1975, Queen Elizabeth II stopped here to chat with the stall owners.',
    teen:
      'Graham Street Market is one of Hong Kong\'s last open-air wet markets, with stalls selling fresh fruit, vegetables, meat and dried seafood on a slope between office towers. Street sellers have traded here since 1841, when the area was called the "Middle Bazaar" and was one of the first places where Chinese residents settled. The old seashore was close by, so fresh fish was the main trade; later land reclamation pushed the sea several hundred metres north.\n\nIn May 1975, Queen Elizabeth II made an unscheduled stop here to chat with stallholders. In 2007 the Urban Renewal Authority launched a redevelopment scheme that it says keeps the area\'s character and moves traders in stages. Community groups protested, and many long-time vendor families have since left.',
    childQuestions: [
      { prompt: 'Since when have people sold things on this street?', options: ['Since 1841', 'Since 2007', 'Since last year'], answer: 0, why: 'Street sellers have traded here since 1841.' },
    ],
    questions: [
      { prompt: 'Why was fresh fish the main trade at first?', options: ['The old seashore was close by', 'Fish was the only food allowed', 'A fish farm was on the hill'], answer: 0, why: 'The market began near Queen\'s Road, close to the old seashore.' },
      { prompt: 'What happened to many long-time vendor families after the redevelopment scheme began?', options: ['Many have since left', 'They all opened new shops in the same place', 'They moved to Tai Kwun'], answer: 0, why: 'Community groups protested, and many long-time vendor families have since left.' },
    ],
  },
  6: {
    child:
      'Many women from the Philippines and Indonesia work in Hong Kong homes as domestic helpers. They usually have one day off a week, on Sunday. On Sundays, many Filipino helpers meet their friends here in Central. They sit on cardboard, share food, play music and dance. People call it "Little Manila".',
    teen:
      'Hong Kong has hundreds of thousands of foreign domestic workers, mostly women from the Philippines and Indonesia, who live and work in their employers\' homes. Most get one day off a week, usually Sunday. On that day many Filipino workers meet friends in Central, and part of Chater Road is closed to cars. The area fills with picnics, music, dancing and church groups, a gathering people call "Little Manila".\n\nEarly each Sunday, workers lay flattened cardboard boxes on the ground and on footbridges to make small "home bases", and take off their shoes at the edge, just as they would at home. Many workers have little private space in their employers\' homes, so these gatherings can be seen as a quiet way of claiming space and dignity for one day.',
    childQuestions: [
      { prompt: 'On which day do many helpers meet their friends here?', options: ['Sunday', 'Wednesday', 'Only on holidays in summer'], answer: 0, why: 'Most helpers have one day off a week, usually Sunday.' },
    ],
    questions: [
      { prompt: 'Why do workers lay cardboard on the ground?', options: ['To make small "home bases" for the day', 'To sell the cardboard', 'To clean the square'], answer: 0, why: 'The cardboard makes small "home bases", and people take off their shoes at the edge as at home.' },
      { prompt: 'Why can these gatherings be seen as claiming space and dignity?', options: ['Many workers have little private space in their employers\' homes', 'The square belongs to the workers', 'They are paid to gather there'], answer: 0, why: 'With little private space at work, the Sunday gathering gives workers a space of their own for one day.' },
    ],
  },
  7: {
    child:
      'St John\'s Cathedral was finished in 1849. It is the oldest Christian church building still standing in Hong Kong. It has pointed arches and coloured glass windows. One window shows Chinese fishing boats next to Western ships. Here is a fun fact: almost all land in Hong Kong is rented from the government, but this church\'s land is owned forever.',
    teen:
      'Completed in 1849, St John\'s is the oldest Christian church building still standing in Hong Kong and the main Anglican church here. Its Gothic style, with pointed arches, ribbed ceilings, tall narrow windows and stained glass, is simpler than European Gothic because of the building methods and materials of the time. A window in the north transept shows Chinese junks and fishermen next to Western ships and sailors.\n\nThe church was hit by bombs in the Second World War, though not badly, and was used as a Japanese social club during the occupation. It became a protected monument in 1996. In Hong Kong, land is normally leased from the government for a fixed number of years, but the cathedral\'s site is the only plot in the city held forever, as freehold.',
    childQuestions: [
      { prompt: 'What is special about the land under this church?', options: ['It is owned forever, not rented', 'It floats on the sea', 'It used to be a farm'], answer: 0, why: 'Hong Kong land is usually rented from the government, but this church\'s land is held forever.' },
    ],
    questions: [
      { prompt: 'Why is the cathedral\'s Gothic style simpler than in Europe?', options: ['Because of the building methods and materials of the time', 'Because the architect did not like decoration', 'Because it was built in a hurry after the war'], answer: 0, why: 'The building methods and materials available in the 1840s made the style simpler.' },
      { prompt: 'What does the north transept window show?', options: ['Chinese junks and fishermen next to Western ships and sailors', 'A map of Hong Kong Island', 'The Governor of Hong Kong'], answer: 0, why: 'The window shows East and West side by side: Chinese junks and fishermen with Western ships and sailors.' },
    ],
  },
  8: {
    child:
      'When the British arrived in the 1840s, Queen\'s Road was right next to the sea. Later, people filled in the sea with earth and rock to make new land. This is called reclamation. So when you walk from here down to the harbour today, you are walking on land that used to be sea!',
    teen:
      'When the British arrived in the 1840s, Queen\'s Road ran along the edge of the sea. Much of the land to the north was made by filling in the sea, a process called reclamation. By the mid-1800s the shore had been pushed out to roughly today\'s Des Voeux Road Central, where the trams run. Bigger plans were delayed for decades because waterfront merchants feared losing their piers, the military objected and money was short. A large "Praya" reclamation was finally built in stages from 1889 to 1903.\n\nWalking from Queen\'s Road to the harbour today, you walk on reclaimed land, some of it more than 150 years old. Reclamation between 1967 and 2000 alone created about 60 km² of land, more than 20% of Hong Kong\'s built-up area.',
    childQuestions: [
      { prompt: 'What is "reclamation"?', options: ['Filling in the sea to make new land', 'Planting trees on a hill', 'Building a tunnel'], answer: 0, why: 'Reclamation means filling in the sea with earth and rock to make new land.' },
    ],
    questions: [
      { prompt: 'Where did the sea reach in the 1840s?', options: ['Queen\'s Road', 'The Peak', 'Today\'s Central Pier 7'], answer: 0, why: 'When the British arrived, Queen\'s Road ran along the edge of the sea.' },
      { prompt: 'Why were bigger reclamation plans delayed for decades?', options: ['Merchants feared losing piers, the military objected and money was short', 'There was no rock to use', 'A typhoon destroyed the plans'], answer: 0, why: 'Waterfront merchants, the military and a lack of money all held the plans up until the Praya reclamation of 1889–1903.' },
    ],
  },
  9: {
    child:
      'At the top of Duddell Street are wide stone steps with four old street lamps. They are the only gas street lamps still working in Hong Kong! In 2018 a big typhoon knocked a tree onto the steps and broke three lamps. Workers collected the broken pieces, used 3D models to fit them back, and lit the lamps again in 2019.',
    teen:
      'At the top of this short street is a wide flight of granite steps with four old street lamps. Old maps show the steps were here between 1875 and 1889. The two-light "Rochester" lamps were made in Britain and put up in the early 1900s. Once lit by hand, they now switch on automatically, and since 1967 they have been the only working gas street lamps left in Hong Kong. They became a protected monument in 1979.\n\nIn September 2018, Super Typhoon Mangkhut blew a large tree onto the steps, smashing about 42 balusters and knocking down three lamps. Heritage staff had made a 3D laser scan of the steps earlier that year. They collected more than 200 broken pieces, used 3D-printed models to work out where each belonged, and relit the lamps on 23 December 2019. New balusters are marked "2019".',
    childQuestions: [
      { prompt: 'What is special about the lamps on these steps?', options: ['They are the only gas street lamps still working in Hong Kong', 'They are the tallest lamps in the world', 'They are made of gold'], answer: 0, why: 'Since 1967 these four lamps have been the only working gas street lamps left in Hong Kong.' },
    ],
    questions: [
      { prompt: 'What helped staff put the broken pieces back in the right places?', options: ['A 3D laser scan made earlier that year', 'Old paintings of the steps', 'Guessing from photos posted online'], answer: 0, why: 'The 3D laser scan and 3D-printed models showed where each of the 200+ pieces belonged.' },
      { prompt: 'How can visitors tell new balusters from old ones?', options: ['The new ones are marked "2019"', 'The new ones are painted red', 'There are no new ones'], answer: 0, why: 'New balusters are marked "2019" so old and new can be told apart.' },
    ],
  },
  10: {
    child:
      'Hong Kong City Hall opened in 1962. It was Hong Kong\'s first big building for culture that was open to everyone, with places for concerts and events. Between its two main buildings is a Memorial Garden. It remembers the soldiers and people who died defending Hong Kong in the Second World War.',
    teen:
      'City Hall was opened in 1962 by Governor Robert Black. It was Hong Kong\'s first multi-purpose cultural complex open to all citizens. It has three parts joined by a covered walkway: the Low Block, the High Block and a Memorial Garden between them. The garden and its shrine honour the soldiers and residents who died defending Hong Kong in the Second World War. Its plain modern design set a trend in Hong Kong architecture, and it became a protected monument in 2022.\n\nCity Hall is best seen as one "cultural landscape": the buildings, the garden and the nearby waterfront were created together as part of post-war planning for the Central harbourfront, and it has long been a social space and landmark for local people.',
    childQuestions: [
      { prompt: 'Who does the Memorial Garden remember?', options: ['People who died defending Hong Kong in the Second World War', 'Famous singers', 'The people who built the MTR'], answer: 0, why: 'The garden honours soldiers and residents who died defending Hong Kong in the Second World War.' },
    ],
    questions: [
      { prompt: 'What was new about City Hall when it opened in 1962?', options: ['It was the first multi-purpose cultural complex open to all citizens', 'It was the tallest building in Asia', 'It was the first building with lifts'], answer: 0, why: 'City Hall was Hong Kong\'s first multi-purpose cultural complex open to everyone.' },
      { prompt: 'Why is City Hall described as a "cultural landscape"?', options: ['The buildings, garden and waterfront were planned together', 'It has a large park with mountains', 'It is painted with landscapes'], answer: 0, why: 'They were created together as part of post-war planning for the Central harbourfront.' },
    ],
  },
  11: {
    child:
      'This place has two layers of history. Under the ground are the remains of the Central School, an important school from 1889. Later, in 1951, flats were built on top for police officers and their families. Today the old flats are PMQ, a place for designers and creative shops, and you can still see the old school\'s remains underground.',
    teen:
      'This site has two layers of history. Underground lie the remains of the Central School, which moved here in 1889. It was the first government school in Hong Kong to offer the public upper primary and secondary education in the Western style. It was badly damaged in the Second World War and pulled down in 1948.\n\nIn 1951, two blocks of flats and a clubhouse were built on top as the first police quarters for married junior officers, including Chinese officers. After the flats stood empty, the government chose a charity\'s plan in 2010 to turn them into a hub for designers and creative businesses. The site reopened as PMQ in April 2014, with an underground area showing the old school\'s remains — an example of reusing old buildings instead of knocking them down.',
    childQuestions: [
      { prompt: 'What is under the ground at PMQ?', options: ['The remains of an old school', 'An old train station', 'A secret river'], answer: 0, why: 'The remains of the Central School, which moved here in 1889, lie underground.' },
    ],
    questions: [
      { prompt: 'Who were the 1951 flats built for?', options: ['Married junior police officers and their families', 'University students', 'Hotel guests'], answer: 0, why: 'They were the first police quarters for married junior officers, including Chinese officers.' },
      { prompt: 'Why is PMQ a good example of heritage reuse?', options: ['Old buildings were given a new use instead of being knocked down', 'It was rebuilt from scratch in the old style', 'It became a museum with no shops'], answer: 0, why: 'The empty quarters became a hub for designers and creative businesses rather than being demolished.' },
    ],
  },
  12: {
    child:
      'This stone building with tall columns opened in 1912 as Hong Kong\'s top court. It was built on new land made from the sea, so builders pushed 1,447 tree trunks into the ground to hold it up. Above the door is a statue of Justice wearing a blindfold. It means everyone is equal before the law.',
    teen:
      'This granite building with rows of tall columns was designed in London and opened in January 1912 as Hong Kong\'s Supreme Court. It stands on newly reclaimed land, so builders drove 1,447 China fir tree trunks into the ground as foundations. Above the entrance, a blindfolded statue of Justice holds a sword and scales, a sign that everyone is equal before the law. Bullet marks from fighting in 1945 can still be seen on its walls.\n\nIn the late 1970s, pumping groundwater for MTR construction made the ground sink and the walls crack, and the court moved out. After repairs, the Legislative Council met here from 1985 until 2011. In 2015 it became the home of the Court of Final Appeal, Hong Kong\'s highest court. One building, three roles: court, law-making, and court again.',
    childQuestions: [
      { prompt: 'What does the blindfolded statue of Justice mean?', options: ['Everyone is equal before the law', 'Judges cannot see well', 'The court is closed'], answer: 0, why: 'The blindfold shows that the law treats everyone the same.' },
    ],
    questions: [
      { prompt: 'Why were 1,447 tree trunks driven into the ground?', options: ['The building stands on newly reclaimed land', 'To grow a garden under the court', 'To stop people digging tunnels'], answer: 0, why: 'Reclaimed land needed timber piles as foundations.' },
      { prompt: 'What made the court move out in the late 1970s?', options: ['Pumping groundwater for MTR construction made the ground sink', 'A fire', 'It became too small for the judges'], answer: 0, why: 'MTR works pumped out groundwater, the ground sank and the walls cracked.' },
    ],
  },
  13: {
    child:
      'Most tall buildings have a strong concrete middle that holds them up. This bank building, finished in 1986, does not! Its floors hang from huge steel frames, like clothes on hangers. That leaves the ground floor open, so you can walk right under the bank. Mirrors on the outside bounce sunlight down inside the building.',
    teen:
      'Most tall buildings are held up by a solid concrete core in the middle. This tower, completed in 1986 and designed by Norman Foster with engineers from Arup, has none. Eight steel masts stand at its edges, and the floors hang from huge steel trusses, like clothes on hangers. The ground floor is left open with no columns, so the public can walk right under the bank. Many parts, even fully fitted bathrooms, were made in Britain, the United States and Japan and assembled on site.\n\nThe building was also designed to save energy. A "sunscoop" of mirrors catches sunlight and bounces it down through a tall central hall to the plaza below, and seawater piped through a tunnel in the rock beneath the building is used for air-conditioning.',
    childQuestions: [
      { prompt: 'How do the floors of this building stay up?', options: ['They hang from huge steel frames', 'They sit on a concrete middle', 'They float on air'], answer: 0, why: 'The floors hang from steel trusses, like clothes on hangers.' },
    ],
    questions: [
      { prompt: 'Why can the public walk right under the bank?', options: ['The floors hang from trusses, leaving the ground floor without columns', 'The bank is built on a bridge', 'The ground floor was never finished'], answer: 0, why: 'With no central core or ground-floor columns, the plaza underneath stays open.' },
      { prompt: 'What is the seawater used for?', options: ['Air-conditioning', 'Washing the windows', 'Drinking water'], answer: 0, why: 'Seawater piped in through a rock tunnel is used for air-conditioning.' },
    ],
  },
};
