
import React, { useEffect, useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { LeadStatus } from '../types';
import Spinner from '../components/common/Spinner';
import LeadStatusPieChart from '../components/charts/LeadStatusPieChart';
import LeadValueBarChart from '../components/charts/LeadValueBarChart';
import { UsersIcon, ChartPieIcon, CurrencyDollarIcon, CheckCircleIcon } from '../components/common/icons';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-white dark:bg-dark-light p-6 rounded-lg shadow-md flex items-center">
    <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full mr-4">
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
    </div>
  </div>
);

const DashboardPage: React.FC = () => {
  const { customers, leads, fetchCustomers, fetchLeads, isLoading } = useAppContext();

  useEffect(() => {
    fetchCustomers();
    fetchLeads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => {
    const totalLeads = leads.length;
    const convertedLeads = leads.filter(l => l.status === LeadStatus.Converted).length;
    const totalValue = leads.reduce((acc, lead) => acc + lead.value, 0);

    return {
      totalCustomers: customers.length,
      totalLeads,
      convertedLeads,
      totalValue,
    };
  }, [customers, leads]);

  if (isLoading && (customers.length === 0 || leads.length === 0)) {
    return <div className="flex justify-center items-center h-full"><Spinner /></div>;
  }

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Customers" value={stats.totalCustomers.toString()} icon={<UsersIcon className="h-6 w-6 text-blue-500" />} />
        <StatCard title="Total Leads" value={stats.totalLeads.toString()} icon={<ChartPieIcon className="h-6 w-6 text-blue-500" />} />
        <StatCard title="Converted Leads" value={stats.convertedLeads.toString()} icon={<CheckCircleIcon className="h-6 w-6 text-blue-500" />} />
        <StatCard title="Total Pipeline Value" value={`$${stats.totalValue.toLocaleString()}`} icon={<CurrencyDollarIcon className="h-6 w-6 text-blue-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-dark-light p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Leads by Status</h2>
          <div className="h-80">
            <LeadStatusPieChart leads={leads} />
          </div>
        </div>
        <div className="bg-white dark:bg-dark-light p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Lead Value by Customer</h2>
          <div className="h-80">
            <LeadValueBarChart customers={customers} leads={leads} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
