export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // stored hashed or plain in mock db
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string; // ISO string
  location: string;
  maxAttendees: number;
  bookedSlots: number;
  creatorId: string;
  imageUrl?: string;
  category?: string;
}

export interface Booking {
  id: string;
  eventId: string;
  userId: string;
  createdAt: string;
}

export interface Database {
  users: User[];
  events: Event[];
  bookings: Booking[];
}
