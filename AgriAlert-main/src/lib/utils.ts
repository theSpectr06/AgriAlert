import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Coordinates } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Calculate distance between two coordinates using Haversine formula
export function calculateDistance(
  coord1: Coordinates,
  coord2: Coordinates
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(coord2.lat - coord1.lat);
  const dLon = toRadians(coord2.lng - coord1.lng);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(coord1.lat)) *
      Math.cos(toRadians(coord2.lat)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

// Format date for display
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

// Get status color
export function getStatusColor(status: string): string {
  switch (status) {
    case "active":
      return "#EF4444"; // Red
    case "recent":
      return "#F59E0B"; // Yellow/Orange
    case "resolved":
      return "#10B981"; // Green
    default:
      return "#6B7280"; // Gray
  }
}

// Get status label
export function getStatusLabel(status: string): string {
  switch (status) {
    case "active":
      return "Active (0-7 days)";
    case "recent":
      return "Recent (8-30 days)";
    case "resolved":
      return "Resolved (>30 days)";
    default:
      return status;
  }
}

// Generate case ID
export function generateCaseId(disease: string): string {
  const prefix = disease
    .split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase()
    .substring(0, 3);
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}-${random}`;
}

// Scroll to section
export function scrollToSection(sectionId: string): void {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

// Validate phone number (Indian format)
export function isValidPhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone);
}

// Validate email
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
