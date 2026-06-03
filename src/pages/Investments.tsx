import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiPieChart } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const portfolio = [
  { symbol: 'AAPL', name: 'Apple Inc.', type: 'Stock', shares: 50, avgPrice: 150, currentPrice: 175.50, color: 'text-emerald-400' },
  { symbol: 'BTC', name: 'Bitcoin', type: 'Crypto', shares: 0.25, avgPrice: 30000, currentPrice: 34500, color: 'text-emerald-400' },
  { symbol: 'VOO', name: 'Vanguard S&P 500', type: 'Mutual Fund', shares: 20, avgPrice: 350, currentPrice: 345, color: 'text-rose-400' },
  { symbol: 'TSLA', name: 'Tesla Inc.', type: 'Stock', shares: 15, avgPrice: 200, currentPrice: 215, color: 'text-emerald-400' },
];

const allocation = [
  { name: 'Stocks', value: 55 },
  { name: 'Crypto', value: 15 },
  { name: 'Mutual Funds', value: 20 },
  { name: 'Bonds', value: 10 },
];
const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#8b5cf6'];

export default function Investments() {
  const totalValue = portfolio.reduce((acc, item) => acc + (item.shares * item.currentPrice), 0);
  const totalCost = portfolio.reduce((acc, item) => acc + (item.shares * item.avgPrice), 0);
  const totalProfit = totalValue - totalCost;
  const profitPercentage = (totalProfit / totalCost) * 100;

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Investment Portfolio</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Monitor your assets and portfolio performance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 lg:col-span-2"
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Total Portfolio Value</p>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">${totalValue.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
            </div>
            <div className={`text-right ${totalProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              <p className="text-sm mb-1">Total Profit / Loss</p>
              <p className="font-bold flex items-center justify-end">
                {totalProfit >= 0 ? <FiTrendingUp className="mr-1" /> : <FiTrendingDown className="mr-1" />}
                ${Math.abs(totalProfit).toLocaleString(undefined, {minimumFractionDigits: 2})} ({profitPercentage.toFixed(2)}%)
              </p>
            </div>
          </div>

          <div className="overflow-x-auto mt-8">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-dark-surface/50 text-gray-500 dark:text-gray-400 border-b border-glass-border">
                <tr>
                  <th className="px-4 py-3 font-medium">Asset</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Holdings</th>
                  <th className="px-4 py-3 font-medium">Avg Price</th>
                  <th className="px-4 py-3 font-medium">Current Price</th>
                  <th className="px-4 py-3 font-medium text-right">Profit / Loss</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-glass-border">
                {portfolio.map((item) => {
                  const profit = (item.currentPrice - item.avgPrice) * item.shares;
                  const isPositive = profit >= 0;
                  return (
                    <tr key={item.symbol} className="hover:bg-glass-hover transition-colors">
                      <td className="px-4 py-4">
                        <p className="font-bold text-gray-900 dark:text-white">{item.symbol}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.name}</p>
                      </td>
                      <td className="px-4 py-4 text-gray-300">{item.type}</td>
                      <td className="px-4 py-4 text-gray-900 dark:text-white">{item.shares}</td>
                      <td className="px-4 py-4 text-gray-300">${item.avgPrice.toFixed(2)}</td>
                      <td className="px-4 py-4 text-gray-900 dark:text-white">${item.currentPrice.toFixed(2)}</td>
                      <td className={`px-4 py-4 text-right font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isPositive ? '+' : '-'}${Math.abs(profit).toLocaleString(undefined, {minimumFractionDigits: 2})}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Asset Allocation</h3>
            <FiPieChart className="text-gray-500 dark:text-gray-400" />
          </div>
          <div className="flex-1 w-full min-h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocation}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {allocation.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2336', borderColor: '#374151', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#f3f4f6' }}
                />
                <Legend iconType="circle" verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
