
import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { User, Customer, Lead } from '../types';
import * as api from '../services/mockApi';

interface AppContextType {
  isAuthenticated: boolean;
  user: User | null;
  customers: Customer[];
  leads: Lead[];
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  fetchCustomers: () => Promise<void>;
  getCustomerById: (id: string) => Promise<Customer | undefined>;
  addCustomer: (data: Omit<Customer, 'id' | 'ownerId'>) => Promise<void>;
  updateCustomer: (id: string, data: Partial<Customer>) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
  addLead: (data: Omit<Lead, 'id' | 'createdAt'>) => Promise<void>;
  updateLead: (id: string, data: Partial<Lead>) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  fetchLeads: () => Promise<void>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check for a logged-in user in session storage
    try {
      const storedUser = sessionStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Failed to parse user from session storage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string) => {
    const userData = await api.mockLogin(email, pass);
    setUser(userData);
    setIsAuthenticated(true);
    sessionStorage.setItem('user', JSON.stringify(userData));
  };

  const register = async (name: string, email: string, pass: string) => {
    const userData = await api.mockRegister(name, email, pass);
    setUser(userData);
    setIsAuthenticated(true);
    sessionStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    sessionStorage.removeItem('user');
  };
  
  const fetchCustomers = useCallback(async () => {
    const data = await api.mockGetCustomers();
    setCustomers(data);
  }, []);

  const getCustomerById = async (id: string) => {
    return await api.mockGetCustomerById(id);
  };
  
  const addCustomer = async (data: Omit<Customer, 'id' | 'ownerId'>) => {
      if (!user) throw new Error("User not authenticated");
      await api.mockAddCustomer(data, user.id);
      await fetchCustomers();
  };

  const updateCustomer = async (id: string, data: Partial<Customer>) => {
      await api.mockUpdateCustomer(id, data);
      await fetchCustomers();
  };

  const deleteCustomer = async (id: string) => {
      await api.mockDeleteCustomer(id);
      await fetchCustomers();
  };

  const fetchLeads = useCallback(async () => {
    const data = await api.mockGetLeads();
    setLeads(data);
  }, []);

  const addLead = async (data: Omit<Lead, 'id' | 'createdAt'>) => {
      await api.mockAddLead(data);
      await fetchLeads();
  };

  const updateLead = async (id: string, data: Partial<Lead>) => {
      await api.mockUpdateLead(id, data);
      await fetchLeads();
  };

  const deleteLead = async (id: string) => {
      await api.mockDeleteLead(id);
      await fetchLeads();
  };


  const value = {
    isAuthenticated,
    user,
    customers,
    leads,
    isLoading,
    login,
    register,
    logout,
    fetchCustomers,
    getCustomerById,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    fetchLeads,
    addLead,
    updateLead,
    deleteLead
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
