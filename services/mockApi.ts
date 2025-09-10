
import type { User, Customer, Lead } from '../types';
import { LeadStatus } from '../types';

// In-memory database
let users: User[] = [
  { id: 'user-1', name: 'Admin User', email: 'admin@example.com', role: 'Admin' },
];
let customers: Customer[] = [
  { id: 'cust-1', name: 'Innovate Corp', email: 'contact@innovate.com', phone: '123-456-7890', company: 'Innovate Corp', ownerId: 'user-1' },
  { id: 'cust-2', name: 'Synergy Solutions', email: 'sales@synergy.com', phone: '234-567-8901', company: 'Synergy Solutions', ownerId: 'user-1' },
  { id: 'cust-3', name: 'Quantum Dynamics', email: 'info@quantum.dev', phone: '345-678-9012', company: 'Quantum Dynamics', ownerId: 'user-1' },
  { id: 'cust-4', name: 'Apex Enterprises', email: 'support@apex.net', phone: '456-789-0123', company: 'Apex Enterprises', ownerId: 'user-1' },
];
let leads: Lead[] = [
  { id: 'lead-1', customerId: 'cust-1', title: 'Website Redesign Project', description: 'Full redesign of corporate website.', status: LeadStatus.New, value: 50000, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString() },
  { id: 'lead-2', customerId: 'cust-1', title: 'Mobile App Development', description: 'New iOS and Android app.', status: LeadStatus.Contacted, value: 75000, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString() },
  { id: 'lead-3', customerId: 'cust-2', title: 'Cloud Migration', description: 'Migrate servers to AWS.', status: LeadStatus.Converted, value: 120000, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString() },
  { id: 'lead-4', customerId: 'cust-3', title: 'AI Integration', description: 'Integrate ML model into their platform.', status: LeadStatus.Lost, value: 90000, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString() },
  { id: 'lead-5', customerId: 'cust-4', title: 'SEO & Marketing', description: '6-month SEO campaign.', status: LeadStatus.New, value: 25000, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString() },
];
let userPasswords = new Map<string, string>([['user-1', 'password123']]);

const simulateDelay = <T,>(data: T): Promise<T> => {
    return new Promise(resolve => setTimeout(() => resolve(data), 500));
}

const generateId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

// --- Auth ---
export const mockLogin = async (email: string, pass: string): Promise<User> => {
  const user = users.find(u => u.email === email);
  if (user && userPasswords.get(user.id) === pass) {
    return simulateDelay(user);
  }
  throw new Error("Invalid credentials");
};

export const mockRegister = async (name: string, email: string, pass: string): Promise<User> => {
  if (users.some(u => u.email === email)) {
    throw new Error("User already exists");
  }
  const newUser: User = { id: generateId('user'), name, email, role: 'User' };
  users.push(newUser);
  userPasswords.set(newUser.id, pass);
  return simulateDelay(newUser);
};


// --- Customers ---
export const mockGetCustomers = async (): Promise<Customer[]> => {
    return simulateDelay(customers.map(c => ({...c}))); // Return copies
};

export const mockGetCustomerById = async (id: string): Promise<Customer> => {
    const customer = customers.find(c => c.id === id);
    if (!customer) throw new Error("Customer not found");
    const customerLeads = leads.filter(l => l.customerId === id);
    return simulateDelay({ ...customer, leads: customerLeads });
};

export const mockAddCustomer = async (data: Omit<Customer, 'id' | 'ownerId'>, ownerId: string): Promise<Customer> => {
    const newCustomer: Customer = { ...data, id: generateId('cust'), ownerId };
    customers.push(newCustomer);
    return simulateDelay(newCustomer);
};

export const mockUpdateCustomer = async (id: string, data: Partial<Customer>): Promise<Customer> => {
    let customer = customers.find(c => c.id === id);
    if (!customer) throw new Error("Customer not found");
    customer = { ...customer, ...data };
    customers = customers.map(c => c.id === id ? customer! : c);
    return simulateDelay(customer);
};

export const mockDeleteCustomer = async (id: string): Promise<{ id: string }> => {
    customers = customers.filter(c => c.id !== id);
    leads = leads.filter(l => l.customerId !== id); // Also delete associated leads
    return simulateDelay({ id });
};

// --- Leads ---
export const mockGetLeads = async (): Promise<Lead[]> => {
    return simulateDelay(leads.map(l => ({...l}))); // Return copies
};

export const mockAddLead = async (data: Omit<Lead, 'id' | 'createdAt'>): Promise<Lead> => {
    const newLead: Lead = { ...data, id: generateId('lead'), createdAt: new Date().toISOString() };
    leads.push(newLead);
    return simulateDelay(newLead);
};

export const mockUpdateLead = async (id: string, data: Partial<Lead>): Promise<Lead> => {
    let lead = leads.find(l => l.id === id);
    if (!lead) throw new Error("Lead not found");
    lead = { ...lead, ...data };
    leads = leads.map(l => l.id === id ? lead! : l);
    return simulateDelay(lead);
};

export const mockDeleteLead = async (id: string): Promise<{ id: string }> => {
    leads = leads.filter(l => l.id !== id);
    return simulateDelay({ id });
};
