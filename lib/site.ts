// All brand details, fleet and prices live here.
// Edit this one file to update the whole site.

export const site = {
  name: "VenzRentals",
  tagline: "Premium car rentals in Abuja",
  city: "Abuja",
  phoneDisplay: "0916 808 1844",
  phoneHref: "tel:+2349168081844",
  whatsappNumber: "2349168081844",
  snapchat: "https://www.snapchat.com/@venzrentals",
};

export type Car = {
  id: string;
  name: string;
  /** Short word shown as the giant watermark behind the car */
  mark: string;
  kind: string;
  tagline: string;
  blurb: string;
  tags: string[];
  /** Daily rate in naira. Placeholder until the client confirms. */
  rate: number;
  seats: number;
  gearbox: string;
  fuel: string;
  /** Base image URL with no query string */
  image: string;
  /** CSS object position that keeps the car in frame */
  focus: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const cars: Car[] = [
  {
    id: "lexus-es",
    name: "Lexus ES 350",
    mark: "Lexus",
    kind: "Executive saloon",
    tagline: "Quiet, composed, on time.",
    blurb:
      "The everyday executive choice. Soft leather, a silent cabin and a smooth V6 for meetings, errands and nights out across the city.",
    tags: ["Leather cabin", "Cold AC", "City favourite"],
    rate: 80000,
    seats: 5,
    gearbox: "Automatic",
    fuel: "Petrol",
    image: unsplash("1568074532275-b57393b08c64"),
    focus: "50% 80%",
  },
  {
    id: "land-cruiser",
    name: "Toyota Land Cruiser",
    mark: "Cruiser",
    kind: "Full size SUV",
    tagline: "Any road, any distance.",
    blurb:
      "Commanding and dependable. Seven seats, a tall driving position and the strength to leave town whenever the plan changes.",
    tags: ["Seven seats", "Out of town ready", "V8 power"],
    rate: 200000,
    seats: 7,
    gearbox: "Automatic",
    fuel: "Petrol",
    image: unsplash("1650530579355-7ad9d4766043"),
    focus: "40% 62%",
  },
  {
    id: "range-rover",
    name: "Range Rover Vogue",
    mark: "Vogue",
    kind: "Luxury SUV",
    tagline: "Arrive like it matters.",
    blurb:
      "Presence without noise. Air suspension, a panoramic roof and a rear seat built for long conversations and short journeys alike.",
    tags: ["Panoramic roof", "Air suspension", "Event ready"],
    rate: 300000,
    seats: 5,
    gearbox: "Automatic",
    fuel: "Petrol",
    image: unsplash("1758545241974-ea76f6e8edfa"),
    focus: "58% 60%",
  },
  {
    id: "s-class",
    name: "Mercedes S 580",
    mark: "Sclass",
    kind: "Chauffeur saloon",
    tagline: "The back seat is the best seat.",
    blurb:
      "The benchmark for being driven. Reclining rear seats, ambient light and a ride so calm the city feels far away.",
    tags: ["Reclining rear seats", "Chauffeur pick", "Weddings"],
    rate: 350000,
    seats: 5,
    gearbox: "Automatic",
    fuel: "Petrol",
    image: unsplash("1610099610040-ab19f3a5ec35"),
    focus: "50% 76%",
  },
  {
    id: "g-wagon",
    name: "Mercedes G 63 AMG",
    mark: "Gwagon",
    kind: "Performance SUV",
    tagline: "Nothing else makes this entrance.",
    blurb:
      "The icon. A hand built V8, a stance you can spot from across the street and a cabin finished like a private lounge.",
    tags: ["AMG V8", "Head turner", "Shoots and events"],
    rate: 450000,
    seats: 5,
    gearbox: "Automatic",
    fuel: "Petrol",
    image: unsplash("1648413653877-ade5eefd2f1b"),
    focus: "50% 62%",
  },
];

/** Placeholder extras. Confirm real prices with the client. */
export const CHAUFFEUR_PER_DAY = 20000;

export const extras = [
  { id: "airport", label: "Airport meet and greet", price: 15000 },
  { id: "delivery", label: "Delivered to your door", price: 10000 },
  { id: "tank", label: "Full tank on arrival", price: 40000 },
];

export const pickupPoints = [
  "Nnamdi Azikiwe Airport",
  "My hotel or home in Abuja",
  "Collect from VenzRentals",
];

export const naira = (n: number) => `₦${new Intl.NumberFormat("en-NG").format(n)}`;

export const photo = (car: Car, width: number) =>
  `${car.image}?auto=format&fit=crop&w=${width}&q=75`;

// ---------- Added for the full site ----------

export const img = (base: string, width: number) =>
  `${base}?auto=format&fit=crop&w=${width}&q=75`;

export const heroImage = unsplash("1648413653877-ade5eefd2f1b");
export const closingImage = unsplash("1577496549804-8b05f1f67338");

export const categories = ["All", "Saloon", "SUV"] as const;
export type Category = (typeof categories)[number];

export const categoryOf = (car: Car): Category =>
  /saloon/i.test(car.kind) ? "Saloon" : "SUV";

export const promises = [
  { title: "Delivered to you", text: "Airport, hotel or home anywhere in Abuja." },
  { title: "Chauffeur on request", text: "A professional driver, or take the wheel yourself." },
  { title: "Spotless every time", text: "Detailed inside and out before each handover." },
  { title: "Clear pricing", text: "One daily rate agreed before you book." },
];

export const services = [
  {
    title: "Airport transfers",
    text: "Land at Nnamdi Azikiwe and walk straight to your car. We track your arrival and wait for you, so there is no queue and no haggling.",
    points: ["Meet and greet at arrivals", "Help with luggage", "Any hour, any day"],
    image: unsplash("1568074532275-b57393b08c64"),
    focus: "50% 80%",
  },
  {
    title: "Chauffeur drive",
    text: "Hand the road to someone who knows it. Our drivers are discreet, punctual and familiar with every corner of the city.",
    points: ["Hourly or daily hire", "Professional, discreet drivers", "Ideal for business visits"],
    image: unsplash("1610099610040-ab19f3a5ec35"),
    focus: "50% 76%",
  },
  {
    title: "Weddings and events",
    text: "Make the entrance people remember. Choose a single statement car or a matching convoy for the whole party.",
    points: ["Single cars or convoys", "Dressed and detailed for the day", "Photo and video shoots welcome"],
    image: unsplash("1758545241974-ea76f6e8edfa"),
    focus: "58% 60%",
  },
  {
    title: "Out of town trips",
    text: "Leaving Abuja for a day or a week? Take a strong, comfortable SUV built for long Nigerian roads.",
    points: ["Daily and weekly rates", "Seven seat options", "Driver available for the journey"],
    image: unsplash("1650530579355-7ad9d4766043"),
    focus: "40% 62%",
  },
];

export const steps = [
  { title: "Choose your car", text: "Browse the fleet and tap Book on the one you want." },
  { title: "Set your dates", text: "Add pickup, return, location and whether you want a driver." },
  { title: "Send the request", text: "One tap sends it to us on WhatsApp and we confirm availability." },
];

/** Placeholder answers. Confirm each one with the client. */
export const faqs = [
  {
    q: "How do I book a car?",
    a: "Choose a car, set your dates and send the request. It reaches us on WhatsApp with every detail filled in, and we reply to confirm availability and the final price.",
  },
  {
    q: "Can I hire a car with a driver?",
    a: "Yes. Every car is available with a professional chauffeur. Self drive is available on request.",
  },
  {
    q: "Do you deliver the car?",
    a: "We deliver to the airport, your hotel or your home in Abuja, and collect the car from you at the end of your booking.",
  },
  {
    q: "What do I need for self drive?",
    a: "A valid driver's licence and a form of identification. We will confirm the full requirements when you book.",
  },
  {
    q: "Can I travel outside Abuja?",
    a: "Yes. Tell us your route when you book so we can recommend the right car and rate for the journey.",
  },
];
