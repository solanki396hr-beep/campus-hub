// In-memory data store with initial seed data

export const events = [
  {
    id: 1,
    title: "TechVista 2026",
    description: "A premier technology conference featuring keynotes from industry leaders and hands-on demos of cutting-edge innovations.",
    date: "Nov 15, 2026",
    time: "10:00 AM",
    campus: "IIT Delhi",
    category: "Tech",
    image: "/images/tech-conference.jpg",
    attendees: 1200,
    price: "₹499",
    featured: true,
    tags: ["AI", "Cloud Computing", "Innovation"]
  },
  {
    id: 2,
    title: "Rangmanch Cultural Fest",
    description: "A vibrant celebration of art, dance, and drama showcasing talent from campuses across the nation.",
    date: "Nov 20, 2026",
    time: "5:00 PM",
    campus: "MIT Pune",
    category: "Cultural",
    image: "/images/cultural-fest.jpg",
    attendees: 3500,
    price: "₹199",
    featured: true,
    tags: ["Dance", "Drama", "Culture"]
  },
  {
    id: 3,
    title: "Inter-Campus Sports Meet",
    description: "Compete in athletics, basketball, cricket, and more against the best student athletes in the region.",
    date: "Dec 1, 2026",
    time: "8:00 AM",
    campus: "NIT Trichy",
    category: "Sports",
    image: "/images/sports-field.jpg",
    attendees: 2000,
    price: "Free",
    featured: false,
    tags: ["Athletics", "Cricket", "Basketball"]
  },
  {
    id: 4,
    title: "Full-Stack Web Dev Workshop",
    description: "A hands-on workshop covering React, Node.js, and MongoDB — build a complete project in one day.",
    date: "Dec 5, 2026",
    time: "9:30 AM",
    campus: "BITS Pilani",
    category: "Workshop",
    image: "/images/workshop.jpg",
    attendees: 300,
    price: "₹299",
    featured: false,
    tags: ["React", "Node.js", "Coding"]
  },
  {
    id: 5,
    title: "HackOverflow 48hr Hackathon",
    description: "Form teams, ideate, and build solutions to real-world problems in this intense 48-hour coding marathon.",
    date: "Dec 10, 2026",
    time: "6:00 PM",
    campus: "IIT Delhi",
    category: "Hackathon",
    image: "/images/hackathon.jpg",
    attendees: 800,
    price: "Free",
    featured: true,
    tags: ["Coding", "Startups", "Prizes"]
  },
  {
    id: 6,
    title: "Future of AI Seminar",
    description: "Distinguished professors and researchers discuss the latest breakthroughs in artificial intelligence and ethics.",
    date: "Dec 15, 2026",
    time: "2:00 PM",
    campus: "IIM Bangalore",
    category: "Seminar",
    image: "/images/seminar-talk.jpg",
    attendees: 500,
    price: "Free",
    featured: false,
    tags: ["AI", "Ethics", "Research"]
  },
  {
    id: 7,
    title: "Campus Unplugged Music Night",
    description: "An electrifying evening of live bands, solo artists, and open-mic performances under the stars.",
    date: "Dec 20, 2026",
    time: "7:00 PM",
    campus: "MIT Pune",
    category: "Music",
    image: "/images/music-concert.jpg",
    attendees: 1500,
    price: "₹149",
    featured: false,
    tags: ["Live Music", "Bands", "Open Mic"]
  },
  {
    id: 8,
    title: "Canvas & Colors Art Exhibition",
    description: "Explore stunning student artwork spanning paintings, sculptures, digital art, and mixed media installations.",
    date: "Jan 5, 2027",
    time: "11:00 AM",
    campus: "DTU Delhi",
    category: "Art",
    image: "/images/art-gallery.jpg",
    attendees: 600,
    price: "Free",
    featured: false,
    tags: ["Painting", "Sculpture", "Digital Art"]
  },
  {
    id: 9,
    title: "Science & Innovation Expo",
    description: "Student-led science projects and research demos that push the boundaries of what's possible.",
    date: "Jan 10, 2027",
    time: "10:00 AM",
    campus: "NIT Trichy",
    category: "Science",
    image: "/images/science-lab.jpg",
    attendees: 900,
    price: "Free",
    featured: false,
    tags: ["Research", "Robotics", "Physics"]
  },
  {
    id: 10,
    title: "Startup Pitch Day",
    description: "Watch student entrepreneurs pitch their startup ideas to a panel of investors and industry mentors.",
    date: "Jan 15, 2027",
    time: "1:00 PM",
    campus: "IIM Bangalore",
    category: "Business",
    image: "/images/business-pitch.jpg",
    attendees: 400,
    price: "₹99",
    featured: false,
    tags: ["Startups", "Pitching", "Venture Capital"]
  },
  {
    id: 11,
    title: "Wellness & Mental Health Summit",
    description: "Interactive sessions on mindfulness, fitness, and mental well-being tailored for the student community.",
    date: "Jan 20, 2027",
    time: "9:00 AM",
    campus: "BITS Pilani",
    category: "Health",
    image: "/images/wellness-yoga.jpg",
    attendees: 350,
    price: "Free",
    featured: false,
    tags: ["Wellness", "Mindfulness", "Fitness"]
  },
  {
    id: 12,
    title: "Campus Connect Mixer",
    description: "Meet students from different departments and colleges in this fun networking event with games and food.",
    date: "Jan 25, 2027",
    time: "4:00 PM",
    campus: "DTU Delhi",
    category: "Social",
    image: "/images/social-group.jpg",
    attendees: 700,
    price: "Free",
    featured: false,
    tags: ["Networking", "Fun", "Community"]
  }
];

export const campuses = [
  {
    id: 1,
    name: "IIT Delhi",
    city: "New Delhi",
    state: "Delhi",
    events: 120,
    members: 8500,
    image: "/images/campus-aerial.jpg",
    rating: 4.9,
    description: "One of India's premier engineering institutes, known for cutting-edge research and a thriving campus culture."
  },
  {
    id: 2,
    name: "MIT Pune",
    city: "Pune",
    state: "Maharashtra",
    events: 95,
    members: 6200,
    image: "/images/campus-building.jpg",
    rating: 4.7,
    description: "A leading technical university with a vibrant student community and nationally recognized cultural festivals."
  },
  {
    id: 3,
    name: "NIT Trichy",
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    events: 88,
    members: 5800,
    image: "/images/campus-corridor.jpg",
    rating: 4.6,
    description: "A top-ranked NIT renowned for its strong academics, sports culture, and flagship tech fest Pragyan."
  },
  {
    id: 4,
    name: "BITS Pilani",
    city: "Pilani",
    state: "Rajasthan",
    events: 110,
    members: 7100,
    image: "/images/campus-library.jpg",
    rating: 4.8,
    description: "A prestigious private university celebrated for its flexible academic system and entrepreneurial spirit."
  },
  {
    id: 5,
    name: "IIM Bangalore",
    city: "Bangalore",
    state: "Karnataka",
    events: 75,
    members: 4500,
    image: "/images/campus-graduation.jpg",
    rating: 4.9,
    description: "India's top business school, fostering future leaders through world-class management education and events."
  },
  {
    id: 6,
    name: "DTU Delhi",
    city: "New Delhi",
    state: "Delhi",
    events: 92,
    members: 6800,
    image: "/images/campus-students.jpg",
    rating: 4.5,
    description: "A historic engineering university with a dynamic campus life, hackathons, and a passionate student body."
  }
];

export const registrations = [];
export const partnerInquiries = [];
export const newsletters = [];
export const users = [];

