// Central Hong Kong knowledge pins: titles, places, expert summaries (= adult version) and sources,
// from "Scenic Stroll — Central Hong Kong Knowledge Pins (review copy)" (Yu Gu, 5 Dec 2026).
// Points are approximate (OpenStreetMap search). Generated — edit the doc, then regenerate.
export interface Source { title: string; url: string; placeholder: boolean }
export interface PinBase {
  id: number; title: string; where: string; lat: number; lng: number; radius: number;
  category: string; topics: string[]; sdg: number[]; summary: string; sources: Source[];
}
export const PIN_BASE: PinBase[] = [
 {
  "id": 1,
  "title": "Tai Kwun (former Central Police Station Compound)",
  "where": "10 Hollywood Road, Central",
  "lat": 22.28116,
  "lng": 114.15401,
  "radius": 50,
  "category": "Heritage",
  "topics": [
   "heritage",
   "history",
   "law"
  ],
  "sdg": [
   11,
   16
  ],
  "summary": "For well over a century, this walled group of buildings was the centre of law and order in Hong Kong. It has three parts: the old Central Police Station, the Central Magistracy (a court) and Victoria Prison. Police worked here, judges heard cases here and prisoners were locked up here. The buildings went up step by step from the mid-1800s to the early 1900s, and most of the original prison buildings were damaged by bombing in the Second World War. Today they are the only group of buildings from this period left in the city centre. The government made them protected monuments in 1995.\n\nAfter the police station and prison closed in the 2000s, people argued about the site's future. The 2003–2008 debate had two sides: one saw the valuable land as a way to make money, the other wanted it kept for history, culture and the community. After public demand, the compound held open days in 2005 and 2007. In the end, the government and the Hong Kong Jockey Club restored 15 historic buildings and added two new ones, an art gallery and an auditorium. Tai Kwun opened in stages from May 2018. Here you can sense how Hong Kong weighs the commercial value of its land against history and community memory.",
  "sources": [
   {
    "title": "Development Bureau: The Central Police Station Compound",
    "url": "https://www.devb.gov.hk/en/issues_in_focus/conserving_central/the_central_police_station_compound/index.html",
    "placeholder": false
   },
   {
    "title": "news.gov.hk (9 May 2018): Historic Central arts complex to open",
    "url": "https://www.news.gov.hk/eng/2018/05/20180509/20180509_180219_737.html",
    "placeholder": false
   },
   {
    "title": "Ku, A. S. (2010). Making Heritage in Hong Kong: A Case Study of the Central Police Station Compound. The China Quarterly, 202, 381–399.",
    "url": "https://cambridge.org/core/journals/china-quarterly/article/making-heritage-in-hong-kong-a-case-study-of-the-central-police-station-compound/C5EE8460792AE7CB0338969AD1DFF22A",
    "placeholder": false
   }
  ]
 },
 {
  "id": 2,
  "title": "Central–Mid-Levels Escalator",
  "where": "Lower end on Queen's Road Central, linked by footbridge to Central Market; upper end at Conduit Road, Mid-Levels",
  "lat": 22.2829,
  "lng": 114.15415,
  "radius": 40,
  "category": "City & transport",
  "topics": [
   "transport",
   "walking",
   "urban planning"
  ],
  "sdg": [
   11
  ],
  "summary": "Central is built on a steep hillside. In October 1993, the government opened a chain of covered escalators and moving walkways to link Queen's Road Central with Conduit Road in Mid-Levels. The aim was to encourage people to walk and so reduce the demand for vehicle trips between Central and Mid-Levels. It is about 800 metres long, crosses 13 streets and climbs about 135 metres, using 16 escalators and 3 moving walkways. There was no room for separate up and down lines, so the system runs one way at a time: downhill from 6 to 10 am for people going to work, and uphill from 10 am to midnight. A full ride takes about 20 minutes, and the Transport Department reports about 99,000 pedestrian trips a day (late 2024).\n\nThe escalator was a test of whether a moving walkway could be a cost-effective way to travel and get people walking instead of driving. It also changed the streets around it. It brought old shop spaces and upper floors back into use and attracted property investment. The area now called SoHo grew into a busy dining district. After more than 20 years outdoors, the machines wore out, and the government set aside money to replace them in phases.",
  "sources": [
   {
    "title": "Transport Department: Central to Mid-Levels Escalator and Walkway System",
    "url": "https://www.td.gov.hk/en/transport_in_hong_kong/pedestrians/hillside_escalator",
    "placeholder": false
   },
   {
    "title": "Legislative Council Panel on Transport paper CB(1)1266/01-02(03), 2002",
    "url": "https://www.legco.gov.hk/yr01-02/english/panels/tp/papers/tp0315cb1-1266-3e.pdf",
    "placeholder": false
   },
   {
    "title": "Lee, K. C. & Lee, C. K. (2015). Life Cycle of the World's Longest Escalator Link (EMSD conference paper)",
    "url": "https://www.emsd.gov.hk/filemanager/conferencepaper/en/upload/61/cnfrnc-paper-20150705-09-3.pdf",
    "placeholder": false
   },
   {
    "title": "Zacharias, J. (2013). The Central-Mid-levels Escalator as Urban Regenerator in Hong Kong. Journal of Urban Design, 18(4), 583–593.",
    "url": "https://doi.org/10.1080/13574809.2013.824365",
    "placeholder": false
   },
   {
    "title": "SCMP: Stories behind Hong Kong districts: SoHo before the escalator",
    "url": "https://www.scmp.com/lifestyle/travel-leisure/article/2022873/stories-behind-hong-kong-districts-soho-escalator",
    "placeholder": false
   }
  ]
 },
 {
  "id": 3,
  "title": "Des Voeux Road Central — air in a \"street canyon\"",
  "where": "Eastern section of Des Voeux Road Central, roughly between Li Yuen Street and Pedder Street",
  "lat": 22.2823,
  "lng": 114.1573,
  "radius": 40,
  "category": "Science",
  "topics": [
   "air quality",
   "health",
   "transport"
  ],
  "sdg": [
   3,
   11
  ],
  "summary": "When a busy road runs between rows of tall buildings, it forms what scientists call a \"street canyon\". Air cannot flow out easily, so exhaust from cars, buses and lorries builds up near the ground, where people walk and breathe. Des Voeux Road Central, lined with office towers and full of trams and buses, is a classic example.\n\nAir pollution measured on three parallel roads in Central in 2013 tells a surprising story. Connaught Road Central is wide and open to the harbour on one side. It carried about 5,500 to 7,000 vehicles an hour, roughly ten times as many as Des Voeux Road Central or Queen's Road Central (about 550 to 720 an hour). Yet the dirtiest air was on Des Voeux Road Central, a four-lane street walled in by towers, where diesel buses made up about 36–43% of traffic. On its eastern section, black carbon (soot) on the road reached about 67.8 micrograms per cubic metre and nitrogen oxides about 542 ppb. The lesson: what kind of vehicle passes, and how easily the air can escape, matter more than how many cars pass.\n\nTwo more findings matter for people on foot. On a Sunday at noon, total traffic was almost the same as on a Monday, but there were 59% fewer diesel goods vehicles, and pollution on the road was clearly lower. On the pavement, soot was about two-thirds of the level on the road, but the number of ultrafine particles was just as high or slightly higher. New particles seem to form in the air between the road and the pavement, and that the canyon helps this happen. Ultrafine particles are a health concern because they are small enough to go deep into the lungs. Targeting the dirtiest vehicles may therefore work better than cutting all traffic. Sensors carried on a tram for more than a year showed that yearly averages of fine particles (PM2.5) along the tram route ranged from about 30 to 55 micrograms per cubic metre, and Des Voeux Road Central was the worst hotspot. Planners have proposed making the road a street only for walkers and trams. The street shows how traffic choices shape the air that pedestrians breathe every day.",
  "sources": [
   {
    "title": "Rakowska, A. et al. (2014). Impact of traffic volume and composition on the air quality and pedestrian exposure in urban street canyon. Atmospheric Environment, 98, 260–270.",
    "url": "https://doi.org/10.1016/j.atmosenv.2014.08.073",
    "placeholder": false
   },
   {
    "title": "SCMP opinion, Simon Ng: The grim picture of roadside air pollution on Hong Kong Island",
    "url": "https://amp.scmp.com/comment/insight-opinion/article/1781517/grim-picture-roadside-air-pollution-hong-kong-island",
    "placeholder": false
   },
   {
    "title": "CityU: A numerical study of local traffic volume and air quality (background, idealised street)",
    "url": "https://scholars.cityu.edu.hk/en/publications/a-numerical-study-of-local-traffic-volume-and-air-quality-within-/",
    "placeholder": false
   }
  ]
 },
 {
  "id": 4,
  "title": "Central Pier — a fight over memory",
  "where": "Old Queen's Pier site: Edinburgh Place, beside City Hall",
  "lat": 22.28289,
  "lng": 114.16148,
  "radius": 50,
  "category": "Heritage",
  "topics": [
   "heritage",
   "history",
   "urban planning"
  ],
  "sdg": [
   11
  ],
  "summary": "The sea once came up to this spot. The Central Star Ferry Pier and Queen's Pier stood here until a reclamation project moved the shoreline further out. The government removed the Star Ferry Pier in 2006 and Queen's Pier in 2007, and many people protested, many of them young. They signed petitions and held sit-ins and hunger strikes. Some broke into the closed Star Ferry Pier and hung a banner from its clock tower, calling for people to have a say in city planning.\n\nThis was a turning point. In the 1970s, a campaign to save the old railway station in Tsim Sha Tsui won little public support, and only its clock tower survived. Thirty years later, the pier campaign drew far more people. Newspapers collected residents' memories of the pier, and the pier was also tied to the memory of a 1966 hunger strike against a ferry fare rise. The movement turned everyday places into shared memory, and became a protest against putting development first. The pier shows how ordinary places can become part of a city's shared memory.",
  "sources": [
   {
    "title": "Ku, A. S. (2012). Re-making Places and Fashioning an Opposition Discourse – Struggle over the Star Ferry Pier and the Queen's Pier in Hong Kong. Environment and Planning D, 30, 5–22. (author's CV, HKUST)",
    "url": "https://sosc.hkust.edu.hk/sites/default/files/2023-08/KU%20Agnes%20CV.pdf",
    "placeholder": false
   },
   {
    "title": "Fok, Y. Y. (2024). Removing a colonial anachronism – The decolonization of heritage in the 1970s Hong Kong. International Journal of Cultural Property.",
    "url": "https://doi.org/10.1017/S0940739124000109",
    "placeholder": false
   },
   {
    "title": "Cheung, I. P. S. (2016). The Paradoxical Relationship among Hong Kong Local Discourse, Cultural Decolonization and Postcolonial Trauma: The Case of Queen's Pier Preservation Movement. Router, 23, 141–164.",
    "url": "http://dx.doi.org/10.6752/JCS.201609_(23).0008",
    "placeholder": false
   },
   {
    "title": "SCMP: Queen's Pier rebuilding plans anger protesters who fought its demolition",
    "url": "https://www.scmp.com/lifestyle/article/1959472/queens-pier-rebuilding-plans-anger-protesters-who-fought-its-demolition",
    "placeholder": false
   }
  ]
 },
 {
  "id": 5,
  "title": "Graham Street Market",
  "where": "Graham Street (street-level pin; 23 Gage Street)",
  "lat": 22.28281,
  "lng": 114.15332,
  "radius": 40,
  "category": "Heritage",
  "topics": [
   "heritage",
   "markets",
   "urban renewal"
  ],
  "sdg": [
   11
  ],
  "summary": "This is one of Hong Kong's last remaining open-air wet markets. Stalls on the slope between the office towers sell fresh fruit, vegetables, meat and dried seafood. Street sellers have traded here since 1841, when the area was called the \"Middle Bazaar\" and was one of the first places where Chinese residents settled. The market began near Queen's Road, close to the old seashore, so fresh fish was its main trade. Later land reclamation pushed the sea several hundred metres to the north. In May 1975, during the first visit to Hong Kong by a reigning British monarch, Queen Elizabeth II made an unscheduled stop at the market with Governor Sir Murray MacLehose to chat with stallholders, and large crowds lined the street.\n\nIn 2007 the Urban Renewal Authority (URA) launched the Peel Street / Graham Street scheme. The URA says the scheme aims to improve living and working conditions while keeping the area's historical character and community networks, for example by setting aside space for fresh-food shops and moving traders in stages so they could keep trading. Community groups protested, and many long-time vendor families have since left. The scheme raises the question of how gains and losses are shared among different groups when a city is rebuilt.",
  "sources": [
   {
    "title": "Hong Kong Tourism Board: Graham Street Market",
    "url": "https://discoverhongkong.com/uk/interactive-map/graham-street-market.html",
    "placeholder": false
   },
   {
    "title": "Development Bureau: Graham Street market photo note",
    "url": "https://devb.gov.hk/filemanager/en/content_1044/20190728_06.html",
    "placeholder": false
   },
   {
    "title": "Urban Renewal Authority: Peel Street / Graham Street Development Scheme (H18)",
    "url": "https://ura.org.hk/en/project/redevelopment/peel-street-graham-street-development-scheme",
    "placeholder": false
   },
   {
    "title": "Hong Kong Free Press (2021): Re-making the oldest wet market in Hong Kong",
    "url": "https://hongkongfp.com/2021/06/13/from-street-side-slaughter-to-hipster-haven-re-making-the-oldest-wet-market-in-hong-kong/",
    "placeholder": false
   },
   {
    "title": "Marinelli, M. (2022). Hong Kong's Socioeconomic Divide on the Rise: Lessons from the 'Redevelopment' of the Graham Street Market. Made in China Journal.",
    "url": "https://madeinchinajournal.com/2022/03/08/hong-kongs-socioeconomic-divide-on-the-rise",
    "placeholder": false
   },
   {
    "title": "Lincoln Institute of Land Policy: Urban Regeneration and Traditional Street Markets in Hong Kong (working paper)",
    "url": "https://www.lincolninst.edu/publications/working-papers/urban-regeneration-traditional-street-markets-hong-kong/",
    "placeholder": false
   },
   {
    "title": "Royal Collection Trust: The Queen visits Graham Street Market, Royal Tour of East Asia, 1975",
    "url": "https://rct.uk/collection/2002950/the-queen-in-hong-kong-the-queen-visits-graham-street-market-royal-tour-of-east",
    "placeholder": false
   },
   {
    "title": "SCMP (2017): How Hong Kong welcomed Queen Elizabeth and Prince Philip in 1975",
    "url": "https://www.scmp.com/magazines/post-magazine/short-reads/article/2092720/how-hong-kong-welcomed-queen-elizabeth-and",
    "placeholder": false
   }
  ]
 },
 {
  "id": 6,
  "title": "Statue Square and Chater Road — Sunday gatherings",
  "where": "Statue Square, between Des Voeux Road Central and Chater Road",
  "lat": 22.282,
  "lng": 114.1598,
  "radius": 50,
  "category": "Community",
  "topics": [
   "community",
   "migration",
   "public space"
  ],
  "sdg": [
   8,
   10,
   11
  ],
  "summary": "Hong Kong has hundreds of thousands of foreign domestic workers, mostly women from the Philippines and Indonesia, who live and work in their employers' homes. Most get one day off a week, usually Sunday. On that day many Filipino workers meet friends in Central, while many Indonesian workers gather in Victoria Park in Causeway Bay. Part of Chater Road is closed to cars on Sundays, and the area fills with picnics, music, dancing, church groups and small rallies. People call this weekly gathering \"Little Manila\".\n\nEarly each Sunday, workers lay flattened cardboard boxes on the ground, on footbridges and under the HSBC building to make small \"home bases\", and take off their shoes at the edge, just as they would at home. Groups often return to the same spot each week, grouped by their home province. Many workers have little private space in their employers' homes, so these gatherings can be seen as a quiet way of claiming space and dignity for one day. This pin invites visitors to see a familiar street through someone else's eyes.",
  "sources": [
   {
    "title": "Constable, N. Maid to Order in Hong Kong: Stories of Migrant Workers, 2nd edition (book listing)",
    "url": "https://www.everand.com/book/353841591/Maid-to-Order-in-Hong-Kong-Stories-of-Migrant-Workers-Second-Edition",
    "placeholder": false
   },
   {
    "title": "Kwok, E. (2017). Foreign Domestic Helpers in Hong Kong: Occupation, Resistance, Autonomy. PhD thesis, University of Technology Sydney.",
    "url": "https://opus.lib.uts.edu.au/bitstream/10453/125640/7/02whole.pdf",
    "placeholder": false
   },
   {
    "title": "Hong Kong Baptist University: Strangers / Helpers at Home",
    "url": "https://digital.lib.hkbu.edu.hk/helper-at-home/en/home.html",
    "placeholder": false
   },
   {
    "title": "SCMP opinion: Can Hong Kong please put a roof over our domestic helpers' heads on their days off?",
    "url": "https://www.scmp.com/comment/insight-opinion/article/1853024/can-hong-kong-please-put-roof-over-our-domestic-helpers",
    "placeholder": false
   }
  ]
 },
 {
  "id": 7,
  "title": "St John's Cathedral",
  "where": "4–8 Garden Road, Central",
  "lat": 22.27876,
  "lng": 114.1597,
  "radius": 40,
  "category": "Heritage",
  "topics": [
   "heritage",
   "architecture",
   "religion"
  ],
  "sdg": [
   11
  ],
  "summary": "Completed in 1849, St John's is the oldest Christian church building still standing in Hong Kong and the main church of the Anglican community here. Its Gothic style, with pointed arches, ribbed ceilings, tall narrow windows and stained glass, is simpler than European Gothic because of the building methods and materials of the time. A window in the north transept shows Chinese junks and fishermen next to Western ships and sailors, a picture of East and West living side by side. Bombs hit the church in the Second World War, though not badly, and during the Japanese occupation it was taken over as a Japanese social club. It became a protected monument in 1996.\n\nA fun fact about land: In Hong Kong, land is normally leased from the government for a fixed number of years. The cathedral's site on Government Hill is the only plot in the city held forever, as freehold. Over more than a century, the cathedral has grown from the centre of colonial social life into an international church that holds services in several languages.",
  "sources": [
   {
    "title": "Antiquities and Monuments Office collection, Hong Kong Memory: St John's Cathedral",
    "url": "https://www.hkmemory.hk/MHK/collections/AMO/All_Items/images/202106/t20210602_95974.html",
    "placeholder": false
   },
   {
    "title": "CACHe (heritage education): St John's Cathedral",
    "url": "https://cache.org.hk/blog/?p=15815",
    "placeholder": false
   },
   {
    "title": "CUHK Varsity: Photo feature on St John's Cathedral",
    "url": "https://varsity.com.cuhk.edu.hk/varsity/0605/photofeatures.htm",
    "placeholder": false
   },
   {
    "title": "Wolfendale, S. (2013). Imperial to International: A History of St John's Cathedral, Hong Kong. Hong Kong University Press.",
    "url": "https://muse.jhu.edu/book/22709",
    "placeholder": false
   }
  ]
 },
 {
  "id": 8,
  "title": "Queen's Road — where the sea used to be",
  "where": "Queen's Road Central, outside 1 Queen's Road Central (a line along the street)",
  "lat": 22.27985,
  "lng": 114.159,
  "radius": 40,
  "category": "History",
  "topics": [
   "history",
   "land reclamation",
   "urban planning"
  ],
  "sdg": [
   11,
   14
  ],
  "summary": "When the British arrived in the 1840s, Queen's Road ran along the edge of the sea. Much of the land north of it, towards the harbour, was made by filling in the sea, a process called reclamation. In the mid-1800s the shore north of Queen's Road Central was pushed out to roughly today's Des Voeux Road Central, where the trams now run. Bigger plans were then held up for decades: merchants who owned the waterfront feared losing their piers, the military objected, and money was short. A large \"Praya\" reclamation was finally carried out in stages from 1889 to 1903, creating the land on which the Court of Final Appeal building (pin 12) now stands.\n\nWalking down from Queen's Road to the harbour today, you walk on reclaimed land, and the oldest parts of it are more than 150 years old. Reclamation between 1967 and 2000 alone created about 60 km² of land, more than 20% of Hong Kong's built-up area. The politics of harbour reclamation has gone through four stages, from early arguments between the government, the military and merchants, to recent campaigns by community groups to stop further harbour reclamation and keep the waterfront open to everyone.",
  "sources": [
   {
    "title": "Hong Kong Memory: Reclamation history",
    "url": "https://www.hkmemory.org/landscape/en/001c.html",
    "placeholder": false
   },
   {
    "title": "Environmental Protection Department, EIA report appendix: Reclamation History",
    "url": "https://www.epd.gov.hk/eia/register/report/eiareport/eia_1532008/EIA%20-%20html/Appendix/app%206.1.pdf",
    "placeholder": false
   },
   {
    "title": "Ng, M. K. (2020). Transformative urbanism and reproblematising land scarcity in Hong Kong. Urban Studies, 57(7), 1452–1468.",
    "url": "https://doi.org/10.1177/0042098018800399",
    "placeholder": false
   },
   {
    "title": "Ng, Mee Kam (HKU). Evidences that Demand a Verdict: Place-making Battles in Asian World City (abstract)",
    "url": "https://repository.hku.hk/bitstream/10722/93642/1/Abstract.pdf",
    "placeholder": false
   }
  ]
 },
 {
  "id": 9,
  "title": "Duddell Street steps and gas lamps",
  "where": "Top of Duddell Street where it meets Ice House Street",
  "lat": 22.27969,
  "lng": 114.15681,
  "radius": 30,
  "category": "Heritage",
  "topics": [
   "heritage",
   "conservation"
  ],
  "sdg": [
   11
  ],
  "summary": "At the top of this short street is a wide flight of granite steps with four old street lamps. Old maps show the steps were already here between 1875 and 1889. The lamps are two-light \"Rochester\" models made by Suggs and Co. in Britain and put up in the early 1900s. They were once lit by hand but now switch on automatically. Since 1967 they have been the only working gas street lamps left in Hong Kong. The steps and lamps became a protected monument in 1979.\n\nOn 16 September 2018, Super Typhoon Mangkhut blew a large tree down onto the steps. It smashed about 42 cement balusters on the railing and knocked down three of the four lamps. Luckily, heritage staff had made a full 3D laser scan of the steps earlier that year. They collected more than 200 broken pieces, used 3D-printed models to work out where each piece belonged, and sent the lamps back to the original maker in Britain for repair. The new balusters are marked \"2019\" so that visitors can tell old from new. The steps reopened and the lamps were lit again on 23 December 2019.",
  "sources": [
   {
    "title": "Development Bureau blog: Completion of restoration works for Duddell Street Steps and Gas Lamps",
    "url": "https://www.devb.gov.hk/en/home/my_blog/index_id_380.html",
    "placeholder": false
   },
   {
    "title": "SCMP (29 Dec 2019): Historic gas lamps along Duddell Steps reinstalled",
    "url": "https://scmp.com/news/hong-kong/society/article/3043764/hong-kongs-historic-gas-lamps-along-duddell-steps",
    "placeholder": false
   },
   {
    "title": "Industrial History of Hong Kong: Duddell Street gas lamps",
    "url": "https://industrialhistoryhk.org/dudell-street-gas-lamps/",
    "placeholder": false
   },
   {
    "title": "Hong Kong Institute of Architects: event note on historic staircases",
    "url": "https://hkia.net/en/whats-on/1/events/detail/1092",
    "placeholder": false
   },
   {
    "title": "Hong Kong Tourism Board: Duddell Street",
    "url": "https://www.discoverhongkong.com/uk/place-to-go/duddell-street.html",
    "placeholder": false
   }
  ]
 },
 {
  "id": 10,
  "title": "Hong Kong City Hall",
  "where": "5–7 Edinburgh Place, Central",
  "lat": 22.28235,
  "lng": 114.16158,
  "radius": 50,
  "category": "Heritage",
  "topics": [
   "heritage",
   "architecture",
   "culture"
  ],
  "sdg": [
   11
  ],
  "summary": "City Hall was opened in 1962 by Governor Robert Black. It was Hong Kong's first multi-purpose cultural complex open to all citizens. It has three parts joined by a covered walkway: the Low Block, the High Block and a Memorial Garden between them. The garden and its shrine honour the soldiers and residents who died defending Hong Kong in the Second World War. Its plain modern design set a trend in Hong Kong architecture and made it a landmark. The government made City Hall a protected monument in 2022.\n\nCity Hall is best seen not building by building: the buildings, the garden and the nearby waterfront form one \"cultural landscape\", created as part of post-war planning for the Central harbourfront. This harbourfront has often faced redevelopment and reclamation plans, and that City Hall has long been a social space and a landmark for local people. This pin pairs well with pin 4 (the old piers nearby).",
  "sources": [
   {
    "title": "news.gov.hk (20 May 2022): 3 relics declared monuments",
    "url": "https://www.news.gov.hk/eng/2022/05/20220520/20220520_114315_468.html",
    "placeholder": false
   },
   {
    "title": "Shum, Y. N. T. (2022). Seeing the bigger picture: interpreting the Hong Kong City Hall ensemble as a cultural landscape. University of Hong Kong.",
    "url": "https://repository.hku.hk/handle/10722/352532",
    "placeholder": false
   }
  ]
 },
 {
  "id": 11,
  "title": "PMQ (former Police Married Quarters)",
  "where": "35 Aberdeen Street, Central",
  "lat": 22.28327,
  "lng": 114.15185,
  "radius": 40,
  "category": "Heritage",
  "topics": [
   "heritage",
   "adaptive reuse",
   "education history"
  ],
  "sdg": [
   11
  ],
  "summary": "This site has two layers of history. Underground lie the remains of the Central School, which moved here in 1889. It was the first government school in Hong Kong to offer the public upper primary and secondary education in the Western style, and it marked a new stage in public education. The school was badly damaged in the Second World War and was pulled down in 1948.\n\nIn 1951, two blocks of flats and a clubhouse were built on top as homes for police officers and their families. They were the first police quarters for married junior officers, including Chinese officers, and were meant to lift their morale. After the flats stood empty, the government chose a charity's plan in 2010 to turn them into a hub for designers and creative businesses. The site reopened as PMQ in April 2014, with an underground area where visitors can see the old school's remains. It is a good example of reusing old buildings instead of knocking them down.",
  "sources": [
   {
    "title": "Development Bureau: Former Police Married Quarters on Hollywood Road",
    "url": "https://www.devb.gov.hk/en/issues_in_focus/conserving_central/police_married_quarters_at_hollywood_road",
    "placeholder": false
   },
   {
    "title": "Antiquities and Monuments Office (2007). Former Hollywood Road Police Married Quarters: Site Investigation Report.",
    "url": "https://www.amo.gov.hk/filemanager/amo/common/form/AAB_Paper131_hollywood_content_e.pdf",
    "placeholder": false
   },
   {
    "title": "Heritage Impact Assessment for Transformation of the Former Police Married Quarters Site on Hollywood Road (March 2011), Vol. 1",
    "url": "https://www.amo.gov.hk/filemanager/amo/common/form/PMQ-HIA-vol_01-BHIA.pdf",
    "placeholder": false
   }
  ]
 },
 {
  "id": 12,
  "title": "Court of Final Appeal Building",
  "where": "8 Jackson Road, Central, on the east side of Statue Square",
  "lat": 22.28091,
  "lng": 114.16036,
  "radius": 40,
  "category": "Heritage",
  "topics": [
   "heritage",
   "architecture",
   "law"
  ],
  "sdg": [
   11,
   16
  ],
  "summary": "This granite building with rows of tall columns was designed in London by the architects Aston Webb and Ingress Bell. It stands on newly reclaimed land, so builders drove 1,447 China fir tree trunks into the ground as foundations. Governor Frederick Lugard opened it in January 1912 as Hong Kong's Supreme Court. Above the main entrance stands a blindfolded statue of Justice holding a sword and scales, a sign that everyone is equal before the law. During the Japanese occupation it was used as military headquarters, and bullet marks from the fighting in 1945 can still be seen on its granite walls.\n\nIn the late 1970s, pumping groundwater for MTR construction made the ground sink and the walls crack, and the court moved out. After repairs, the Legislative Council met here from October 1985 until 2011. In 2015 the building returned to the law as the home of the Court of Final Appeal, Hong Kong's highest court. Its outside has been a protected monument since 1984. One building, three roles: court, law-making, and court again.",
  "sources": [
   {
    "title": "Hong Kong Tourism Board: Court of Final Appeal",
    "url": "https://discoverhongkong.com/us/interactive-map/court-of-final-appeal.html",
    "placeholder": false
   },
   {
    "title": "China Daily (15 Jul 2011): City's 'favorite' historical building is worth preserving",
    "url": "https://covid-19.chinadaily.com.cn/hkedition/2011-07/15/content_12906996.htm",
    "placeholder": false
   },
   {
    "title": "SCMP (2015): Court of Final Appeal building is a timeless symbol of Hong Kong's most cherished legal ideals",
    "url": "https://mcdn.i-scmp.com/news/hong-kong/law-crime/article/1858129/court-final-appeal-building-timeless-symbol-hong-kongs-most",
    "placeholder": false
   },
   {
    "title": "LWK Conservation Ltd. (2012). Heritage Impact Assessment for the Former Legislative Council Building",
    "url": "https://www.legco.gov.hk/yr11-12/chinese/panels/ajls/papers/aj0710cb4-47-1-ec.pdf",
    "placeholder": false
   }
  ]
 },
 {
  "id": 13,
  "title": "HSBC Main Building",
  "where": "1 Queen's Road Central, facing Statue Square",
  "lat": 22.2805,
  "lng": 114.15955,
  "radius": 40,
  "category": "Architecture",
  "topics": [
   "architecture",
   "engineering",
   "energy"
  ],
  "sdg": [
   7,
   9,
   11
  ],
  "summary": "Most tall buildings are held up by a solid concrete core in the middle. This tower, completed in 1986 and designed by Norman Foster with engineers from Arup, has none. Eight steel masts stand at its edges, and the floors hang from huge steel trusses, like clothes on hangers. This leaves the ground floor open with no columns, so the public can walk right under the bank. Many parts, including steel modules and fully fitted bathrooms, were made in Britain, the United States and Japan and then put together on site.\n\nThe building was also designed to save energy. A \"sunscoop\" of mirrors on the outside catches sunlight and bounces it down through a tall central hall to the public plaza below. Seawater, piped in through a tunnel bored through rock beneath the building, is used for air-conditioning. The bank says forces of nature, from feng shui to typhoons, shaped the engineering.",
  "sources": [
   {
    "title": "Arup: HSBC Headquarters, 1 Queen's Road Central",
    "url": "https://www.arup.com/en/projects/hsbc-headquarters-1-queens-road-central",
    "placeholder": false
   },
   {
    "title": "Dezeen (2019): HSBC Building in Hong Kong by Norman Foster",
    "url": "https://www.dezeen.com/2019/11/27/norman-foster-hsbc-building-hong-kong-bank/",
    "placeholder": false
   },
   {
    "title": "SCMP: Norman Foster's hi-tech HSBC masterpiece turns 40",
    "url": "https://www.scmp.com/postmag/design-interiors/article/3348811/norman-fosters-hi-tech-hsbc-masterpiece-turns-40",
    "placeholder": false
   },
   {
    "title": "HSBC news archive: Back to the future",
    "url": "https://www.hsbc.com/news-and-views/news/hsbc-news-archive/back-to-the-future",
    "placeholder": false
   }
  ]
 },
 {
  "id": 14,
  "title": "Central Market",
  "where": "93 Queen's Road Central / 80 Des Voeux Road Central",
  "lat": 22.28397,
  "lng": 114.15515,
  "radius": 40,
  "category": "Heritage",
  "topics": [
   "heritage",
   "adaptive reuse",
   "markets"
  ],
  "sdg": [
   11
  ],
  "summary": "The building you see is the fourth Central Market on this site. It opened in 1939 in the Streamline Moderne style, a late form of Art Deco with long horizontal lines and a simple, practical design. It had more than 200 stalls arranged around an open central atrium. In 1994 part of it became the starting point of the Mid-Levels escalator. The market closed in March 2003 and stood almost empty for years.\n\nIn 2009 the government asked the Urban Renewal Authority to revitalise the empty market. After public consultation from 2009 to 2011, the URA chose a simplified design that kept the old building instead of replacing it. The building is now open again and run with a private operator, but only 13 of the original stalls were kept. One conservationist praised the courtyard but said she saw few shops with local character, and worried about high rents and gentrification. The market shows the trade-offs involved in giving an old building a new use.",
  "sources": [
   {
    "title": "Development Bureau: Central Market",
    "url": "https://www.devb.gov.hk/en/issues_in_focus/conserving_central/central_market/index.html",
    "placeholder": false
   },
   {
    "title": "Urban Renewal Authority: Central Market",
    "url": "https://www.ura.org.hk/en/project/heritage-preservation-and-revitalisation/central-market",
    "placeholder": false
   },
   {
    "title": "Hong Kong Free Press (26 Aug 2021): Hong Kong's Central Market comes back to life, but conservationist takes issue with gentrification",
    "url": "https://hongkongfp.com/2021/08/26/hong-kongs-central-market-comes-back-to-life-but-conservationist-takes-issue-with-gentrification/",
    "placeholder": false
   },
   {
    "title": "China Daily (19 Nov 2021): Market watch",
    "url": "https://www.chinadaily.com.cn/a/202111/19/WS619737fca310cdd39bc765ea.html",
    "placeholder": false
   }
  ]
 },
 {
  "id": 15,
  "title": "Hong Kong Zoological and Botanical Gardens",
  "where": "Albany Road, Central (between Upper Albert Road and Robinson Road)",
  "lat": 22.2776,
  "lng": 114.1564,
  "radius": 50,
  "category": "Nature",
  "topics": [
   "nature",
   "biodiversity",
   "animal welfare"
  ],
  "sdg": [
   11,
   15
  ],
  "summary": "This is the oldest park in Hong Kong. It began as a botanical garden for growing and studying plants and was completed in 1871. It covers about 5.6 hectares on the northern slope of Victoria Peak. Animals were kept here as early as the 1870s, including monkeys, emus and storks. By the early 1970s, attitudes had changed and the old animal housing was no longer seen as acceptable. New enclosures were built, and in 1975 the park was renamed the Zoological and Botanical Gardens.\n\nThe government now describes it as an \"urban forest\" in the city centre. In 2021 it had more than 1,000 plant species and 281 animals, including 36 endangered species, and about 1.2 million visitors a year. Keeping animals here has long been debated: experts consulted by the government felt it was time to stop keeping and breeding animals. This pin can start a conversation about urban nature and animal welfare.",
  "sources": [
   {
    "title": "LCSD press release (6 Nov 2021): Hong Kong Zoological and Botanical Gardens celebrates 150th anniversary",
    "url": "https://www.info.gov.hk/gia/general/202111/06/P2021110500293.htm",
    "placeholder": false
   },
   {
    "title": "GovHK: Sports & Recreation in Hong Kong: Past and Present",
    "url": "https://www.gov.hk/en/residents/culture/recreation/facilities/sportsrecreation.htm",
    "placeholder": false
   },
   {
    "title": "HKU Libraries digital repository: The Botanic Garden (Botanical Gardens), the Mid-Levels",
    "url": "https://digitalrepository.lib.hku.hk/catalog/m900nw03q",
    "placeholder": false
   },
   {
    "title": "SCMP Post Magazine: Tracing the history of Hong Kong's controversial 'zoo'",
    "url": "https://www.scmp.com/magazines/post-magazine/article/2008901/tracing-history-hong-kongs-controversial-zoo",
    "placeholder": false
   }
  ]
 },
 {
  "id": 16,
  "title": "Former French Mission Building",
  "where": "1 Battery Path, Central, on Government Hill",
  "lat": 22.27943,
  "lng": 114.15968,
  "radius": 40,
  "category": "Heritage",
  "topics": [
   "heritage",
   "architecture",
   "law"
  ],
  "sdg": [
   11
  ],
  "summary": "This granite and red-brick building on Government Hill was built in 1917 in the Neo-classical style. As its name suggests, it belonged to the French Mission until the government bought it in 1952 and used it as offices for various departments. It became a protected monument in 1989.\n\nFrom 1997 to 2015 it was the home of the Court of Final Appeal, Hong Kong's highest court. But it had only one small courtroom of about 140 square metres and no room to expand, so the court moved to the larger Old Supreme Court Building on Jackson Road (pin 12). Today the building is used by law-related organisations. Together with pins 7 and 12, it shows how Government Hill became a centre of church, government and law.",
  "sources": [
   {
    "title": "Legislative Council Public Works Subcommittee paper (2013): Relocation of the Court of Final Appeal to No. 8 Jackson Road",
    "url": "https://www.legco.gov.hk/yr12-13/english/fc/pwsc/papers/p12-56e.pdf",
    "placeholder": false
   },
   {
    "title": "LWK Conservation Ltd. (2012): Heritage Impact Assessment for the Former Legislative Council Building",
    "url": "https://www.legco.gov.hk/yr11-12/chinese/panels/ajls/papers/aj0710cb4-47-1-ec.pdf",
    "placeholder": false
   },
   {
    "title": "Development Bureau: Former French Mission Building",
    "url": "https://www.devb.gov.hk/en/issues_in_focus/conserving_central/former_french_mission_building/index.html",
    "placeholder": false
   }
  ]
 },
 {
  "id": 17,
  "title": "Dr Sun Yat-sen Historical Trail",
  "where": "Sun Yat Sen Memorial Park",
  "lat": 22.28974,
  "lng": 114.14508,
  "radius": 50,
  "category": "History",
  "topics": [
   "history",
   "heritage trail"
  ],
  "sdg": [
   4,
   11
  ],
  "summary": "Sun Yat-sen led the revolution that ended China's last dynasty in 1911. He came to Hong Kong in 1883 as a teenager, and later called Hong Kong and its university his \"intellectual birthplace\". In Central he studied at the Government Central School and then at the College of Medicine for Chinese on Hollywood Road, graduating in 1892. He often met friends at a shop on Gough Street to debate China's future, and the four of them became known as the \"Four Great Outlaws\".\n\nHong Kong also became a base for his revolution. In 1895 his Revive China Society opened a secret headquarters at 13 Staunton Street, disguised as a business, to plan an uprising in Guangzhou. In 1900 a revolutionary newspaper, the China Daily, started at 17 Stanley Street. The District Council created this 16-stop trail in 1996, and in 2018 nine local artists made new artworks for the stops, with QR codes that link to more history. Follow the markers and imagine the city more than a century ago.",
  "sources": [
   {
    "title": "Government press release (26 Apr 2018): Revitalised Dr Sun Yat-sen Historical Trail becomes Hong Kong's latest cultural attraction",
    "url": "https://www.info.gov.hk/gia/general/201804/26/P2018042600578.htm",
    "placeholder": false
   },
   {
    "title": "Hong Kong Tourism Board: Dr Sun Yat-sen Historical Trail",
    "url": "https://discoverhongkong.com/uk/explore/culture/dr-sun-yat-sen-historical-trail.html",
    "placeholder": false
   },
   {
    "title": "Culture, Sports and Tourism Bureau: dataset of the 16 trail stops (data.gov.hk)",
    "url": "https://data.gov.hk/en-data/dataset/hk-cstb-cstb_tc-tc-sunyatsen-historical-trail/resource/73c9ebd6-6b3b-4ce0-8098-00df034c88be",
    "placeholder": false
   }
  ]
 },
 {
  "id": 18,
  "title": "Jamia Mosque",
  "where": "30 Shelley Street, Mid-Levels, Central",
  "lat": 22.28016,
  "lng": 114.15194,
  "radius": 30,
  "category": "Heritage",
  "topics": [
   "heritage",
   "architecture",
   "religion"
  ],
  "sdg": [
   11
  ],
  "summary": "Built in 1915–1916, Jamia Mosque is the oldest mosque in Hong Kong. It is made of concrete and brick on a long east–west plan, so that the prayer wall at the west end faces Mecca. Look for the minaret topped with a decorated dome, the pointed, many-lobed arches over the entrance and doorways, and the pointed arches above the coloured glass windows. It is still an important place of worship and gathering for local Muslims. The government made it a protected monument in May 2022, at the same time as City Hall.",
  "sources": [
   {
    "title": "news.gov.hk (20 May 2022): 3 relics declared monuments",
    "url": "https://www.news.gov.hk/eng/2022/05/20220520/20220520_114315_468.html",
    "placeholder": false
   }
  ]
 },
 {
  "id": 20,
  "title": "Trees growing on old stone walls",
  "where": "Wyndham Street, Central (masonry wall feature 11SW-B/R735)",
  "lat": 22.28083,
  "lng": 114.15481,
  "radius": 40,
  "category": "Science",
  "topics": [
   "ecology",
   "geology",
   "engineering"
  ],
  "sdg": [
   11,
   15
  ],
  "summary": "In the older streets of Central and Mid-Levels, large trees grow straight out of vertical stone walls. These walls were built to hold up the hillside so that roads and buildings could go in, and many of them, and the plants on them, are more than 100 years old. Birds and fruit bats drop seeds into the joints between the stones. Some seeds take root and, over decades, become big trees. A survey of 245 such walls recorded 1,275 trees of 30 species. Most belong to the fig family (Moraceae), especially the Chinese banyan (Ficus microcarpa), and most species are native. Taller walls carried more trees, which fits the idea that height gives birds and bats more chances to drop seeds.\n\nRoots rarely damage the walls. In about 505 walls with trees checked by the Government's Geotechnical Engineering Office, roots inside the joints mostly thicken into flat, sheet-like shapes instead of forcing the stones apart. Of 2,642 wall features reviewed, only 5 had tree-related incidents, and there was no direct evidence that roots made a wall unstable. The bigger concern is the tree itself: its weight and the wind pushing on its crown add forces to the wall. On Wyndham Street, a wall tree fell in August 2005 without damaging the wall. Engineers now strengthen such walls with soil nails, buttresses or hand-dug caissons so that both the wall and the tree can stay. Geology, engineering and ecology meet here on a single street.",
  "sources": [
   {
    "title": "Jim, C.Y. (2008). Study of spontaneous tree growth on stone retaining walls in Hong Kong. Physical Geography, 29(4), 351–373. (link to be added — Geotechnical Engineering Office site given as placeholder)",
    "url": "https://www.cedd.gov.hk",
    "placeholder": true
   },
   {
    "title": "Geotechnical Engineering Office, CEDD (2011). GEO Report No. 257, on trees growing on masonry walls (exact page to be added)",
    "url": "https://www.cedd.gov.hk",
    "placeholder": true
   }
  ]
 },
 {
  "id": 21,
  "title": "Brown root rot and Central's lost banyans",
  "where": "Upper Albert Road, Central (former site of Old and Valuable Trees CW/77 and CW/78)",
  "lat": 22.27916,
  "lng": 114.15613,
  "radius": 40,
  "category": "Science",
  "topics": [
   "biology",
   "trees",
   "plant disease"
  ],
  "sdg": [
   11,
   15
  ],
  "summary": "Brown root rot is a tree disease caused by the fungus Phellinus noxius. It attacks the roots and the base of the trunk and slowly destroys the wood that holds the tree up, so a tree can look green while it is failing inside. The Development Bureau explains that the fungus spreads when the roots of a healthy tree touch infected roots, through contaminated soil, and through spores, and that it can hide in infected trunks for a long time. There is no effective cure. The usual response is to remove the infected tree and treat the soil so that the fungus does not reach neighbouring trees. Friendly fungi such as Trichoderma are being tested as biological control, and a fast DNA-based test (LAMP) has been developed to detect the fungus.\n\nThe disease has taken several well-known trees in Central. On Upper Albert Road, two Chinese banyans on the Register of Old and Valuable Trees were removed for public safety on 29 April 2023: CW/77, about 22 m tall and confirmed infected in September 2020, and CW/78, about 10 m tall and confirmed infected in February 2019. The Government said two Callery pear trees would be planted at the Garden Road roundabout. Earlier, on 28 May 2011, two banyans on the Battery Path slope (CW/92 and CW/93) were removed. Across Hong Kong, the Development Bureau has reported confirmed infections in 18 Old and Valuable Trees. Speaking to the South China Morning Post, a Conservancy Association representative said that soil is the most likely carrier and that airborne spread is a low risk.",
  "sources": [
   {
    "title": "Development Bureau, Greening, Landscape and Tree Management — brown root rot and the management of infected trees (exact page to be added)",
    "url": "https://www.greening.gov.hk",
    "placeholder": true
   },
   {
    "title": "HKSAR Government press release, April 2023 — removal of Old and Valuable Trees CW/77 and CW/78 on Upper Albert Road (exact page to be added)",
    "url": "https://www.info.gov.hk",
    "placeholder": true
   }
  ]
 },
 {
  "id": 22,
  "title": "Black kites over the harbour",
  "where": "Central Harbourfront promenade, near the Central Piers (viewing point)",
  "lat": 22.2861,
  "lng": 114.1617,
  "radius": 50,
  "category": "Nature",
  "topics": [
   "birds",
   "wildlife",
   "harbour"
  ],
  "sdg": [
   14,
   15
  ],
  "summary": "The large brown birds that circle slowly above Central's towers are black kites (Milvus migrans), known in Cantonese as 麻鷹. They are among the few birds of prey that live comfortably in a dense city. They soar on rising air and pick food from the surface of the water. Since the 2000s, the Hong Kong Bird Watching Society's Kite Research Group has counted kites at their night roosts at three sites. Numbers rise from a few dozen in summer to more than 1,000 in winter, and the Society holds a large count every December.\n\nOver 5 days of watching kites feed in Victoria Harbour and Kowloon Bay, observers recorded 122 sightings. Kites foraged more in Kowloon Bay than in Victoria Harbour, possibly because floating refuse was more clumped there, which makes food easier to find. On the Central waterfront, users can watch the kites and think about how city waste, water quality and wildlife are linked.",
  "sources": [
   {
    "title": "Fulton, G. R. & Cheung, Y. W. (2017). Foraging behavior of the black-eared kite Milvus migrans lineatus at Victoria Harbour and Kowloon Bay, Hong Kong. Journal of Asia-Pacific Biodiversity, 10(1), 124–126.",
    "url": "https://www.sciencedirect.com/science/article/pii/S2287884X16300681",
    "placeholder": false
   },
   {
    "title": "Hong Kong Bird Watching Society — Kite Research Group, roost count programme (exact page to be added)",
    "url": "https://www.hkbws.org.hk",
    "placeholder": true
   }
  ]
 },
 {
  "id": 23,
  "title": "Po Shan landslide and the drainage tunnels",
  "where": "Po Shan Road, Mid-Levels",
  "lat": 22.28037,
  "lng": 114.14165,
  "radius": 50,
  "category": "Science",
  "topics": [
   "geology",
   "engineering",
   "slope safety"
  ],
  "sdg": [
   9,
   11
  ],
  "summary": "In 1972 a landslide at Po Shan Road killed 67 people. The hillside here is made of thick colluvium, an old landslide deposit full of boulders that formed about 50,000 years ago. Groundwater inside it can rise high, and high water pressure is what makes the slope unstable. After the disaster, the Government set up the Geotechnical Control Office in 1977 to manage slope safety across Hong Kong. It was later renamed the Geotechnical Engineering Office (GEO).\n\nThe solution at Po Shan is to keep the groundwater low, because water pressure is what pushes the slope towards failure. Engineers first drilled 73 horizontal drains into the slope in the 1980s. Later they built two drainage tunnels deep inside the hill, about 3.5 m across and 500 m long in total, up to 100 m below ground. From the tunnels, 172 near-vertical drains, each 24–100 m long, reach up into the water-bearing ground, and the system controls groundwater automatically. Since 2021, part of the tunnel has been open as the Landslide Sci-Tech Chamber, with four galleries. It is one of the few places where users can see how Hong Kong keeps its steep slopes standing, not just read about it.",
  "sources": [
   {
    "title": "Civil Engineering and Development Department / GEO — Po Shan drainage tunnel and Landslide Sci-Tech Chamber",
    "url": "https://hkss.cedd.gov.hk/PoShanTunnel",
    "placeholder": false
   }
  ]
 },
 {
  "id": 24,
  "title": "A cleaner Victoria Harbour",
  "where": "Central Harbourfront promenade, near the Central Piers (viewing point)",
  "lat": 22.2868,
  "lng": 114.159,
  "radius": 50,
  "category": "Science",
  "topics": [
   "water quality",
   "environment",
   "harbour"
  ],
  "sdg": [
   6,
   14
  ],
  "summary": "For decades, Victoria Harbour received large amounts of sewage that had little treatment. The Harbour Area Treatment Scheme (HATS) was built to change this. Instead of letting sewage flow into the harbour, it collects it from both sides through deep tunnels and sends it to the Stonecutters Island treatment works. The last major stage came into full use in 2015.\n\nCompared with the years before 2001, by 2023 dissolved oxygen had risen by about 22%. E. coli had fallen by about 90%, and unionised ammonia by about 60%. Compliance with the water quality objectives was above 90%. The change shows in daily life too. The Cross Harbour Race came back in 2011 and returned to its central route in 2017. Between 2021 and 2023, 35 coral species were recorded in the eastern harbour (not off Central).",
  "sources": [
   {
    "title": "Legislative Council Panel on Environmental Affairs — paper on Victoria Harbour water quality, February 2024 (exact page to be added)",
    "url": "https://www.legco.gov.hk",
    "placeholder": true
   },
   {
    "title": "Environmental Protection Department / Drainage Services Department — Harbour Area Treatment Scheme information (exact page to be added)",
    "url": "https://www.epd.gov.hk",
    "placeholder": true
   }
  ]
 },
 {
  "id": 25,
  "title": "The urban heat island",
  "where": "Statue Square, Central (proposed pin point; research covers Hong Kong as a whole)",
  "lat": 22.2814,
  "lng": 114.1605,
  "radius": 50,
  "category": "Science",
  "topics": [
   "climate",
   "heat",
   "public space"
  ],
  "sdg": [
   11,
   13
  ],
  "summary": "Cities stay warmer than the countryside around them. This is called the urban heat island. The Hong Kong Observatory explains that the effect is mainly a night-time effect and is stronger in winter. During the day, concrete, roads and buildings store the sun's heat. At night they release it slowly, while open countryside cools down quickly.\n\nBetween the Observatory Headquarters in Tsim Sha Tsui and a rural station at Tsak Yue Wu in Sai Kung, the annual mean daily maximum heat island ranged from 1.9 °C to 3.8 °C. After sunset, the rural site cooled by about 1.2 °C per hour, compared with about 0.4 °C per hour in the city, and the difference disappeared around 09:00 the next morning. In the open, paved space of Statue Square, ringed by towers, it is easy to feel how the city traps heat.",
  "sources": [
   {
    "title": "Hong Kong Observatory — educational page on the urban heat island (exact page to be added)",
    "url": "https://www.hko.gov.hk",
    "placeholder": true
   },
   {
    "title": "Siu, L.W. & Hart, M.A. (2013). Quantifying urban heat island intensity in Hong Kong SAR, China. Environmental Monitoring and Assessment. (link to be added — Observatory site given as placeholder)",
    "url": "https://www.hko.gov.hk",
    "placeholder": true
   }
  ]
 },
 {
  "id": 26,
  "title": "Bank of China Tower and typhoon engineering",
  "where": "1 Garden Road, Central",
  "lat": 22.27924,
  "lng": 114.16158,
  "radius": 40,
  "category": "Architecture",
  "topics": [
   "engineering",
   "architecture",
   "wind"
  ],
  "sdg": [
   9,
   11
  ],
  "summary": "The Bank of China Tower was completed in 1989 on the site of the former Murray House. Its budget was about one-fifth of HSBC's new headquarters nearby. Structural engineer Leslie E. Robertson designed it as a \"mega-structure\": a few very large members carry almost all the load, instead of a dense grid of columns. The tower is almost 370 m tall and stands on a 54 m square base. The loads are carried by space trusses that come down to the corners, where they sit inside large concrete columns.\n\nThe main enemy is wind, not earthquakes. In Hong Kong, typhoon wind loads exceed the earthquake loads that buildings in Los Angeles or Tokyo are designed for. The tower's design wind load was more than double that of New York or Chicago. Even so, the tower used less than half the steel of a typical Hong Kong tall building of its time. The building's sharp angles also led to a well-known feng shui debate, in which some people called it a \"vertical knife\".",
  "sources": [
   {
    "title": "Robertson, L.E. & See, S.-T. (2005). Paper on the Bank of China Tower structure, HKIE Transactions (exact link to be added — HKIE site given as placeholder)",
    "url": "https://www.hkie.org.hk",
    "placeholder": true
   }
  ]
 },
 {
  "id": 27,
  "title": "Central–Wan Chai Bypass tunnel",
  "where": "Central Tunnel Portal, opposite Two International Finance Centre (viewing point)",
  "lat": 22.28538,
  "lng": 114.15903,
  "radius": 50,
  "category": "City & transport",
  "topics": [
   "engineering",
   "transport",
   "air quality"
  ],
  "sdg": [
   9,
   11
  ],
  "summary": "The Central–Wan Chai Bypass is a 4.5 km highway, 3.7 km of it in tunnel, that runs along the north shore of Hong Kong Island from the Rumsey Street Flyover in Central to the Island Eastern Corridor in North Point. As its name says, its job is to let east–west traffic bypass the busy surface roads of Central and Wan Chai. Since it fully opened in 2019, the Highways Department says the trip from Central to North Point takes about 5 minutes.\n\nA long urban tunnel has to deal with exhaust. The bypass has an air purification system that, according to the Highways Department, removes about 80% of particulates and nitrogen dioxide from the tunnel air before it is released. The western ventilation building stands near the Central portal. This pin lets users look at the portal and the waterfront above it and see how a major road can be put underground to free up the harbourfront.",
  "sources": [
   {
    "title": "Highways Department — Central–Wan Chai Bypass and Island Eastern Corridor Link factsheet (exact page to be added)",
    "url": "https://www.hyd.gov.hk",
    "placeholder": true
   }
  ]
 }
];
