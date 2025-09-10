
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import type { Customer, Lead } from '../types';
import { LeadStatus } from '../types';
import { LEAD_STATUS_OPTIONS } from '../constants';
import Spinner from '../components/common/Spinner';
import Modal from '../components/common/Modal';
import { PlusIcon, MailIcon, PhoneIcon, BuildingOfficeIcon, ChevronLeftIcon } from '../components/common/icons';

// A separate Lead form component would be ideal but for simplicity it's here
const LeadForm: React.FC<{ lead?: Lead | null; customerId: string; onSave: (lead: Omit<Lead, 'id' | 'createdAt'> | Lead) => void; onCancel: () => void }> = ({ lead, customerId, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        title: lead?.title || '',
        description: lead?.description || '',
        status: lead?.status || LeadStatus.New,
        value: lead?.value || 0,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'value' ? parseFloat(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(lead ? { ...lead, ...formData } : { ...formData, customerId });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary dark:bg-dark-light dark:border-gray-600 sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary dark:bg-dark-light dark:border-gray-600 sm:text-sm" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Value</label>
                    <input type="number" name="value" value={formData.value} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary dark:bg-dark-light dark:border-gray-600 sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                    <select name="status" value={formData.status} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary dark:bg-dark-light dark:border-gray-600 sm:text-sm">
                        {LEAD_STATUS_OPTIONS.map(status => <option key={status} value={status}>{status}</option>)}
                    </select>
                </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary border border-transparent rounded-md shadow-sm hover:bg-primary-dark">Save</button>
            </div>
        </form>
    );
};


const CustomerDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { getCustomerById, addLead, updateLead, deleteLead } = useAppContext();
    
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingLead, setEditingLead] = useState<Lead | null>(null);
    const [statusFilter, setStatusFilter] = useState<string>('All');

    const fetchCustomerData = async () => {
        if (!id) return;
        setLoading(true);
        const data = await getCustomerById(id);
        setCustomer(data || null);
        setLoading(false);
    };

    useEffect(() => {
        fetchCustomerData();
         // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const handleAddLead = () => {
        setEditingLead(null);
        setIsModalOpen(true);
    };

    const handleEditLead = (lead: Lead) => {
        setEditingLead(lead);
        setIsModalOpen(true);
    };
    
    const handleDeleteLead = async (leadId: string) => {
        if (window.confirm('Are you sure you want to delete this lead?')) {
            await deleteLead(leadId);
            await fetchCustomerData();
        }
    };

    const handleSaveLead = async (leadData: Omit<Lead, 'id' | 'createdAt'> | Lead) => {
        if ('id' in leadData) {
            await updateLead(leadData.id, leadData);
        } else {
            await addLead(leadData);
        }
        setIsModalOpen(false);
        setEditingLead(null);
        await fetchCustomerData();
    };

    const filteredLeads = useMemo(() => {
        if (!customer?.leads) return [];
        if (statusFilter === 'All') return customer.leads;
        return customer.leads.filter(l => l.status === statusFilter);
    }, [customer, statusFilter]);
    
    const getStatusColor = (status: LeadStatus) => {
        switch (status) {
            case LeadStatus.New: return 'bg-blue-100 text-blue-800';
            case LeadStatus.Contacted: return 'bg-yellow-100 text-yellow-800';
            case LeadStatus.Converted: return 'bg-green-100 text-green-800';
            case LeadStatus.Lost: return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) return <div className="flex justify-center items-center h-full"><Spinner /></div>;
    if (!customer) return <div className="text-center">Customer not found.</div>;

    return (
        <div className="container mx-auto">
            <Link to="/customers" className="flex items-center text-primary mb-4 hover:underline">
                <ChevronLeftIcon className="h-5 w-5 mr-2" />
                Back to Customers
            </Link>
            <div className="bg-white dark:bg-dark-light shadow-md rounded-lg p-6 mb-6">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{customer.name}</h1>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 dark:text-gray-300">
                    <div className="flex items-center"><MailIcon className="h-5 w-5 mr-2 text-gray-400" /><span>{customer.email}</span></div>
                    <div className="flex items-center"><PhoneIcon className="h-5 w-5 mr-2 text-gray-400" /><span>{customer.phone}</span></div>
                    <div className="flex items-center"><BuildingOfficeIcon className="h-5 w-5 mr-2 text-gray-400" /><span>{customer.company}</span></div>
                </div>
            </div>

            <div className="bg-white dark:bg-dark-light shadow-md rounded-lg p-6">
                 <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Leads / Opportunities</h2>
                    <button onClick={handleAddLead} className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors">
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Add Lead
                    </button>
                </div>
                
                <div className="mb-4">
                    <select onChange={(e) => setStatusFilter(e.target.value)} value={statusFilter} className="rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary dark:bg-dark-light dark:border-gray-600">
                        <option value="All">All Statuses</option>
                        {LEAD_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>

                <div className="space-y-4">
                    {filteredLeads.length > 0 ? filteredLeads.map(lead => (
                        <div key={lead.id} className="border dark:border-gray-700 rounded-lg p-4 flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-lg">{lead.title}</h3>
                                <p className="text-sm text-gray-500">{lead.description}</p>
                                <p className="font-semibold text-primary mt-2">${lead.value.toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(lead.status)}`}>{lead.status}</span>
                                <div className="mt-2">
                                    <button onClick={() => handleEditLead(lead)} className="text-primary hover:text-primary-dark mr-3 text-sm">Edit</button>
                                    <button onClick={() => handleDeleteLead(lead.id)} className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                                </div>
                            </div>
                        </div>
                    )) : <p>No leads found for this customer.</p>}
                </div>
            </div>

            {id && <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingLead ? 'Edit Lead' : 'Add Lead'}>
                <LeadForm lead={editingLead} customerId={id} onSave={handleSaveLead} onCancel={() => setIsModalOpen(false)} />
            </Modal>}
        </div>
    );
};

export default CustomerDetailPage;
