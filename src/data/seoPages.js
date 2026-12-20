/**
 * 60 Dedicated SEO Landing Pages for Ynd Travels (https://www.yndtours.in)
 * Every URL listed in public/sitemap.xml resolves to a unique, conversion-ready page.
 */

const CORE_PAGES = [
  {
    slug: '/tiruppur-taxi-service',
    navLabel: 'Tiruppur Local Taxi',
    title: 'Travels & Taxi Service in Tiruppur | 24 Hour Cab Booking | Ynd Travels',
    description:
      'Book reliable 24-hour local taxi, cab service, and doorstep car rental in Tiruppur with Ynd Travels. Clean AC Sedans, SUVs & Tempo Travellers. Call +91 98439 96354.',
    h1: 'Trusted Taxi Service & Travels in Tiruppur',
    intro:
      'Based at 15 Velampalayam, Tiruppur, Ynd Travels provides 24-hour doorstep cab booking, local city rides, railway station pickups, and private car rentals across Kumaran Road, Avinashi Road, Kangayam Road, and Palladam Road.',
    highlights: [
      '24/7 doorstep taxi pickup across Tiruppur',
      'Clean AC & non-AC Sedans, SUVs, and MUVs',
      'Direct booking with no broker middlemen',
      'Transparent distance and waiting-time fare policy',
    ],
    relatedKeywords: [
      'Local city rides & shopping trips',
      'Tiruppur Railway Station & Bus Stand pickups',
      'Avinashi, Palladam, Kangeyam & Dharapuram local cabs',
    ],
    prefillDestination: 'Tiruppur Local City Ride',
  },
  {
    slug: '/tiruppur-to-coimbatore-airport-taxi',
    navLabel: 'Coimbatore Airport Taxi',
    title: 'Tiruppur to Coimbatore Airport Taxi & Cab Booking | Ynd Travels',
    description:
      'Punctual 24-hour Tiruppur to Coimbatore Airport (CJB) taxi pickup and drop service. Early-morning flight cabs with spacious luggage boot. Call +91 98439 96354.',
    h1: 'Tiruppur to Coimbatore Airport Taxi Service',
    intro:
      'Travel smoothly between Tiruppur, Avinashi, or Palladam and Coimbatore International Airport (CJB). Ideal for early-morning departures, late-night flight arrivals, and family airport transfers with generous luggage space.',
    highlights: [
      'On-time early-morning & late-night airport drops',
      'Flight-arrival pickup coordination & luggage room',
      'Available from 15 Velampalayam, Avinashi & Palladam',
      'Clear fare, toll & airport parking explanation upfront',
    ],
    relatedKeywords: [
      'Tiruppur to Coimbatore cab & one-way drops',
      'Coimbatore Airport to Tiruppur return pickup',
      'Chennai, Bangalore & Kochi airport outstation transfers',
    ],
    prefillDestination: 'Coimbatore International Airport',
  },
  {
    slug: '/outstation-taxi-tiruppur',
    navLabel: 'Outstation Taxi',
    title: 'Outstation Taxi & Intercity Cab Booking in Tiruppur | Ynd Travels',
    description:
      'Book affordable one-way and round-trip outstation taxis from Tiruppur across Tamil Nadu, Kerala, and Karnataka. Experienced highway drivers & AC cabs.',
    h1: 'Outstation & Long-Distance Taxi Service from Tiruppur',
    intro:
      'Plan stress-free intercity trips, weekend getaways, and multi-city tours from Tiruppur with Ynd Travels. Choose one-way drops or round-trip packages with experienced highway chauffeurs.',
    highlights: [
      'One-way & round-trip outstation cab options',
      'AC Sedans, 7-seater SUVs & Tempo Travellers',
      'Route-experienced drivers for ghat & highway travel',
      'Upfront clarity on distance, waiting time, tolls & permits',
    ],
    relatedKeywords: [
      'Tamil Nadu, Kerala & Karnataka intercity cabs',
      'Weekend family & group outstation packages',
      'Erode, Salem, Trichy, Pondicherry & Vellore taxis',
    ],
    prefillDestination: 'Outstation Trip from Tiruppur',
  },
  {
    slug: '/tiruppur-to-ooty-taxi',
    navLabel: 'Tiruppur to Ooty Cab',
    title: 'Tiruppur to Ooty, Coonoor & Kotagiri Taxi Booking | Ynd Travels',
    description:
      'Book Tiruppur to Ooty, Coonoor, and Kotagiri round-trip or one-way tourist taxis. Safe hill-station drivers and comfortable family SUVs & Sedans.',
    h1: 'Tiruppur to Ooty, Coonoor & Valparai Hill Station Cabs',
    intro:
      'Enjoy scenic Nilgiris drives from Tiruppur to Ooty, Coonoor, Kotagiri, and Valparai with seasoned hill-road drivers and spacious family vehicles.',
    highlights: [
      'Experienced Nilgiri ghat-road chauffeurs',
      'Flexible sightseeing stops & multi-day stays',
      'Comfortable Sedans, SUVs & Tempo Travellers',
      'Coimbatore to Ooty & Erode to Ooty pickup options',
    ],
    relatedKeywords: [
      'Ooty botanical garden & sightseeing cab',
      'Tiruppur to Valparai & Pollachi weekend trips',
      'Coonoor & Kotagiri family car rental',
    ],
    prefillDestination: 'Ooty',
  },
  {
    slug: '/tiruppur-to-munnar-kodaikanal-taxi',
    navLabel: 'Munnar & Kodaikanal',
    title: 'Tiruppur to Munnar, Kodaikanal & Wayanad Taxi | Ynd Travels',
    description:
      'Book family and honeymoon cabs from Tiruppur to Munnar, Kodaikanal, and Wayanad. Clean AC vehicles and experienced tourist drivers. Call +91 98439 96354.',
    h1: 'Tiruppur to Munnar, Kodaikanal & Wayanad Tourist Cabs',
    intro:
      'Escape to misty tea estates and serene mountain lakes with private tourist cabs from Tiruppur to Munnar, Kodaikanal, Wayanad, and Yercaud.',
    highlights: [
      'Private couple, honeymoon & family tour cabs',
      'Multi-day itinerary & sightseeing flexibility',
      'Inter-state Kerala permit guidance upfront',
      'Spacious boot space for holiday luggage',
    ],
    relatedKeywords: [
      'Tiruppur to Kerala & Kochi tourist taxi',
      'Tiruppur to Athirapally & Varkala cab',
      'Palani & Udumalpet en-route pickups',
    ],
    prefillDestination: 'Munnar',
  },
  {
    slug: '/tiruppur-to-chennai-bangalore-taxi',
    navLabel: 'Chennai & Bangalore',
    title: 'Tiruppur to Chennai, Bangalore & Mysore Taxi | Ynd Travels',
    description:
      'Book one-way or round-trip cabs from Tiruppur to Chennai, Bangalore, Mysore, and Hyderabad. Reliable intercity highway travel with Ynd Travels.',
    h1: 'Tiruppur to Chennai, Bangalore & Mysore Intercity Cabs',
    intro:
      'Dependable long-distance highway transfers connecting Tiruppur, Erode, and Coimbatore with Chennai, Bengaluru, Mysore, Pondicherry, and Hyderabad.',
    highlights: [
      'Direct doorstep-to-destination highway travel',
      'Airport transfers to Chennai & Bangalore Airports',
      'Comfortable Sedans & SUVs for business or family',
      'One-way and round-trip booking options',
    ],
    relatedKeywords: [
      'Tiruppur to Chennai Airport taxi',
      'Tiruppur to Bangalore Airport cab',
      'Tiruppur to Mysore & Pondicherry family cab',
    ],
    prefillDestination: 'Chennai / Bangalore',
  },
  {
    slug: '/temple-pilgrimage-taxi-tiruppur',
    navLabel: 'Temple & Pilgrimage',
    title: 'Temple Tour & Pilgrimage Taxi from Tiruppur | Palani, Madurai, Rameswaram',
    description:
      'Book safe family & senior-citizen temple tour taxis from Tiruppur to Palani, Madurai, Rameswaram, Kanyakumari, Trichy, Thanjavur & Guruvayur.',
    h1: 'Tamil Nadu & Kerala Temple Tour Taxi Service',
    intro:
      'Travel peacefully with elders and family on spiritual journeys from Tiruppur to Palani, Madurai, Rameswaram, Kanyakumari, Trichy, Thanjavur, and Guruvayur.',
    highlights: [
      'Senior-citizen friendly pacing & courteous drivers',
      'Multi-temple circuit planning across Tamil Nadu',
      '6–7 seater MUVs & Tempo Travellers for extended families',
      'Clean, air-conditioned cabins for warm coastal drives',
    ],
    relatedKeywords: [
      'Tiruppur to Palani & Madurai round trip cab',
      'Tiruppur to Rameswaram & Kanyakumari tour taxi',
      'Tiruppur to Guruvayur & Thrissur temple cab',
    ],
    prefillDestination: 'Madurai & Rameswaram',
  },
  {
    slug: '/fleet-rental-tiruppur',
    navLabel: 'Fleet & Car Rental',
    title: 'Sedan, SUV, MUV & Tempo Traveller Rental in Tiruppur | Ynd Travels',
    description:
      'Hire 4-seater Sedans, 7-seater SUVs/MUVs, and Tempo Travellers with driver in Tiruppur for local, corporate, wedding, and outstation travel.',
    h1: 'Car, SUV & Tempo Traveller Rental With Driver in Tiruppur',
    intro:
      'Choose the right vehicle category for your passenger count and luggage—from 4–5 seater Sedans to 6–7 seater family SUVs/MUVs and group Tempo Travellers.',
    highlights: [
      '4–5 Seater Sedan Class (city & airport transfers)',
      '6–7 Seater SUV & MUV Class (family & hill tours)',
      'Tempo Traveller & Tourist Vans (group expeditions)',
      'Chauffeur-driven AC & executive vehicles',
    ],
    relatedKeywords: [
      'Private car with driver in Tiruppur',
      'Wedding & group tour vehicle rental',
      'Monthly & outstation car hire with driver',
    ],
    prefillDestination: 'Vehicle Rental Enquiry',
  },
  {
    slug: '/corporate-wedding-taxi-tiruppur',
    navLabel: 'Corporate & Events',
    title: 'Corporate Cab, Factory Visitor & Wedding Car Rental in Tiruppur | Ynd Travels',
    description:
      'Executive corporate travel, garment buyer airport pickups, conference transport, and wedding guest cab services in Tiruppur. Call +91 98439 96354.',
    h1: 'Corporate, Industrial Visitor & Wedding Guest Transport in Tiruppur',
    intro:
      'Tailored ground transportation for Tiruppur garment exporters, factory visitors, business meetings, exhibitions, and marriage functions.',
    highlights: [
      'Coimbatore Airport VIP & buyer pickup coordination',
      'Multi-vehicle dispatch for weddings & conferences',
      'Punctual office, hotel & factory transfers',
      'Professional, uniformed chauffeur standards',
    ],
    relatedKeywords: [
      'Industrial & factory visitor cab Tiruppur',
      'Wedding guest car & van booking Tiruppur',
      'Corporate outstation & airport transfers',
    ],
    prefillDestination: 'Corporate / Event Transport',
  },
  {
    slug: '/family-tour-packages-tiruppur',
    navLabel: 'Family Holidays',
    title: 'Family Holiday, Weekend Getaway & Tourist Taxi in Tiruppur | Ynd Travels',
    description:
      'Safe, comfortable family vacation cabs, weekend getaways, and custom Tamil Nadu & Kerala sightseeing tours from Tiruppur.',
    h1: 'Family Vacation & Weekend Getaway Taxis from Tiruppur',
    intro:
      'Create lasting memories with safe, comfortable family road trips, school-holiday tours, and weekend escapes tailored around your schedule.',
    highlights: [
      'Safe, family-first & women-traveller friendly service',
      'Custom multi-destination sightseeing itineraries',
      'Ample luggage room for family vacations',
      'Direct WhatsApp coordination with Ynd Travels',
    ],
    relatedKeywords: [
      'Weekend family travel from Tiruppur',
      'Custom Tamil Nadu & Kerala sightseeing cabs',
      'Safe family outstation taxi service',
    ],
    prefillDestination: 'Family Holiday Package',
  },
  {
    slug: '/coimbatore-erode-taxi-service',
    navLabel: 'Coimbatore & Erode',
    title: 'Coimbatore & Erode Outstation Taxi Service | Ynd Travels',
    description:
      'Book reliable local and outstation taxis connecting Coimbatore, Erode, Avinashi, Palladam, and Tiruppur to Ooty, Munnar, Chennai, and Bangalore.',
    h1: 'Coimbatore, Erode, Avinashi & Palladam Taxi Connections',
    intro:
      'Seamless regional connectivity across the Kongu belt—linking Tiruppur, Coimbatore, Erode, Avinashi, and Palladam to airports, hill stations, and metro cities.',
    highlights: [
      'Coimbatore to Ooty, Munnar, Kodaikanal & Chennai cabs',
      'Erode to Coimbatore Airport & Ooty transfers',
      'Avinashi & Palladam highway pickups',
      '24-hour WhatsApp & phone booking support',
    ],
    relatedKeywords: [
      'Erode to Tiruppur & Coimbatore taxi',
      'Coimbatore to Tiruppur cab service',
      'Palladam & Avinashi local/outstation cabs',
    ],
    prefillDestination: 'Coimbatore / Erode Route',
  },
  {
    slug: '/taxi-fare-booking-guide-tiruppur',
    navLabel: 'Fare & Booking Guide',
    title: 'Tiruppur Taxi Fare Policy & Direct WhatsApp Booking Guide | Ynd Travels',
    description:
      'Understand outstation taxi fares, waiting time, tolls, parking, and inter-state permits in Tiruppur. Book directly with Ynd Travels on WhatsApp.',
    h1: 'Transparent Taxi Fare Policy & Direct Booking Guide',
    intro:
      'No hidden surprises. Learn how local, airport, and outstation fares are calculated at Ynd Travels and book directly with zero broker commissions.',
    highlights: [
      'Fares depend on distance, vehicle class & waiting time',
      'Highway tolls, parking & permits clarified upfront',
      'Instant WhatsApp & direct phone confirmation',
      'Verified Tiruppur office at 15 Velampalayam',
    ],
    relatedKeywords: [
      'WhatsApp taxi booking Tiruppur',
      'Outstation cab fare & toll policy',
      'Direct no-broker taxi reservation',
    ],
    prefillDestination: 'Fare Quote Request',
  },
];

function buildRoutePage(slug, from, to, regionNote) {
  return {
    slug,
    navLabel: `${from} to ${to}`,
    title: `${from} to ${to} Taxi & Cab Booking | One-Way & Round Trip | Ynd Travels`,
    description: `Book reliable ${from} to ${to} taxi service with Ynd Travels. Clean AC Sedans, SUVs & Tempo Travellers for family, business & outstation travel. Call +91 98439 96354.`,
    h1: `${from} to ${to} Taxi & Outstation Cab Service`,
    intro: `Travel comfortably from ${from} to ${to} (${regionNote}) with Ynd Travels. Choose one-way drops or flexible round-trip packages with experienced drivers and transparent distance-based fares.`,
    highlights: [
      `Direct doorstep pickup in ${from} to ${to}`,
      'Available in Sedan, SUV, MUV & Tempo Traveller classes',
      'One-way and multi-day round-trip options',
      'Clear fare, waiting-time, toll & permit guidance upfront',
    ],
    relatedKeywords: [
      `${from} to ${to} cab booking`,
      `${from} to ${to} one way taxi`,
      `${from} to ${to} round trip family car`,
    ],
    prefillDestination: to,
  };
}

const ROUTE_SPECS = [
  ['/tiruppur-to-coimbatore-taxi', 'Tiruppur', 'Coimbatore', 'daily business, hospital & city transfers'],
  ['/tiruppur-to-chennai-taxi', 'Tiruppur', 'Chennai', 'direct intercity highway & Chennai Airport travel'],
  ['/tiruppur-to-bangalore-taxi', 'Tiruppur', 'Bangalore', 'expressway business & Bangalore Airport travel'],
  ['/tiruppur-to-madurai-taxi', 'Tiruppur', 'Madurai', 'Meenakshi Amman temple & southern corridor travel'],
  ['/tiruppur-to-salem-taxi', 'Tiruppur', 'Salem', 'NH544 business & Yercaud gateway travel'],
  ['/tiruppur-to-erode-taxi', 'Tiruppur', 'Erode', 'textile hub & railway junction transfers'],
  ['/tiruppur-to-pollachi-taxi', 'Tiruppur', 'Pollachi', 'coconut groves, Topslip & Anaimalai gateway'],
  ['/tiruppur-to-palani-taxi', 'Tiruppur', 'Palani', 'Murugan temple pilgrimage & family day trips'],
  ['/tiruppur-to-rameswaram-taxi', 'Tiruppur', 'Rameswaram', 'pilgrimage & coastal heritage road trips'],
  ['/tiruppur-to-kanyakumari-taxi', 'Tiruppur', 'Kanyakumari', 'southern coastal pilgrimage & family tours'],
  ['/tiruppur-to-trichy-taxi', 'Tiruppur', 'Trichy', 'Srirangam temple, airport & business travel'],
  ['/tiruppur-to-thanjavur-taxi', 'Tiruppur', 'Thanjavur', 'Brihadeeswarar heritage & Delta temple tours'],
  ['/tiruppur-to-kochi-taxi', 'Tiruppur', 'Kochi', 'Ernakulam, Fort Kochi & Cochin Airport travel'],
  ['/tiruppur-to-mysore-taxi', 'Tiruppur', 'Mysore', 'Mysore Palace & Karnataka heritage getaways'],
  ['/tiruppur-to-hyderabad-taxi', 'Tiruppur', 'Hyderabad', 'long-distance intercity & corporate travel'],
  ['/tiruppur-to-pondicherry-taxi', 'Tiruppur', 'Pondicherry', 'French Quarter & coastal weekend escapes'],
  ['/tiruppur-to-vellore-taxi', 'Tiruppur', 'Vellore', 'CMC hospital visits, Golden Temple & VIT travel'],
  ['/tiruppur-to-valparai-taxi', 'Tiruppur', 'Valparai', '40-hairpin scenic tea estate & waterfall drives'],
  ['/tiruppur-to-coonoor-taxi', 'Tiruppur', 'Coonoor', 'Sim’s Park & Nilgiri mountain retreats'],
  ['/tiruppur-to-kotagiri-taxi', 'Tiruppur', 'Kotagiri', 'peaceful Nilgiri tea-valley getaways'],
  ['/tiruppur-to-yercaud-taxi', 'Tiruppur', 'Yercaud', 'Shevaroy Hills weekend family trips'],
  ['/tiruppur-to-wayanad-taxi', 'Tiruppur', 'Wayanad', 'rainforest hills & Kerala spice-valley tours'],
  ['/tiruppur-to-guruvayur-taxi', 'Tiruppur', 'Guruvayur', 'temple pilgrimage & family visits in Kerala'],
  ['/tiruppur-to-thrissur-taxi', 'Tiruppur', 'Thrissur', 'cultural capital & central Kerala travel'],
  ['/tiruppur-to-kozhikode-taxi', 'Tiruppur', 'Kozhikode', 'Malabar coast & Calicut Airport travel'],
  ['/tiruppur-to-varkala-taxi', 'Tiruppur', 'Varkala', 'cliffside beach & southern Kerala holidays'],
  ['/tiruppur-to-athirapally-taxi', 'Tiruppur', 'Athirapally', 'scenic waterfall & forest road trips'],
  ['/tiruppur-to-thiruvananthapuram-taxi', 'Tiruppur', 'Thiruvananthapuram', 'Padmanabhaswamy temple & Kovalam trips'],
  ['/tiruppur-to-udumalpet-taxi', 'Tiruppur', 'Udumalpet', 'Amaravathi & Munnar gateway highway travel'],
  ['/tiruppur-to-dharapuram-taxi', 'Tiruppur', 'Dharapuram', 'local Kongu region & family travel'],
  ['/avinashi-to-coimbatore-airport-taxi', 'Avinashi', 'Coimbatore Airport', 'fast 35–45 min NH544 airport drops'],
  ['/palladam-to-coimbatore-taxi', 'Palladam', 'Coimbatore', 'daily business & airport transfers'],
  ['/coimbatore-to-tiruppur-taxi', 'Coimbatore', 'Tiruppur', 'airport/railway arrivals to Tiruppur doorstep'],
  ['/erode-to-tiruppur-taxi', 'Erode', 'Tiruppur', 'direct textile corridor intercity cabs'],
  ['/tiruppur-to-kangeyam-taxi', 'Tiruppur', 'Kangeyam', 'local & agricultural hub cab service'],
  ['/coimbatore-to-ooty-taxi', 'Coimbatore', 'Ooty', 'classic Nilgiri mountain sightseeing drives'],
  ['/coimbatore-to-munnar-taxi', 'Coimbatore', 'Munnar', 'Pollachi–Udumalpet scenic tea-hill route'],
  ['/erode-to-coimbatore-airport-taxi', 'Erode', 'Coimbatore Airport', 'punctual flight pickup & drop transfers'],
  ['/tiruppur-to-mahabalipuram-taxi', 'Tiruppur', 'Mahabalipuram', 'East Coast heritage & family tours'],
  ['/tiruppur-to-munnar-taxi', 'Tiruppur', 'Munnar', 'Western Ghats tea estates & honeymoon getaways'],
];

const NICHE_PAGES = [
  {
    slug: '/tiruppur-railway-station-taxi',
    navLabel: 'Tiruppur Railway Taxi',
    title: 'Tiruppur Railway Station & Bus Stand Pickup Taxi | Ynd Travels',
    description:
      '24-hour Tiruppur Railway Station & Bus Stand pickup and drop taxi service. Clean AC Sedans & SUVs waiting at your arrival time. Call +91 98439 96354.',
    h1: 'Tiruppur Railway Station & Bus Stand Taxi Pickups',
    intro:
      'Arrive calmly at Tiruppur Railway Station or Bus Stand with pre-arranged doorstep cab pickups for families, corporate visitors, and outstation travellers.',
    highlights: [
      '24-hour train arrival & early-morning pickups',
      'Direct drops across Tiruppur, Avinashi & Palladam',
      'Ample boot space for family luggage',
      'Instant WhatsApp & phone coordination',
    ],
    relatedKeywords: [
      'Tiruppur railway station cab',
      'Coimbatore & Erode railway station transfers',
      'Hotel & home doorstep drop',
    ],
    prefillDestination: 'Tiruppur Railway Station Pickup',
  },
  {
    slug: '/sedan-cab-rental-tiruppur',
    navLabel: 'Sedan Cab Rental',
    title: 'Sedan Car Rental With Driver in Tiruppur (4–5 Seater) | Ynd Travels',
    description:
      'Book comfortable 4–5 seater AC Sedan taxis in Tiruppur for local commutes, Coimbatore Airport drops, and outstation family trips.',
    h1: '4–5 Seater AC Sedan Rental in Tiruppur',
    intro:
      'Ideal for couples, solo executives, and small families seeking smooth highway comfort, cool AC cabins, and practical luggage capacity.',
    highlights: [
      'Comfortable 4-passenger AC seating',
      'Ideal for Coimbatore Airport & intercity trips',
      'Clean interiors & courteous chauffeurs',
      'Transparent distance & waiting-time billing',
    ],
    relatedKeywords: [
      '4 seater taxi Tiruppur',
      'Budget sedan taxi Tiruppur',
      'Outstation sedan rental',
    ],
    prefillDestination: 'Sedan Rental Tiruppur',
  },
  {
    slug: '/suv-car-rental-tiruppur',
    navLabel: 'SUV Car Rental',
    title: 'SUV Car Rental With Driver in Tiruppur (6–7 Seater) | Ynd Travels',
    description:
      'Book spacious 6–7 seater family SUVs in Tiruppur for Ooty, Munnar, Kodaikanal, corporate visits, and long-distance highway tours.',
    h1: '6–7 Seater Family SUV Rental in Tiruppur',
    intro:
      'Built for elevated hill-road stability, generous legroom, and multi-day family luggage on Ooty, Munnar, Kodaikanal, and intercity highways.',
    highlights: [
      'Spacious 6–7 passenger family comfort',
      'Elevated ground clearance for hill ghats',
      'Dual-zone AC & generous luggage bay',
      'Experienced highway & mountain drivers',
    ],
    relatedKeywords: [
      'SUV rental Tiruppur',
      '7 seater car rental Tiruppur',
      'Family SUV rental Tamil Nadu',
    ],
    prefillDestination: 'SUV Rental Tiruppur',
  },
  {
    slug: '/muv-family-car-tiruppur',
    navLabel: 'MUV Family Car',
    title: 'MUV & Multi-Seater Family Car Rental in Tiruppur | Ynd Travels',
    description:
      'Rent spacious MUVs with driver in Tiruppur for extended family trips, temple tours, and airport group transfers.',
    h1: 'Spacious MUV Family Car Rental in Tiruppur',
    intro:
      'Designed for multi-generation families travelling together comfortably on temple tours, weddings, and outstation holidays.',
    highlights: [
      'Flexible multi-row passenger seating',
      'Senior-citizen friendly easy entry',
      'Room for multi-day family suitcases',
      'One-way & round-trip availability',
    ],
    relatedKeywords: [
      'MUV rental Tiruppur',
      '6 seater & 8 seater vehicle rental Tiruppur',
      'Family trip vehicle rental',
    ],
    prefillDestination: 'MUV Family Car Rental',
  },
  {
    slug: '/tempo-traveller-rental-tiruppur',
    navLabel: 'Tempo Traveller',
    title: 'Tempo Traveller & Tourist Van Rental in Tiruppur | Ynd Travels',
    description:
      'Book high-roof Tempo Travellers and tourist vans with driver in Tiruppur for group tours, corporate offsites, school trips, and wedding guest travel.',
    h1: 'Tempo Traveller & Group Van Rental in Tiruppur',
    intro:
      'Keep your entire group together in comfort with high-roof Tempo Travellers and tourist vans tailored for weddings, corporate outings, and group pilgrimages.',
    highlights: [
      'High-roof group seating & dedicated luggage bay',
      'Ideal for wedding guests & corporate teams',
      'Multi-day Tamil Nadu & Kerala tour packages',
      'Experienced group-tour chauffeurs',
    ],
    relatedKeywords: [
      'Tempo Traveller rental Tiruppur',
      'Tourist van & mini bus rental Tiruppur',
      'Group travel vehicle Tiruppur',
    ],
    prefillDestination: 'Tempo Traveller Group Tour',
  },
  {
    slug: '/wedding-car-rental-tiruppur',
    navLabel: 'Wedding Car Rental',
    title: 'Wedding Car & Marriage Guest Transportation in Tiruppur | Ynd Travels',
    description:
      'Book coordinated wedding cars, executive sedans, and guest vans in Tiruppur for marriage functions, receptions, and airport guest pickups.',
    h1: 'Wedding & Marriage Function Guest Cab Service in Tiruppur',
    intro:
      'Ensure smooth, punctual travel for wedding guests, relatives, and VIP arrivals between Coimbatore Airport, Tiruppur hotels, and marriage halls.',
    highlights: [
      'Coordinated multi-car & van dispatch',
      'Airport & railway station guest pickups',
      'Clean, well-presented executive vehicles',
      'Dedicated WhatsApp event coordination',
    ],
    relatedKeywords: [
      'Wedding guest transportation Tiruppur',
      'Marriage function travel service',
      'Reception guest taxi service',
    ],
    prefillDestination: 'Wedding & Event Transport',
  },
  {
    slug: '/one-way-drop-taxi-tiruppur',
    navLabel: 'One-Way Drop Taxi',
    title: 'One-Way Drop Taxi Service from Tiruppur | Intercity Cabs | Ynd Travels',
    description:
      'Book affordable one-way outstation drop taxis from Tiruppur to Coimbatore Airport, Chennai, Bangalore, Erode, Salem, Trichy, and Kochi.',
    h1: 'One-Way Intercity Drop Taxi from Tiruppur',
    intro:
      'Travel point-to-point across Tamil Nadu, Kerala, and Karnataka with convenient one-way cab drops and upfront fare clarity.',
    highlights: [
      'Point-to-point one-way intercity drops',
      'Zero broker direct WhatsApp booking',
      'Available 24/7 for airport & city drops',
      'Sedan, SUV & MUV categories available',
    ],
    relatedKeywords: [
      'Tiruppur to Chennai one way cab',
      'Tiruppur to Bangalore one way cab',
      'Tiruppur to Coimbatore one way cab',
    ],
    prefillDestination: 'One-Way Drop Taxi',
  },
  {
    slug: '/24-hour-taxi-service-tiruppur',
    navLabel: '24/7 Taxi Tiruppur',
    title: '24 Hour Taxi & Emergency Cab Service in Tiruppur | Ynd Travels',
    description:
      'Need a reliable 24-hour taxi in Tiruppur for early-morning airport drops, late-night railway pickups, or urgent outstation travel? Call +91 98439 96354.',
    h1: '24-Hour Reliable Taxi Service in Tiruppur',
    intro:
      'Day or night, Ynd Travels coordinates safe, punctual pickups across Tiruppur for early-morning flights, late-night arrivals, and family travel.',
    highlights: [
      'Round-the-clock advance & immediate enquiries',
      'Safe taxi service for families & women travellers',
      'Verified Tiruppur hub at 15 Velampalayam',
      'Direct phone & WhatsApp support',
    ],
    relatedKeywords: [
      'Early morning airport taxi Tiruppur',
      'Late night airport cab Tiruppur',
      'Safe taxi for women travellers Tiruppur',
    ],
    prefillDestination: '24/7 Taxi Enquiry',
  },
];

export const SEO_PAGES = [
  ...CORE_PAGES,
  ...ROUTE_SPECS.map(([slug, from, to, note]) => buildRoutePage(slug, from, to, note)),
  ...NICHE_PAGES,
];
