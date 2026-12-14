export type DocumentItem = {
  title: string;
  category: string;
  description: string;
  date: string;
  image?: string;
  fileUrl?: string;
  /** Several pictures in one document (shown as a collage on the card and a slideshow in the viewer). */
  images?: string[];
};

export const documents: DocumentItem[] = [
  {
    title: "Educational Tour Itinerary",
    category: "ITINERARY",
    description:
      "Official schedule of the HCDC BSIT Industry Tour, including the planned destinations and activities.",
    date: "NOVEMBER 24, 2026",
    image: "/documents/itinerary/itinerary.jpg",
    fileUrl: "/documents/itinerary/itinerary.jpg",
  },
  {
    title: "Certificates and Records",
    category: "CERTIFICATES",
    description:
      "Certificates, attendance records, and other official documents related to the educational tour.",
    date: "OFFICIAL RECORDS",
    image: "/documents/certificates/certificate.jpg",
    fileUrl: "/documents/certificates/certificate.jpg",
  },
  {
    title: "Tour Journal",
    category: "JOURNAL",
    description:
      "My personal journal of the educational tour: what we did, saw and learned at each stop.",
    date: "PERSONAL RECORD",
    images: [
      "/documents/journal/journal-1.jpg",
      "/documents/journal/journal-2.jpg",
      "/documents/journal/journal-3.jpg",
    ],
  },
];