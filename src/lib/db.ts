import fs from "fs";
import path from "path";
import { Database, Event, User, Booking } from "@/types";

const DB_FILE = path.join(process.cwd(), "mock-data.json");

const defaultData: Database = {
  users: [],
  events: [
    {
      id: "evt_1",
      title: "Global Tech Summit 2026",
      description: "Join the largest tech conference focusing on AI and Next-gen web development.",
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(), // next week
      location: "San Francisco, CA",
      maxAttendees: 500,
      bookedSlots: 150,
      creatorId: "sys",
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
      category: "Technology",
    },
    {
      id: "evt_2",
      title: "Design Systems Workshop",
      description: "Learn how to build scalable design systems from industry experts.",
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
      location: "London, UK",
      maxAttendees: 50,
      bookedSlots: 50,
      creatorId: "sys",
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978",
      category: "Design",
    },
    {
      id: "evt_3",
      title: "React Advanced Patterns",
      description: "A deep dive into advanced React patterns and performance optimization.",
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
      location: "Online",
      maxAttendees: 1000,
      bookedSlots: 400,
      creatorId: "sys",
      imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
      category: "Technology",
    }
  ],
  bookings: [],
};

// Initialize DB if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), "utf-8");
}

export const db = {
  read: (): Database => {
    try {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data) as Database;
    } catch {
      return defaultData;
    }
  },
  write: (data: Database) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  },
};
