import { motion } from 'framer-motion';
import { FiDownload, FiFileText } from 'react-icons/fi';

const reportsList = [
  { title: 'Weekly Summary', description: 'Detailed breakdown of the last 7 days.', date: 'Oct 24, 2023', icon: FiFileText },
  { title: 'Monthly Report - September', description: 'Complete financial overview for September.', date: 'Oct 1, 2023', icon: FiFileText },
  { title: 'Annual Tax Document 2022', description: 'Tax-ready financial export.', date: 'Jan 15, 2023', icon: FiFileText },
];

export default function Reports() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Financial Reports</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Generate and download your financial data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {['Weekly', 'Monthly', 'Annual'].map((type, i) => (
          <motion.div 
            key={type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FiDownload size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Generate {type}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Download a {type.toLowerCase()} summary of all transactions and performance.</p>
            
            <div className="flex gap-2 w-full mt-auto">
              <button className="flex-1 bg-dark-surface hover:bg-glass-hover text-gray-900 dark:text-white py-2 rounded-lg text-sm border border-glass-border transition-colors">
                PDF
              </button>
              <button className="flex-1 bg-dark-surface hover:bg-glass-hover text-gray-900 dark:text-white py-2 rounded-lg text-sm border border-glass-border transition-colors">
                Excel
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Previous Reports</h3>
      <div className="space-y-4">
        {reportsList.map((report, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + (i * 0.1) }}
            className="glass-card p-4 flex items-center justify-between hover:border-primary/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-dark-surface rounded-lg text-gray-500 dark:text-gray-400">
                <report.icon size={20} />
              </div>
              <div>
                <h4 className="text-gray-900 dark:text-white font-medium">{report.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{report.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500 hidden sm:block">{report.date}</span>
              <button className="text-primary hover:text-primary-hover p-2 bg-primary/10 rounded-lg transition-colors">
                <FiDownload />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
