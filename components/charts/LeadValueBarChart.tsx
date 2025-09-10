
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Customer, Lead } from '../../types';

interface LeadValueBarChartProps {
  customers: Customer[];
  leads: Lead[];
}

const LeadValueBarChart: React.FC<LeadValueBarChartProps> = ({ customers, leads }) => {
  const data = useMemo(() => {
    const customerValueMap = new Map<string, number>();

    leads.forEach(lead => {
      const currentValue = customerValueMap.get(lead.customerId) || 0;
      customerValueMap.set(lead.customerId, currentValue + lead.value);
    });

    return customers.map(customer => ({
      name: customer.name.length > 15 ? `${customer.name.substring(0, 12)}...` : customer.name,
      value: customerValueMap.get(customer.id) || 0,
    })).filter(item => item.value > 0).sort((a,b) => b.value - a.value).slice(0, 10); // Show top 10 customers by value
  }, [customers, leads]);

  if (!customers || customers.length === 0 || !leads || leads.length === 0) {
    return <div className="flex items-center justify-center h-full text-gray-500">No data available.</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
        <Legend />
        <Bar dataKey="value" fill="#3b82f6" name="Total Lead Value" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default LeadValueBarChart;
