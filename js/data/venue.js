// Institutional data — hours, rooms, events, timeline, notes

export const SITE = {
  name: "House of Knowledge",
  ar: "دار العلم",
  city: "Madīnat al-ʿIlm",
  cityAr: "مدينة العلم",
  quarter: "Ḥārat al-Warrāqīn",
  quarterAr: "حارة الورّاقين",
  founded: 830,
  timeZone: "Asia/Dubai"
};

export const STATS = [
  { num: "38,000", label: "Volumes held" },
  { num: "242", label: "Works in the digital fihrist" },
  { num: "10", label: "Collections" },
  { num: "1196", label: "Years of collecting" }
];

export const HOURS = [
  { day: "Saturday", open: "09:00", close: "20:00" },
  { day: "Sunday", open: "09:00", close: "20:00" },
  { day: "Monday", open: "09:00", close: "20:00" },
  { day: "Tuesday", open: "09:00", close: "20:00" },
  { day: "Wednesday", open: "09:00", close: "20:00" },
  { day: "Thursday", open: "09:00", close: "18:00" },
  { day: "Friday", open: "14:00", close: "20:00" }
];

export const ROOMS = [
  { name: "North riwāq", seats: 24, note: "Silent. Long tables, north light." },
  { name: "East riwāq", seats: 18, note: "Silent. Facing the courtyard." },
  { name: "Periodicals room", seats: 12, note: "Quiet. Current newspapers, two years retained." },
  { name: "Map room", seats: 8, note: "Silent. Flat files, weights and gloves." },
  { name: "Workshop room", seats: 16, note: "Working. Machines, tools, occasional noise." },
  { name: "Children's court", seats: 30, note: "Working. Ground floor, separate entrance." }
];

export const EVENTS = [
  {
    date: "12 Sep 2026",
    title: "Majlis: reading the fihrist",
    kind: "Study circle",
    room: "North riwāq"
  },
  {
    date: "19 Sep 2026",
    title: "Munāẓara: should a library keep what no one reads?",
    kind: "Disputation",
    room: "Disputation room"
  },
  {
    date: "26 Sep 2026",
    title: "Khaṭṭ workshop: the reed and the rule",
    kind: "Workshop",
    room: "Drawing room"
  },
  {
    date: "03 Oct 2026",
    title: "Translation seminar: Greek into Arabic, line by line",
    kind: "Seminar",
    room: "Workshop room"
  },
  {
    date: "10 Oct 2026",
    title: "Children's hour: The Very Small Library",
    kind: "Reading",
    room: "Children's court"
  }
];

export const NOTES = [
  {
    title: "On the light",
    body:
      "The reading rooms are bright because the paper is old, not because the readers are young. Ultraviolet is the enemy; we keep the shutters half-closed and the lamps low, and we ask you to forgive the gloom at four in the afternoon.",
    sig: "The Keeper"
  },
  {
    title: "On what we keep",
    body:
      "A library is judged by what it refuses to discard. We hold eleven thousand volumes that have not been requested in a decade. They are not dead stock. They are the reason the catalogue can still surprise a reader who knows what he is looking for.",
    sig: "The Keeper"
  },
  {
    title: "On the vault",
    body:
      "Fourteen manuscripts are kept below the courtyard, in a room cut into rock and lined with lime. You may consult them on Tuesdays, by appointment, with clean hands. Nothing leaves the room. This is not distrust; it is arithmetic.",
    sig: "The Keeper"
  }
];

export const TIMELINE = [
  { year: "830", title: "A waqf is recorded", text: "A copyists' family endows a reading room, a keeper's stipend and an annual allowance for paper. The deed names no building, only a street and an obligation." },
  { year: "987", title: "The first fihrist", text: "The collection is catalogued for the first time: 1,140 titles on forty-two sheets, arranged by subject and then by the date of copying." },
  { year: "1104", title: "Fire in the east riwāq", text: "Three hundred volumes are lost. The fihrist survives because it was lent out for copying, which is the only reason we know what burned." },
  { year: "1219", title: "The Maqāmāt codex", text: "A copyist working in the courtyard completes an illustrated Maqāmāt that remains in the vault, its colours still stable after eight centuries." },
  { year: "1401", title: "The vault is cut", text: "After a flood reaches the first shelf, the manuscript room is excavated into the rock and lined with lime. The courtyard is raised by two steps." },
  { year: "1635", title: "The tile panel", text: "An Ottoman governor funds the tiled entrance on the north side, the only surviving example of its workshop in the city." },
  { year: "1901", title: "Restoration", text: "The courtyard is re-paved, the arcade repaired, and the catalogue printed for the first time. Copies are sold at cost to other libraries." },
  { year: "1974", title: "The modern wing", text: "Electric light, a flat roof and a concrete stair replace the oil lamps and the wooden ladder. The reading rooms double in capacity." },
  { year: "2009", title: "The digital fihrist", text: "The catalogue goes online. The first remote request arrives from a reader who has never visited the city." },
  { year: "2024", title: "al-Ḥiyal established", text: "A collection for computation and machine intelligence is founded, shelved beside the mechanical devices that preceded it by eleven centuries." }
];

export const ARCHITECTURE = [
  { term: "Īwān", ar: "إيوان", text: "A vaulted hall open on one side to the courtyard. Three of the four are reading rooms; the fourth is the entrance you came through." },
  { term: "Riwāq", ar: "رواق", text: "The arcade that runs around the courtyard, one bay deep. Shelving begins where the shade ends." },
  { term: "Ṣaḥn", ar: "صحن", text: "The open courtyard. It is not decoration: it is the building's cooling system and its clock." },
  { term: "Mashrabīya", ar: "مشربية", text: "The turned-wood screen. It gives light without glare, air without dust, and sight without being seen." },
  { term: "Muqarnas", ar: "مقرنص", text: "The stepped vaulting that carries a square room into a round dome. Geometry doing the work of a hundred masons." },
  { term: "The vault", ar: "المخزن", text: "Cut into the rock in 1401, lined with lime, held at forty per cent humidity by a single unglazed jar of water." }
];

export const TRANSLATION_TIMELINE = [
  { year: "c. 750", text: "Persian and Greek works begin moving into Arabic, first through Syriac and Pahlavi intermediaries." },
  { year: "c. 830", text: "The Bayt al-Ḥikma in Baghdad is at its most productive. Translation is salaried work with a budget line." },
  { year: "c. 850", text: "Ḥunayn ibn Isḥāq and his circle render Galen, Hippocrates and Euclid into Arabic, with collations against multiple copies." },
  { year: "c. 900", text: "Thābit ibn Qurra works from Greek and Syriac on geometry and number, and corrects his predecessors in the margins." },
  { year: "987", text: "Ibn al-Nadīm's Fihrist catalogues the translated corpus by discipline — a catalogue of what had been brought across." },
  { year: "1005", text: "The Dār al-Ḥikma in Cairo opens copying rooms and a library to scholars and students." },
  { year: "1025", text: "Ibn Sīnā writes in Arabic. Within two centuries the route reverses and Arabic philosophy enters Latin." }
];

export const TRANSLATION_SOURCES = [
  { lang: "Greek", note: "Philosophy, medicine, mathematics, astronomy. Usually via Syriac." },
  { lang: "Middle Persian", note: "Court literature, fables, administrative practice." },
  { lang: "Syriac", note: "The working language of the translators, and often the bridge." },
  { lang: "Sanskrit", note: "Mathematics, astronomy, and the fables that became Kalīla wa Dimna." }
];
