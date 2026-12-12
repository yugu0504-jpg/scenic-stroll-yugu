// Child and teen reading versions + quick-check questions for pins 14–27.
// AI-written (Claude, 12 Dec 2026) from each pin's expert summary, using only facts in that summary.
// Status: draft for review — not yet checked by a reviewer.
import type { PinVersions } from './types';

export const VERSIONS_B: Record<number, PinVersions> = {
  14: {
    child:
      'This building is the fourth market built on this spot. It opened in 1939 and once had more than 200 stalls around an open space in the middle. The market closed in 2003 and stayed almost empty for years. Instead of knocking it down, the old building was kept and opened again with new shops.',
    teen:
      'The building you see is the fourth Central Market on this site. It opened in 1939 in the Streamline Moderne style, a late form of Art Deco with long horizontal lines and a simple, practical design, and it had more than 200 stalls around an open central atrium. The market closed in March 2003 and stood almost empty for years.\n\nIn 2009 the government asked the Urban Renewal Authority to revitalise it. After public consultation, the URA chose a design that kept the old building instead of replacing it. It is now open again with a private operator, but only 13 of the original stalls were kept. One conservationist praised the courtyard but worried about high rents, few local shops and gentrification — the trade-offs of giving an old building a new use.',
    childQuestions: [
      { prompt: 'What happened to the old market building in the end?', options: ['It was kept and opened again with new shops', 'It was knocked down', 'It became a car park'], answer: 0, why: 'The old 1939 building was kept and reopened instead of being replaced.' },
    ],
    questions: [
      { prompt: 'What style is the 1939 market building?', options: ['Streamline Moderne, a late form of Art Deco', 'Gothic', 'Chinese temple style'], answer: 0, why: 'It has the long horizontal lines and simple, practical design of Streamline Moderne.' },
      { prompt: 'What worry did one conservationist raise about the revitalised market?', options: ['High rents, few local shops and gentrification', 'The building was too dark', 'It had too many fish stalls'], answer: 0, why: 'She praised the courtyard but worried about high rents and gentrification.' },
    ],
  },
  15: {
    child:
      'This is the oldest park in Hong Kong. It started as a garden for growing and studying plants and was finished in 1871. Animals have lived here since the 1870s too. Today it has more than 1,000 kinds of plants. People still talk about whether it is right to keep animals here.',
    teen:
      'This is the oldest park in Hong Kong. It began as a botanical garden for growing and studying plants and was completed in 1871, covering about 5.6 hectares on the northern slope of Victoria Peak. Animals were kept here from the 1870s. By the early 1970s attitudes had changed and the old animal housing was no longer seen as acceptable, so new enclosures were built, and in 1975 it was renamed the Zoological and Botanical Gardens.\n\nThe government now describes it as an "urban forest" in the city centre. In 2021 it had more than 1,000 plant species and 281 animals, including 36 endangered species, and about 1.2 million visitors a year. Keeping animals here has long been debated, and experts consulted by the government felt it was time to stop keeping and breeding animals.',
    childQuestions: [
      { prompt: 'What did this park start as?', options: ['A garden for growing and studying plants', 'A football field', 'A fish market'], answer: 0, why: 'It began as a botanical garden, finished in 1871.' },
    ],
    questions: [
      { prompt: 'Why were new animal enclosures built in the 1970s?', options: ['Attitudes changed and the old housing was no longer seen as acceptable', 'The old ones were destroyed by fire', 'More visitors wanted to ride the animals'], answer: 0, why: 'By the early 1970s, the old animal housing was seen as unacceptable.' },
      { prompt: 'What did experts consulted by the government suggest?', options: ['It was time to stop keeping and breeding animals', 'Adding more large animals', 'Closing the plant gardens'], answer: 0, why: 'The experts felt it was time to stop keeping and breeding animals here.' },
    ],
  },
  16: {
    child:
      'This red-brick and stone building on Government Hill was built in 1917. It first belonged to the French Mission, a church group. Later it was used by the government, and from 1997 to 2015 Hong Kong\'s highest court was here. The court had only one small courtroom, so it moved to a bigger building nearby.',
    teen:
      'This granite and red-brick building on Government Hill was built in 1917 in the Neo-classical style. It belonged to the French Mission until the government bought it in 1952 and used it as offices. It became a protected monument in 1989.\n\nFrom 1997 to 2015 it was the home of the Court of Final Appeal, Hong Kong\'s highest court. But it had only one small courtroom of about 140 square metres and no room to expand, so the court moved to the larger Old Supreme Court Building on Jackson Road. Today the building is used by law-related organisations. Together with St John\'s Cathedral and the Court of Final Appeal Building, it shows how Government Hill became a centre of church, government and law.',
    childQuestions: [
      { prompt: 'Why did the highest court move out of this building?', options: ['It had only one small courtroom and no room to grow', 'The building was too old to use', 'It moved to Kowloon'], answer: 0, why: 'The single courtroom was small and the building could not be expanded.' },
    ],
    questions: [
      { prompt: 'Who first owned this building?', options: ['The French Mission', 'A bank', 'The police'], answer: 0, why: 'It belonged to the French Mission until the government bought it in 1952.' },
      { prompt: 'Where did the Court of Final Appeal move in 2015?', options: ['The larger Old Supreme Court Building on Jackson Road', 'Tai Kwun', 'City Hall'], answer: 0, why: 'It moved to the Old Supreme Court Building on Jackson Road.' },
    ],
  },
  17: {
    child:
      'Sun Yat-sen led the revolution that ended China\'s last dynasty in 1911. He came to Hong Kong as a teenager in 1883 and studied here. He and three friends often met to talk about China\'s future, and people called them the "Four Great Outlaws". A trail with 16 stops shows places linked to his life in Hong Kong.',
    teen:
      'Sun Yat-sen led the revolution that ended China\'s last dynasty in 1911. He came to Hong Kong in 1883 as a teenager and later called Hong Kong his "intellectual birthplace". In Central he studied at the Government Central School and then at the College of Medicine for Chinese on Hollywood Road, graduating in 1892. He often met friends at a shop on Gough Street to debate China\'s future; the four became known as the "Four Great Outlaws".\n\nHong Kong was also a base for his revolution. In 1895 his Revive China Society opened a secret headquarters at 13 Staunton Street, disguised as a business, to plan an uprising in Guangzhou. The District Council created this 16-stop trail in 1996, and in 2018 nine local artists made new artworks for the stops, with QR codes linking to more history.',
    childQuestions: [
      { prompt: 'What did people call Sun Yat-sen and his three friends?', options: ['The "Four Great Outlaws"', 'The "Four Doctors"', 'The "Four Kings"'], answer: 0, why: 'The four friends who debated China\'s future became known as the "Four Great Outlaws".' },
    ],
    questions: [
      { prompt: 'Why did the Revive China Society disguise its headquarters as a business?', options: ['It was secretly planning an uprising in Guangzhou', 'It wanted to sell medicine', 'Businesses paid less rent'], answer: 0, why: 'The 1895 headquarters at 13 Staunton Street was secret because it was planning an uprising.' },
      { prompt: 'What did nine local artists add to the trail in 2018?', options: ['New artworks with QR codes linking to more history', 'A new MTR station', 'Statues of all 16 stops'], answer: 0, why: 'In 2018 artists made new artworks for the stops, with QR codes for more history.' },
    ],
  },
  18: {
    child:
      'Jamia Mosque was built in 1915–1916 and is the oldest mosque in Hong Kong. Its prayer wall faces towards Mecca. Look up to see the tall tower with a decorated dome on top, and the pointed arches over the doors and coloured windows. Local Muslims still come here to pray and meet.',
    teen:
      'Built in 1915–1916, Jamia Mosque is the oldest mosque in Hong Kong. It is made of concrete and brick on a long east–west plan, so that the prayer wall at the west end faces Mecca. Look for the minaret topped with a decorated dome, the pointed, many-lobed arches over the entrance and doorways, and the pointed arches above the coloured glass windows.\n\nIt is still an important place of worship and gathering for local Muslims. The government made it a protected monument in May 2022, at the same time as City Hall.',
    childQuestions: [
      { prompt: 'Which way does the mosque\'s prayer wall face?', options: ['Towards Mecca', 'Towards the harbour', 'Towards the Peak'], answer: 0, why: 'The long east–west plan puts the prayer wall at the west end, facing Mecca.' },
    ],
    questions: [
      { prompt: 'Why is the mosque built on a long east–west plan?', options: ['So that the prayer wall at the west end faces Mecca', 'To fit between two roads', 'To catch the morning sun'], answer: 0, why: 'The east–west plan lets the prayer wall face Mecca.' },
      { prompt: 'When did the mosque become a protected monument?', options: ['May 2022, at the same time as City Hall', '1915', '1979'], answer: 0, why: 'It was declared a monument in May 2022, together with City Hall.' },
    ],
  },
  20: {
    child:
      'On old streets in Central, big trees grow right out of stone walls! Birds and fruit bats drop seeds between the stones, and over many years the seeds grow into trees. Most are banyan trees. The roots usually grow flat between the stones instead of pushing them apart. Engineers now make the walls stronger so the walls and the trees can both stay.',
    teen:
      'In the older streets of Central and Mid-Levels, large trees grow straight out of vertical stone walls, many more than 100 years old. The walls were built to hold up the hillside. Birds and fruit bats drop seeds into the joints between the stones, and over decades some become big trees. A survey of 245 such walls recorded 1,275 trees of 30 species, mostly from the fig family, especially the Chinese banyan, and taller walls carried more trees.\n\nRoots rarely damage the walls: inside the joints they mostly thicken into flat, sheet-like shapes instead of forcing the stones apart. The bigger concern is the tree itself, as its weight and the wind on its crown add force to the wall. Engineers now strengthen walls with soil nails, buttresses or caissons so that both the wall and the tree can stay.',
    childQuestions: [
      { prompt: 'How do seeds get into the stone walls?', options: ['Birds and fruit bats drop them between the stones', 'People plant them by hand', 'The wind blows them from the sea'], answer: 0, why: 'Birds and fruit bats drop seeds into the joints between the stones.' },
    ],
    questions: [
      { prompt: 'How do roots usually grow inside the wall joints?', options: ['They thicken into flat, sheet-like shapes', 'They push the stones apart', 'They stop growing'], answer: 0, why: 'Roots mostly flatten into sheets instead of forcing the stones apart.' },
      { prompt: 'What is the bigger concern for a wall with a tree?', options: ['The tree\'s weight and the wind pushing on its crown', 'The roots drinking water from the wall', 'Birds nesting in the tree'], answer: 0, why: 'The tree\'s weight and wind force add load to the wall.' },
    ],
  },
  21: {
    child:
      'Brown root rot is a tree disease caused by a fungus. It eats the roots and the bottom of the trunk from the inside, so a tree can look green and healthy while it is getting weak. There is no cure, so sick trees are removed to stop the disease spreading. In 2023, two old banyan trees on Upper Albert Road were removed because of it.',
    teen:
      'Brown root rot is a tree disease caused by the fungus Phellinus noxius. It attacks the roots and the base of the trunk and slowly destroys the wood that holds the tree up, so a tree can look green while it is failing inside. The fungus spreads when healthy roots touch infected roots, through contaminated soil and through spores. There is no effective cure, so infected trees are removed and the soil is treated to protect neighbouring trees.\n\nOn Upper Albert Road, two Chinese banyans on the Register of Old and Valuable Trees were removed for public safety on 29 April 2023 after being confirmed infected. Scientists are testing friendly fungi as biological control and have developed a fast DNA-based test to detect the disease.',
    childQuestions: [
      { prompt: 'Why can a tree with brown root rot look healthy?', options: ['The disease damages it from the inside', 'The leaves turn extra green', 'It only affects the flowers'], answer: 0, why: 'The fungus destroys the roots and trunk base inside while the leaves still look green.' },
    ],
    questions: [
      { prompt: 'How does the brown root rot fungus spread?', options: ['Through touching roots, contaminated soil and spores', 'Only through rain', 'Through birds eating the fruit'], answer: 0, why: 'It spreads root-to-root, through soil and through spores.' },
      { prompt: 'What is usually done with an infected tree?', options: ['It is removed and the soil is treated', 'It is given medicine and left', 'It is moved to another park'], answer: 0, why: 'There is no effective cure, so the tree is removed and the soil treated.' },
    ],
  },
  22: {
    child:
      'Look up! The big brown birds circling above Central are black kites, called 麻鷹 in Cantonese. They are birds of prey that live well in a busy city. They glide on rising warm air and pick food from the surface of the sea. In winter, more than 1,000 of them can gather in Hong Kong.',
    teen:
      'The large brown birds circling slowly above Central\'s towers are black kites (Milvus migrans), known in Cantonese as 麻鷹 — among the few birds of prey that live comfortably in a dense city. They soar on rising air and pick food from the water\'s surface. The Hong Kong Bird Watching Society has counted kites at their night roosts since the 2000s: numbers rise from a few dozen in summer to more than 1,000 in winter.\n\nOver five days of watching kites feed in Victoria Harbour and Kowloon Bay, observers recorded 122 sightings. Kites foraged more in Kowloon Bay, possibly because floating refuse was more clumped there, making food easier to find — a link between city waste, water quality and wildlife.',
    childQuestions: [
      { prompt: 'Where do black kites find their food here?', options: ['On the surface of the sea', 'In rubbish bins on the street', 'Inside shopping malls'], answer: 0, why: 'They glide on rising air and pick food from the surface of the water.' },
    ],
    questions: [
      { prompt: 'How do kite numbers change through the year?', options: ['A few dozen in summer, more than 1,000 in winter', 'They only appear in summer', 'The number stays the same all year'], answer: 0, why: 'Roost counts rise from a few dozen in summer to more than 1,000 in winter.' },
      { prompt: 'Why might kites forage more in Kowloon Bay?', options: ['Floating refuse was more clumped there, making food easier to find', 'There are fewer boats', 'The water is warmer'], answer: 0, why: 'The study suggests clumped floating refuse made food easier to find.' },
    ],
  },
  23: {
    child:
      'In 1972, a landslide on Po Shan Road killed 67 people. The hillside here is made of old, loose landslide material, and water inside the ground can make the slope slip. To keep the slope safe, engineers built drainage tunnels deep inside the hill that take the water away. Part of the tunnel is now open to visitors who apply.',
    teen:
      'In 1972 a landslide at Po Shan Road killed 67 people. The hillside is made of thick colluvium, an old landslide deposit full of boulders formed about 50,000 years ago. Groundwater inside it can rise high, and high water pressure is what makes the slope unstable. After the disaster, the Government set up an office in 1977 to manage slope safety across Hong Kong.\n\nThe solution is to keep the groundwater low. Engineers drilled 73 horizontal drains in the 1980s, then built two drainage tunnels deep inside the hill, about 500 m long in total and up to 100 m below ground. From the tunnels, 172 near-vertical drains reach up into the water-bearing ground, and the system controls groundwater automatically. Since 2021, part of the tunnel has been open (by application) as the Landslide Sci-Tech Chamber.',
    childQuestions: [
      { prompt: 'How do the tunnels keep the hillside safe?', options: ['They take water away from inside the hill', 'They hold the hill up with steel', 'They let cars drive under the hill'], answer: 0, why: 'Water pressure makes the slope slip, so the tunnels drain the water away.' },
    ],
    questions: [
      { prompt: 'What makes the Po Shan slope unstable?', options: ['High groundwater pressure', 'Earthquakes', 'Too many trees'], answer: 0, why: 'High water pressure in the colluvium is what pushes the slope towards failure.' },
      { prompt: 'What do the 172 near-vertical drains do?', options: ['Reach up from the tunnels into the water-bearing ground to lower the groundwater', 'Carry sewage to the harbour', 'Bring fresh air into the tunnels'], answer: 0, why: 'They drain the water-bearing ground, and the system controls groundwater automatically.' },
    ],
  },
  24: {
    child:
      'For many years, sewage (dirty water from drains and toilets) went into Victoria Harbour without much cleaning. A big project now collects it through deep tunnels and cleans it at a treatment plant. Since then the harbour water has become much cleaner. The swimming race across the harbour has come back, and corals have been found in the eastern harbour.',
    teen:
      'For decades, Victoria Harbour received large amounts of sewage that had little treatment. The Harbour Area Treatment Scheme (HATS) changed this: it collects sewage from both sides of the harbour through deep tunnels and sends it to the Stonecutters Island treatment works. The last major stage came into full use in 2015.\n\nCompared with the years before 2001, by 2023 dissolved oxygen had risen by about 22%, E. coli had fallen by about 90% and unionised ammonia by about 60%. The change shows in daily life too: the Cross Harbour Race came back in 2011 and returned to its central route in 2017, and 35 coral species were recorded in the eastern harbour between 2021 and 2023.',
    childQuestions: [
      { prompt: 'What sign shows the harbour water is cleaner now?', options: ['The swimming race across the harbour came back', 'The water turned blue overnight', 'Ferries stopped running'], answer: 0, why: 'The Cross Harbour Race returned, and corals have been found in the eastern harbour.' },
    ],
    questions: [
      { prompt: 'How does HATS keep sewage out of the harbour?', options: ['It collects it through deep tunnels and treats it at Stonecutters Island', 'It pumps it out to the open ocean untreated', 'It stores it in tanks under Central'], answer: 0, why: 'Deep tunnels carry sewage from both sides of the harbour to the treatment works.' },
      { prompt: 'By 2023, how much had E. coli fallen compared with before 2001?', options: ['About 90%', 'About 22%', 'It had risen'], answer: 0, why: 'E. coli fell by about 90%; dissolved oxygen rose by about 22%.' },
    ],
  },
  25: {
    child:
      'Cities are often warmer than the countryside. This is called the urban heat island. In the daytime, concrete, roads and buildings soak up the sun\'s heat. At night they let the heat out slowly, while the countryside cools down quickly. Stand in this square surrounded by tall buildings and think about how the city holds on to heat.',
    teen:
      'Cities stay warmer than the countryside around them, which is called the urban heat island. The Hong Kong Observatory explains that it is mainly a night-time effect and is stronger in winter. During the day, concrete, roads and buildings store the sun\'s heat; at night they release it slowly, while open countryside cools quickly.\n\nComparing the Observatory Headquarters in Tsim Sha Tsui with a rural station in Sai Kung, the yearly average daily maximum heat island ranged from 1.9 °C to 3.8 °C. After sunset the rural site cooled by about 1.2 °C per hour, compared with about 0.4 °C per hour in the city. In the open, paved space of Statue Square, ringed by towers, it is easy to feel how the city traps heat.',
    childQuestions: [
      { prompt: 'Why do cities stay warm at night?', options: ['Concrete and buildings let out stored heat slowly', 'The street lights heat the air', 'The sun shines longer in cities'], answer: 0, why: 'Buildings and roads store the sun\'s heat in the day and release it slowly at night.' },
    ],
    questions: [
      { prompt: 'When is the urban heat island effect strongest in Hong Kong?', options: ['Mainly at night, and stronger in winter', 'Only at midday in summer', 'Only during typhoons'], answer: 0, why: 'The Observatory says it is mainly a night-time effect and stronger in winter.' },
      { prompt: 'After sunset, which place cooled faster?', options: ['The rural site, about 1.2 °C per hour', 'The city, about 1.2 °C per hour', 'Both cooled at the same rate'], answer: 0, why: 'The rural site cooled by about 1.2 °C per hour; the city by about 0.4 °C per hour.' },
    ],
  },
  26: {
    child:
      'The Bank of China Tower was finished in 1989 and is almost 370 metres tall. A few very large frames carry almost all of its weight, instead of many columns. In Hong Kong, strong typhoon winds are the biggest challenge for tall buildings, even more than earthquakes in some other cities.',
    teen:
      'The Bank of China Tower was completed in 1989, with a budget of about one-fifth of HSBC\'s new headquarters nearby. Structural engineer Leslie E. Robertson designed it as a "mega-structure": a few very large members carry almost all the load, instead of a dense grid of columns. The tower is almost 370 m tall on a 54 m square base, and space trusses bring the loads down to the corners, inside large concrete columns.\n\nThe main enemy is wind, not earthquakes: Hong Kong\'s typhoon wind loads exceed the earthquake loads that buildings in Los Angeles or Tokyo are designed for. Even so, the tower used less than half the steel of a typical Hong Kong tall building of its time. Its sharp angles also led to a well-known feng shui debate.',
    childQuestions: [
      { prompt: 'What is the biggest challenge for this tall tower?', options: ['Strong typhoon winds', 'Snow', 'Heavy traffic'], answer: 0, why: 'In Hong Kong, typhoon winds are the main force tall buildings must resist.' },
    ],
    questions: [
      { prompt: 'What is a "mega-structure" in this tower?', options: ['A few very large members carry almost all the load', 'A dense grid of many small columns', 'A building with no foundations'], answer: 0, why: 'Robertson used a few very large members instead of a dense grid of columns.' },
      { prompt: 'How did the tower\'s steel use compare with typical tall buildings of its time?', options: ['Less than half the steel', 'Twice as much steel', 'The same amount'], answer: 0, why: 'Despite high wind loads, it used less than half the steel of a typical Hong Kong tall building of its time.' },
    ],
  },
  27: {
    child:
      'Under the harbourfront here runs a long road tunnel called the Central–Wan Chai Bypass. It lets cars travel east and west without driving through the busy streets of Central and Wan Chai. It fully opened in 2019. Cleaning machines remove much of the dirty air from the tunnel before it is let out.',
    teen:
      'The Central–Wan Chai Bypass is a 4.5 km highway, 3.7 km of it in tunnel, along the north shore of Hong Kong Island from the Rumsey Street Flyover in Central to the Island Eastern Corridor in North Point. Its job is to let east–west traffic bypass the busy surface roads of Central and Wan Chai. Since it fully opened in 2019, the Highways Department says the trip from Central to North Point takes about 5 minutes.\n\nA long urban tunnel has to deal with exhaust. According to the Highways Department, its air purification system removes about 80% of particulates and nitrogen dioxide from the tunnel air before release. The western ventilation building stands near the Central portal — an example of putting a major road underground to free up the harbourfront.',
    childQuestions: [
      { prompt: 'Why was the bypass tunnel built?', options: ['So cars can avoid the busy streets of Central and Wan Chai', 'To carry trains to Kowloon', 'To store rainwater'], answer: 0, why: 'It lets east–west traffic bypass the busy surface roads.' },
    ],
    questions: [
      { prompt: 'How much of the bypass is in tunnel?', options: ['3.7 km of its 4.5 km', 'All 4.5 km', 'About 1 km'], answer: 0, why: 'The 4.5 km highway has 3.7 km in tunnel.' },
      { prompt: 'What does the tunnel\'s air purification system remove, according to the Highways Department?', options: ['About 80% of particulates and nitrogen dioxide', 'All car noise', 'Rainwater'], answer: 0, why: 'It removes about 80% of particulates and NO₂ before the air is released.' },
    ],
  },
};
