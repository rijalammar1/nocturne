import type { Locale } from "./locale";

interface TableNote {
  summary: string;
  features: string[];
}

interface TableInfo {
  labels: { highlights: string; inZone: string };
  tables: Record<string, TableNote>;
}

export const TABLE_INFO: Record<Locale, TableInfo> = {
  en: {
    labels: { highlights: "Highlights", inZone: "Tables in this zone" },
    tables: {
      V1: {
        summary:
          "Corner sofa on the VIP deck, furthest from the speakers. The quietest table for big groups.",
        features: ["Corner sofa", "Bottle service", "Deck view"],
      },
      V2: {
        summary:
          "Centre of the VIP deck with a straight sightline to the booth. The best view in the room.",
        features: ["Central sofa", "Bottle service", "Booth sightline"],
      },
      V3: {
        summary: "The VIP table closest to the entrance. Easy to come and go.",
        features: ["Sofa seating", "Near entrance", "Easy access"],
      },
      S1: {
        summary:
          "Front row, left of the DJ booth. You see the decks up close and feel every kick.",
        features: ["Front row", "Left of booth", "Loudest spot"],
      },
      S2: {
        summary:
          "Front row, right of the DJ booth. You see the decks up close and feel every kick.",
        features: ["Front row", "Right of booth", "Loudest spot"],
      },
      F1: {
        summary:
          "Back of the dance floor, left side. See the whole room and step in whenever you want.",
        features: ["Dance floor access", "Full room view", "Sofa bench"],
      },
      F2: {
        summary:
          "Dead centre at the back of the floor: a straight line to the stage and the best all-round view.",
        features: ["Centre line", "Stage sightline", "Near entrance"],
      },
      F3: {
        summary:
          "Back of the dance floor, right side. See the whole room and step in whenever you want.",
        features: ["Dance floor access", "Full room view", "Sofa bench"],
      },
      B1: {
        summary:
          "Top end of the bar, closest to the stage. Easy to catch the set between rounds.",
        features: ["Bar access", "Near stage", "Compact"],
      },
      B2: {
        summary:
          "Middle of the bar, closest to the action. The most social of the bar tables.",
        features: ["Bar access", "Social spot", "Compact"],
      },
      B3: {
        summary:
          "Bottom end of the bar, nearest the restrooms. Easy to slip away and come back.",
        features: ["Bar access", "Near restrooms", "Compact"],
      },
    },
  },
  id: {
    labels: { highlights: "Keunggulan", inZone: "Meja di zona ini" },
    tables: {
      V1: {
        summary:
          "Sofa sudut di dek VIP, paling jauh dari speaker. Meja paling tenang untuk rombongan besar.",
        features: ["Sofa sudut", "Bottle service", "Pemandangan dek"],
      },
      V2: {
        summary:
          "Tengah dek VIP dengan pandangan lurus ke booth. Pemandangan terbaik di ruangan.",
        features: ["Sofa tengah", "Bottle service", "Pandangan ke booth"],
      },
      V3: {
        summary: "Meja VIP terdekat dengan pintu masuk. Mudah keluar-masuk.",
        features: ["Sofa", "Dekat pintu masuk", "Akses mudah"],
      },
      S1: {
        summary:
          "Barisan depan, di kiri booth DJ. Kamu melihat decks dari dekat dan merasakan setiap kick.",
        features: ["Barisan depan", "Kiri booth", "Paling keras"],
      },
      S2: {
        summary:
          "Barisan depan, di kanan booth DJ. Kamu melihat decks dari dekat dan merasakan setiap kick.",
        features: ["Barisan depan", "Kanan booth", "Paling keras"],
      },
      F1: {
        summary:
          "Bagian belakang lantai dansa, sisi kiri. Lihat seluruh ruangan dan turun kapan pun kamu mau.",
        features: ["Akses lantai dansa", "Pandangan penuh", "Bangku sofa"],
      },
      F2: {
        summary:
          "Tepat di tengah belakang lantai dansa: garis lurus ke panggung dan pandangan terbaik secara keseluruhan.",
        features: [
          "Garis tengah",
          "Pandangan ke panggung",
          "Dekat pintu masuk",
        ],
      },
      F3: {
        summary:
          "Bagian belakang lantai dansa, sisi kanan. Lihat seluruh ruangan dan turun kapan pun kamu mau.",
        features: ["Akses lantai dansa", "Pandangan penuh", "Bangku sofa"],
      },
      B1: {
        summary:
          "Ujung atas bar, paling dekat panggung. Gampang menikmati set di sela ronde minuman.",
        features: ["Akses bar", "Dekat panggung", "Ringkas"],
      },
      B2: {
        summary:
          "Tengah bar, paling dekat dengan keramaian. Yang paling sosial di antara meja bar.",
        features: ["Akses bar", "Spot sosial", "Ringkas"],
      },
      B3: {
        summary:
          "Ujung bawah bar, paling dekat toilet. Gampang menyelinap pergi dan kembali.",
        features: ["Akses bar", "Dekat toilet", "Ringkas"],
      },
    },
  },
};
