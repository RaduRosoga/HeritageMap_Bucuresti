export type ObjectiveStatus = "approved" | "pending" | "rejected";

export type UserRole = "user" | "admin";

export type HeritageObjective = {
  id: string;
  title: string;
  description: string;
  recommendations: string | null;
  category: string;
  address: string;
  latitude: number;
  longitude: number;
  status: ObjectiveStatus;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  objective_media?: ObjectiveMedia[];
};

export type ObjectiveMedia = {
  id: string;
  objective_id: string;
  type: "image" | "video";
  url: string;
  caption: string | null;
  created_by: string | null;
};

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  created_at: string;
};

export type Donation = {
  id: string;
  donor_name: string;
  donor_email: string | null;
  amount: number;
  currency: "RON";
  purpose: string;
  message: string | null;
  status: "simulated";
  created_by: string | null;
  created_at: string;
};

export type DonationFormValues = {
  donor_name: string;
  donor_email: string;
  amount: number;
  purpose: string;
  message: string;
};

export type ObjectiveFormValues = {
  title: string;
  description: string;
  recommendations: string;
  category: string;
  address: string;
  latitude: number;
  longitude: number;
};
