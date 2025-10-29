import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Club from './models/Club.js';

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/college_clubs';

const now = new Date();

const clubs = [
  {
    name: 'IETE',
    tagline: 'Innovate, Engineer, Transform, Excel',
    coverImage: 'https://images.unsplash.com/photo-1529336953121-4fdcdee4b3b3?q=80&w=1200&auto=format&fit=crop',
    about:
      'IETE is a professional society fostering innovation in electronics and telecommunication. We host workshops, hackathons, and speaker sessions.',
    pastWork: [
      {
        title: 'IoT Bootcamp',
        description: 'A 2-day hands-on workshop on IoT fundamentals and prototyping with ESP32.',
        date: new Date(now.getFullYear(), now.getMonth() - 2, 10),
        imageUrl: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop',
      },
      {
        title: 'PCB Design Challenge',
        description: 'Teams designed and fabricated PCBs for a real-world problem.',
        date: new Date(now.getFullYear(), now.getMonth() - 5, 20),
        imageUrl: 'https://images.unsplash.com/photo-1518444054320-1e1b0b2896f0?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: '5G Tech Talk',
        description: 'Industry expert session on 5G architectures and career paths.',
        date: new Date(now.getFullYear(), now.getMonth() + 1, 15),
        imageUrl: 'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  {
    name: 'GeeksforGeeks',
    tagline: 'Learn. Practice. Conquer.',
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    about:
      'GeeksforGeeks student chapter focuses on DSA, coding contests, and interview prep sessions throughout the semester.',
    pastWork: [
      {
        title: 'Weekly DSA Series',
        description: '12-week series covering core DS & Algorithms with problem-solving sessions.',
        date: new Date(now.getFullYear(), now.getMonth() - 1, 5),
        imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
      },
      {
        title: 'Mock Interview Drive',
        description: 'One-on-one mock interviews conducted by seniors and alumni.',
        date: new Date(now.getFullYear(), now.getMonth() - 3, 25),
        imageUrl: 'https://images.unsplash.com/photo-1494173853739-c21f58b16055?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: 'Coding Sprint 3.0',
        description: 'A 3-hour competitive programming contest with exciting goodies.',
        date: new Date(now.getFullYear(), now.getMonth() + 2, 2),
        imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  {
    name: 'Coding Club',
    tagline: 'Build. Break. Repeat.',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    about:
      'Coding Club is a community of developers who love building cool projects, exploring new frameworks, and sharing knowledge.',
    pastWork: [
      {
        title: 'Open Source Drive',
        description: 'Guided students to make their first PRs during Hacktoberfest.',
        date: new Date(now.getFullYear(), now.getMonth() - 1, 30),
        imageUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
      },
      {
        title: 'Web Dev Bootcamp',
        description: 'Weekend bootcamp on React and Node.js essentials.',
        date: new Date(now.getFullYear(), now.getMonth() - 4, 11),
        imageUrl: 'https://images.unsplash.com/photo-1518779573249-7454f71b1a96?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: 'AI Apps Weekend',
        description: 'Hands-on weekend workshop to build AI-powered web apps.',
        date: new Date(now.getFullYear(), now.getMonth() + 1, 7),
        imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  {
    name: 'Robotics Society',
    tagline: 'Engineering the Future',
    coverImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop',
    about:
      'The Robotics Society brings together students passionate about robotics, automation, and AI. We build competition bots and explore cutting-edge tech.',
    pastWork: [
      {
        title: 'Robo Wars 2024',
        description: 'Annual robotics competition with combat bots from 15+ teams.',
        date: new Date(now.getFullYear(), now.getMonth() - 3, 15),
        imageUrl: 'https://images.unsplash.com/photo-1561144257-e32e8eea0229?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: 'Drone Building Workshop',
        description: 'Learn to build and fly your own quadcopter drone.',
        date: new Date(now.getFullYear(), now.getMonth() + 1, 20),
        imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  {
    name: 'Photography Club',
    tagline: 'Capture the Moment',
    coverImage: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1200&auto=format&fit=crop',
    about:
      'We are a community of photography enthusiasts who organize shoots, exhibitions, and workshops to master the art of visual storytelling.',
    pastWork: [
      {
        title: 'Campus Life Exhibition',
        description: 'Showcased 50+ photos capturing everyday moments on campus.',
        date: new Date(now.getFullYear(), now.getMonth() - 2, 8),
        imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: 'Night Photography Walk',
        description: 'Explore long exposure and night sky photography techniques.',
        date: new Date(now.getFullYear(), now.getMonth() + 1, 5),
        imageUrl: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  {
    name: 'Entrepreneurship Cell',
    tagline: 'Ideate. Innovate. Incubate.',
    coverImage: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop',
    about:
      'E-Cell fosters entrepreneurial mindset through startup events, pitch competitions, and mentorship from industry leaders.',
    pastWork: [
      {
        title: 'Startup Pitch Fest',
        description: '20 teams pitched their startup ideas to investors and mentors.',
        date: new Date(now.getFullYear(), now.getMonth() - 4, 22),
        imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: 'Founder Talk Series',
        description: 'Meet successful startup founders and learn from their journey.',
        date: new Date(now.getFullYear(), now.getMonth() + 2, 10),
        imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  {
    name: 'Music Society',
    tagline: 'Where Melodies Meet',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
    about:
      'Music Society is home to singers, instrumentalists, and music lovers. We organize jam sessions, concerts, and open mics.',
    pastWork: [
      {
        title: 'Annual Concert 2024',
        description: 'A spectacular night of live performances by student bands.',
        date: new Date(now.getFullYear(), now.getMonth() - 2, 14),
        imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: 'Open Mic Night',
        description: 'Showcase your talent in a friendly, supportive environment.',
        date: new Date(now.getFullYear(), now.getMonth() + 1, 12),
        imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  {
    name: 'Drama Club',
    tagline: 'Life is a Stage',
    coverImage: 'https://images.unsplash.com/photo-1503095396549-807759245b35?q=80&w=1200&auto=format&fit=crop',
    about:
      'Drama Club explores theatrical arts through plays, skits, and street performances. We believe in the power of storytelling.',
    pastWork: [
      {
        title: 'Shakespeare Reimagined',
        description: 'A modern twist on classic Shakespearean plays.',
        date: new Date(now.getFullYear(), now.getMonth() - 3, 5),
        imageUrl: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: 'Street Play Marathon',
        description: 'Social awareness through powerful street performances.',
        date: new Date(now.getFullYear(), now.getMonth() + 1, 18),
        imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  {
    name: 'Literary Society',
    tagline: 'Words. Wisdom. Wonder.',
    coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format&fit=crop',
    about:
      'Literary Society celebrates the written word through poetry slams, book clubs, and creative writing workshops.',
    pastWork: [
      {
        title: 'Poetry Slam 2024',
        description: 'Poets battled with words in an electrifying evening.',
        date: new Date(now.getFullYear(), now.getMonth() - 1, 20),
        imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200&auto=format&fit=crop',
      },
    ],
    upcomingWork: [
      {
        title: 'Author Meet & Greet',
        description: 'Interactive session with a bestselling author.',
        date: new Date(now.getFullYear(), now.getMonth() + 2, 5),
        imageUrl: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  await Club.deleteMany({});
  console.log('Cleared clubs');

  await Club.insertMany(clubs);
  console.log('Inserted clubs');

  await mongoose.disconnect();
  console.log('Disconnected');
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
