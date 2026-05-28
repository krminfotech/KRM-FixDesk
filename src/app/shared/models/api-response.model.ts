export interface ApiResponse<T = unknown> {
  status: boolean;
  message: string;
  data?: T;
}

export interface User {
  id: number;
  tenant_id: number;
  name: string;
  email: string;
  role: 'admin' | 'technician';
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface Customer {
  id: number;
  name: string;
  mobile: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  created_at?: string;
}

export interface Device {
  id: number;
  customer_id: number;
  device_name: string;
  brand?: string;
  model?: string;
  serial_number?: string;
  installation_date?: string;
  warranty_months?: number;
  notes?: string;
  customer_name?: string;
  created_at?: string;
}

export interface Technician {
  id: number;
  name: string;
  mobile: string;
  address?: string;
  status: string;
  created_at?: string;
}

export interface ServiceRequest {
  id: number;
  customer_id: number;
  device_id?: number;
  service_type?: string;
  problem_description?: string;
  priority: string;
  service_date?: string;
  assigned_technician_id?: number;
  status: string;
  customer_name?: string;
  technician_name?: string;
  device_name?: string;
  brand?: string;
  model?: string;
  created_at?: string;
}

export interface SparePart {
  id: number;
  part_name: string;
  brand?: string;
  price: number;
  stock_qty: number;
  created_at?: string;
}

export interface ServiceBill {
  id: number;
  service_id: number;
  bill_number: string;
  service_charge: number;
  total_amount: number;
  status: string;
  paid_amount?: number;
  created_at?: string;
}

export interface ServiceReminder {
  id: number;
  customer_id: number;
  device_id?: number;
  reminder_date: string;
  reminder_type?: string;
  is_completed: number;
  customer_name?: string;
  device_name?: string;
  notes?: string;
}

export interface DashboardStats {
  today_services: number;
  pending_services: number;
  completed_services: number;
  total_customers: number;
  monthly_revenue: number;
  upcoming_reminders: number;
  monthly_service_count: { month: string; count: number }[];
  monthly_revenue_chart: { month: string; revenue: number }[];
}
