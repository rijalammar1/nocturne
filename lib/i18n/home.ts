import type { Locale } from "./locale";

interface HomeText {
  navAbout: string;
  hero: {
    eyebrow: string;
    welcome: string;
    name: string;
    body: string;
    tags: string[];
    reserve: string;
    explore: string;
  };
  about: {
    eyebrow: string;
    title1: string;
    title2: string;
    paragraphs: string[];
    hours: string;
  };
  /** Labels for: zones, bookable tables, guest capacity, hours of music. */
  stats: string[];
  spaces: {
    eyebrow: string;
    title1: string;
    title2: string;
    body: string;
    explore: string;
  };
  why: {
    title1: string;
    title2: string;
    items: { title: string; text: string }[];
  };
  visit: { title1: string; title2: string; body: string; cta: string };
  cta: { title1: string; title2: string; button: string };
}

export const HOME: Record<Locale, HomeText> = {
  en: {
    navAbout: "About",
    hero: {
      eyebrow: "Underground electronic nights",
      welcome: "WELCOME TO",
      name: "NOCTURNE.",
      body: "A club built around the music, the room and the people in it. Pick your night, choose your table and we take care of the rest.",
      tags: ["Open Fri & Sat", "18+ only", "Smart casual"],
      reserve: "Reserve a table",
      explore: "Explore the club",
    },
    about: {
      eyebrow: "About us",
      title1: "MORE THAN A ",
      title2: "DANCE FLOOR.",
      paragraphs: [
        "NOCTURNE is an underground electronic music club with one idea at its core: the night should feel effortless from the moment you decide to come. Four distinct zones, one full-range sound system, and resident and international DJs every Friday and Saturday.",
        "We built the booking to match the room. Walk the venue in 3D, sit at your table before you arrive, schedule when every drink and plate reaches you, and split the bill with your crew. All that is left is to show up.",
      ],
      hours: "Doors 21:00 · Last call 03:00",
    },
    stats: [
      "Zones",
      "Tables to book",
      "Guest capacity",
      "Of music every night",
    ],
    spaces: {
      eyebrow: "Our spaces",
      title1: "FOUR WAYS TO ",
      title2: "EXPERIENCE IT.",
      body: "Each zone has its own energy, view and price. Find the one that fits your night.",
      explore: "Explore the club",
    },
    why: {
      title1: "WHY ",
      title2: "NOCTURNE.",
      items: [
        {
          title: "Pick your exact table",
          text: "Rotate the venue in 3D and even sit at a table to see the stage before you book.",
        },
        {
          title: "Schedule every order",
          text: "Choose when each drink and plate is served and we follow your timeline.",
        },
        {
          title: "Split the bill",
          text: "Share one invite link and everyone pays their own part.",
        },
        {
          title: "Know the crowd",
          text: "See how busy each zone gets across the night before you decide.",
        },
      ],
    },
    visit: {
      title1: "PLAN YOUR ",
      title2: "VISIT.",
      body: "Everything you need to know before you arrive.",
      cta: "More about the venue",
    },
    cta: { title1: "COME AS ", title2: "YOU ARE.", button: "Reserve a table" },
  },
  id: {
    navAbout: "Tentang",
    hero: {
      eyebrow: "Malam elektronik underground",
      welcome: "SELAMAT DATANG DI",
      name: "NOCTURNE.",
      body: "Klub yang dibangun di sekitar musik, ruangan, dan orang-orang di dalamnya. Pilih malammu, pilih mejamu, sisanya biar kami yang urus.",
      tags: ["Buka Jumat & Sabtu", "Khusus 18+", "Smart casual"],
      reserve: "Pesan meja",
      explore: "Jelajahi klub",
    },
    about: {
      eyebrow: "Tentang kami",
      title1: "LEBIH DARI SEKADAR ",
      title2: "LANTAI DANSA.",
      paragraphs: [
        "NOCTURNE adalah klub musik elektronik underground dengan satu gagasan: malammu harus terasa mulus sejak kamu memutuskan untuk datang. Empat zona berbeda, satu sound system full-range, dan DJ residen maupun internasional setiap Jumat dan Sabtu.",
        "Sistem pemesanannya kami buat sesuai ruangannya. Jelajahi venue dalam 3D, duduk di mejamu sebelum tiba, jadwalkan kapan setiap minuman dan hidangan datang, dan patungan dengan teman-temanmu. Tinggal datang saja.",
      ],
      hours: "Pintu buka 21:00 · Last call 03:00",
    },
    stats: ["Zona", "Meja untuk dipesan", "Kapasitas tamu", "Musik tiap malam"],
    spaces: {
      eyebrow: "Ruang kami",
      title1: "EMPAT CARA ",
      title2: "MENIKMATINYA.",
      body: "Setiap zona punya energi, pemandangan, dan harga sendiri. Temukan yang cocok untuk malammu.",
      explore: "Jelajahi klub",
    },
    why: {
      title1: "KENAPA ",
      title2: "NOCTURNE.",
      items: [
        {
          title: "Pilih meja yang persis",
          text: "Putar venue dalam 3D dan duduk di meja untuk melihat panggung sebelum memesan.",
        },
        {
          title: "Jadwalkan setiap pesanan",
          text: "Pilih kapan setiap minuman dan hidangan disajikan, kami ikuti jadwalmu.",
        },
        {
          title: "Patungan",
          text: "Bagikan satu link undangan dan semua orang membayar bagiannya sendiri.",
        },
        {
          title: "Tahu keramaiannya",
          text: "Lihat seramai apa tiap zona sepanjang malam sebelum memutuskan.",
        },
      ],
    },
    visit: {
      title1: "RENCANAKAN ",
      title2: "KUNJUNGANMU.",
      body: "Semua yang perlu kamu tahu sebelum datang.",
      cta: "Selengkapnya tentang venue",
    },
    cta: { title1: "DATANG APA ", title2: "ADANYA.", button: "Pesan meja" },
  },
};
