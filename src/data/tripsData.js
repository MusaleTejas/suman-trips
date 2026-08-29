export const BUSINESS_INFO = {
  name: "SUMAN TRIPS",
  tagline: "Making Your Journey Memorable",
  owner: "Vivek Parshuram Katare",
  phone: "9096477967",
  phoneFormatted: "+91 9096477967",
  whatsappNumber: "919096477967",
  email: "vivekkatarep@gmail.com",
  location: "Kalubai Nagar, Wagholi, Pune, Maharashtra 412207",
  locationCity: "Pune, Maharashtra, India",
  googleMapsUrl: "https://maps.app.goo.gl/fy2AAED6MfjAH9BB6",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=Suman+tours+and+travels,+Kalubai+Nagar,+Wagholi,+Pune,+Maharashtra+412207&t=&z=15&ie=UTF8&iwloc=&output=embed",
  instagramUrl: "https://www.instagram.com/suman_trips_7004",
  instagramHandle: "@suman_trips_7004",
  logo: "/assets/logo.png",
  hours: "24/7 Cab & Tour Booking Service",
  experienceYears: "5+ Years of Safe Travels",
  tripsCompleted: "2,500+ Trips Completed",
  happyCustomers: "4,000+ Happy Travelers",
  vehiclesCount: "Verified Premium Fleet"
};

export const TRIP_TYPES = [
  "Pune Darshan",
  "Airport Pickup & Drop",
  "Outstation Trip",
  "One Way Trip",
  "Round Trip",
  "Family Trip",
  "Couple Trip",
  "Wedding Trip",
  "Corporate Travel",
  "Group Trip",
  "Customized Trip"
];

export const VEHICLES = [
  {
    id: "swift-dzire",
    name: "Swift Dzire",
    type: "Sedan (Premium Economy)",
    capacity: "4 Passengers + 1 Driver",
    seating: "4+1 Seater",
    luggage: "2 Large + 2 Small Bags",
    ac: "Dual Zone AC / Powerful Climate Control",
    fuelType: "CNG / Petrol (Ultra Clean)",
    bestFor: "Couples, solo travelers, small families, airport transfers, city rides",
    shortDesc: "Comfortable and fuel-efficient sedan, ideal for couples, individuals, and small families for city & outstation travel.",
    features: [
      "Comfortable Pushback Seats",
      "Spacious Boot Space",
      "Bluetooth & Charging Points",
      "Neat & Sanitized Interiors",
      "Punctual & Courteous Driver"
    ],
    image: "/assets/swift-dzire.jpg",
    rateIndicator: "Economical & Best Value"
  },
  {
    id: "ertiga",
    name: "Maruti Suzuki Ertiga",
    type: "MUV (Family & Group Cruiser)",
    capacity: "6 Passengers + 1 Driver",
    seating: "6+1 Seater",
    luggage: "3 Large + 3 Small Bags",
    ac: "Front & Rear AC Vents with Roof Blower",
    fuelType: "Petrol / Hybrid",
    bestFor: "Family vacations, group tours, Pune Darshan, outstation sightseeing",
    shortDesc: "Spacious 6+1 seater multi-utility vehicle offering generous legroom and comfort for family & group travel across Maharashtra.",
    features: [
      "Flexible 3-Row Seating",
      "Dedicated Rear AC Controls",
      "High Ground Clearance for Ghats",
      "Smooth Long-Drive Suspension",
      "Ample Luggage & Headroom"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/2017_Suzuki_Ertiga_GX_%28front%29%2C_Kemayoran%2C_Central_Jakarta.jpg",
    rateIndicator: "Most Popular for Families"
  },
  {
    id: "innova",
    name: "Toyota Innova / Crysta",
    type: "Premium Luxury MUV",
    capacity: "6-7 Passengers + 1 Driver",
    seating: "7+1 Seater",
    luggage: "4 Large + 4 Medium Bags",
    ac: "Independent Automatic Climate Control",
    fuelType: "Diesel / Smooth Power",
    bestFor: "Long-distance outstation, corporate VIPs, luxury family tours, weddings",
    shortDesc: "Premium, ultra-spacious, and rugged luxury vehicle engineered for unmatched long-distance comfort and ghat road stability.",
    features: [
      "Plush Captain / Bench Seats",
      "Superb Highway Riding Stability",
      "Generous Legroom across all rows",
      "Fast Mobile Charging Ports",
      "Large Luggage Carrier Available"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg",
    rateIndicator: "Premium Luxury & Comfort"
  }
];

export const SERVICES = [
  {
    id: "pune-darshan",
    title: "Pune Darshan",
    icon: "Landmark",
    shortDesc: "Explore the famous attractions, historic wadas, hill temples, and museums of Pune comfortably.",
    fullDesc: "Experience the rich culture and heritage of the cultural capital of Maharashtra. Our customized Pune Darshan packages take you to Shaniwar Wada, Dagdusheth Ganpati, Sinhagad Fort, Aga Khan Palace, and more with knowledgeable local drivers.",
    highlights: ["Doorstep Pickup & Drop", "Flexible Half-Day / Full-Day Slots", "Cover 10+ Heritage & Nature Sites", "Air-Conditioned Comfort"],
    idealFor: "Tourists, Families, Visiting Guests",
    image: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "airport-pickup-drop",
    title: "Airport Pickup & Drop",
    icon: "Plane",
    shortDesc: "Reliable and punctual airport transportation to/from Pune Airport (PNQ) & Mumbai Airport (BOM).",
    fullDesc: "Never miss a flight with our guaranteed on-time airport transfer service. We track your flight timings to ensure prompt pickup and drop at any hour, day or night.",
    highlights: ["24/7 Flight Tracking", "Zero Waiting Stress", "Clean Boot for Large Luggage", "Pune & Mumbai Airport Connectivity"],
    idealFor: "Business Travelers, International Flyers, Families",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "local-cab-service",
    title: "Local Cab Service",
    icon: "Car",
    shortDesc: "Comfortable, hassle-free transportation within Pune and PCMC for daily errands and meetings.",
    fullDesc: "Need a dedicated car and driver for a day of city shopping, medical visits, business meetings, or visiting relatives? Our hourly packages give you maximum convenience.",
    highlights: ["4 Hr / 8 Hr / 12 Hr Packages", "Courteous Local Drivers", "Clean & AC Cabs", "Instant On-Call Dispatch"],
    idealFor: "City Commuters, Shoppers, Executives",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "outstation-trips",
    title: "Outstation Trips",
    icon: "MapPin",
    shortDesc: "Travel to beautiful destinations across Maharashtra and India with dependable highway drivers.",
    fullDesc: "Planning a weekend getaway or an extended holiday? We provide well-maintained vehicles with seasoned highway drivers who know all scenic routes, ghat roads, and clean rest stops.",
    highlights: ["Transparent Per-KM & Package Rates", "Expert Ghat & Expressway Drivers", "No Hidden Night Charges", "Round Trip & Multi-City"],
    idealFor: "Vacationers, Hill Station Lovers, Pilgrimages",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "one-way-round-trips",
    title: "One Way & Round Trips",
    icon: "ArrowLeftRight",
    shortDesc: "Flexible travel according to customer requirements with transparent pricing and zero return pressure.",
    fullDesc: "Pay only for what you travel! Book affordable one-way cabs between Pune, Mumbai, Nashik, Kolhapur, Shirdi, and Satara without paying two-way toll charges.",
    highlights: ["Economical One-Way Fares", "Toll & State Tax Transparency", "Flexible Pickup Times", "Door-to-Door Service"],
    idealFor: "Relocations, Single-Leg Travelers, College Students",
    image: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "family-trips",
    title: "Family Trips",
    icon: "Users",
    shortDesc: "Comfortable and safe vehicles designed for delightful family journeys and senior citizens.",
    fullDesc: "We prioritize safety and relaxed pacing for family tours. Our drivers assist with luggage, accommodate tea breaks, and ensure a gentle ride for children and seniors.",
    highlights: ["Child & Senior Citizen Friendly", "Smooth Suspension & Reclining Seats", "Flexible Sightseeing Schedule", "Music of Your Choice"],
    idealFor: "Joint Families, Kids, Senior Parents",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "couple-trips",
    title: "Couple Trips",
    icon: "Heart",
    shortDesc: "Comfortable, private, and memorable journeys for couples to scenic romantic destinations.",
    fullDesc: "Discover cozy resorts in Mahabaleshwar, sunset spots in Lonavala, or quiet beach stays in Alibaug. Enjoy peaceful rides with discreet, polite chauffeurs.",
    highlights: ["100% Privacy & Comfort", "Custom Romantic Itineraries", "Clean & Odor-Free Vehicles", "Scenic Photo Stops Allowed"],
    idealFor: "Honeymooners, Anniversaries, Weekend Escapes",
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wedding-transportation",
    title: "Wedding Transportation",
    icon: "Sparkles",
    shortDesc: "Transportation solutions for weddings, baraat, guest logistics, and special celebratory events.",
    fullDesc: "Take the stress out of wedding transport. We handle guest pickups from airports and railway stations, hotel-to-venue shuttles, and decorated bridal entry cars.",
    highlights: ["Fleet of Uniform Cabs", "Dedicated Fleet Coordinator", "On-Time Guest Transfers", "Special Floral Car Decoration on Request"],
    idealFor: "Wedding Planners, Bride & Groom Families",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "corporate-travel",
    title: "Corporate Travel",
    icon: "Briefcase",
    shortDesc: "Professional transportation for businesses, client visits, IT corridors, and employee mobility.",
    fullDesc: "Punctual, professional chauffeurs in clean, formal cabs for client visits across Hinjawadi, Magarpatta, Kharadi, Chakan, and outstation corporate retreats.",
    highlights: ["GST Invoicing Available", "Formal & Verified Chauffeurs", "Priority Booking Support", "Monthly Billing Accounts"],
    idealFor: "IT Firms, Corporate Executives, Delegates",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "group-travel",
    title: "Group Travel",
    icon: "Users2",
    shortDesc: "Comfortable travel solutions for large groups, college reunions, office outings, and trekking clubs.",
    fullDesc: "Coordinate multiple Ertiga and Innova cabs or group convoys for memorable group vacations, trekking camps in Sahyadris, and pilgrimage Yatras.",
    highlights: ["Multi-Vehicle Convoy Coordination", "High Luggage Capacities", "Cost-Effective Group Packages", "Coordinated Rest Stops"],
    idealFor: "Friends Groups, Trekking Teams, Pilgrim Groups",
    image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "customized-packages",
    title: "Customized Packages",
    icon: "Compass",
    shortDesc: "Create personalized travel plans according to your exact budget, schedule, and preferences.",
    fullDesc: "Whether it is an Ashtavinayak Darshan, Konkan Beach trail, Western Ghats waterfall hunt, or a customized multi-day Maharashtra tour, Vivek Katare and team craft the perfect plan.",
    highlights: ["100% Customized Route", "Hotel & Stay Recommendations", "Personalized Itinerary Planning", "24/7 Travel Assistance"],
    idealFor: "Custom Travelers, Photographers, Solo Explorers",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80"
  }
];

export const DESTINATIONS = [
  {
    id: "lonavala",
    name: "Lonavala & Khandala",
    category: "Hill Station",
    distance: "65 km from Pune",
    duration: "1.5 - 2 Hours",
    highlights: "Bhushi Dam, Tiger Point, Karla Caves, Rajmachi Fort, Chikki Markets",
    description: "The jewel of the Sahyadri mountains, famous for lush green valleys, misty waterfalls, viewpoint cliffs, and fresh chikki snacks.",
    bestTime: "June to February",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "mahabaleshwar",
    name: "Mahabaleshwar & Panchgani",
    category: "Hill Station",
    distance: "120 km from Pune",
    duration: "3 - 3.5 Hours",
    highlights: "Venna Lake, Arthur's Seat, Mapro Garden, Table Land, Strawberry Farms",
    description: "Maharashtra's highest hill station renowned for strawberry fields, deep green canyons, panoramic sunrise points, and cool mountain breezes.",
    bestTime: "Year-Round (Best Oct - June)",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "tamhini-ghat",
    name: "Tamhini Ghat",
    category: "Scenic Ghat",
    distance: "70 km from Pune",
    duration: "2 Hours",
    highlights: "Roaring Waterfalls, Plus Valley View, Dense Fog, Mulshi Backwaters",
    description: "A monsoon paradise connecting Pune to the Konkan coast, surrounded by dramatic waterfalls, emerald hills, and dense tropical foliage.",
    bestTime: "July to October (Monsoon Peak)",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "malshej-ghat",
    name: "Malshej Ghat",
    category: "Scenic Ghat",
    distance: "135 km from Pune",
    duration: "3.5 Hours",
    highlights: "Flamingos at Pimpalgaon Joga Dam, Misty Cliffs, Harishchandragad",
    description: "A breathtaking mountain pass nestled in the Western Ghats known for pink flamingos, cascading roadside waterfalls, and historic forts.",
    bestTime: "July to November",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "mulshi",
    name: "Mulshi Lake & Dam",
    category: "Weekend Getaway",
    distance: "45 km from Pune",
    duration: "1 - 1.5 Hours",
    highlights: "Mulshi Dam, Waterfront Eco-Resorts, Valleys, Campgrounds",
    description: "A tranquil lake escape right next to Pune, ideal for peaceful family day picnics, camping under stars, and scenic waterfront drives.",
    bestTime: "Monsoon & Winter",
    image: "/assets/mulshi-lake.jpg"
  },
  {
    id: "goa",
    name: "Goa (North & South)",
    category: "Beach & Party",
    distance: "450 km from Pune",
    duration: "8 - 9 Hours",
    highlights: "Baga & Calangute Beach, Old Goa Churches, Dudhsagar Falls, Nightlife",
    description: "India's premier beach state. Travel comfortably in an Innova or Ertiga with experienced drivers who navigate the ghats with utmost safety.",
    bestTime: "October to May",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "alibaug",
    name: "Alibaug & Kashid",
    category: "Beach & Coastal",
    distance: "140 km from Pune",
    duration: "3.5 - 4 Hours",
    highlights: "Kolaba Fort, Kashid White Sand Beach, Murud Janjira, Fresh Seafood",
    description: "A coastal heaven known for clean beaches, historic sea forts, coconut groves, water sports, and tranquil seaside homestays.",
    bestTime: "October to April",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "konkan",
    name: "Konkan Coastal Trail (Ratnagiri, Ganpatipule)",
    category: "Beach & Coastal",
    distance: "300 km from Pune",
    duration: "6 - 7 Hours",
    highlights: "Ganpatipule Ganpati Temple, Aare Ware Beach, Alphonso Orchards, Jaigad",
    description: "Experience the pristine virgin beaches, red soil roads, swaying betel nut trees, ancient coastal temples, and divine Konkani cuisine.",
    bestTime: "October to March",
    image: "https://images.unsplash.com/photo-1520483601560-389dff434fdf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "amboli-ghat",
    name: "Amboli Ghat",
    category: "Scenic Ghat",
    distance: "340 km from Pune",
    duration: "7 Hours",
    highlights: "Amboli Waterfall, Hiranyakeshi River Source, Sunset Point, Flora & Fauna",
    description: "The Cherrapunji of Maharashtra, this eco-hotspot in South Maharashtra receives heavy rainfall, creating spectacular waterfalls and exotic biodiversity.",
    bestTime: "June to October",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "naneghat",
    name: "Naneghat & Junnar",
    category: "Heritage & Trekking",
    distance: "120 km from Pune",
    duration: "3 Hours",
    highlights: "Ancient Toll Stone Pot, Brahmi Inscriptions, Reverse Waterfall, Shivneri Fort",
    description: "An ancient mountain pass dating back to the Satavahana dynasty, famous for reverse waterfalls during monsoon and dramatic cliff views.",
    bestTime: "July to January",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "varandha-ghat",
    name: "Varandha Ghat",
    category: "Scenic Ghat",
    distance: "105 km from Pune",
    duration: "3 Hours",
    highlights: "Shivtharghal Cave, Countless Waterfalls, Deep Valleys, Hot Kanda Bhaji",
    description: "A thrilling and secluded mountain pass connecting Bhor to Mahad, rich with historical associations to Sant Ramdas Maharaj and raw Sahyadri beauty.",
    bestTime: "Monsoon Season",
    image: "/assets/varandha-ghat.jpg"
  }
];

export const PUNE_DARSHAN_LANDMARKS = [
  {
    id: "shaniwar-wada",
    name: "Shaniwar Wada",
    category: "Heritage Fort & Palace",
    timing: "8:00 AM - 6:30 PM",
    description: "The historical 18th-century seven-storied fortification seat of the Peshwa rulers of the Maratha Empire, known for Delhi Darwaza and grand stone ramparts.",
    image: "/assets/shaniwarwada.jpg"
  },
  {
    id: "dagdusheth-ganpati",
    name: "Shrimant Dagdusheth Halwai Ganpati",
    category: "Sacred Temple",
    timing: "6:00 AM - 10:30 PM",
    description: "One of Maharashtra's most revered and iconic temples, visited by thousands of devotees daily, adorned with gold and spiritual elegance.",
    image: "/assets/dagdusheth-ganpati.jpg"
  },
  {
    id: "aga-khan-palace",
    name: "Aga Khan Palace",
    category: "National Monument",
    timing: "9:00 AM - 5:30 PM",
    description: "A majestic Italian-arched palace where Mahatma Gandhi, Kasturba Gandhi, and Sarojini Naidu were held during the Quit India Movement. Houses Gandhi's memorials.",
    image: "/assets/aga-khan-palace.jpg"
  },
  {
    id: "sinhagad-fort",
    name: "Sinhagad Fort",
    category: "Historic Hill Fortress",
    timing: "6:00 AM - 6:00 PM",
    description: "Perched 1,300 meters above sea level, the historic fort of Tanaji Malusare offering sweeping panoramic views of Pune, famous for authentic pitla bhakri and kanda bhaji.",
    image: "/assets/sinhagad-fort.jpg"
  },
  {
    id: "parvati-hill",
    name: "Parvati Hill & Temple",
    category: "Hilltop Temple",
    timing: "5:00 AM - 8:00 PM",
    description: "Historic hillock offering a bird's eye view over the entire city of Pune with ancient temples built during the Peshwa era.",
    image: "/assets/parvati-hill.jpg"
  },
  {
    id: "kelkar-museum",
    name: "Raja Dinkar Kelkar Museum",
    category: "Art & Artifacts Museum",
    timing: "10:00 AM - 5:30 PM",
    description: "Houses a breathtaking collection of over 20,000 artifacts, musical instruments, sculptures, carved wooden doors, and the reconstructed Mastani Mahal.",
    image: "/assets/kelkar-museum.jpg"
  },
  {
    id: "osho-garden",
    name: "Osho Garden & Koregaon Park",
    category: "Zen Garden & Nature",
    timing: "6:00 AM - 9:00 AM & 3:00 PM - 6:00 PM",
    description: "A tranquil Japanese-style Zen garden with meandering natural streams, wooden bridges, bamboo groves, and meditative stone paths.",
    image: "/assets/osho-garden.jpg"
  },
  {
    id: "taljai-temple",
    name: "Taljai Temple & Forest",
    category: "Nature & Forest Hill",
    timing: "5:00 AM - 7:00 PM",
    description: "A serene forest hill in southern Pune with a peaceful Taljai Mata temple, home to peacocks, migrating birds, and scenic walking trails.",
    image: "/assets/taljai-temple.jpg"
  },
  {
    id: "pataleshwar-caves",
    name: "Pataleshwar Cave Temple",
    category: "8th-Century Rock-Cut Monument",
    timing: "8:30 AM - 5:30 PM",
    description: "An ancient monolithic rock-cut cave temple dedicated to Lord Shiva, carved out of a single basalt rock during the Rashtrakuta period on JM Road.",
    image: "/assets/pataleshwar-caves.jpg"
  },
  {
    id: "empress-garden",
    name: "Empress Garden",
    category: "Botanical Garden",
    timing: "9:30 AM - 6:30 PM",
    description: "Sprawling 39-acre British-era botanical garden near Pune Camp, filled with rare tropical trees, flower exhibitions, and calm leafy canopies.",
    image: "/assets/empress-garden.jpg"
  },
  {
    id: "khadakwasla-dam",
    name: "Khadakwasla Dam & Chowpatty",
    category: "Lake & Sunset Point",
    timing: "Open All Day",
    description: "The primary water reservoir of Pune surrounded by hills, famous for evening sunsets, cool winds, roasted sweet corn (bhutta), and waterfront snacks.",
    image: "/assets/khadakwasla-dam.jpg"
  },
  {
    id: "vetal-tekdi",
    name: "Vetal Tekdi (ARAI Hill)",
    category: "Highest City Peak",
    timing: "Open All Day",
    description: "The highest natural geographic point within Pune city limits (2,600 ft), beloved by nature lovers, joggers, and bird watchers for sunrise views.",
    image: "/assets/vetal-tekdi.jpg"
  },
  {
    id: "sppu-campus",
    name: "Savitribai Phule Pune University",
    category: "Heritage University Campus",
    timing: "Open Campus",
    description: "Known as the 'Oxford of the East', featuring the iconic British-era Main Building with Italian gothic architecture, clock tower, and sprawling green grounds.",
    image: "/assets/sppu-pune.jpg"
  },
  {
    id: "mulshi-lake",
    name: "Mulshi Lake",
    category: "Scenic Nature Escape",
    timing: "Open All Day",
    description: "A scenic reservoir tucked into the Western Ghats just a short scenic drive from Pune, ideal for waterfall hopping and serene lakeside views.",
    image: "/assets/mulshi-lake.jpg"
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: "ShieldCheck",
    title: "Safe & Reliable Travel",
    desc: "Rigorous safety checks, verified driver credentials, and zero-compromise road discipline on city and highway routes."
  },
  {
    icon: "UserCheck",
    title: "Experienced Drivers",
    desc: "Polite, licensed chauffeurs with deep route knowledge across Pune, Western Ghats, and Maharashtra highways."
  },
  {
    icon: "Sparkles",
    title: "Clean & Comfortable Vehicles",
    desc: "Immaculately sanitized Swift Dzire, Ertiga, and Innova cabs with fully functioning air conditioning and fresh interiors."
  },
  {
    icon: "Clock",
    title: "On-Time Service Guaranteed",
    desc: "We value your precious time. Punctual doorstep pickups for airport transfers, corporate meets, and holiday departures."
  },
  {
    icon: "BadgePercent",
    title: "Affordable & Transparent Pricing",
    desc: "Clear upfront quotes with no hidden surprises, fair per-KM and fixed package tariffs."
  },
  {
    icon: "Sliders",
    title: "Customized Travel Plans",
    desc: "Flexible itineraries tailored to your family's pace, preferred stops, hotel locations, and budget."
  },
  {
    icon: "Headphones",
    title: "24/7 Professional Support",
    desc: "Round-the-clock booking assistance and live journey support via direct call and instant WhatsApp."
  },
  {
    icon: "HeartHandshake",
    title: "Comfortable Family Travel",
    desc: "Special care for children and senior citizens with smooth driving, comfortable seating, and gentle road pacing."
  },
  {
    icon: "CheckCircle",
    title: "Easy & Quick Booking Process",
    desc: "Book in under 60 seconds online or via a quick WhatsApp message directly with Vivek Katare."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rahul Deshmukh",
    location: "Kothrud, Pune",
    rating: 5,
    tripType: "Family Trip to Mahabaleshwar",
    comment: "Booked an Ertiga with Suman Trips for a 3-day family tour to Mahabaleshwar. Vivek ji provided a very clean car and an extremely courteous driver. Driving in the ghats was very smooth. Highly recommended!",
    date: "August 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Pooja & Sameer Shinde",
    location: "Wakad, Pune",
    rating: 5,
    tripType: "Pune Darshan Tour",
    comment: "Took the full day Pune Darshan package for our relatives visiting from Nagpur. Covered Shaniwar Wada, Dagdusheth Ganpati, Sinhagad, and Kelkar Museum comfortably without any parking hassle. 10/10 service!",
    date: "July 2026",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Amitabh Kulkarni",
    location: "Hinjawadi, Pune",
    rating: 5,
    tripType: "Airport Drop to Mumbai (T2)",
    comment: "Had an early morning 4 AM international flight from Mumbai. The driver reached our Wakad home 15 minutes before time. Smooth drive on expressway, clean Swift Dzire, very professional.",
    date: "August 2026",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 4,
    name: "Sneha Patil",
    location: "Viman Nagar, Pune",
    rating: 5,
    tripType: "Monsoon Trip to Tamhini Ghat & Mulshi",
    comment: "Amazing weekend trip to Tamhini Ghat with my college friends. The driver knew the best safe waterfall spots and roadside restaurants for hot bhaji. Best rates in Pune!",
    date: "July 2026",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 5,
    name: "Dr. Vikram Joshi",
    location: "Aundh, Pune",
    rating: 5,
    tripType: "Outstation Trip to Goa",
    comment: "Travelled with elderly parents to South Goa in their Toyota Innova. Vivek Katare personally coordinated the journey. Excellent vehicle condition, very gentle driving throughout the Amboli ghat.",
    date: "June 2026",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 6,
    name: "Rohan & Neha Mehta",
    location: "Baner, Pune",
    rating: 5,
    tripType: "Couple Trip to Lonavala",
    comment: "Booking was effortless over WhatsApp. Got immediate confirmation. Car was spotless and the driver was very respectful. Will definitely book all our future trips with Suman Trips.",
    date: "August 2026",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
  }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Tamhini Ghat Monsoon Waterfalls",
    category: "Destinations",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80",
    caption: "Scenic drive through the lush green Tamhini Ghat during monsoon."
  },
  {
    id: 2,
    title: "Shaniwar Wada Historical Facade",
    category: "Pune Darshan",
    image: "/assets/shaniwarwada.jpg",
    caption: "The majestic Delhi Darwaza of Shaniwar Wada in Pune."
  },
  {
    id: 3,
    title: "Toyota Innova Crysta Premium MUV",
    category: "Vehicles",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg",
    caption: "Spacious premium Innova Crysta ready for comfortable highway journeys."
  },
  {
    id: 4,
    title: "Mahabaleshwar Mountain Valley",
    category: "Destinations",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80",
    caption: "Breathtaking views from Arthur's Seat in Mahabaleshwar."
  },
  {
    id: 5,
    title: "Aga Khan Palace Monument",
    category: "Pune Darshan",
    image: "/assets/aga-khan-palace.jpg",
    caption: "Historical arches and gardens of Aga Khan Palace, Pune."
  },
  {
    id: 6,
    title: "Maruti Suzuki Ertiga 6+1 Seater",
    category: "Vehicles",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/2017_Suzuki_Ertiga_GX_%28front%29%2C_Kemayoran%2C_Central_Jakarta.jpg",
    caption: "Clean, comfortable 6+1 seater Ertiga ideal for family vacations across Maharashtra."
  },
  {
    id: 7,
    title: "Lonavala Tiger Point Foggy Morning",
    category: "Destinations",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
    caption: "Early morning misty valleys in Lonavala hill station."
  },
  {
    id: 8,
    title: "Sinhagad Fort Mountain Trail",
    category: "Pune Darshan",
    image: "/assets/sinhagad-fort.jpg",
    caption: "Historic ramparts and windy peaks of Sinhagad Fort near Pune."
  },
  {
    id: 9,
    title: "Swift Dzire Sedan Fleet",
    category: "Vehicles",
    image: "/assets/swift-dzire.jpg",
    caption: "Pristine Swift Dzire offering smooth economical travel for couples & families."
  },
  {
    id: 10,
    title: "Konkan Coastal Sunset Road",
    category: "Customer Trips",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    caption: "Happy customer road trip along the pristine Konkan coastal highway."
  },
  {
    id: 11,
    title: "Mulshi Lake Waterfront Camping Drive",
    category: "Customer Trips",
    image: "/assets/mulshi-lake.jpg",
    caption: "Family weekend getaway along the banks of Mulshi Dam."
  },
  {
    id: 12,
    title: "Varandha Ghat Scenic Drive",
    category: "Customer Trips",
    image: "/assets/varandha-ghat.jpg",
    caption: "Thrilling mountain pass road trip through Varandha Ghat."
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: "post-1",
    caption: "Exploring the misty trails of Western Ghats with Suman Trips! Book your weekend getaway today. 🚗✨ #SumanTrips #PuneTravel #MaharashtraTourism",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80",
    likes: "248",
    comments: "19"
  },
  {
    id: "post-2",
    caption: "Pune Darshan in full swing! Heritage, culture, and divine blessings at Dagdusheth Ganpati. 🙏🕉️ #PuneDarshan #HeritageTour #SumanTrips",
    image: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=600&q=80",
    likes: "312",
    comments: "27"
  },
  {
    id: "post-3",
    caption: "Our sparkling clean Ertiga ready for an outstation family road trip to Mahabaleshwar. 🍓⛰️ #FamilyRoadTrip #ErtigaPune #SafeTravels",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/2017_Suzuki_Ertiga_GX_%28front%29%2C_Kemayoran%2C_Central_Jakarta.jpg",
    likes: "185",
    comments: "14"
  },
  {
    id: "post-4",
    caption: "Monsoon vibes at Lonavala Tiger Point! Making Your Journey Memorable with Suman Trips. 🌧️☕ #LonavalaDiaries #WeekendEscape",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    likes: "420",
    comments: "35"
  }
];

export const FAQS = [
  {
    q: "How can I book a cab or tour with SUMAN TRIPS?",
    a: "Booking is simple and fast! You can fill out the Quick Booking Form on our website, call us directly at 9096477967, or click the WhatsApp button to send your travel date, pickup location, destination, and passenger count. We will confirm your vehicle instantly."
  },
  {
    q: "How do I contact Suman Trips?",
    a: "You can reach owner Vivek Parshuram Katare directly via phone call or WhatsApp at +91 9096477967, or email vivekkatarep@gmail.com. We operate 24 hours a day, 7 days a week."
  },
  {
    q: "Do you provide airport pickup and drop services?",
    a: "Yes! We provide 24/7 dedicated airport pickup and drop services for Pune Airport (Lohegaon/PNQ) and Mumbai Chhatrapati Shivaji Maharaj International Airport (BOM / T1 & T2) with flight-tracking and on-time guarantees."
  },
  {
    q: "Which vehicles are available in your fleet?",
    a: "We offer verified, well-maintained air-conditioned vehicles: Swift Dzire (Sedan, 4+1 seater for couples and small families), Maruti Suzuki Ertiga (Spacious 6+1 seater MUV for families), and Toyota Innova / Crysta (Premium luxury 7+1 seater for outstation trips and VIP travel)."
  },
  {
    q: "Can I customize my trip or sightseeing itinerary?",
    a: "Absolutely! We specialize in tailored itineraries for Pune Darshan, Western Ghats waterfalls, Konkan coastal drives, Ashtavinayak pilgrimages, and multi-day vacations. Let us know your preferred spots and we will design the best route."
  },
  {
    q: "Do you provide outstation cabs from Pune?",
    a: "Yes, we operate outstation cab services across Maharashtra and neighboring states including Lonavala, Mahabaleshwar, Tamhini Ghat, Goa, Alibaug, Shirdi, Nashik, Kolhapur, Lavasa, and Malshej Ghat for one-way as well as round trips."
  },
  {
    q: "Are the vehicle rates transparent? Are toll and parking charges included?",
    a: "We believe in 100% transparency. When you inquire, we provide clear fixed package prices or per-KM rates. Toll, parking, and state permit charges are clearly stated before the journey begins with zero hidden fees."
  },
  {
    q: "Are your drivers experienced and verified?",
    a: "Yes, all our drivers are background-verified, licensed, professional, and courteous with years of experience navigating Maharashtra city traffic, expressways, and steep ghat roads."
  }
];
