
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Lead } from '../../types';
import { LeadStatus } from '../../types';

interface LeadStatusPieChartProps {
  leads: Lead[];
}

const COLORS = {
  [LeadStatus.New]: '#3b82f6',
  [LeadStatus.Contacted]: '#f59e0b',
  [LeadStatus.Converted]: '#10b981',
  [LeadStatus.Lost]: '#ef4444',
};

const LeadStatusPieChart: React.FC<LeadStatusPieChartProps> = ({ leads }) => {
  const data = useMemo(() => {
    const statusCounts = leads.reduce((acc, lead) => {
      acc[lead.status] = (acc[lead.status] || 0) + 1;
      return acc;
    }, {} as Record<LeadStatus, number>);

    return Object.entries(statusCounts).map(([name, value]) => ({
      name: name as LeadStatus,
      value,
    }));
  }, [leads]);

  if (!leads || leads.length === 0) {
    return <div className="flex items-center justify-center h-full text-gray-500">No lead data available.</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          nameKey="name"
        >
          {data.map((entry) => (
            <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default LeadStatusPieChart;
