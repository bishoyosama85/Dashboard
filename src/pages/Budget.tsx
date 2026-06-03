import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

const budgets = [
  { id: 1, category: 'Food & Dining', spent: 450, limit: 600, color: 'bg-emerald-500' },
  { id: 2, category: 'Transportation', spent: 120, limit: 200, color: 'bg-blue-500' },
  { id: 3, category: 'Entertainment', spent: 280, limit: 300, color: 'bg-amber-500' },
  { id: 4, category: 'Shopping', spent: 450, limit: 400, color: 'bg-rose-500' }, // Over budget
];

export default function Budget() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Budget Management</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Track your spending limits and goals.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-gray-900 dark:text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-primary/30">
          <FiPlus /> Create Budget
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {budgets.map((budget, index) => {
          const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
          const isOver = budget.spent > budget.limit;

          return (
            <motion.div
              key={budget.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{budget.category}</h3>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                    <FiEdit2 size={16} />
                  </button>
                  <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-danger transition-colors">
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500 dark:text-gray-400">Spent: <span className="text-gray-900 dark:text-white font-medium">${budget.spent}</span></span>
                <span className="text-gray-500 dark:text-gray-400">Limit: <span className="text-gray-900 dark:text-white font-medium">${budget.limit}</span></span>
              </div>

              <div className="w-full bg-dark-surface rounded-full h-3 mb-2 overflow-hidden border border-glass-border">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className={`h-full rounded-full ${isOver ? 'bg-rose-500' : budget.color}`}
                />
              </div>

              <div className="flex justify-between text-xs">
                <span className={`${isOver ? 'text-rose-400' : 'text-gray-500 dark:text-gray-400'}`}>
                  {percentage.toFixed(1)}% used
                </span>
                <span className={`${isOver ? 'text-rose-400 font-bold' : 'text-emerald-400'}`}>
                  {isOver ? `-$${budget.spent - budget.limit} Over` : `+$${budget.limit - budget.spent} Left`}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
