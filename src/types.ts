/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  name: string; // "Single Sharing", "Double Sharing", etc.
  rent: number; // e.g. 12000
  size: string; // e.g. "150 sq. ft."
  description: string;
  image: string;
  totalSpots: number;
  availableSpots: number;
  amenities: string[];
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  collegeOrOffice: string;
  roomPreference: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Confirmed';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g. "Student, Sophia College"
  rating: number; // 1-5
  text: string;
  avatar: string;
}

export interface Announcement {
  id: string;
  text: string;
  type: 'info' | 'alert' | 'success';
}
