export interface User {
  id: string;
  email: string;
  isAdmin?: boolean;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface PaymentDetails {
  upi: string;
  bankName: string;
  bankAccount: string;
  bankIfsc: string;
  qrUrl: string;
}

export interface Subscription {
    id: string;
    name: string;
    email: string;
    phone: string;
    college: string;
    transactionId: string;
    status: 'pending' | 'approved';
    date: string;
}

export interface CourseVideo {
  id: string;
  title: string;
  department: string;
  videoUrl: string;
}
