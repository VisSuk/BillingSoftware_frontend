
// export interface User {
//   id: string;
//   name: string;
//   username: string;
//   email: string;
//   phone: string;
//   address: string;
//   avatar?: string;
// }

export interface User {
  id: string;
  fullname: string;
  username: string;
  email: string;
  mobile: string;
  role: "user" | "admin" | "superAdmin";
  address: string;
  bio: string;
  profilePic: string;
}

export interface Invoice {
  id: string;
  date: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  amount: number;
}

export interface Provider {
  id: string;
  name: string;
  address: string;
  contactPerson: string;
  email: string;
  phone: string;
  status: 'Active' | 'Paused' | 'Canceled';
  logo: string;
  memberSince: string;
}

export interface Subscription {
  id: string;
  name: string;
  provider: string;
  price: number;
  features: string[];
  isCurrent: boolean;
  tier: 'Starter' | 'Professional' | 'Enterprise';
}
