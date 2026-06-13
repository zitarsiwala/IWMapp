import React, { useState } from 'react';
import Header from './Header';
import Icon from './Icon';
import { MOCK_VEHICLES } from '../constants';

const DriverApp = ({ showToast, addWorkOrder, onLogout }) => {
  const [view, setView] = useState('dashboard'); // dashboard, report
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [shiftStarted, setShiftStarted] = useState(false);
  const [issueType, setIssueType] = useState('Breakdown');
  const [issueDesc, setIssueDesc] = useState('');

  const handleStartShift = () => {
    if (!selectedVehicle) return showToast('Please select a vehicle first.', 'error');
    setShiftStarted(true);
    showToast('Shift started safely. Drive well!', 'success');
  };

  const submitIssue = () => {
    if (!issueDesc) return showToast('Please add a description.', 'error');
    addWorkOrder({
      vehicle: selectedVehicle,
      type: issueType === 'Breakdown' ? 'Field Breakdown' : 'Minor Issue',
      desc: issueDesc,
      reportedBy: 'Driver',
      status: 'Pending',
      urgent: issueType === 'Breakdown'
    });
    showToast('Issue reported. Mechanic notified.', 'success');
    setView('dashboard');
    setIssueDesc('');
  };

  if (view === 'report') {
    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50">
        <Header title="Report Issue" role="driver" onBack={() => setView('dashboard')} onLogout={onLogout} />
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Issue Severity</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIssueType('Breakdown')}
                  className={`flex-1 py-3 rounded-xl font-medium border-2 transition-colors ${
                    issueType === 'Breakdown'
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-slate-200 text-slate-500'
                  }`}
                >
                  🚨 Breakdown
                </button>
                <button
                  type="button"
                  onClick={() => setIssueType('Minor')}
                  className={`flex-1 py-3 rounded-xl font-medium border-2 transition-colors ${
                    issueType === 'Minor'
                      ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                      : 'border-slate-200 text-slate-500'
                  }`}
                >
                  ⚠️ Minor Defect
                </button>
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Photo / Video Evidence</label>
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-slate-500 bg-slate-50 relative overflow-hidden">
                <Icon name="camera" size={32} className="mb-2 text-slate-400" />
                <span className="text-sm font-medium">Tap to capture</span>
                <input
                  type="file"
                  accept="image/*,video/*"
                  capture="environment"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={() => showToast('Media attached successfully', 'success')}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Description</label>
              <textarea
                value={issueDesc}
                onChange={(e) => setIssueDesc(e.target.value)}
                placeholder="What happened?"
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none h-24"
              ></textarea>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white border-t safe-bottom">
          <button
            type="button"
            onClick={submitIssue}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform flex justify-center items-center gap-2"
          >
            <Icon name="send" size={20} /> Submit Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50">
      <Header title="My Shift" role="driver" onLogout={onLogout} />
      <div className="p-6 flex-1 flex flex-col justify-center space-y-6">
        {!shiftStarted ? (
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="mb-6 flex justify-center text-blue-500">
              <Icon name="truck" size={48} />
            </div>
            <h2 className="text-xl font-bold text-center text-slate-800 mb-2">Pre-Shift Setup</h2>
            <p className="text-center text-slate-500 mb-6 text-sm">Select your assigned sweeper to begin your shift.</p>
            <select
              className="w-full p-4 border border-slate-200 rounded-xl bg-slate-50 font-medium text-slate-700 outline-none focus:border-blue-500 mb-4"
              value={selectedVehicle}
              onChange={(e) => setSelectedVehicle(e.target.value)}
            >
              <option value="" disabled>
                Select Vehicle...
              </option>
              {MOCK_VEHICLES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleStartShift}
              className="w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-bold py-4 rounded-xl shadow-md"
            >
              Start Shift
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-blue-600 p-6 rounded-3xl text-white text-center shadow-lg relative overflow-hidden">
              <div className="absolute -right-6 -top-6 opacity-10">
                <Icon name="check-circle" size={120} />
              </div>
              <p className="text-blue-100 text-sm font-medium uppercase tracking-widest mb-1">Active Vehicle</p>
              <h2 className="text-3xl font-black">{selectedVehicle}</h2>
              <div className="mt-4 inline-block px-4 py-1 bg-blue-500 rounded-full text-xs font-semibold">
                Status: On Duty
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 mt-8">
              <button
                type="button"
                onClick={() => setView('report')}
                className="bg-red-50 border border-red-200 p-6 rounded-3xl flex items-center shadow-sm active:scale-95 transition-transform hover:bg-red-100/50"
              >
                <div className="bg-red-100 p-4 rounded-full text-red-600 mr-4">
                  <Icon name="alert-triangle" size={32} />
                </div>
                <div className="text-left">
                  <h3 className="text-red-800 font-bold text-lg">Report Issue</h3>
                  <p className="text-red-600/80 text-sm font-medium">Breakdown or defect</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShiftStarted(false);
                  setSelectedVehicle('');
                  showToast('Shift ended. Vehicle returned.');
                }}
                className="bg-white border border-slate-200 hover:bg-slate-50 p-5 rounded-3xl flex items-center justify-center shadow-sm active:scale-95 transition-transform mt-8"
              >
                <span className="text-slate-600 font-bold flex items-center gap-2">
                  <Icon name="log-out" size={20} /> End Shift & Return
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DriverApp;
