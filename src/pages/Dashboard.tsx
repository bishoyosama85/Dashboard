import { FiDollarSign, FiArrowUpRight, FiArrowDownRight, FiTarget, FiCreditCard, FiShoppingBag, FiCoffee } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const summaryCards = [
  { title: 'Total Balance', amount: '$124,563.00', change: '+14.5%', isUp: true, icon: FiDollarSign, color: 'from-blue-500 to-indigo-600' },
  { title: 'Monthly Income', amount: '$12,450.00', change: '+8.2%', isUp: true, icon: FiArrowUpRight, color: 'from-emerald-400 to-emerald-600' },
  { title: 'Monthly Expenses', amount: '$4,230.00', change: '-2.4%', isUp: false, icon: FiArrowDownRight, color: 'from-rose-400 to-rose-600' },
  { title: 'Total Savings', amount: '$45,230.00', change: '+12.5%', isUp: true, icon: FiTarget, color: 'from-amber-400 to-amber-600' },
];

const cashFlowData = [
  { name: 'Jan', income: 4000, expenses: 2400 },
  { name: 'Feb', income: 3000, expenses: 1398 },
  { name: 'Mar', income: 2000, expenses: 9800 },
  { name: 'Apr', income: 2780, expenses: 3908 },
  { name: 'May', income: 1890, expenses: 4800 },
  { name: 'Jun', income: 2390, expenses: 3800 },
  { name: 'Jul', income: 3490, expenses: 4300 },
];

const recentTransactions = [
  { id: 1, title: 'Spotify Premium', date: 'Today, 10:24 AM', amount: '-$9.99', type: 'expense', icon: FiCreditCard, color: 'bg-rose-500/20 text-rose-500' },
  { id: 2, title: 'Salary Deposit', date: 'Yesterday, 09:00 AM', amount: '+$4,250.00', type: 'income', icon: FiDollarSign, color: 'bg-emerald-500/20 text-emerald-500' },
  { id: 3, title: 'Grocery Store', date: 'Oct 24, 04:30 PM', amount: '-$124.50', type: 'expense', icon: FiShoppingBag, color: 'bg-rose-500/20 text-rose-500' },
  { id: 4, title: 'Coffee Shop', date: 'Oct 24, 08:15 AM', amount: '-$4.50', type: 'expense', icon: FiCoffee, color: 'bg-rose-500/20 text-rose-500' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Dashboard Overview</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Here's your financial summary for this month.</p>
        </div>
        <button className="bg-primary hover:bg-primary-hover text-gray-900 dark:text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-primary/30 cursor-pointer">
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 relative overflow-hidden group"
          >
            <div className={`absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br ${card.color} rounded-full opacity-10 group-hover:opacity-20 transition-opacity`} />
            
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color} bg-opacity-20`}>
                <card.icon className="text-gray-900 dark:text-white text-xl" />
              </div>
              <span className={`flex items-center text-sm font-medium ${card.isUp ? 'text-success' : 'text-danger'}`}>
                {card.change}
                {card.isUp ? <FiArrowUpRight className="ml-1" /> : <FiArrowDownRight className="ml-1" />}
              </span>
            </div>
            
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">{card.title}</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{card.amount}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 lg:col-span-2 min-h-[400px] flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Cash Flow Overview</h3>
            <select className="bg-dark-surface border border-glass-border text-sm rounded-lg px-3 py-1 focus:outline-none text-gray-900 dark:text-white">
              <option>Last 7 months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashFlowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2336', borderColor: '#374151', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#f3f4f6' }}
                />
                <Area type="monotone" dataKey="income" stroke="#10b981" fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expenses" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpenses)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Transactions</h3>
            <button className="text-primary text-sm hover:text-primary-hover cursor-pointer">View All</button>
          </div>
          <div className="flex-1 space-y-4">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-glass-hover transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl ${tx.color}`}>
                    <tx.icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white font-medium text-sm">{tx.title}</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">{tx.date}</p>
                  </div>
                </div>
                <span className={`font-semibold text-sm ${tx.type === 'income' ? 'text-emerald-400' : 'text-gray-900 dark:text-white'}`}>
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
