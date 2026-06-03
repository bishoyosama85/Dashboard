import { NavLink } from 'react-router-dom';
import { 
  FiHome, FiPieChart, FiList, FiTarget, 
  FiTrendingUp, FiFileText, FiSettings, FiBell, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';
import { useState } from 'react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/', icon: FiHome },
  { name: 'Analytics', path: '/analytics', icon: FiPieChart },
  { name: 'Transactions', path: '/transactions', icon: FiList },
  { name: 'Budget', path: '/budget', icon: FiTarget },
  { name: 'Investments', path: '/investments', icon: FiTrendingUp },
  { name: 'Reports', path: '/reports', icon: FiFileText },
  { name: 'Notifications', path: '/notifications', icon: FiBell },
  { name: 'Settings', path: '/settings', icon: FiSettings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside 
      initial={false}
      animate={{ width: collapsed ? 80 : 260 }}
      className="glass-panel border-y-0 border-l-0 rounded-none h-screen flex flex-col relative z-20"
    >
      <div className="p-6 flex items-center justify-between">
        {!collapsed && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-xl font-bold gradient-text"
          >
            FinDash
          </motion.div>
        )}
        {collapsed && (
          <div className="w-full flex justify-center">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center font-bold">F</div>
          </div>
        )}
      </div>

      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-8 bg-dark-surface border border-glass-border rounded-full p-1 hover:text-primary transition-colors cursor-pointer"
      >
        {collapsed ? <FiChevronRight size={16} /> : <FiChevronLeft size={16} />}
      </button>

      <nav className="flex-1 px-4 mt-6 space-y-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center p-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-primary/20 text-primary border border-primary/30' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-glass-hover'
              }`
            }
            title={collapsed ? item.name : undefined}
          >
            <item.icon size={20} className="min-w-[20px]" />
            {!collapsed && (
              <motion.span 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="ml-4 font-medium"
              >
                {item.name}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="glass-card p-4 rounded-xl flex items-center justify-center overflow-hidden">
          {collapsed ? (
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent shrink-0" />
          ) : (
            <div className="flex items-center space-x-3 w-full">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent shrink-0" />
              <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate text-gray-900 dark:text-white">Alex Johnson</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Pro Member</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
