import { motion } from 'framer-motion';
import { FiUser, FiLock, FiBell, FiShield, FiMoon } from 'react-icons/fi';

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Manage your account preferences and security.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-lg bg-primary/20 text-primary border border-primary/30 flex items-center gap-3 transition-colors cursor-pointer">
            <FiUser /> Profile
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-glass-hover hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-3 cursor-pointer">
            <FiLock /> Password
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-glass-hover hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-3 cursor-pointer">
            <FiShield /> Security (2FA)
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-glass-hover hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-3 cursor-pointer">
            <FiBell /> Notifications
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-glass-hover hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-3 cursor-pointer">
            <FiMoon /> Appearance
          </button>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-3 glass-card p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Profile Information</h2>
          
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-2xl font-bold text-gray-900 dark:text-white">
              AJ
            </div>
            <div>
              <button className="bg-dark-surface border border-glass-border hover:bg-glass-hover text-gray-900 dark:text-white px-4 py-2 rounded-lg text-sm transition-colors mb-2 cursor-pointer">
                Change Avatar
              </button>
              <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">First Name</label>
                <input 
                  type="text" 
                  defaultValue="Alex"
                  className="w-full bg-dark-surface border border-glass-border rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Last Name</label>
                <input 
                  type="text" 
                  defaultValue="Johnson"
                  className="w-full bg-dark-surface border border-glass-border rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Email Address</label>
              <input 
                type="email" 
                defaultValue="alex.johnson@example.com"
                className="w-full bg-dark-surface border border-glass-border rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Bio</label>
              <textarea 
                rows={4}
                className="w-full bg-dark-surface border border-glass-border rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="Write something about yourself..."
              />
            </div>

            <div className="pt-4 flex justify-end">
              <button type="button" className="bg-primary hover:bg-primary-hover text-gray-900 dark:text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-primary/30 cursor-pointer">
                Save Changes
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
