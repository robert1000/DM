export interface PosterData {
  title: string;
  subtitle: string;
  instructor: string;
  instructorImage?: string; // New field for profile picture
  date: string;
  time: string; // New field for class time
  location: string;
  phone: string; // New field for contact number
  features: string[];
  targetAudience: string;
  cta: string;
  themeColor: string;
  backgroundImage: string; // Base64 or URL
  qrCodeImage?: string; // Custom QR Code
  referenceLayoutImage?: string; // Reference image for layout overlay
}

export interface AIState {
  isGeneratingText: boolean;
  isGeneratingImage: boolean;
  error: string | null;
}

export enum PosterTheme {
  CYBERPUNK = 'Cyberpunk',
  MINIMALIST = 'Minimalist',
  CORPORATE = 'Corporate',
  ACADEMIC = 'Academic',
  ELEGANT = 'Elegant',
  CREATIVE = 'Creative',
}