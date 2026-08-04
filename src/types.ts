export interface Service {
  id: string;
  title: string;
  category: string;
  iconName: string;
  heroImage: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  whoItsFor: string[];
  faqs: { question: string; answer: string }[];
}

export interface SupportAtHomeLevel {
  level: string;
  title: string;
  estFunding: string;
  description: string;
  suitableFor: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  title: string;
  credentials: string;
  bio: string;
  quote: string;
  image: string;
  specialties: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface Testimonial {
  id: string;
  name: string;
  suburb: string;
  role: string; // e.g. "Support at Home Participant" or "Daughter of Participant"
  quote: string;
  story: string;
  image: string;
  rating: number;
}
