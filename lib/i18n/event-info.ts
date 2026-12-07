import type { Locale } from "./locale";

export interface Promo {
  title: string;
  text: string;
  code?: string;
}

interface EventExtra {
  about: string;
  promos: Promo[];
  notes: string[];
}

interface EventInfoText {
  labels: {
    eventInfo: string;
    promos: string;
    goodToKnow: string;
    lineup: string;
    code: string;
    flyerAlt: (title: string) => string;
    date: string;
    doors: string;
    music: string;
    venue: string;
    age: string;
    dress: string;
    ticket: string;
    tables: string;
  };
  /** Facts that are the same for every night. */
  common: {
    doors: string;
    address: string;
    age: string;
    dress: string;
    notes: string[];
  };
  events: Record<string, EventExtra>;
}

export const EVENT_INFO: Record<Locale, EventInfoText> = {
  en: {
    labels: {
      eventInfo: "Event info",
      promos: "Promos",
      goodToKnow: "Good to know",
      lineup: "Lineup",
      code: "Code",
      flyerAlt: (title) => `Flyer for ${title}`,
      date: "Date",
      doors: "Doors open",
      music: "Music",
      venue: "Venue",
      age: "Age",
      dress: "Dress code",
      ticket: "Ticket",
      tables: "Tables",
    },
    common: {
      doors: "21:00",
      address: "Jl. Nocturne No. 1",
      age: "18+ · valid ID required",
      dress: "Smart casual",
      notes: [
        "Valid ID is required at the door.",
        "Your table is held for 60 minutes after your arrival time.",
        "No re-entry once you leave the club.",
      ],
    },
    events: {
      e1: {
        about:
          "A slow-burning night of dub techno and deep warehouse sounds. Arrive early, settle in and let the room build around you.",
        promos: [
          {
            title: "Free entry before 23:00",
            text: "Walk in for free until 23:00. Standard entry applies after that.",
          },
          {
            title: "Early table deal",
            text: "Book a table and arrive before 22:00 to get Rp 100.000 off your pre-orders. Enter the code when you pay.",
            code: "EARLY",
          },
        ],
        notes: ["Headliner Kōsei plays from 23:00."],
      },
      e2: {
        about:
          "Squelchy 303 lines from open to close, with NØRA closing the night. The most intense night of the week.",
        promos: [
          {
            title: "One drink included",
            text: "Your entry includes one drink at the bar.",
          },
          {
            title: "Birthday on the night?",
            text: "Add the Sparkler Parade to your pre-order and the first one is on us. Enter the code when you pay.",
            code: "BDAY",
          },
        ],
        notes: ["Expect a packed floor after 00:30."],
      },
      e3: {
        about:
          "A relaxed, social night of house, garage and breaks, and the easiest entry price of the week.",
        promos: [
          {
            title: "Rp 100.000 entry",
            text: "The lowest entry price of the week.",
          },
          {
            title: "Bring a friend",
            text: "Order Acid Negronis in pairs and every second one is on us. Enter the code when you pay.",
            code: "BUDDY",
          },
        ],
        notes: [],
      },
      e4: {
        about:
          "Peak-time techno from start to finish, with Vanta taking over at 23:30. Built for people who came to dance.",
        promos: [
          {
            title: "Bottle bundle",
            text: "Pre-order a champagne bottle and get 15% off it. Enter the code when you pay.",
            code: "BUBBLES",
          },
        ],
        notes: [
          "Late arrivals after 01:30 may queue while the floor fills up.",
        ],
      },
      e5: {
        about:
          "Our New Year’s Eve countdown, with three sets building to midnight. Tables only, so everyone has a place for the countdown.",
        promos: [
          {
            title: "Midnight toast",
            text: "Every table gets a complimentary toast at 00:00.",
          },
          {
            title: "Countdown confetti",
            text: "One confetti blast for the whole room at midnight, on us.",
          },
        ],
        notes: [
          "Tables only: there is no standing entry on this night.",
          "Minimum spend is higher than on a regular night.",
        ],
      },
    },
  },
  id: {
    labels: {
      eventInfo: "Info event",
      promos: "Promo",
      goodToKnow: "Perlu diketahui",
      lineup: "Lineup",
      code: "Kode",
      flyerAlt: (title) => `Flyer untuk ${title}`,
      date: "Tanggal",
      doors: "Pintu buka",
      music: "Musik",
      venue: "Lokasi",
      age: "Usia",
      dress: "Dress code",
      ticket: "Tiket",
      tables: "Meja",
    },
    common: {
      doors: "21:00",
      address: "Jl. Nocturne No. 1",
      age: "18+ · wajib membawa ID",
      dress: "Smart casual",
      notes: [
        "ID yang valid wajib ditunjukkan di pintu masuk.",
        "Mejamu ditahan 60 menit setelah jam kedatanganmu.",
        "Tidak bisa masuk kembali setelah keluar dari klub.",
      ],
    },
    events: {
      e1: {
        about:
          "Malam yang pelan membara dengan dub techno dan suara warehouse yang dalam. Datanglah lebih awal, duduk dengan nyaman, dan biarkan ruangan terbentuk di sekelilingmu.",
        promos: [
          {
            title: "Gratis masuk sebelum 23:00",
            text: "Masuk gratis sampai pukul 23:00. Setelah itu berlaku harga masuk biasa.",
          },
          {
            title: "Promo meja awal",
            text: "Pesan meja dan datang sebelum 22:00 untuk potongan Rp 100.000 pada pesananmu. Masukkan kode saat membayar.",
            code: "EARLY",
          },
        ],
        notes: ["Headliner Kōsei bermain mulai 23:00."],
      },
      e2: {
        about:
          "Alunan 303 yang squelchy dari buka sampai tutup, dengan NØRA menutup malam. Malam paling intens dalam seminggu.",
        promos: [
          {
            title: "Termasuk satu minuman",
            text: "Tiket masukmu sudah termasuk satu minuman di bar.",
          },
          {
            title: "Ulang tahun malam itu?",
            text: "Tambahkan Sparkler Parade ke pesananmu dan yang pertama gratis. Masukkan kode saat membayar.",
            code: "BDAY",
          },
        ],
        notes: ["Lantai dansa biasanya penuh setelah 00:30."],
      },
      e3: {
        about:
          "Malam santai dan sosial dengan house, garage, dan breaks, serta harga masuk paling ramah dalam seminggu.",
        promos: [
          {
            title: "Masuk Rp 100.000",
            text: "Harga masuk terendah dalam seminggu.",
          },
          {
            title: "Ajak teman",
            text: "Pesan Acid Negroni berpasangan dan setiap yang kedua gratis. Masukkan kode saat membayar.",
            code: "BUDDY",
          },
        ],
        notes: [],
      },
      e4: {
        about:
          "Techno peak-time dari awal sampai akhir, dengan Vanta mengambil alih pukul 23:30. Dibuat untuk yang datang untuk berdansa.",
        promos: [
          {
            title: "Paket botol",
            text: "Pesan botol champagne di muka dan dapat diskon 15%. Masukkan kode saat membayar.",
            code: "BUBBLES",
          },
        ],
        notes: [
          "Yang datang setelah 01:30 mungkin harus antre saat lantai dansa mulai penuh.",
        ],
      },
      e5: {
        about:
          "Hitung mundur Malam Tahun Baru kami, dengan tiga set yang membangun suasana menuju tengah malam. Khusus meja, jadi semua orang punya tempat untuk hitung mundur.",
        promos: [
          {
            title: "Toast tengah malam",
            text: "Setiap meja mendapat toast gratis pukul 00:00.",
          },
          {
            title: "Confetti hitung mundur",
            text: "Satu tembakan confetti untuk seluruh ruangan di tengah malam, gratis dari kami.",
          },
        ],
        notes: [
          "Khusus meja: tidak ada tiket berdiri pada malam ini.",
          "Minimum spend lebih tinggi dari malam biasa.",
        ],
      },
    },
  },
};
