import type { MenuCategory, Zone } from "../types";

export type RatingKey = "Energy" | "Sound" | "View" | "Privacy";

interface EventText {
  theme: string;
  ticket: string;
}
interface ZoneText {
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  skipIf: string;
}
interface ItemText {
  name: string;
  desc: string;
}

export const en = {
  language: "Language",
  nav: {
    venue: "Venue",
    nights: "Events",
    how: "How it works",
    book: "Book a table",
  },
  steps: { night: "Night", table: "Table", menu: "Menu", review: "Review" },
  footer: { note: "Prototype · no real payments · 18+ only" },
  intro: { doors: "Doors 21:00" },
  common: {
    back: "Back",
    continue: "Continue",
    guests: "Guests",
    arrival: "Arrival",
    headliner: "Headliner",
    servingTimeline: "Serving timeline",
    estimatedTotal: "Estimated total",
    minimumSpend: "Minimum spend",
    from: "from",
    bookZone: "Book this zone",
    bestFor: "Best for",
    skipIf: "Skip if",
    loadingVenue: "Loading venue…",
  },
  hold: {
    held: "Table held for you",
    expired:
      "Your hold expired and the table was released. Pick a table to start a new hold.",
  },
  date: {
    pickA: "PICK A",
    night: "NIGHT.",
    intro:
      "Choose a highlighted date to see who is playing and which tables are still open.",
    empty: "Select a highlighted date to see the lineup",
    ticket: "Ticket",
    tablesAvailable: (open: number, total: number) =>
      `${open} of ${total} tables available`,
    fewerGuests: "Fewer guests",
    moreGuests: "More guests",
    prevMonth: "Previous month",
    nextMonth: "Next month",
    weekdays: ["M", "T", "W", "T", "F", "S", "S"],
  },
  table: {
    title: "PICK YOUR SPOT",
    house: "House",
    peak: "Peak",
    tour: "Tour the club",
    stopTour: "Stop tour",
    stop: (i: number, n: number) => `Stop ${i} / ${n}`,
    hintTour: "Tour running · press Stop to take control",
    hintSeat: "Drag to look around from your seat",
    hintDefault: "Drag to rotate · scroll to zoom · right-drag to pan",
    surcharge: (percent: number) => `minimum spend +${percent}%`,
    area: (zone: string) => `${zone} area`,
    capacity: "Capacity",
    guestsCount: (n: number) => `${n} guests`,
    yourParty: "Your party",
    status: "Status",
    available: "Available",
    viewFrom: "View from this table",
    backToVenue: "Back to venue",
    note: "Pre-ordered food and drinks count toward your minimum spend.",
    prompt:
      "Tap a table in the venue or on the minimap to see its capacity and minimum spend.",
    minimap: "Venue minimap",
  },
  demand: { peak: "Peak demand", high: "High demand" },
  legend: {
    available: "Available",
    selected: "Selected",
    reserved: "Reserved",
    tooSmall: (n: number) => `Too small for ${n}`,
  },

  menuStep: {
    title: "PRE-ORDER",
    orders: "Orders",
    minLeft: "Min. spend left",
    removeOne: "Remove one",
    addOne: "Add one",
    emptyTimeline: "Nothing scheduled yet. Add items and pick a serving time.",
  },
  review: {
    cost: "Cost",
    preOrdered: "Pre-ordered",
    table: "Table",
    editOrders: "Edit orders",
    note: "Prototype checkout — no payment is taken. The final bill is settled at the venue.",
    confirm: "Confirm reservation",
  },
  confirmed: {
    badge: "Reservation confirmed",
    heading: "YOU’RE ON THE LIST.",
    showAtDoor: "Show at the door",
    addCalendar: "Add to calendar",
    poster: "Download poster",
    bookAnother: "Book another night",
    posterNote: (table: string, guests: number, code: string) =>
      `Table ${table} · ${guests} guests · ${code}`,
  },
  split: {
    title: "SPLIT THE BILL",
    each: (amount: string, n: number) => `${amount} each · ${n} guests`,
    copyLink: "Copy invite link",
    copied: "Link copied",
    collected: (a: string, b: string) => `${a} of ${b} collected`,
    nameLabel: (i: number) => `Guest ${i} name`,
    you: "You",
    guest: (i: number) => `Guest ${i}`,
    paid: "Paid",
    pending: "Pending",
    note: "Prototype: statuses are local and no payments are processed.",
  },
  hero: {
    eyebrow: "Electronic nights · Doors 21:00",
    line1: "YOUR TABLE.",
    line2: "YOUR NIGHT.",
    body: "Walk the room in 3D, pick the table you want when the drop hits, and schedule every drink and plate before you arrive.",
    reserve: "Reserve a table",
    explore: "Explore the club",
    nightsOnSale: "Nights on sale",
    tablesToBook: "Tables to book",
    venuePreview: "Venue preview",
    soundOn: "Sound on",
    soundOff: "Sound off",
    nextNight: "Next night",
    days: "Days",
    hrs: "Hrs",
    min: "Min",
    sec: "Sec",
  },
  nights: {
    title: "UPCOMING NIGHTS",
    headliner: "Headliner",
    soldOut: "Sold out",
    onlyLeft: (n: number) => `Only ${n} left`,
    open: (n: number) => `${n} tables open`,
    book: "Book a table →",
  },
  posters: {
    title1: "SHARE THE ",
    title2: "NIGHT.",
    body: "Every night gets its own poster, built from the lineup. Download it and post it to your story.",
    tabs: "Event posters",
    download: "Download poster",
    alt: (title: string) => `Poster for ${title}`,
  },
  how: {
    title: "HOW IT WORKS",
    steps: [
      {
        title: "Pick a night",
        text: "See who is playing and which tables are still open.",
      },
      {
        title: "Choose your spot",
        text: "Rotate the venue in 3D, even sit at a table and look at the stage.",
      },
      {
        title: "Pre-order & schedule",
        text: "Add food and drinks and set the exact time each one is served.",
      },
      {
        title: "Show up",
        text: "Your table, your orders and your timeline are waiting.",
      },
    ],
  },
  venue: {
    eyebrow: "The room",
    title1: "THE ",
    title2: "CLUB.",
    body: "Four zones, one sound system. Tap a zone to see how that part of the room feels before you pick a table.",
    ctaTitle1: "READY WHEN ",
    ctaTitle2: "YOU ARE.",
    ctaButton: "Pick your night",
    hintTap: "Tap a zone · drag the timeline to see the crowd move",
    tables: "Tables",
    seatsPerTable: "Seats per table",
    minFrom: "Minimum spend from",
    crowdAt: (time: string) => `Crowd at ${time}`,
    zonesAria: "Club zones",
    djStage: "DJ STAGE",
    storage: "STORAGE",
    wc: "WC",
    entrance: "ENTRANCE",
  },
  nightSlider: {
    timeline: "Night timeline",
    onDecks: "On the decks",
    lastCall: "Last call",
    ariaTime: "Time of night",
  },
  crowd: {
    quiet: "Quiet",
    warming: "Warming up",
    busy: "Busy",
    packed: "Packed",
  },
  vibe: {
    title1: "WHICH ZONE ",
    title2: "IS YOU?",
    intro:
      "Three quick questions and we will point you at the part of the room that fits your night.",
    qGroup: "How many of you?",
    qVibe: "What is the plan?",
    qBudget: "Budget per table",
    vibes: {
      dance: "Dance all night",
      mix: "A bit of both",
      talk: "Talk & drinks",
    },
    budgets: ["Under Rp 3M", "Rp 3–6M", "Rp 6M+"],
    wePut: "We would put you in",
    over: (spend: string) =>
      `Closest fit, but tables here start at ${spend}, above your budget.`,
    startOver: "Start over",
    placeholder: "Answer all three to see your zone",
  },
  info: {
    goodToKnow: "GOOD TO KNOW",
    faqTitle: "FAQ",
    facts: [
      { label: "Address", value: "Jl. Nocturne No. 1" },
      { label: "Open", value: "Fri & Sat · 21:00 – 04:00" },
      { label: "Capacity", value: "600 guests" },
      { label: "Age", value: "18+ · valid ID" },
      { label: "Dress code", value: "Smart casual" },
      { label: "Sound", value: "Full-range PA + subs" },
    ],
    faq: [
      {
        q: "How long is my table held?",
        a: "Your table is held for 60 minutes after your arrival time. After that it may be released.",
      },
      {
        q: "Does food and drink count toward the minimum spend?",
        a: "Yes. Everything you pre-order, and anything you order on the night, counts toward your table’s minimum spend.",
      },
      {
        q: "Can I schedule when my order is served?",
        a: "Yes. Pick a serving time for every item while you book and we follow your timeline.",
      },
      {
        q: "What if I arrive with more people?",
        a: "Each table has a maximum capacity. Pick a table that fits your whole party when you book.",
      },
    ],
  },
  tour: [
    {
      title: "Entrance",
      text: "Step in from the street. The whole room opens up in front of you.",
    },
    {
      title: "The bar",
      text: "Fourteen metres of bar on the right: quick top-ups, no queue back to your table.",
    },
    {
      title: "Dance floor",
      text: "The grid lights up with the crowd. Tables sit around it, not on it.",
    },
    {
      title: "VIP deck",
      text: "Raised on the left: the best sightline across the whole room.",
    },
    {
      title: "Stage",
      text: "Front row to the booth. This is where the headliner lives.",
    },
  ],
  ratings: {
    Energy: "Energy",
    Sound: "Sound",
    View: "View",
    Privacy: "Privacy",
  },
  categories: {
    Food: "Food",
    Cocktails: "Cocktails",
    Bottles: "Bottles",
    Dessert: "Dessert",
    Celebration: "Celebration",
  },
  zoneShort: { VIP: "VIP", Stage: "Stage", Floor: "Floor", Bar: "Bar" },
  events: {
    e1: {
      theme: "Dub techno & deep warehouse",
      ticket: "Free entry before 23:00 · Rp 150.000 after",
    },
    e2: {
      theme: "303 squelch, all night",
      ticket: "Rp 250.000 · includes one drink",
    },
    e3: { theme: "House, garage & breaks", ticket: "Rp 100.000" },
    e4: { theme: "Peak-time techno", ticket: "Rp 300.000" },
    e5: {
      theme: "New Year's Eve countdown",
      ticket: "Rp 750.000 · tables only",
    },
    e6: {
      theme: "Minimal & deep house, long journeys",
      ticket: "Free entry before 22:30 · Rp 150.000 after",
    },
    e7: { theme: "Driving techno, raw warehouse energy", ticket: "Rp 300.000" },
    e8: { theme: "Breaks, jungle & UK bass", ticket: "Rp 120.000" },
    e9: {
      theme: "Melodic house until the last song",
      ticket: "Rp 200.000 · includes one drink",
    },
    e10: {
      theme: "All-vinyl sets: disco, house & rare grooves",
      ticket: "Rp 150.000",
    },
    e11: {
      theme: "One year of NOCTURNE, all four zones open",
      ticket: "Rp 500.000 · tables only",
    },
  } as Record<string, EventText>,
  zones: {
    VIP: {
      name: "VIP Deck",
      tagline: "Above the room, away from the crush.",
      description:
        "A raised deck on the left with sofa seating for big groups. The best sightline across the whole floor, with room to actually hear each other.",
      bestFor: "Birthdays and big groups who want their own space.",
      skipIf: "You want to be in the middle of the crowd.",
    },
    Stage: {
      name: "Stage Front",
      tagline: "Arm’s length from the booth.",
      description:
        "Tables right in front of the DJ booth. Loudest, closest, most intense: you watch the set from the front row.",
      bestFor: "Superfans of the headliner and loud, late nights.",
      skipIf: "You plan to have long conversations.",
    },
    Floor: {
      name: "Dance Floor",
      tagline: "See everything, step in anytime.",
      description:
        "Tables at the back of the dance floor. You see the whole room and you are in the crowd within seconds.",
      bestFor: "Groups who want to dance and still have a home base.",
      skipIf: "You want a quiet corner.",
    },
    Bar: {
      name: "Bar Side",
      tagline: "Short walk to the next round.",
      description:
        "Compact tables along the bar for quick top-ups and easy mingling. A good middle ground between the floor and a chat.",
      bestFor: "Small groups and drink-first evenings.",
      skipIf: "You want a clear view of the stage.",
    },
  } as Record<Zone, ZoneText>,
  menu: {
    m1: {
      name: "Wagyu Smash Burger",
      desc: "Double patty, pickles, burnt onion",
    },
    m2: { name: "Truffle Fries", desc: "Parmesan, garlic aioli" },
    m3: { name: "Sharing Platter", desc: "Wings, nuggets, dips — serves 4" },
    m4: { name: "Acid Negroni", desc: "Gin, bitter, lime cordial" },
    m5: { name: "Lychee Martini", desc: "Vodka, lychee, yuzu" },
    m6: {
      name: "Smoked Old Fashioned",
      desc: "Bourbon, demerara, cedar smoke",
    },
    m7: { name: "Vodka Bottle", desc: "Premium, with mixers" },
    m8: { name: "Champagne Bottle", desc: "Brut NV" },
    m9: { name: "Molten Chocolate", desc: "Salted caramel core" },
    m10: { name: "Matcha Basque Cheesecake", desc: "Served cold" },
    m11: {
      name: "Sparkler Parade",
      desc: "Bottle delivered to the table with sparklers",
    },
    m12: {
      name: "Birthday Cake",
      desc: "Mini cake with candles, brought out on cue",
    },
    m13: { name: "DJ Shoutout", desc: "Your name called out on the mic" },
    m14: {
      name: "Confetti Cannon",
      desc: "One blast at the moment you choose",
    },
  } as Record<string, ItemText>,
};

export type Dict = typeof en;
export type { MenuCategory };
