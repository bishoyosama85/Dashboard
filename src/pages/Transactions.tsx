import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiDownload, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const allTransactions = Array.from({ length: 45 }).map((_, i) => ({
  id: `TXN-${1000 + i}`,
  user: `User ${i + 1}`,
  category: ['Food', 'Transport', 'Shopping', 'Entertainment', 'Bills'][i % 5],
  amount: (Math.random() * 500).toFixed(2),
  status: ['Completed', 'Pending', 'Failed'][i % 3],
  date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
}));

export default function Transactions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filtered = allTransactions.filter(tx => 
    tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Pending': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Failed': return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      default: return 'bg-gray-500/20 text-gray-500 dark:text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Transactions</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">View and manage your recent transactions.</p>
      </div>

      <div className="glass-card overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-glass-border flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-72">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full bg-dark-surface border border-glass-border rounded-lg pl-10 pr-4 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-dark-surface border border-glass-border rounded-lg text-sm text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors flex-1 sm:flex-none">
              <FiFilter /> Filter
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-gray-900 dark:text-white rounded-lg text-sm transition-colors flex-1 sm:flex-none shadow-lg shadow-primary/20">
              <FiDownload /> Export CSV
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-dark-surface/50 text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">Transaction ID</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-glass-border">
              {paginatedData.map((tx, index) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={tx.id} 
                  className="hover:bg-glass-hover transition-colors"
                >
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{tx.id}</td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{tx.date}</td>
                  <td className="px-6 py-4 text-gray-300">{tx.category}</td>
                  <td className="px-6 py-4 text-gray-900 dark:text-white">${tx.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary-hover text-sm font-medium">Details</button>
                  </td>
                </motion.tr>
              ))}
              {paginatedData.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-glass-border flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <div>
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} entries
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 bg-dark-surface border border-glass-border rounded-lg hover:bg-glass-hover disabled:opacity-50 transition-colors"
            >
              <FiChevronLeft />
            </button>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    currentPage === i + 1 
                      ? 'bg-primary text-gray-900 dark:text-white border border-primary/50' 
                      : 'bg-dark-surface border border-glass-border hover:bg-glass-hover'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 bg-dark-surface border border-glass-border rounded-lg hover:bg-glass-hover disabled:opacity-50 transition-colors"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
