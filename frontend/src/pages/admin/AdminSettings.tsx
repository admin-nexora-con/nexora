import React from 'react';
import { Settings, Save } from 'lucide-react';

const AdminSettings = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Settings className="text-primary-600" /> Platform Settings
        </h2>
        <p className="text-slate-500 text-sm">Configure system preferences and admin account details.</p>
      </div>

      <div className="glass-card rounded-2xl p-8 max-w-2xl text-center border border-dashed border-border mt-12 mx-auto">
        <Settings size={48} className="mx-auto text-slate-300 dark:text-slate-700 mb-4 animate-spin-slow" />
        <h3 className="text-xl font-bold mb-2">Settings Module Coming Soon</h3>
        <p className="text-slate-500">
          This area will allow you to configure global platform settings, update admin credentials, manage email templates, and control platform access.
        </p>
      </div>
    </div>
  );
};

export default AdminSettings;
