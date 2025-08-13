const dummyData={


quests : [
    {
      questId: "quest_001",
      title: "Coffee Shop Explorer",
      description: "Visit 3 different coffee shops in your neighborhood and try a new drink at each one. Document your experience with photos and notes.",
      date: "2025-07-26",
      level: "easy"
    },
    {
      questId: "quest_002",
      title: "Urban Photography Challenge",
      description: "Capture 15 unique architectural details in your city. Focus on patterns, textures, and geometric shapes that tell a story.",
      date: "2025-07-25",
      level: "medium"
    },
    {
      questId: "quest_003",
      title: "Street Art Discovery",
      description: "Find and photograph 10 pieces of street art or murals in different neighborhoods. Research the artists behind at least 3 of them.",
      date: "2025-07-24",
      level: "medium"
    },
    {
      questId: "quest_004",
      title: "Local History Detective",
      description: "Uncover the history of 5 historical landmarks in your area. Interview at least one local resident who has lived there for over 20 years.",
      date: "2025-07-23",
      level: "hard"
    },
    {
      questId: "quest_005",
      title: "Food Truck Marathon",
      description: "Try food from 7 different food trucks in one day. Rate each meal and create a mini food blog post about your adventure.",
      date: "2025-07-22",
      level: "hard"
    },
    {
      questId: "quest_006",
      title: "Sunrise Seeker",
      description: "Wake up early and watch the sunrise from a scenic location. Bring a journal and write about your experience while enjoying the morning light.",
      date: "2025-07-21",
      level: "easy"
    },
    {
      questId: "quest_007",
      title: "Underground Explorer",
      description: "Navigate the entire subway/metro system in your city without using GPS. Map out alternative routes and discover hidden station artwork.",
      date: "2025-07-20",
      level: "extreme"
    },
    {
      questId: "quest_008",
      title: "Random Acts of Kindness",
      description: "Perform 5 random acts of kindness for strangers throughout the day. Document the reactions and how it made you feel.",
      date: "2025-07-19",
      level: "easy"
    },
    {
      questId: "quest_009",
      title: "Night Market Adventure",
      description: "Explore a night market or late-night food scene. Try 3 dishes you've never had before and learn about their cultural significance.",
      date: "2025-07-18",
      level: "medium"
    },
    {
      questId: "quest_010",
      title: "Vertical City Challenge",
      description: "Visit the highest and lowest accessible points in your city in a single day. Document the contrast in perspectives and experiences.",
      date: "2025-07-17",
      level: "extreme"
    },
    {
      questId: "quest_011",
      title: "Library Treasure Hunt",
      description: "Visit your local library and find 3 books recommended by strangers. Read the first chapter of each and write a brief review.",
      date: "2025-07-16",
      level: "easy"
    }
  ],
  
  // (B) BADGES DATA
  badges : [
    {
      badgeId: "badge_001",
      name: "Coffee Connoisseur",
      imageUrl: "https://example.com/badges/coffee-cup.png",
      criteria: "Complete 5 coffee-related quests",
      level: "easy"
    },
    {
      badgeId: "badge_002",
      name: "Urban Explorer",
      imageUrl: "https://example.com/badges/city-skyline.png",
      criteria: "Discover 25 unique locations in your city",
      level: "medium"
    },
    {
      badgeId: "badge_003",
      name: "Art Enthusiast",
      imageUrl: "https://example.com/badges/palette.png",
      criteria: "Document 50 pieces of public art",
      level: "medium"
    },
    {
      badgeId: "badge_004",
      name: "History Buff",
      imageUrl: "https://example.com/badges/ancient-scroll.png",
      criteria: "Complete 10 historical research quests",
      level: "hard"
    },
    {
      badgeId: "badge_005",
      name: "Foodie Master",
      imageUrl: "https://example.com/badges/chef-hat.png",
      criteria: "Try food from 100 different establishments",
      level: "extreme"
    },
    {
      badgeId: "badge_006",
      name: "Early Bird",
      imageUrl: "https://example.com/badges/sunrise.png",
      criteria: "Complete 3 sunrise-related quests",
      level: "easy"
    },
    {
      badgeId: "badge_007",
      name: "Underground Navigator",
      imageUrl: "https://example.com/badges/subway-map.png",
      criteria: "Master public transportation in 3 different cities",
      level: "extreme"
    },
    {
      badgeId: "badge_008",
      name: "Good Samaritan",
      imageUrl: "https://example.com/badges/helping-hand.png",
      criteria: "Perform 20 documented acts of kindness",
      level: "easy"
    },
    {
      badgeId: "badge_009",
      name: "Night Owl",
      imageUrl: "https://example.com/badges/moon-stars.png",
      criteria: "Complete 15 nighttime adventures",
      level: "medium"
    },
    {
      badgeId: "badge_010",
      name: "Extreme Adventurer",
      imageUrl: "https://example.com/badges/mountain-peak.png",
      criteria: "Complete 5 extreme-level quests",
      level: "extreme"
    },
    {
      badgeId: "badge_011",
      name: "Knowledge Seeker",
      imageUrl: "https://example.com/badges/open-book.png",
      criteria: "Visit 10 different libraries or educational institutions",
      level: "hard"
    }
  ],
  
  // (C) LOCATIONS DATA
  locations : [
    {
      locationId: "loc_001",
      longitude: -74.0060,
      latitude: 40.7128,
      name: "Central Park Bethesda Fountain",
      description: "Iconic fountain in the heart of Central Park, perfect for people watching and photography",
      qrCode: "QR_BETHESDA_FOUNTAIN_001",
      level: "easy"
    },
    {
      locationId: "loc_002",
      longitude: -122.4194,
      latitude: 37.7749,
      name: "Golden Gate Bridge Vista Point",
      description: "Breathtaking viewpoint offering panoramic views of the Golden Gate Bridge and San Francisco Bay",
      qrCode: "QR_GOLDEN_GATE_VISTA_002",
      level: "medium"
    },
    {
      locationId: "loc_003",
      longitude: -87.6298,
      latitude: 41.8781,
      name: "Millennium Park Bean",
      description: "Chicago's famous Cloud Gate sculpture, locally known as 'The Bean', reflecting the city skyline",
      qrCode: "QR_MILLENNIUM_BEAN_003",
      level: "easy"
    },
    {
      locationId: "loc_004",
      longitude: -118.2437,
      latitude: 34.0522,
      name: "Griffith Observatory Lookout",
      description: "Historic observatory with stunning views of Los Angeles and the Hollywood sign",
      qrCode: "QR_GRIFFITH_OBSERVATORY_004",
      level: "medium"
    },
    {
      locationId: "loc_005",
      longitude: -71.0589,
      latitude: 42.3601,
      name: "Boston Tea Party Ships",
      description: "Interactive museum ships where you can relive the historic Boston Tea Party",
      qrCode: "QR_TEA_PARTY_SHIPS_005",
      level: "hard"
    },
    {
      locationId: "loc_006",
      longitude: -80.1918,
      latitude: 25.7617,
      name: "Art Deco Historic District",
      description: "Colorful collection of 1930s Art Deco architecture in Miami's South Beach",
      qrCode: "QR_ART_DECO_DISTRICT_006",
      level: "medium"
    },
    {
      locationId: "loc_007",
      longitude: -122.3321,
      latitude: 47.6062,
      name: "Underground Seattle Tour Start",
      description: "Hidden entrance to Seattle's underground city tour, revealing the buried streets beneath",
      qrCode: "QR_UNDERGROUND_SEATTLE_007",
      level: "extreme"
    },
    {
      locationId: "loc_008",
      longitude: -104.9903,
      latitude: 39.7392,
      name: "Red Rocks Amphitheatre",
      description: "Natural amphitheatre carved between two giant red sandstone formations",
      qrCode: "QR_RED_ROCKS_AMPHITHEATRE_008",
      level: "hard"
    },
    {
      locationId: "loc_009",
      longitude: -90.0715,
      latitude: 29.9511,
      name: "French Quarter Jazz Corner",
      description: "Historic street corner where jazz legends once played, still echoing with music today",
      qrCode: "QR_JAZZ_CORNER_009",
      level: "easy"
    },
    {
      locationId: "loc_010",
      longitude: -157.8583,
      latitude: 21.3099,
      name: "Diamond Head Crater Summit",
      description: "Challenging hike to the top of an ancient volcanic crater with 360-degree views of Oahu",
      qrCode: "QR_DIAMOND_HEAD_SUMMIT_010",
      level: "extreme"
    },
    {
      locationId: "loc_011",
      longitude: -77.0369,
      latitude: 38.9072,
      name: "Lincoln Memorial Reflection Pool",
      description: "Iconic reflecting pool stretching between the Lincoln Memorial and Washington Monument",
      qrCode: "QR_LINCOLN_REFLECTION_011",
      level: "easy"
    }
  ],
};
  
  // Export all data
  export default dummyData;
  
  // Alternative: If you need to use this data immediately in your app