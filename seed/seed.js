require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../utils/db");
const Challenge = require("../models/Challenge");
const Tip = require("../models/Tip");
const Event = require("../models/Event");

async function seed() {
  await connectDB();
  await Challenge.deleteMany({});
  await Tip.deleteMany({});
  await Event.deleteMany({});

  const challenges = [
    {
      title: "Plastic-Free July",
      category: "Waste Reduction",
      description: "Avoid single-use plastic for one month",
      duration: 30,
      target: "Reduce plastic waste",
      participants: 12,
      impactMetric: "kg plastic saved",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-07-01"),
      endDate: new Date("2024-07-31"),
      imageUrl:
        "https://www.cumberland.nsw.gov.au/sites/default/files/styles/16_9/public/2025-06/2025_Plastic-Free-July_WebHero-845x475px_v1.jpg?h=a804369f&itok=Lx4u1eqg",
      featured: true,
    },
    {
      title: "Bike-to-Work Month",
      category: "Sustainable Transport",
      description: "Commute by bicycle",
      duration: 30,
      participants: 8,
      impactMetric: "kg CO2 saved",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-05-01"),
      endDate: new Date("2024-05-31"),
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD-pWnXofDOAKjVT-Nx0kJ5Qz3MDOquiN4jQ&s",
      featured: false,
    },
    {
      title: "Energy Saving Week",
      category: "Energy Conservation",
      description: "Reduce home electricity use",
      duration: 7,
      participants: 5,
      impactMetric: "kWh saved",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-06-01"),
      endDate: new Date("2024-06-07"),
      imageUrl:
        "https://nationaltoday.com/wp-content/uploads/2022/06/Energy-Saving-Week.jpg",
      featured: false,
    },
    {
      title: "Water Conservation Challenge",
      category: "Water Conservation",
      description: "Save water daily",
      duration: 14,
      participants: 7,
      impactMetric: "liters saved",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-04-01"),
      endDate: new Date("2024-04-14"),
      imageUrl:
        "https://cdnsm5-hosted.civiclive.com/UserFiles/Servers/Server_7964838/Image/Government/Departments/Environmental%20Utilities/News%20images/Untitled%20design%20(27).png",
      featured: true,
    },
    {
      title: "Plant a Tree",
      category: "Green Living",
      description: "Plant at least one tree",
      duration: 1,
      participants: 20,
      impactMetric: "trees planted",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-03-20"),
      endDate: new Date("2024-03-20"),
      imageUrl: "https://www.green.earth/hubfs/Planting%20trees.jpg",
      featured: true,
    },
    {
      title: "No Meat Week",
      category: "Sustainable Food",
      description: "Go vegetarian for a week",
      duration: 7,
      participants: 9,
      impactMetric: "kg CO2 saved",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-08-01"),
      endDate: new Date("2024-08-07"),
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwNkxZ6HXG6mMWHCx1_agqjbC3OSPTLh5RMw&sc",
      featured: false,
    },
    {
      title: "Car-Free Day",
      category: "Sustainable Transport",
      description: "Avoid cars for one day",
      duration: 1,
      participants: 15,
      impactMetric: "km CO2 saved",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-09-22"),
      endDate: new Date("2024-09-22"),
      imageUrl:
        "https://irp.cdn-website.com/ad1d5e33/dms3rep/multi/2023+09+Car+Free+Day+-+Newsletter+Graphic+-+Alewife.png",
      featured: true,
    },
    {
      title: "Eco-Friendly Shopping",
      category: "Green Living",
      description: "Buy sustainable products",
      duration: 7,
      participants: 6,
      impactMetric: "kg waste avoided",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-10-01"),
      endDate: new Date("2024-10-07"),
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROTcXT-k4jwOpcUdWCp3_3JgytEKhoGlcEtA&s",
      featured: false,
    },
    {
      title: "Digital Detox",
      category: "Green Living",
      description: "Reduce screen time to save energy",
      duration: 3,
      participants: 4,
      impactMetric: "kWh saved",
      createdBy: "admin@ecotrack.com",
      startDate: new Date("2024-11-01"),
      endDate: new Date("2024-11-03"),
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT821cHJcpYEe1UZQSPk1AoL_qnusn0p5P7QA&s",
      featured: false,
    },
  ];

  await Challenge.insertMany(challenges);

  const tips = [
    {
      title: "How to compost at home",
      content: "Simple steps for home composting...",
      category: "Waste Management",
      author: "user@example.com",
      authorName: "Green User",
      upvotes: 25,
      createdAt: new Date("2024-01-20T10:30:00Z"),
    },
    {
      title: "Reduce shower time",
      content: "Shorten your shower to save water",
      category: "Water Conservation",
      author: "user2@example.com",
      authorName: "Eco Friend",
      upvotes: 12,
    },
    {
      title: "Use reusable bags",
      content: "Carry reusable bags to reduce plastic waste",
      category: "Waste Management",
      author: "user3@example.com",
      authorName: "Eco User",
      upvotes: 18,
    },
    {
      title: "Turn off lights",
      content: "Switch off lights when not in use",
      category: "Energy Conservation",
      author: "user4@example.com",
      authorName: "Eco Friend",
      upvotes: 10,
    },
    {
      title: "Bike instead of car",
      content: "Short trips can be done by bike",
      category: "Sustainable Transport",
      author: "user5@example.com",
      authorName: "Green User",
      upvotes: 8,
    },
    {
      title: "Plant native species",
      content: "Plant local trees and shrubs",
      category: "Green Living",
      author: "user6@example.com",
      authorName: "Eco Friend",
      upvotes: 15,
    },
    {
      title: "Eat seasonal foods",
      content: "Reduces carbon footprint",
      category: "Sustainable Food",
      author: "user7@example.com",
      authorName: "Eco User",
      upvotes: 11,
    },
    {
      title: "Recycle electronics",
      content: "Dispose old electronics properly",
      category: "Waste Management",
      author: "user8@example.com",
      authorName: "Green User",
      upvotes: 9,
    },
    {
      title: "Use energy-efficient bulbs",
      content: "Save electricity using LEDs",
      category: "Energy Conservation",
      author: "user9@example.com",
      authorName: "Eco Friend",
      upvotes: 14,
    },
  ];
  await Tip.insertMany(tips);

  const events = [
    {
      title: "Community Clean-up Day",
      description: "Join neighborhood clean-up event",
      date: new Date("2025-02-15T09:00:00Z"),
      location: "Central Park",
      organizer: "user@example.com",
      maxParticipants: 50,
      currentParticipants: 35,
    },
    {
      title: "Tree Planting Drive",
      description: "Plant trees with the community",
      date: new Date("2025-03-10T10:00:00Z"),
      location: "Green Park",
      organizer: "user2@example.com",
      maxParticipants: 30,
      currentParticipants: 22,
    },
    {
      title: "Beach Clean-up",
      description: "Help clean the beach",
      date: new Date("2025-04-05T08:00:00Z"),
      location: "Sunny Beach",
      organizer: "user3@example.com",
      maxParticipants: 40,
      currentParticipants: 25,
    },
    {
      title: "Recycling Workshop",
      description: "Learn how to recycle effectively",
      date: new Date("2025-05-12T09:30:00Z"),
      location: "Community Hall",
      organizer: "user4@example.com",
      maxParticipants: 20,
      currentParticipants: 15,
    },
    {
      title: "Eco Fair",
      description: "Sustainable products exhibition",
      date: new Date("2025-06-20T11:00:00Z"),
      location: "Town Square",
      organizer: "user5@example.com",
      maxParticipants: 50,
      currentParticipants: 40,
    },
    {
      title: "Water Conservation Workshop",
      description: "Tips to save water",
      date: new Date("2025-07-18T10:00:00Z"),
      location: "Community Center",
      organizer: "user6@example.com",
      maxParticipants: 25,
      currentParticipants: 20,
    },
    {
      title: "Energy Saving Seminar",
      description: "Learn to save energy at home",
      date: new Date("2025-08-08T09:00:00Z"),
      location: "City Hall",
      organizer: "user7@example.com",
      maxParticipants: 30,
      currentParticipants: 28,
    },
    {
      title: "Green Living Challenge",
      description: "Eco-friendly habits for 7 days",
      date: new Date("2025-09-01T08:30:00Z"),
      location: "Local Park",
      organizer: "user8@example.com",
      maxParticipants: 20,
      currentParticipants: 18,
    },
    {
      title: "Plastic Awareness Campaign",
      description: "Raise awareness about plastic pollution",
      date: new Date("2025-10-12T09:00:00Z"),
      location: "Community Hall",
      organizer: "user9@example.com",
      maxParticipants: 50,
      currentParticipants: 45,
    },
  ];
  await Event.insertMany(events);

  console.log("Seed complete");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
