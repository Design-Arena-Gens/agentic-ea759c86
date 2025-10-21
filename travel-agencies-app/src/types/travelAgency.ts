export interface TravelAgency {
  name: string;
  city: "Mumbai" | "Gurgaon";
  address: string;
  phones: string[];
  emails: string[];
  website: string;
  detail_url: string;
  visa_service: "Visa" | "eVisa" | "Both" | "Unknown";
}

