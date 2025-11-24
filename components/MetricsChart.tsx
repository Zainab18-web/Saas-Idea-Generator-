import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { SaaSMetrics } from '../types';

interface MetricsChartProps {
  metrics: SaaSMetrics;
}

const MetricsChart: React.FC<MetricsChartProps> = ({ metrics }) => {
  const data = [
    {
      subject: 'Dev Cost',
      A: metrics.developmentCost,
      fullMark: 10,
    },
    {
      subject: 'Marketing',
      A: metrics.marketingEffort,
      fullMark: 10,
    },
    {
      subject: 'MRR Potential',
      A: metrics.monthlyRecurringRevenuePotential,
      fullMark: 10,
    },
    {
      subject: 'Scalability',
      A: (metrics.monthlyRecurringRevenuePotential + 10 - metrics.developmentCost) / 2, // Derived metric
      fullMark: 10,
    },
    {
      subject: 'Ease of Use',
      A: 10 - metrics.developmentCost + 2, // Derived metric
      fullMark: 10,
    },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'Space Grotesk' }} />
          <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
          <Radar
            name="Score"
            dataKey="A"
            stroke="#22d3ee"
            strokeWidth={2}
            fill="#06b6d4"
            fillOpacity={0.3}
          />
          <Tooltip 
            contentStyle={{ 
                backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                borderColor: '#1e293b', 
                color: '#f1f5f9',
                backdropFilter: 'blur(8px)',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            itemStyle={{ color: '#22d3ee' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MetricsChart;