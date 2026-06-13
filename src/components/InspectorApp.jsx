import React, { useState } from 'react';
import Header from './Header';
import Icon from './Icon';
import { MOCK_VEHICLES, CHECKLIST_ITEMS } from '../constants';

const InspectorApp = ({ showToast, addWorkOrder, onLogout }) => {
  const [view, setView] = useState('list'); // list, checklist
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [checklistState, setChecklistState] = useState({});

  const startInspection = (vehicle) => {
    setSelectedVehicle(vehicle);
    setChecklistState({});
    setView('checklist');
  };

  const handleCheck = (item, status) => {
    setChecklistState((prev) => ({
      ...prev,
      [item]: {
        ...prev[item],
        status: status,
        desc: status === 'pass' ? '' : prev[item]?.desc || ''
      }
    }));
  };

  const handleUpdateDesc = (item, text) => {
    setChecklistState((prev) => ({
      ...prev,
      [item]: { ...prev[item], desc: text }
    }));
  };

  const submitInspection = () => {
    const totalItems = CHECKLIST_ITEMS.length;
    const completedItems = Object.keys(checklistState).length;

    if (completedItems < totalItems) {
      return showToast(`Please complete all ${totalItems} checks.`, 'error');
    }

    const failedItems = Object.entries(checklistState).filter(([_, val]) => val.status === 'fail');

    const missingDesc = failedItems.some(([_, val]) => !val.desc || val.desc.trim() === '');
    if (missingDesc) {
      return showToast('Please provide a description for all failed items.', 'error');
    }

    if (failedItems.length > 0) {
      const descList = failedItems.map(([item, val]) => `${item}: ${val.desc}`).join(', ');
      addWorkOrder({
        vehicle: selectedVehicle,
        type: 'Yard Inspection Repair',
        desc: descList,
        reportedBy: 'Inspector',
        status: 'Pending',
        urgent: false
      });
      showToast(`${failedItems.length} issues logged to Workshop.`, 'error');
    } else {
      showToast('Vehicle passed inspection.', 'success');
    }

    setView('list');
  };

  if (view === 'checklist') {
    const progress = (Object.keys(checklistState).length / CHECKLIST_ITEMS.length) * 100;
    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50">
        <Header title={`Inspect: ${selectedVehicle}`} role="inspector" onBack={() => setView('list')} onLogout={onLogout} />
        <div className="bg-white px-4 py-3 border-b border-slate-200">
          <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 hide-scrollbar space-y-3 pb-24">
          {CHECKLIST_ITEMS.map((item, idx) => {
            const status = checklistState[item]?.status;
            return (
              <div
                key={idx}
                className={`bg-white p-4 rounded-2xl shadow-sm border-2 transition-colors ${
                  status === 'pass' ? 'border-emerald-200' : status === 'fail' ? 'border-red-200' : 'border-slate-100'
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-slate-800">{item}</span>
                  {status === 'fail' && <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded font-bold">Failed</span>}
                  {status === 'pass' && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded font-bold">Passed</span>}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleCheck(item, 'pass')}
                    className={`flex-1 py-2 rounded-xl flex justify-center items-center gap-2 font-medium transition-colors ${
                      status === 'pass' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Icon name="check" size={18} /> Pass
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCheck(item, 'fail')}
                    className={`flex-1 py-2 rounded-xl flex justify-center items-center gap-2 font-medium transition-colors ${
                      status === 'fail' ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Icon name="x" size={18} /> Fail
                  </button>
                </div>
                {status === 'fail' && (
                  <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200 flex flex-col gap-2">
                    <textarea
                      value={checklistState[item]?.desc || ''}
                      onChange={(e) => handleUpdateDesc(item, e.target.value)}
                      placeholder="Describe the failure here..."
                      className="w-full p-2 text-sm border border-red-200 rounded outline-none focus:border-red-400 bg-white resize-none"
                      rows="2"
                    />
                    <button
                      type="button"
                      onClick={() => showToast('Photo evidence captured', 'success')}
                      className="text-red-700 bg-white border border-red-200 py-2 px-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 w-full mt-1 active:scale-95 hover:bg-red-50 transition-all"
                    >
                      <Icon name="camera" size={16} /> Capture Mandatory Photo
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 safe-bottom">
          <button
            type="button"
            onClick={submitInspection}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all flex justify-center items-center gap-2"
          >
            Submit Inspection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50">
      <Header title="Yard Dashboard" role="inspector" onLogout={onLogout} />
      <div className="p-4 flex-1 overflow-y-auto pb-6">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 mt-2">Incoming Vehicles</h2>
        <div className="space-y-3">
          {MOCK_VEHICLES.slice(0, 4).map((v, i) => (
            <div
              key={i}
              onClick={() => startInspection(v)}
              className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex justify-between items-center cursor-pointer hover:border-emerald-300 active:scale-95 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <Icon name="clipboard-check" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{v}</h3>
                  <p className="text-xs text-slate-500">Arrived 10 mins ago</p>
                </div>
              </div>
              <Icon name="chevron-right" className="text-slate-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InspectorApp;
