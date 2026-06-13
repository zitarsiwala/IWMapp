import React, { useState } from 'react';
import DriverApp from './components/DriverApp';
import InspectorApp from './components/InspectorApp';
import MechanicApp from './components/MechanicApp';
import Toast from './components/Toast';
import Icon from './components/Icon';

const App = () => {
  const [role, setRole] = useState(null); // 'driver', 'inspector', 'mechanic'
  const [toast, setToast] = useState(null);

  // Global State shared between roles to simulate DB
  const [workOrders, setWorkOrders] = useState([
    {
      id: 101,
      vehicle: 'RS-35 DULEVO',
      type: 'Field Breakdown',
      desc: 'Main brush stopped rotating',
      reportedBy: 'Driver',
      status: 'Pending',
      urgent: true
    },
    {
      id: 102,
      vehicle: 'RS-07 ELGIN',
      type: 'Yard Inspection',
      desc: 'Lower Roller: worn out',
      reportedBy: 'Inspector',
      status: 'Waiting on Parts',
      partRequested: 'Lower Roller',
      urgent: false
    }
  ]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    // Reset toast automatically
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  };

  const addWorkOrder = (wo) => {
    const newWO = { ...wo, id: Math.floor(Math.random() * 900) + 100 };
    setWorkOrders((prev) => [newWO, ...prev]);
  };

  const updateWorkOrder = (id, updates) => {
    setWorkOrders((prev) =>
      prev.map((wo) => (wo.id === id ? { ...wo, ...updates } : wo))
    );
  };

  if (!role) {
    return (
      <div className="mobile-container bg-slate-900 justify-center px-6">
        <div className="text-center mb-12 animate-[fadeIn_0.5s_ease-out]">
          <div className="bg-blue-600 w-20 h-20 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-blue-500/50 mb-6">
            <Icon
              name="settings"
              size={40}
              className="text-white animate-[spin_10s_linear_infinite]"
            />
          </div>
          <h1 className="text-3xl font-black text-white mb-2">FleetFlow</h1>
          <p className="text-slate-400 text-sm">Select a role to test the digital workflow.</p>
        </div>

        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setRole('driver')}
            className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white p-4 rounded-2xl flex items-center gap-4 transition-all active:scale-95"
          >
            <div className="bg-blue-500/20 p-3 rounded-xl text-blue-400">
              <Icon name="steering-wheel" size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">Driver View</p>
              <p className="text-xs text-slate-400">Start shift, report issues</p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setRole('inspector')}
            className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white p-4 rounded-2xl flex items-center gap-4 transition-all active:scale-95"
          >
            <div className="bg-emerald-500/20 p-3 rounded-xl text-emerald-400">
              <Icon name="clipboard-check" size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">Inspector View</p>
              <p className="text-xs text-slate-400">Digital yard checklist</p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setRole('mechanic')}
            className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white p-4 rounded-2xl flex items-center gap-4 transition-all active:scale-95"
          >
            <div className="bg-orange-500/20 p-3 rounded-xl text-orange-400">
              <Icon name="wrench" size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">Workshop View</p>
              <p className="text-xs text-slate-400">Repairs & Store Requests</p>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-container">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      {role === 'driver' && (
        <DriverApp
          showToast={showToast}
          addWorkOrder={addWorkOrder}
          onLogout={() => setRole(null)}
        />
      )}
      {role === 'inspector' && (
        <InspectorApp
          showToast={showToast}
          addWorkOrder={addWorkOrder}
          onLogout={() => setRole(null)}
        />
      )}
      {role === 'mechanic' && (
        <MechanicApp
          workOrders={workOrders}
          updateWorkOrder={updateWorkOrder}
          showToast={showToast}
          onLogout={() => setRole(null)}
        />
      )}
    </div>
  );
};

export default App;
