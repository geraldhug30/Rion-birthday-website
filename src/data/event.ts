import type { PhotoCategory, PhotoFilter } from "@/types/gallery";

/**
 * All visible text follows ASD-STE100 (Simplified Technical English):
 * - Short, clear, active sentences
 * - Consistent terminology ("Picture", "Event", "Celebrant", "Guest")
 * - No invitations or corporate/company language
 */

export const CELEBRANT_INFO = {
  siteTitle: "Rion's Birthday",
  name: "Rion Ibay Hug",
  birthDate: "September 30, 2019",
  eventDate: "October 3, 2026",
  eventAge: "7th Birthday",
  theme: "One Piece Anime",
  venue: "Cubo Angelo Resort",
  location: "Purok 4, Barangay Daisy Street Purok IV St, Porac, 2008, Pampanga.",
  time: "4:00 PM - 9:00 PM",
  timeShort: "4pm-9pm",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/picture", label: "Picture" },
  { href: "/about", label: "About" },
] as const;

export interface CategoryMeta {
  id: PhotoFilter;
  label: string;
  description: string;
}

export const CATEGORY_METADATA: Record<PhotoFilter, CategoryMeta> = {
  all: {
    id: "all",
    label: "All Pictures",
    description: "Every picture from the 7th birthday celebration of Rion Ibay Hug.",
  },
  rion: {
    id: "rion",
    label: "Rion",
    description: "Portraits and happy moments of the birthday celebrant.",
  },
  venue: {
    id: "venue",
    label: "Venue",
    description: "One Piece Anime stage and decorations at Cubo Angelo Resort.",
  },
  party: {
    id: "party",
    label: "Party",
    description: "Games, activities, food stations, and fun party moments.",
  },
  traditions: {
    id: "traditions",
    label: "Traditions",
    description: "Birthday gifts, special wishes, and family stage traditions.",
  },
  guests: {
    id: "guests",
    label: "Guests",
    description: "Family members and friends who joined the celebration.",
  },
};

export interface CarouselSlide {
  id: string;
  src: string;
  category: PhotoCategory;
  title: string;
  caption: string;
  alt: string;
}

export const HERO_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: "slide-rion-portrait",
    src: "/photos/rion/1.JPG",
    category: "rion",
    title: "Rion Ibay Hug at Age 7",
    caption: "Rion poses in his bright red and black birthday suit before the party.",
    alt: "Rion Ibay Hug sitting in a wooden chair wearing a red and black suit.",
  },
  {
    id: "slide-venue-stage",
    src: "/photos/venue/1.JPG",
    category: "venue",
    title: "One Piece Anime Stage",
    caption: "The main stage at Cubo Angelo Resort showed Luffy, Zoro, and bright balloons.",
    alt: "Main One Piece Anime birthday stage with RION 7 marquee letters at Cubo Angelo Resort.",
  },
  {
    id: "slide-rion-luffy",
    src: "/photos/rion/12.JPG",
    category: "rion",
    title: "With Monkey D. Luffy",
    caption: "Rion stands next to the Luffy figure on the One Piece Anime stage.",
    alt: "Rion standing beside a large Monkey D. Luffy figure on the stage.",
  },
  {
    id: "slide-venue-entrance",
    src: "/photos/venue/5.JPG",
    category: "venue",
    title: "Welcome Arch at Cubo Angelo Resort",
    caption: "Guests walked through this bright red arch in Porac, Pampanga.",
    alt: "Red entrance arch decorated with balloons and a Welcome sign at Cubo Angelo Resort.",
  },
  {
    id: "slide-traditions-stage",
    src: "/photos/traditions/edited-216.JPG",
    category: "traditions",
    title: "Special Gifts and Wishes",
    caption: "Friends and family gathered on stage to give birthday gifts to Rion.",
    alt: "Group of guests holding gifts with Rion on the One Piece Anime stage.",
  },
  {
    id: "slide-party-activity",
    src: "/photos/party/edited-112.JPG",
    category: "party",
    title: "Fun Party Activities",
    caption: "Young guests enjoyed creative activities during the afternoon program.",
    alt: "Children at an activity table during Rion's birthday party.",
  },
  {
    id: "slide-guests-family",
    src: "/photos/guests/edited-111.JPG",
    category: "guests",
    title: "Warm Family Moments",
    caption: "Family and loved ones shared happy stage pictures with Rion.",
    alt: "Rion smiling on stage with a family guest wearing a One Piece shirt.",
  },
];

export const ABOUT_STORY = {
  headline: "About Rion Ibay Hug",
  subtitle: "A simple biography of our bright and kind birthday celebrant.",
  paragraphs: [
    "Rion Ibay Hug was born on September 30, 2019.",
    "He brings bright joy, kind words, and warm smiles to his family and friends every day.",
    "Rion is a curious, gentle, and brave young boy who loves to learn new things.",
    "He loves stories about loyal friends, strong teamwork, and exciting sea adventures.",
    "Because he loves the One Piece Anime, his 7th birthday used that cheerful theme.",
    "On October 3, 2026, family and friends gathered at Cubo Angelo Resort in Porac, Pampanga to honor Rion.",
    "From 4:00 PM to 9:00 PM, everyone shared delicious food, fun games, happy laughter, and special gifts.",
    "Each picture on this website keeps those bright memories alive for Rion as he grows.",
    "We wish Rion good health, steady courage, true kindness, and many joyful years ahead.",
  ],
  milestones: [
    {
      date: "September 30, 2019",
      title: "A Bright Beginning",
      text: "Rion Ibay Hug was born and brought deep happiness to his family.",
    },
    {
      date: "2019 - 2026",
      title: "Growing With Kindness",
      text: "Rion grew into a playful, caring, and thoughtful boy who loves anime stories.",
    },
    {
      date: "October 3, 2026",
      title: "7th Birthday Celebration",
      text: "Loved ones celebrated Rion at Cubo Angelo Resort from 4:00 PM to 9:00 PM.",
    },
  ],
} as const;
