import React from 'react';
import { 
  BatteryWarning, 
  WifiOff, 
  Gauge, 
  Droplet, 
  Save, 
  ChevronRight,
  ShieldCheck,
  Lock,
  Info
} from 'lucide-react';

export const Alerts: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="bg-[#f3f3f3] p-8 rounded-xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-[10px] font-bold text-[#707a6c] uppercase tracking-[0.1em] mb-1">Global Parameters</p>
              <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Configuration Thresholds</h3>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#1a1c1c] border border-[#bfcaba]/20 text-xs font-semibold rounded-md shadow-sm hover:bg-neutral-50 transition-colors">
              <Save className="w-4 h-4" />
              Apply Changes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Battery */}
            <div className="bg-white p-6 rounded-lg border border-[#bfcaba]/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#0d631b]/10 flex items-center justify-center">
                  <BatteryWarning className="w-5 h-5 text-[#0d631b]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#1a1c1c]">Battery Alert</h4>
                  <p className="text-[10px] text-neutral-500">Critical voltage trigger</p>
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-headline font-bold text-[#1a1c1c]">15</span>
                <span className="text-sm font-medium text-neutral-400 mb-1">%</span>
              </div>
              <input className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#0d631b] mt-6" type="range" defaultValue="15" />
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-neutral-400">5%</span>
                <span className="text-[10px] text-neutral-400">50%</span>
              </div>
            </div>

            {/* Offline Status */}
            <div className="bg-white p-6 rounded-lg border border-[#bfcaba]/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#00639a]/10 flex items-center justify-center">
                  <WifiOff className="w-5 h-5 text-[#00639a]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#1a1c1c]">Offline Timeout</h4>
                  <p className="text-[10px] text-neutral-500">Minutes before reporting</p>
                </div>
              </div>
              <div className="flex items-end gap-2">
                <input className="w-24 text-3xl font-headline font-bold text-[#1a1c1c] bg-transparent border-b-2 border-[#bfcaba] focus:border-[#0d631b] focus:ring-0 p-0" type="number" defaultValue="120" />
                <span className="text-sm font-medium text-neutral-400 mb-1">MIN</span>
              </div>
              <p className="text-[10px] text-neutral-400 mt-6 italic">Recommended: 60-180 mins</p>
            </div>

            {/* Pressure */}
            <div className="bg-white p-6 rounded-lg border border-[#bfcaba]/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#8e3e00]/10 flex items-center justify-center">
                  <Gauge className="w-5 h-5 text-[#8e3e00]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#1a1c1c]">Pressure Delta</h4>
                  <p className="text-[10px] text-neutral-500">Tolerance variance</p>
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-headline font-bold text-[#1a1c1c]">2.4</span>
                <span className="text-sm font-medium text-neutral-400 mb-1">BAR</span>
              </div>
              <div className="flex gap-2 mt-6">
                <button className="flex-grow py-2 rounded bg-neutral-100 text-xs font-bold text-neutral-600">- 0.1</button>
                <button className="flex-grow py-2 rounded bg-neutral-100 text-xs font-bold text-neutral-600">+ 0.1</button>
              </div>
            </div>

            {/* Water Stress */}
            <div className="bg-white p-6 rounded-lg border border-[#bfcaba]/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#ba1a1a]/10 flex items-center justify-center">
                  <Droplet className="w-5 h-5 text-[#ba1a1a]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#1a1c1c]">Water Stress</h4>
                  <p className="text-[10px] text-neutral-500">Tensiometer threshold</p>
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-headline font-bold text-[#1a1c1c]">45</span>
                <span className="text-sm font-medium text-neutral-400 mb-1">CB</span>
              </div>
              <div className="w-full h-2 bg-neutral-100 rounded-full mt-6 overflow-hidden relative">
                <div className="absolute top-0 left-0 h-full bg-[#ba1a1a]" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#f3f3f3] p-8 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Live Alert Log</h3>
            <button className="text-[#0d631b] text-xs font-bold hover:underline">Download CSV</button>
          </div>
          <div className="overflow-hidden rounded-lg border border-[#bfcaba]/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#e8e8e8]">
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Time</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Entity</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Event Description</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {[
                  { time: '14:22:05', entity: 'Zone B-North', desc: 'Low Pressure - Auto Stop Triggered', status: 'Critical', statusColor: 'bg-[#ffdad6] text-[#93000a]' },
                  { time: '13:45:12', entity: 'Main Pump House', desc: 'System Offline - Connectivity Dropped', status: 'Pending', statusColor: 'bg-[#ffdbca] text-[#773300]' },
                  { time: '12:10:44', entity: 'Zone A-West', desc: 'High Pressure - Flow Restricted', status: 'Resolved', statusColor: 'bg-[#a3f69c] text-[#005312]' },
                  { time: '11:05:30', entity: 'Sensor Node 44', desc: 'Low Battery - 5% Remaining', status: 'Critical', statusColor: 'bg-[#ffdad6] text-[#93000a]' },
                ].map((row, i) => (
                  <tr key={i} className={`${i % 2 === 1 ? 'bg-neutral-50' : ''} hover:bg-neutral-100 transition-colors`}>
                    <td className="px-4 py-3 text-xs text-neutral-600 font-medium">{row.time}</td>
                    <td className="px-4 py-3 text-xs font-bold text-[#1a1c1c]">{row.entity}</td>
                    <td className="px-4 py-3 text-xs text-[#1a1c1c]">{row.desc}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 ${row.statusColor} text-[10px] font-bold rounded-full uppercase`}>{row.status}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ChevronRight className="w-4 h-4 text-neutral-400 cursor-pointer inline" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-neutral-900 text-white p-8 rounded-xl h-full flex flex-col shadow-xl border border-neutral-800">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#0d631b]/20 rounded-md">
              <ShieldCheck className="w-5 h-5 text-[#88d982]" />
            </div>
            <div>
              <h3 className="text-xl font-headline font-semibold text-white">Pressure Security</h3>
              <p className="text-[10px] text-neutral-400 uppercase tracking-widest">Autonomous Logic</p>
            </div>
          </div>
          
          <div className="space-y-8 flex-grow">
            <div className="p-5 bg-neutral-800 rounded-lg border-l-4 border-[#ba1a1a]">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Under-Pressure Logic</h4>
                <div className="relative inline-flex h-4 w-8 items-center rounded-full bg-[#0d631b] cursor-pointer">
                  <span className="inline-block h-3 w-3 transform rounded-full bg-white transition translate-x-4"></span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400">Trigger Point</span>
                  <span className="text-white font-mono">&lt; 1.5 BAR</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neutral-400">Action 01</span>
                  <span className="px-2 py-1 bg-red-900/40 text-red-200 text-[10px] font-bold rounded border border-red-700/50">PUMP_OFF</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neutral-400">Action 02</span>
                  <span className="px-2 py-1 bg-neutral-700 text-white text-[10px] font-bold rounded">LOG_INCIDENT</span>
                </div>
              </div>
            </div>

            <div className="p-5 bg-neutral-800 rounded-lg border-l-4 border-[#00639a]">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Over-Pressure Logic</h4>
                <div className="relative inline-flex h-4 w-8 items-center rounded-full bg-neutral-600 cursor-pointer">
                  <span className="inline-block h-3 w-3 transform rounded-full bg-white transition translate-x-1"></span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400">Trigger Point</span>
                  <span className="text-white font-mono">&gt; 4.8 BAR</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neutral-400">Action 01</span>
                  <span className="px-2 py-1 bg-blue-900/40 text-blue-200 text-[10px] font-bold rounded border border-blue-700/50">VALVE_CLOSE</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neutral-400">Action 02</span>
                  <span className="px-2 py-1 bg-neutral-700 text-white text-[10px] font-bold rounded">NOTIFY_ADMIN</span>
                </div>
              </div>
            </div>

            <div className="p-5 bg-neutral-800/50 rounded-lg border border-neutral-700">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">Fail-Safe Timeout</h4>
              <div className="flex items-center gap-4">
                <div className="flex-grow h-1.5 bg-neutral-700 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0d631b] w-2/3"></div>
                </div>
                <span className="text-xs font-bold text-white">45s</span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-2 italic">Max duration for manual override before auto-reset.</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-neutral-800">
            <div className="flex items-center justify-between p-4 bg-[#0d631b]/10 rounded-lg">
              <div className="flex items-center gap-3">
                <Lock className="w-4 h-4 text-[#88d982]" />
                <span className="text-xs font-bold text-white uppercase tracking-tighter">Hard-Lock Active</span>
              </div>
              <Info className="w-4 h-4 text-neutral-500" />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
