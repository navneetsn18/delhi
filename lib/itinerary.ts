export interface Stop {
  time: string;
  title: string;
  category?: 'food' | 'move' | 'rest' | 'optional' | 'default';
  description: string;
  image?: string;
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
    title: "You land, we breathe",
    intro: "An easy first evening on purpose — travel days deserve soft landings. One pretty walk, one glasshouse dinner, early night.",
    stops: [
      {
        time: "13:00",
        title: "Touchdown, IGI T1",
        category: "move",
        description: "Cab straight to The Hosteller (Ashram Chowk), ~1 hr. Check in, dump the suitcase.",
        mapLink: "https://maps.google.com/?q=The+Hosteller+Ashram+Delhi"
      },
      {
        time: "15:30",
        title: "Nap + freshen up",
        category: "rest",
        description: "Unpack, unwind, and rest up after the journey."
      },
      {
        time: "17:45",
        title: "Lodhi Garden, golden hour",
        category: "optional",
        description: "10 min away. Monsoon-green lawns, 15th-century tombs, zero effort. (Swaps if we'd rather: Champa Gali's fairy-lit café lane in Saket, or Hauz Khas Fort lakeside at sunset.)",
        image: "/images/lodhi-garden.png",
        mapLink: "https://maps.google.com/?q=Lodhi+Garden+Delhi"
      },
      {
        time: "19:45",
        title: "Dinner at MKT, The Chanakya",
        category: "food",
        description: "Chanakyapuri's glasshouse food hall — pick two cuisines, share everything.",
        mapLink: "https://maps.google.com/?q=MKT+The+Chanakya+Delhi"
      },
      {
        time: "22:00",
        title: "Lights out",
        category: "rest",
        description: "Proper sleep — tomorrow starts at dawn."
      }
    ]
  },
  {
    id: "day-2",
    dayNumber: "02",
    dateLabel: "MON 20",
    title: "Old Delhi, then the night train",
    intro: "The classic loop by day — and by night, we swap cities. Pack a small overnight bag; the big suitcase stays in Delhi.",
    stops: [
      {
        time: "06:15",
        title: "Bangla Sahib at dawn",
        category: "default",
        description: "The sarovar before the city wakes. Kada prasad, heads covered, quiet.",
        image: "/images/bangla-sahib.png",
        mapLink: "https://maps.google.com/?q=Gurudwara+Bangla+Sahib+Delhi"
      },
      {
        time: "08:00",
        title: "Connaught Place stroll",
        category: "food",
        description: "Inner circle while it's empty. Coffee only — save the appetite.",
        mapLink: "https://maps.google.com/?q=Connaught+Place+Delhi"
      },
      {
        time: "10:15",
        title: "Chandni Chowk chaat crawl",
        category: "food",
        description: "Natraj Dahi Bhalle (opens 10:30) → Jung Bahadur Kachori → Old Famous Jalebi Wala. Graze like professionals.",
        mapLink: "https://maps.google.com/?q=Chandni+Chowk+Delhi"
      },
      {
        time: "13:00",
        title: "Hostel, AC, nap",
        category: "rest",
        description: "Recharge through the hottest hours; pack the overnight bag."
      },
      {
        time: "18:00",
        title: "Early dinner: Sardar Ji Malai Chaap Wale, Jangpura",
        category: "food",
        description: "The chaap place of Delhi, five minutes from our door. Malai chaap, rumali roti, no regrets.",
        mapLink: "https://maps.google.com/?q=Sardar+Ji+Malai+Chaap+Jangpura+Delhi"
      },
      {
        time: "19:00",
        title: "Cab to New Delhi station",
        category: "move",
        description: "~30 min ride through the city evening hustle.",
        mapLink: "https://maps.google.com/?q=New+Delhi+Railway+Station"
      },
      {
        time: "20:10",
        title: "Kerala Express to Agra",
        category: "move",
        description: "NDLS 20:10 → Agra Cantt 22:25. (Backup: UP Sampark Kranti 20:00.)",
        mapLink: "https://maps.google.com/?q=Agra+Cantt+Railway+Station",
        trainLabel: "Kerala Express · 12626"
      },
      {
        time: "22:50",
        title: "The Hosteller, Agra",
        category: "rest",
        description: "Auto from the station, ~20 min. Minutes from the Taj's east side. Asleep by midnight — alarm 04:45, and it's worth it.",
        mapLink: "https://maps.google.com/?q=The+Hosteller+Agra"
      }
    ]
  },
  {
    id: "day-3",
    dayNumber: "03",
    dateLabel: "TUE 21",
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
        mapLink: "https://maps.google.com/?q=Taj+Mahal"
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
        description: "Shower, check out, and leave bags for safekeeping."
      },
      {
        time: "10:45",
        title: "Agra Fort",
        category: "default",
        description: "Explore the massive red sandstone fort, spanning from 10:45 to 12:45.",
        mapLink: "https://maps.google.com/?q=Agra+Fort"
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
        description: "Agra Cantt 17:35 → Nizamuddin 19:30. Fast and air-conditioned at 160 km/h.",
        mapLink: "https://maps.google.com/?q=Hazrat+Nizamuddin+Railway+Station",
        trainLabel: "Gatimaan Express · 12049"
      },
      {
        time: "19:30",
        title: "Nizamuddin, 10 min to hostel",
        category: "move",
        description: "Arrive at Hazrat Nizamuddin and head straight back to Ashram."
      },
      {
        time: "20:00",
        title: "Moolchand parathas",
        category: "food",
        description: "Dinner at the famous Moolchand paratha stand before crashing.",
        mapLink: "https://maps.google.com/?q=Moolchand+Parantha+Delhi"
      }
    ]
  },
  {
    id: "day-4",
    dayNumber: "04",
    dateLabel: "WED 22",
    title: "Ten thousand years to a bowl of ramen",
    intro: "The everything day — a boat ride through history, a bowling showdown, sweets from Evergreen fresh for tomorrow's flight, and a sunset that ends in ramen.",
    pressureValve: "If we're fading by afternoon: bowling drops to 5 frames, or Qutub becomes a drive-past. The exhibitions, the sweets and the ramen stay.",
    stops: [
      {
        time: "09:00",
        title: "Bhogal ke chole bhature",
        category: "food",
        description: "Walking distance. The exact breakfast this neighbourhood is famous for.",
        mapLink: "https://maps.google.com/?q=Bhogal+Chole+Bhature+Delhi"
      },
      {
        time: "10:15",
        title: "Cab to Akshardham",
        category: "move",
        description: "~15 min ride across the Yamuna."
      },
      {
        time: "10:30",
        title: "Akshardham, the exhibitions",
        category: "default",
        description: "Hall of Values, the giant-screen film, the boat ride through 10,000 years of India. Phones go in the cloakroom, carry cash.",
        mapLink: "https://maps.google.com/?q=Akshardham+Temple+Delhi"
      },
      {
        time: "13:30",
        title: "Blue Line to Dwarka",
        category: "move",
        description: "~75 min. Akshardham station → Dwarka, one line, seated, AC — the built-in rest."
      },
      {
        time: "14:50",
        title: "Cafe D Milano",
        category: "food",
        description: "Right by Vegas Mall. Coffee + a proper bite.",
        mapLink: "https://maps.google.com/?q=Cafe+D+Milano+Dwarka"
      },
      {
        time: "15:35",
        title: "Bowling at Timezone, Vegas Mall",
        category: "default",
        description: "Four lanes, loser buys dessert.",
        mapLink: "https://maps.google.com/?q=Vegas+Mall+Dwarka"
      },
      {
        time: "16:40",
        title: "Evergreen, Sector 10 — the sweets haul",
        category: "food",
        description: "Boxes for home, chai for now. Ask the hostel to refrigerate the milk sweets overnight.",
        mapLink: "https://maps.google.com/?q=Evergreen+Sweet+House+Dwarka"
      },
      {
        time: "17:25",
        title: "Cab to Qutub Minar",
        category: "move",
        description: "~50 min. Southbound arc via Vasant Kunj — naps permitted."
      },
      {
        time: "18:20",
        title: "Qutub Minar at golden hour",
        category: "default",
        description: "Sandstone goes amber, sunset ~19:15. The photos happen here.",
        image: "/images/qutub-minar.png",
        mapLink: "https://maps.google.com/?q=Qutub+Minar+Delhi"
      },
      {
        time: "19:45",
        title: "Zuru Zuru, Shahpur Jat",
        category: "food",
        description: "Ten minutes from Qutub. Tantanmen, togarashi fries, cloud pudding to finish. Table's reserved. (Open Wednesdays.)",
        mapLink: "https://maps.google.com/?q=Zuru+Zuru+Ramen+Shahpur+Jat+Delhi"
      },
      {
        time: "22:15",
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
    title: "Train out · Kerala Express 12626, Mon 20 July",
    description: "New Delhi 20:10 → Agra Cantt 22:25, 3A/CC. (Backup: UP Sampark Kranti 12448, NDLS 20:00 → 22:10.) Book on IRCTC today."
  },
  {
    id: "stay-agra",
    title: "Stay · The Hosteller Agra, night of 20 July",
    description: "Private room, Taj East Gate side. One night."
  },
  {
    id: "train-back",
    title: "Train back · Gatimaan Express 12049, Tue 21 July",
    description: "Agra Cantt 17:35 → Nizamuddin 19:30, CC class. Sells out — book today. (Off Fridays only.)"
  },
  {
    id: "taj-tickets",
    title: "Taj · Taj Mahal e-tickets",
    description: "Online for 21 July, East Gate, first-light entry. (Closed Fridays; Tuesday is open.)"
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
  "chole bhature",
  "Evergreen sweets",
  "tantanmen",
  "cloud pudding",
  "Moolchand parathas"
];

export const agraSunriseCaptions = [
  {
    id: 1,
    time: "Tuesday, 4:45 AM",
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
    time: "Gatimaan home, 160 km/h",
    description: "Agra Cantt 17:35 → Nizamuddin 19:30 · Moolchand parathas for dinner"
  }
];
