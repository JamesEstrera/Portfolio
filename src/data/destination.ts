
export type Destination = {
  number: string;
  name: string;
  location: string;
  description: string;
  category: string;
  image: string;
};

export const destinations: Destination[] = [
  {
    number: "01",
    name: "ActiveSystems Software, Inc.",
    location: "Software Development Company",
    description:
      "Our visit to ActiveSystems Software, Inc. gave us a closer look at how a software company operates and collaborates with clients on different projects. We learned how the company builds websites and earns the trust of various businesses. One of their Full-Stack Developers shared valuable career advice: master the fundamentals of programming, especially Object-Oriented Programming (OOP), understand both frontend and backend development, and learn design patterns. We were also encouraged to use AI as a tool rather than a replacement for our skills, improve our communication, and learn how to present and sell our abilities.",
    category: "FIRST STOP",
    image: "/images/destinations/destination-1.jpg",
  },
  {
    number: "02",
    name: "Jairosoft, Inc.",
    location: "Software Engineering Company",
    description:
      "At Jairosoft, Inc., we gained deeper insights into Artificial Intelligence and how modern tools support remote work and software development. The Software Engineer emphasized that AI can make starting a project easier, but completing it can be difficult, especially without a strong understanding of the fundamentals. One important lesson was to always understand what you are doing instead of relying entirely on AI. We also learned an important principle: the skill that matters most is knowing what to build and how to verify it. The speaker introduced us to a practical workflow: Idea → PRD → Spec → Build → Verify.",
    category: "SECOND STOP",
    image: "/images/destinations/destination-2.jpg",
  },
  {
    number: "03",
    name: "Davao City Central 911",
    location: "Davao City, Philippines",
    description:
      "Our visit to Davao City Central 911 introduced us to its history and the important role it plays in emergency response. We learned about the different emergency vehicles, their functions, and how they support operations during emergencies. Although the discussion was not directly focused on our IT course, it helped us appreciate how coordination, communication, and technology contribute to public safety and emergency services.",
    category: "THIRD STOP",
    image: "/images/destinations/destination-3.png",
  },
  {
    number: "04",
    name: "Public Safety and Security Office (PSSO)",
    location: "Davao City, Philippines",
    description:
      "At the Public Safety and Security Office of Davao City, we learned how technology helps monitor and protect the city. We were shown the city's CCTV monitoring operations and gained a better understanding of how surveillance supports public safety. One interesting thing we learned was that the system uses fiber-optic connections and generator backup to help maintain operations during power interruptions. This visit showed us how IT infrastructure plays an important role in keeping a city safe and connected.",
    category: "FOURTH STOP",
    image: "/images/destinations/destination-4.jpg",
  },
];
