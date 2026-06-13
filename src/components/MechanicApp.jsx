import React, { useState } from 'react';
import Header from './Header';
import Icon from './Icon';
import { SPARE_PARTS } from '../constants';

const MechanicApp = ({ workOrders, updateWorkOrder, showToast, onLogout }) => {
  const [view, setView] = useState('list'); // list, detail, store
  const [activeWO, setActiveWO] = useState(null);
  const [sparePart, setSparePart] = useState('');
  const [filter, setFilter] = useState('all'); // all, urgent, waiting

  const openWO = (wo) => {
    setActiveWO(wo);
    setView('detail');
  };

  const requestSpare = () => {
    if (!sparePart) return showToast('Select a part to request', 'error');
    updateWorkOrder(activeWO.id, { status: 'Waiting on Parts', partRequested: sparePart });
    showToast(`Store request sent for ${sparePart}`, 'success');
    setView('list');
    setSparePart('');
  };

  const completeRepair = () => {
    updateWorkOrder(activeWO.id, { status: 'Resolved' });
    showToast('Repair completed. Vehicle released to Yard.', 'success');
    setView('list');
  };

  if (view === 'store') {
    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50">
        <Header title="Store Request" role="mechanic" onBack={() => setView('detail')} onLogout={onLogout} />
        <div className="p-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-2">Request Part for {activeWO.vehicle}</h3>
            <p className="text-sm text-slate-500 mb-6">WO #{activeWO.id}</p>

            <label className="text-sm font-semibold text-slate-700 block mb-2">Select Spare Part</label>
            <select
              className="w-full p-4 border border-slate-200 rounded-xl bg-slate-50 font-medium text-slate-700 outline-none mb-6 focus:border-orange-500"
              value={sparePart}
              onChange={(e) => setSparePart(e.target.value)}
            >
              <option value="" disabled>
                Search Inventory...
              </option>
              {SPARE_PARTS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={requestSpare}
              className="w-full bg-orange-600 hover:bg-orange-700 transition-colors text-white font-bold py-4 rounded-xl shadow-md flex justify-center items-center gap-2"
            >
              <Icon name="package-search" size={20} /> Send Request to Store
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'detail') {
    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50">
        <Header title={`WO #${activeWO.id}`} role="mechanic" onBack={() => setView('list')} onLogout={onLogout} />
        <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-800">{activeWO.vehicle}</h2>
                <span
                  className={`inline-block px-2 py-1 rounded text-xs font-bold mt-2 ${
                    activeWO.urgent ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                  }`}
                >
                  {activeWO.type}
                </span>
              </div>
              <div className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600">
                {activeWO.status}
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 mb-4">
              <h4 className="text-xs uppercase font-bold text-slate-400 mb-1">Issue Description</h4>
              <p className="text-slate-700 font-medium">{activeWO.desc}</p>
              <p className="text-xs text-slate-400 mt-2">Reported by: {activeWO.reportedBy}</p>
            </div>

            <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-slate-400 bg-slate-50">
              <Icon name="image" size={32} className="mb-2" />
              <span className="text-xs font-medium">View Evidence Photo</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)] safe-bottom flex gap-3 z-10">
          {activeWO.status !== 'Waiting on Parts' && (
            <button
              type="button"
              onClick={() => setView('store')}
              className="flex-1 bg-slate-800 hover:bg-slate-700 transition-colors text-white font-bold py-3 rounded-xl shadow border border-slate-700 active:scale-95 flex flex-col items-center justify-center"
            >
              <Icon name="settings" size={20} className="mb-1" />
              <span className="text-[10px] uppercase tracking-wide">Request Part</span>
            </button>
          )}
          <button
            type="button"
            onClick={completeRepair}
            className="flex-[2] bg-orange-600 hover:bg-orange-700 transition-colors text-white font-bold py-3 rounded-xl shadow active:scale-95 flex flex-col items-center justify-center relative overflow-hidden"
          >
            <Icon name="wrench" size={20} className="mb-1" />
            <span className="text-[10px] uppercase tracking-wide">Upload Fix & Close</span>
          </button>
        </div>
      </div>
    );
  }

  const activeTasks = workOrders.filter((w) => w.status !== 'Resolved');
  const urgentTasksCount = activeTasks.filter(w => w.urgent).length;
  const waitingPartsCount = activeTasks.filter(w => w.status === 'Waiting on Parts').length;

  const filteredTasks = activeTasks.filter((wo) => {
    if (filter === 'urgent') return wo.urgent;
    if (filter === 'waiting') return wo.status === 'Waiting on Parts';
    return true;
  });

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50">
      <Header title="Workshop Tasks" role="mechanic" onLogout={onLogout} />
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="flex gap-2 mb-6 overflow-x-auto hide-scrollbar">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-all ${
              filter === 'all' ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            All Active ({activeTasks.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('urgent')}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-all ${
              filter === 'urgent' ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            Urgent ({urgentTasksCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('waiting')}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-all ${
              filter === 'waiting' ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            Waiting Parts ({waitingPartsCount})
          </button>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="text-center text-slate-400 mt-20">
            <Icon name="check-circle" size={48} className="mx-auto mb-4 opacity-50 text-slate-300" />
            <p className="font-medium">No work orders in this list.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map((wo) => (
              <div
                key={wo.id}
                onClick={() => openWO(wo)}
                className={`bg-white p-4 rounded-2xl shadow-sm border-l-4 cursor-pointer hover:shadow-md active:scale-95 transition-all ${
                  wo.urgent ? 'border-l-red-500' : 'border-l-orange-500'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-800">{wo.vehicle}</h3>
                  <span className="text-xs font-bold text-slate-400">WO #{wo.id}</span>
                </div>
                <p className="text-sm text-slate-600 line-clamp-1 mb-3">{wo.desc}</p>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span
                    className={`px-2 py-1 rounded ${
                      wo.status === 'Waiting on Parts' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {wo.status}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <Icon name="user" size={12} /> {wo.reportedBy}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MechanicApp;
