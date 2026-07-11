export interface Stop {
  time: string;
  title: string;
  category?: 'food' | 'move' | 'rest' | 'optional' | 'default';
  description: string;
  image?: string;
  images?: string[];
  mapLink?: string;
  trainLabel?: string;
}

export interface DayData {
  id: string;
  dayNumber: string;
  dateLabel: string;
  title: string;
  intro: string;
  pressureValve?: string;
  stops: Stop[];
}

export interface SuggestedPlace {
  name: string;
  description: string;
  fits: string;
}

export const heroMeta = {
  dates: "19–23 July 2026",
  base: "The Hosteller, Ashram (New Friends Colony)",
  weather: "Monsoon — pack umbrellas",
  subline: "Delhi in the monsoon — sunrise marble, a midnight city swap, chaat crawls and one very serious bowling match."
};

export const itineraryData: DayData[] = [
  {
    id: "day-1",
    dayNumber: "01",
    dateLabel: "SUN 19",
    title: "Land, dine, swap cities",
    intro: "A tiny first day: touchdown in Delhi, a quick freshen up, and a high-speed evening train that puts us ten minutes from the Taj before night. Small overnight bag; the big suitcase stays in Delhi.",
    stops: [
      {
        time: "13:00",
        title: "Touchdown, IGI T1",
        category: "move",
        description: "Cab straight to The Hosteller (Ashram Chowk), ~1 hr. Check in, drop the suitcase, pack the overnight bag.",
        mapLink: "https://maps.google.com/?q=The+Hosteller+Ashram+Delhi"
      },
      {
        time: "15:00",
        title: "Nap + freshen up",
        category: "rest",
        description: "Genuinely rest — tonight ends late and tomorrow starts at dawn. Nothing else planned today, on purpose."
      },
      {
        time: "16:15",
        title: "Auto to Hazrat Nizamuddin",
        category: "move",
        description: "Auto to Hazrat Nizamuddin station, ~15-20 min ride. Boarding starts early.",
        mapLink: "https://maps.google.com/?q=Hazrat+Nizamuddin+Railway+Station"
      },
      {
        time: "17:45",
        title: "Train out: NZM JBP SF EXP (22182)",
        category: "move",
        description: "Booked in Second AC (2A). Coach A1, Seats 48 (Side Upper) and 45 (Lower). PNR: 2621180410. Safe travels!",
        mapLink: "https://maps.google.com/?q=Agra+Cantt+Railway+Station",
        trainLabel: "NZM JBP SF EXP · 22182"
      },
      {
        time: "19:50",
        title: "Arrival at Agra Cantt",
        category: "move",
        description: "Disembark at Agra Cantt, collect bags, and catch a quick auto to the hostel."
      },
      {
        time: "20:20",
        title: "The Hosteller, Agra",
        category: "rest",
        description: "Check in at the hostel near Taj East Gate. Drop our overnight bags, freshen up, and get ready for a late dinner.",
        mapLink: "https://maps.google.com/?q=The+Hosteller+Agra"
      },
      {
        time: "21:00",
        title: "Late Dinner in Agra",
        category: "food",
        description: "A relaxed dinner nearby or at the hostel's rooftop café. Early night for our 04:45 alarm!"
      }
    ]
  },
  {
    id: "day-2",
    dayNumber: "02",
    dateLabel: "MON 20",
    title: "Agra at Sunrise",
    intro: "A sunrise pilgrimage to the monument of love, followed by historic forts, local breakfasts, and a high-speed rail return to parathas.",
    stops: [
      {
        time: "04:45",
        title: "Wake up",
        category: "rest",
        description: "Alarm sounds at The Hosteller Agra — ten minutes from the East Gate."
      },
      {
        time: "05:05",
        title: "Taj East Gate at opening",
        category: "move",
        description: "05:05 entry · sunrise 05:35 · e-tickets booked.",
        mapLink: "https://maps.google.com/?q=Taj+Mahal+East+Gate"
      },
      {
        time: "05:15",
        title: "Taj Mahal in sunrise light",
        category: "default",
        description: "Cool marble, monsoon light, almost no one else.",
        mapLink: "https://maps.google.com/?q=Taj+Mahal",
        images: [
          "/images/taj/hanan-edwards-HqbTRCFQLvA-unsplash.jpg",
          "/images/taj/meric-dagli-VmVk172z034-unsplash.jpg",
          "/images/taj/annie-spratt-IPlPkWPJ2fo-unsplash.jpg",
          "/images/taj/adi-lica-ZpN1lhola0s-unsplash.jpg",
          "/images/taj/bharath-reddy-3UDKNMKfFss-unsplash.jpg",
          "/images/taj/darsh-nishar-0pG9XKXCj4s-unsplash.jpg",
          "/images/taj/ashish-kumar-senapati-QRR4cNx1Pp8-unsplash.jpg",
          "/images/taj/sanin-sn-p4-d9whI0Ts-unsplash.jpg",
          "/images/taj/shifan-hassan-dCjcGh38WAc-unsplash.jpg",
          "/images/taj/annie-spratt-wXZfbj-Ftbs-unsplash.jpg",
          "/images/taj/fahrul-azmi-BCEexmxL9EQ-unsplash.jpg",
          "/images/taj/annie-spratt-75gcu08p9TY-unsplash.jpg",
          "/images/taj/kotryna-juskaite-2eAGSipgb8A-unsplash.jpg",
          "/images/taj/annie-spratt-KovxPeamVts-unsplash.jpg",
          "/images/taj/faisal-fraz-BpSLyvZIW2E-unsplash.jpg"
        ]
      },
      {
        time: "08:45",
        title: "Deviram bedai-jalebi",
        category: "food",
        description: "A legendary local breakfast of crispy bedai and sweet jalebis.",
        mapLink: "https://maps.google.com/?q=Deviram+Sweets+Agra"
      },
      {
        time: "09:30",
        title: "Back to the hostel",
        category: "rest",
        description: "Shower, check out, leave bags for safekeeping."
      },
      {
        time: "10:45",
        title: "Agra Fort",
        category: "default",
        description: "Explore the massive red sandstone fort, spanning from 10:45 to 12:45.",
        mapLink: "https://maps.google.com/?q=Agra+Fort",
        images: [
          "/images/agra fort/iftekhar-nibir-vdoKRqhk6As-unsplash.jpg",
          "/images/agra fort/rahul-singh-HVVOimx8f4A-unsplash.jpg",
          "/images/agra fort/shai-pal-F864AMuscWg-unsplash.jpg",
          "/images/agra fort/fuu-j-O2Eb1TZGX9E-unsplash.jpg",
          "/images/agra fort/arun-geetha-viswanathan-8goGYCLzrLs-unsplash.jpg",
          "/images/agra fort/mohit-kumar-KoPMJ2vTKzA-unsplash.jpg"
        ]
      },
      {
        time: "12:45",
        title: "Long AC lunch + café hours",
        category: "food",
        description: "Enjoying Dasaprakash / Pinch of Spice. The anti-exhaustion buffer, no extra monuments.",
        mapLink: "https://maps.google.com/?q=Pinch+of+Spice+Agra"
      },
      {
        time: "16:45",
        title: "Agra Cantt, collect bags",
        category: "move",
        description: "Pick up our packed bags en route to the railway station."
      },
      {
        time: "17:35",
        title: "Gatimaan 12049",
        category: "move",
        description: "Agra Cantt 17:35 → Nizamuddin 19:30. Booked in Chair Car (CC). Seats: C8/3 (No Choice) and C8/4 (Window Side). PNR: 2359268686.",
        mapLink: "https://maps.google.com/?q=Hazrat+Nizamuddin+Railway+Station",
        trainLabel: "Gatimaan Express · 12049"
      },
      {
        time: "19:30",
        title: "Nizamuddin, 10 min home",
        category: "move",
        description: "Arrive at Hazrat Nizamuddin and head back to Ashram hostel."
      },
      {
        time: "20:00",
        title: "Dinner at The Hosteller's café",
        category: "rest",
        description: "Zero plans, phones on charge, us on the terrace. Early night."
      }
    ]
  },
  {
    id: "day-3",
    dayNumber: "03",
    dateLabel: "TUE 21",
    title: "Parathas, ten thousand years, a strike or two",
    intro: "The easy day, by design. A famous breakfast, one grand temple, and the bowling showdown — all within a short hop of home.",
    stops: [
      {
        time: "09:30",
        title: "Moolchand parathas",
        category: "food",
        description: "Five minutes away, Delhi's most famous roadside breakfast. Get the aloo-pyaaz and the mixed.",
        mapLink: "https://maps.google.com/?q=Moolchand+Parantha+Delhi"
      },
      {
        time: "10:30",
        title: "Hostel, AC, nothing",
        category: "rest",
        description: "Digest, laze, zero guilt."
      },
      {
        time: "14:15",
        title: "Cab to Akshardham",
        category: "move",
        description: "~15 min ride across the Yamuna."
      },
      {
        time: "14:30",
        title: "Akshardham, the exhibitions",
        category: "default",
        description: "Hall of Values, the giant-screen film, the boat ride through 10,000 years of India. Phones go in the cloakroom, carry cash.",
        mapLink: "https://maps.google.com/?q=Akshardham+Temple+Delhi",
        images: [
          "/images/akshardham/raimond-klavins-LvqHz1teles-unsplash.jpg",
          "/images/akshardham/venkatesan-p-lwkVwIkCT3I-unsplash.jpg",
          "/images/akshardham/abhijeet-kumar-44hFACWlfLI-unsplash.jpg"
        ]
      },
      {
        time: "18:30",
        title: "Bowling at Yes Minister, Ansal Plaza",
        category: "default",
        description: "Six proper lanes, sports-bar energy, ~25 min from Akshardham. Loser buys dessert; tiebreak at the pool table.",
        mapLink: "https://maps.google.com/?q=Yes+Minister+Ansal+Plaza+Delhi"
      },
      {
        time: "20:15",
        title: "Dinner at MKT, The Chanakya",
        category: "food",
        description: "Twenty minutes from the lanes — Chanakyapuri's glasshouse food hall. Pick two cuisines, share everything.",
        mapLink: "https://maps.google.com/?q=MKT+The+Chanakya+Delhi",
        images: [
          "/images/mkt/ravi-sharma-gQEie28ofuY-unsplash.jpg",
          "/images/mkt/ravi-sharma-2HktizI3oXI-unsplash.jpg",
          "/images/mkt/ravi-sharma-eGd-mZtSbJw-unsplash.jpg",
          "/images/mkt/ravi-sharma-w3aMTGoUUWY-unsplash.jpg",
          "/images/mkt/ravi-sharma-PaiI2xLukUM-unsplash.jpg",
          "/images/mkt/ravi-sharma-hrlNyBz4nnY-unsplash.jpg",
          "/images/mkt/ravi-sharma-Q9sGpc8ZGF0-unsplash.jpg",
          "/images/mkt/ravi-sharma-TR51mK7fuiE-unsplash.jpg"
        ]
      },
      {
        time: "22:00",
        title: "Home",
        category: "rest",
        description: "Rest and wind down."
      }
    ]
  },
  {
    id: "day-4",
    dayNumber: "04",
    dateLabel: "WED 22",
    title: "Dawn prayers to midnight ramen",
    intro: "The classic loop — old Delhi in the morning, a long nap through the heat, then sweets from Evergreen fresh for tomorrow's flight, sandstone at sunset, and ramen to finish.",
    pressureValve: "If we're fading by afternoon: bowling drops to 5 frames, or Qutub becomes a drive-past. The exhibitions, the sweets and the ramen stay.",
    stops: [
      {
        time: "06:15",
        title: "Bangla Sahib at dawn",
        category: "default",
        description: "The sarovar before the city wakes. Kada prasad, heads covered, quiet.",
        mapLink: "https://maps.google.com/?q=Gurudwara+Bangla+Sahib+Delhi",
        images: [
          "/images/bangla saheb/1590947432_india2018_1_86.jpg.webp",
          "/images/bangla saheb/bangla-sahib-sonu-gurbani-bhandar-new-delhi-delhi-gurudwaras-MtyT0qUhRn.avif",
          "/images/bangla saheb/00fdddd6768938d1a751f380e583104bcb239f16fc54bcf168f916c4b3a538b4.avif",
          "/images/bangla saheb/bangla_sahib_gurudwara_delhi_india_travel_photos_0001.jpg",
          "/images/bangla saheb/BanglaSahib_20200417130034.jpg",
          "/images/bangla saheb/india-new-delhi-the-gurdwara-bangla-sahib-sikh-temple-T87GWF.jpg",
          "/images/bangla saheb/gurudwara-bangla-sahib-interior-gurudwara-bangla-sahib-sikh-temple-old-delhi-gurudwara-bangla-sahib-one-most-182536053.webp",
          "/images/bangla saheb/images.jpg"
        ]
      },
      {
        time: "08:00",
        title: "Connaught Place stroll",
        category: "food",
        description: "Inner circle while it's empty. Coffee only — save the appetite.",
        mapLink: "https://maps.google.com/?q=Connaught+Place+Delhi",
        images: [
          "/images/cp/m_Connaught_Place_Delhi_1_p_811_640.avif",
          "/images/cp/images1.jpg",
          "/images/cp/images2.jpg",
          "/images/cp/Connaught-Place-Vehicle-Free-Zone.webp",
          "/images/cp/2024-06-26-03-55-31_0_7.png",
          "/images/cp/A-Guide-to-Connaught-Places-Delhi.jpg",
          "/images/cp/images.jpg"
        ]
      },
      {
        time: "10:15",
        title: "Chandni Chowk chaat crawl",
        category: "food",
        description: "Natraj Dahi Bhalle (opens 10:30) → Jung Bahadur Kachori → Old Famous Jalebi Wala. Graze like professionals.",
        mapLink: "https://maps.google.com/?q=Chandni+Chowk+Delhi",
        images: [
          "/images/chandni chowk/sergio-capuzzimati-LLK0mYl-lu0-unsplash.jpg",
          "/images/chandni chowk/alif-mohammed-l9o8KimdWv4-unsplash.jpg",
          "/images/chandni chowk/peter-chirkov-3QKV7osOiVw-unsplash.jpg",
          "/images/chandni chowk/dewang-gupta-JtbiKg_iVdA-unsplash.jpg",
          "/images/chandni chowk/brijender-dua-2Lmc8eSMWrk-unsplash.jpg",
          "/images/chandni chowk/brijender-dua-_NXmtndrAbo-unsplash.jpg"
        ]
      },
      {
        time: "12:45",
        title: "Hostel, AC, long nap",
        category: "rest",
        description: "Three-plus hours. Non-negotiable — it's what makes tonight fun instead of tiring."
      },
      {
        time: "16:30",
        title: "Cab south",
        category: "move",
        description: "~30 min cab ride south towards Green Park."
      },
      {
        time: "17:00",
        title: "Evergreen Sweet House, Green Park — the sweets haul",
        category: "food",
        description: "The original branch, right on the way to Qutub. Boxes for home, chai for now. Ask the hostel to refrigerate the milk sweets overnight.",
        mapLink: "https://maps.google.com/?q=Evergreen+Sweet+House+Green+Park+Delhi"
      },
      {
        time: "17:50",
        title: "Cab to Qutub Minar",
        category: "move",
        description: "10 min down the road from Green Park."
      },
      {
        time: "18:00",
        title: "Qutub Minar at golden hour",
        category: "default",
        description: "Sandstone goes amber, sunset ~19:15. The photos happen here.",
        mapLink: "https://maps.google.com/?q=Qutub+Minar+Delhi",
        images: [
          "/images/qutub minar/marvin-castelino-z4GzALvJ8xs-unsplash.jpg",
          "/images/qutub minar/mayur-sable-dfok_rmLHlw-unsplash.jpg",
          "/images/qutub minar/sahil-pradhan-Ez2JojPtltc-unsplash.jpg",
          "/images/qutub minar/akshay-b-KtgRp5bPs-unsplash.jpg"
        ]
      },
      {
        time: "19:45",
        title: "Zuru Zuru, Shahpur Jat",
        category: "food",
        description: "Ten minutes from Qutub. Tantanmen, togarashi fries, cloud pudding to finish. Table's reserved. (Open Wednesdays; they're reportedly shut Tuesdays — dodged.)",
        mapLink: "https://maps.google.com/?q=Zuru+Zuru+Ramen+Shahpur+Jat+Delhi"
      },
      {
        time: "22:00",
        title: "Home",
        category: "rest",
        description: "Sweets into the fridge, packing up."
      }
    ]
  },
  {
    id: "day-5",
    dayNumber: "05",
    dateLabel: "THU 23",
    title: "Sweets in hand, home",
    intro: "Evergreen boxes out of the fridge, into the cab. Comfortably early for the flight.",
    stops: [
      {
        time: "06:45",
        title: "Leave the hostel",
        category: "move",
        description: "Evergreen boxes out of the fridge, into the cab."
      },
      {
        time: "07:45",
        title: "IGI Terminal 1",
        category: "default",
        description: "Comfortably early for the 10:00 flight.",
        mapLink: "https://maps.google.com/?q=Indira+Gandhi+International+Airport"
      },
      {
        time: "10:00",
        title: "Wheels up",
        category: "default",
        description: "Until next time. ♥"
      }
    ]
  }
];

export const bookingChecklist = [
  {
    id: "train-out",
    title: "Train out · NZM JBP SF EXP 22182, Sun 19 July (Booked)",
    description: "Confirmed in 2A. Coach A1, Seats 48 (Side Upper) & 45 (Lower). PNR: 2621180410. Departs NZM at 17:45."
  },
  {
    id: "stay-agra",
    title: "Stay · The Hosteller Agra, night of 19 July",
    description: "Private room, Taj East Gate side. One night."
  },
  {
    id: "train-back",
    title: "Train back · Gatimaan Express 12049, Mon 20 July (Booked)",
    description: "Confirmed in CC. Coach C8, Seats 3 (No Choice) & 4 (Window Side). PNR: 2359268686. Departs AGC at 17:35."
  },
  {
    id: "taj-tickets",
    title: "Taj · Taj Mahal e-tickets",
    description: "Online for Mon 20 July, East Gate, first-light entry. (Closed Fridays; Monday is open.)"
  },
  {
    id: "ramen-booking",
    title: "Ramen · Zuru Zuru, Wed 22, 7:45 PM",
    description: "Small room in Shahpur Jat; call ahead or expect a wait."
  }
];

export const foodItems = [
  "malai chaap",
  "dahi bhalle",
  "kachori",
  "jalebi",
  "bedai-jalebi",
  "Moolchand parathas",
  "kada prasad",
  "Evergreen sweets",
  "tantanmen",
  "cloud pudding"
];

export const agraSunriseCaptions = [
  {
    id: 1,
    time: "Monday, 4:45 AM",
    description: "The Hosteller Agra · ten minutes from the East Gate"
  },
  {
    id: 2,
    time: "Gates open at first light",
    description: "05:05 entry · sunrise 05:35 · e-tickets booked"
  },
  {
    id: 3,
    time: "The Taj, before the world wakes",
    description: "cool marble, monsoon light, almost no one else",
    isItalic: true
  },
  {
    id: 4,
    time: "Bedai–jalebi, then the Fort",
    description: "Deviram breakfast · Agra Fort 10:45–12:45 · long AC lunch after"
  },
  {
    id: 5,
    time: "Gatimaan home, then nothing at all",
    description: "Agra Cantt 17:35 → Nizamuddin 19:30 · dinner at our hostel, feet up"
  }
];

export const suggestedPlaces: SuggestedPlace[] = [
  {
    name: "Humayun's Tomb",
    description: "The Taj's great-grandfather in red sandstone, 10 min from the hostel.",
    fits: "any free golden hour"
  },
  {
    name: "Lodhi Garden",
    description: "Monsoon-green lawns around 15th-century tombs, free entry.",
    fits: "an easy morning or evening walk"
  },
  {
    name: "Champa Gali, Saket",
    description: "Fairy-lit courtyard lane of cafés and studios.",
    fits: "before Qutub on Wed (they're 15 min apart)"
  },
  {
    name: "Hauz Khas Fort + lake",
    description: "Ruins, deer park and a lakeside sunset.",
    fits: "swap for CP stroll or a spare evening"
  },
  {
    name: "Agrasen ki Baoli",
    description: "The stepwell film sets love, 5 min from CP.",
    fits: "slot into Wed morning after coffee"
  },
  {
    name: "Lotus Temple",
    description: "The marble lotus, 15 min from the hostel (closed Mondays).",
    fits: "Tue morning before Akshardham"
  },
  {
    name: "Dilli Haat, INA",
    description: "State-wise crafts + regional food stalls; entry ~₹30.",
    fits: "souvenir run, any afternoon"
  },
  {
    name: "Khan Market",
    description: "Bookshops, Big Chill Cakery, people-watching.",
    fits: "lazy brunch or dessert stop"
  },
  {
    name: "Bhogal ke chole bhature",
    description: "The neighbourhood's famous breakfast, walking distance.",
    fits: "swap for any morning"
  }
];

export const tripKit = {
  carry: [
    "Small overnight bag for the Agra night (big suitcase stays in Delhi)",
    "Original photo IDs — needed for both trains and hotel check-in",
    "Compact umbrellas or ponchos (it's peak monsoon)",
    "Power bank + cables; zip pouch to rain-proof phones",
    "ORS/electrolyte sachets, sunscreen, caps",
    "Comfortable grippy footwear — wet marble is slippery",
    "₹3–4k cash for autos, street food and cloakrooms",
    "Metro card or DMRC app; IRCTC tickets downloaded offline",
    "A scarf each for Bangla Sahib (head cover; they also lend them)"
  ],
  dosAndDonts: [
    "DO sleep on the Sunday train — Monday starts at 4:45 AM",
    "DO enter the Taj from the East Gate at opening; keep QR tickets ready",
    "DON'T carry food, tripods, drones or big bags into the Taj (small bag + water is fine; shoe covers provided)",
    "DON'T carry phones/cameras into Akshardham — everything electronic goes in the cloakroom; dress modestly",
    "DO cover heads and drop shoes at Bangla Sahib",
    "DO take the metro in and out of Chandni Chowk; wallets in front pockets; bargain everywhere",
    "DO drink only packaged/filtered water; go easy on day-1 street food",
    "DON'T stack anything after the Gatimaan on Monday — that evening is for doing nothing"
  ],
  reminders: [
    "Book NOW: Hosteller Agra room, Taj e-tickets, Zuru Zuru table — train tickets are already secured!",
    "Taj Mahal is closed on Fridays (doesn't affect us); Akshardham is closed Mondays (we go Tuesday)",
    "Kanwar Yatra season overlaps late July — expect occasional processions and traffic diversions in parts of Delhi; pad every cab leg by 20–30%",
    "Monsoon rule: if the sky opens, swap outdoor slots with indoor ones rather than pushing through",
    "Sunrise ~05:35, sunset ~19:15 through the trip",
    "Carry the ID used on the train booking"
  ]
};
