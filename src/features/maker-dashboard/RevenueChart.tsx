import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { formatRupee } from '@/lib/utils';

export interface MonthlyRevenueData {
  month: string;
  gross: number;
  netPayout: number;
  commission: number;
}

interface RevenueChartProps {
  data: MonthlyRevenueData[];
}

export const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 12, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E3DCCD" vertical={false} />
          <XAxis
            dataKey="month"
            stroke="#6B665C"
            fontSize={12}
            tickLine={false}
            axisLine={{ stroke: '#E3DCCD' }}
          />
          <YAxis
            stroke="#6B665C"
            fontSize={12}
            tickLine={false}
            axisLine={{ stroke: '#E3DCCD' }}
            tickFormatter={(value) => `₹${value / 1000}k`}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                const gross = Number(payload.find((p) => p.dataKey === 'gross')?.value ?? 0);
                const net = Number(payload.find((p) => p.dataKey === 'netPayout')?.value ?? 0);
                const comm = Number(payload.find((p) => p.dataKey === 'commission')?.value ?? 0);

                return (
                  <div className="bg-surface border border-hairline p-3 rounded shadow-sm text-xs space-y-1.5 font-sans min-w-[180px]">
                    <p className="font-semibold text-ink border-b border-hairline pb-1">{label}</p>
                    <div className="flex justify-between text-ink">
                      <span className="text-muted">Gross Sales:</span>
                      <span className="font-medium">{formatRupee(gross)}</span>
                    </div>
                    <div className="flex justify-between text-emerald-700">
                      <span>Net Payout (93%):</span>
                      <span className="font-semibold">{formatRupee(net)}</span>
                    </div>
                    <div className="flex justify-between text-accent">
                      <span className="text-muted">Platform Fee (7%):</span>
                      <span className="font-medium">{formatRupee(comm)}</span>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend
            verticalAlign="top"
            align="right"
            wrapperStyle={{ paddingBottom: 16, fontSize: 12 }}
            formatter={(value) => {
              if (value === 'netPayout') return 'Net Earnings to Maker (93%)';
              if (value === 'commission') return 'Anantrang Commission (7%)';
              return value;
            }}
          />
          <Bar
            dataKey="netPayout"
            fill="#047857"
            name="netPayout"
            stackId="a"
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="commission"
            fill="#26358F"
            name="commission"
            stackId="a"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
