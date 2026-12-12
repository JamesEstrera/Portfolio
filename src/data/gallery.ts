
export type GalleryPhoto = {
  id: number;
  number: string;
  title: string;
  description: string;
  image: string;
  category: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    number: "01",
    title: "Company Overview Presentation",
    description:
      "A presentation showcasing the company's clients, services, and business sectors.",
    image: "/images/gallery/gallery-01.jpg",
    category: "Company Visit",
  },
  {
    id: 2,
    number: "02",
    title: "Exploring the Workplace",
    description:
      "A look at the modern building and environment of one of our educational tour destinations.",
    image: "/images/gallery/gallery-02.jpg",
    category: "Destination",
  },
  {
    id: 3,
    number: "03",
    title: "Computer Laboratory",
    description:
      "An inside look at the computer laboratory and the equipment used for practical learning.",
    image: "/images/gallery/gallery-03.jpg",
    category: "Technology",
  },
  {
    id: 4,
    number: "04",
    title: "Learning Session",
    description:
      "Students attending a learning session and gaining insights from the discussions and presentations.",
    image: "/images/gallery/gallery-04.jpg",
    category: "Learning Experience",
  },
  {
    id: 5,
    number: "05",
    title: "A Moment Together",
    description:
      "A memorable stop during the educational tour, capturing a moment shared by the group.",
    image: "/images/gallery/gallery-05.jpg",
    category: "Tour Memories",
  },
  {
    id: 6,
    number: "06",
    title: "Fire and Rescue Vehicles",
    description:
      "An up-close look at the fire trucks and emergency response vehicles used in public safety operations.",
    image: "/images/gallery/gallery-06.jpg",
    category: "Public Safety",
  },
  {
    id: 7,
    number: "07",
    title: "Ambulance Equipment",
    description:
      "A demonstration of the ambulance interior and the equipment used during emergency medical response.",
    image: "/images/gallery/gallery-07.jpg",
    category: "Emergency Response",
  },
  {
    id: 8,
    number: "08",
    title: "Emergency Response Demonstration",
    description:
      "A demonstration of emergency response tools and equipment, giving students a closer look at rescue operations.",
    image: "/images/gallery/gallery-08.jpg",
    category: "Public Safety",
  },
];
