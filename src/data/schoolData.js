// src/data/schoolData.js

export const schoolInfo = {
  name: "Aura Horizon International Academy",
  shortName: "Aura Horizon",
  tagline: "Empowering Minds, Inspiring Innovation, Shaping Tomorrow's Leaders",
  established: "1998",
  affiliation: "Affiliated with CBSE & International Baccalaureate (IB) World School Candidate",
  address: "42 Knowledge Parkway, Academic Enclave, Metro City - 400001",
  phone: "+91 (22) 4567-8900",
  altPhone: "+91 (22) 4567-8901",
  admissionsPhone: "+91 98765 43210",
  email: "admissions@aurahorizon.edu",
  infoEmail: "info@aurahorizon.edu",
  officeHours: "Monday – Saturday: 8:00 AM – 4:30 PM",
  stats: [
    { label: "Enrolled Students", value: "2,500+", icon: "Users" },
    { label: "Expert Educators", value: "135+", icon: "Award" },
    { label: "Campus Area", value: "25 Acres", icon: "MapPin" },
    { label: "Board Pass Rate", value: "99.8%", icon: "GraduationCap" },
    { label: "Global University Placements", value: "94%", icon: "Globe" },
    { label: "Clubs & Sports Teams", value: "45+", icon: "Activity" }
  ],
  coreValues: [
    {
      title: "Academic Rigor",
      desc: "Comprehensive STEM, Humanities, and AI-integrated curriculum cultivating deep critical reasoning.",
      icon: "BookOpen"
    },
    {
      title: "Ethical Leadership",
      desc: "Nurturing empathy, social responsibility, and integrity through active community stewardship.",
      icon: "ShieldCheck"
    },
    {
      title: "Innovation & Discovery",
      desc: "State-of-the-art robotics labs, astronomy domes, and maker-spaces for experiential learning.",
      icon: "Sparkles"
    },
    {
      title: "Holistic Wellness",
      desc: "Olympic-standard sports facilities, mental health mentorship, and vibrant fine arts programs.",
      icon: "Heart"
    }
  ]
};

export const leadershipData = [
  {
    id: "principal",
    name: "Dr. Eleanor Vance",
    role: "Principal & Head of Institution",
    qualifications: "Ph.D. in Education (Oxford), M.Sc. Applied Mathematics",
    experience: "24+ Years in International K-12 Leadership",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    quote: "Our mission is not merely to teach subjects, but to ignite curiosity and foster ethical minds ready to solve the world's most complex challenges.",
    bio: "Dr. Vance has served as an educational visionary across leading European and Asian institutions. She champions inquiry-based pedagogy, emotional intelligence, and interdisciplinary student research.",
    email: "principal@aurahorizon.edu"
  },
  {
    id: "manager",
    name: "Marcus Thorne",
    role: "Managing Director & Trustee",
    qualifications: "M.B.A. (Wharton), B.Tech Civil Engineering",
    experience: "18+ Years in Institutional Governance & Campus Design",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    quote: "We build sustainable, technologically advanced ecosystems where every student discovers their unique passion and thrives with safety and dignity.",
    bio: "Marcus oversees campus infrastructure, sustainability initiatives, and strategic partnerships with premier universities worldwide, ensuring Aura Horizon remains at the cutting edge.",
    email: "director@aurahorizon.edu"
  },
  {
    id: "head-teacher",
    name: "Sarah Jenkins",
    role: "Head of Academics & Student Wellbeing",
    qualifications: "M.Ed. Curriculum Design (Columbia), B.A. English Honors",
    experience: "16+ Years in Pedagogical Excellence",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=800&q=80",
    quote: "Every child possesses a distinct spark. Our personalized mentorship programs ensure each student blossoms intellectually and emotionally.",
    bio: "Sarah leads our 135+ faculty members, pioneering project-based learning modules, continuous educator upskilling, and inclusive student support frameworks.",
    email: "academics@aurahorizon.edu"
  }
];

export const teachersData = [
  {
    id: 1,
    name: "Dr. Arvind Subramanian",
    subject: "Physics & Astrophysics",
    department: "STEM",
    qualification: "Ph.D. in Astrophysics (IISc)",
    experience: "12 Years",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    tags: ["Telescope Club", "AP Physics", "Olympiad Mentor"]
  },
  {
    id: 2,
    name: "Claire Montgomery",
    subject: "English Literature & Debate",
    department: "Humanities",
    qualification: "M.A. English (King's College London)",
    experience: "9 Years",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    tags: ["Model UN Lead", "Creative Writing", "Shakespeare Society"]
  },
  {
    id: 3,
    name: "Rajesh Kulkarni",
    subject: "Computer Science & Artificial Intelligence",
    department: "STEM",
    qualification: "M.Tech CSE, Google Certified Educator",
    experience: "11 Years",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    tags: ["Robotics Coach", "Python & ML", "Hackathon Advisor"]
  },
  {
    id: 4,
    name: "Elena Rostova",
    subject: "Pure Mathematics & Statistics",
    department: "STEM",
    qualification: "M.Sc. Pure Mathematics (St. Petersburg)",
    experience: "14 Years",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
    tags: ["Math Olympiad", "Calculus BC", "Data Analytics"]
  },
  {
    id: 5,
    name: "David Adeleke",
    subject: "Chemistry & Bio-Technology",
    department: "STEM",
    qualification: "M.Sc. Organic Chemistry (Manchester)",
    experience: "8 Years",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    tags: ["Lab Safety Officer", "Green Chemistry", "Science Fair"]
  },
  {
    id: 6,
    name: "Meera Nair",
    subject: "Fine Arts, Pottery & Digital Media",
    department: "Arts & Culture",
    qualification: "Master of Fine Arts (JJ School of Arts)",
    experience: "10 Years",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80",
    tags: ["Annual Art Gala", "Graphic Design", "Sculpture"]
  },
  {
    id: 7,
    name: "Captain Vikram Rathore",
    subject: "Physical Education & Athletics",
    department: "Sports",
    qualification: "B.P.Ed, Former National Track Athlete",
    experience: "15 Years",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80",
    tags: ["Olympic Program", "Football Coach", "Fitness Camp"]
  },
  {
    id: 8,
    name: "Sophie Dubois",
    subject: "French & Global Perspectives",
    department: "Humanities",
    qualification: "M.A. Linguistics (Sorbonne Paris)",
    experience: "7 Years",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
    tags: ["DELF Exam Lead", "Exchange Trips", "Cultural Fest"]
  }
];

export const galleryCategories = ["All", "Smart Classrooms", "Labs & STEM", "Library", "Sports Ground", "Creative Arts"];

export const galleryData = [
  {
    id: 1,
    title: "Interactive Smart Classroom",
    category: "Smart Classrooms",
    description: "4K touch-enabled collaborative learning hubs with ergonomic acoustic design.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "Advanced Robotics & AI Center",
    category: "Labs & STEM",
    description: "High-spec 3D printers, IoT kits, and autonomous robotic testing arenas.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "The Grand Atrium Library",
    category: "Library",
    description: "Over 35,000 physical volumes, digital JSTOR access, and silent study pods.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    title: "Olympic Standard Athletic Track & Field",
    category: "Sports Ground",
    description: "FIFA-certified turf field, synthetic 8-lane running track, and floodlit arenas.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    title: "Modern Chemistry & Bio-Tech Laboratory",
    category: "Labs & STEM",
    description: "Equipped with fume hoods, digital spectrophotometers, and individual workstations.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    title: "Performing Arts & Visual Studio",
    category: "Creative Arts",
    description: "Acoustically treated auditorium, amphitheater, and ceramic pottery workshops.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 7,
    title: "Early Years Experiential Learning Lounge",
    category: "Smart Classrooms",
    description: "Montessori-guided tactile activity zones designed for foundational motor development.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 8,
    title: "Semi-Olympic Temperature-Controlled Pool",
    category: "Sports Ground",
    description: "25-meter indoor heated swimming pool with certified lifeguard supervision.",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=900&q=80"
  }
];

export const gradeOptions = [
  "Kindergarten / Early Years",
  "Grade 1 - Primary Wing",
  "Grade 2 - Primary Wing",
  "Grade 3 - Primary Wing",
  "Grade 4 - Primary Wing",
  "Grade 5 - Middle School",
  "Grade 6 - Middle School",
  "Grade 7 - Middle School",
  "Grade 8 - Middle School",
  "Grade 9 - High School (CBSE/IB)",
  "Grade 10 - High School (CBSE/IB)",
  "Grade 11 - Senior Secondary (Science / STEM)",
  "Grade 11 - Senior Secondary (Commerce / Economics)",
  "Grade 11 - Senior Secondary (Humanities / Arts)",
  "Grade 12 - Senior Secondary"
];

export const academicHighlights = [
  {
    icon: "ShieldAlert",
    title: "24/7 Monitored Campus",
    desc: "CCTV surveillance, RFID attendance, and stringent gate security protocols."
  },
  {
    icon: "Bus",
    title: "GPS-Tracked Safe Transport",
    desc: "Air-conditioned bus fleet covering 60+ routes with live parent tracking."
  },
  {
    icon: "Utensils",
    title: "Organic Nutrition Cafeteria",
    desc: "Nutritious farm-to-table chef-prepared balanced vegetarian & wholesome meals."
  },
  {
    icon: "Stethoscope",
    title: "Full-Time Medical Infirmary",
    desc: "Resident pediatrician, certified nursing staff, and emergency medical readiness."
  }
];
