import React from 'react';
import { 
  Package, 
  Scan, 
  Cpu, 
  Router, 
  CloudRain, 
  Zap, 
  WifiOff, 
  Sliders, 
  RefreshCw,
  CheckCircle,
  AlertOctagon,
  ChevronRight
} from 'lucide-react';

export const Material: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="bg-[#f3f3f3] p-8 rounded-xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-[10px] font-bold text-[#707a6c] uppercase tracking-[0.1em] mb-1">Hardware Inventory</p>
              <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Fleet Management</h3>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#1a1c1c] border border-[#bfcaba]/20 text-xs font-semibold rounded-md shadow-sm hover:bg-neutral-50 transition-colors">
                <Scan className="w-4 h-4" />
                Scan QR
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0d631b] text-white text-xs font-semibold rounded-md shadow-sm hover:opacity-90 transition-opacity">
                <Package className="w-4 h-4" />
                Add Device
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#bfcaba]/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#e8e8e8]">
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Device ID</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Location</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Battery</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-[#707a6c] uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {[
                  { id: 'SN-4401-X', type: 'Tensiometer', loc: 'Zone A-1', bat: '88%', status: 'Online', statusColor: 'bg-[#a3f69c] text-[#005312]' },
                  { id: 'SN-4402-X', type: 'Tensiometer', loc: 'Zone A-2', bat: '12%', status: 'Low Battery', statusColor: 'bg-[#ffdad6] text-[#93000a]' },
                  { id: 'GW-9900-M', type: 'Gateway', loc: 'Main Barn', bat: 'AC', status: 'Online', statusColor: 'bg-[#a3f69c] text-[#005312]' },
                  { id: 'SN-4405-X', type: 'Flow Meter', loc: 'Pump House', bat: '95%', status: 'Online', statusColor: 'bg-[#a3f69c] text-[#005312]' },
                  { id: 'SN-4409-X', type: 'Tensiometer', loc: 'Zone B-4', bat: '--', status: 'Offline', statusColor: 'bg-neutral-200 text-neutral-600' },
                ].map((row, i) => (
                  <tr key={i} className={`${i % 2 === 1 ? 'bg-neutral-50' : ''} hover:bg-neutral-100 transition-colors`}>
                    <td className="px-4 py-3 text-xs font-mono text-[#1a1c1c]">{row.id}</td>
                    <td className="px-4 py-3 text-xs text-neutral-600">{row.type}</td>
                    <td className="px-4 py-3 text-xs font-bold text-[#1a1c1c]">{row.loc}</td>
                    <td className="px-4 py-3 text-xs text-[#1a1c1c]">{row.bat}</td>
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

        <div className="bg-[#f3f3f3] p-8 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Hardware Events</h3>
            <button className="text-[#0d631b] text-xs font-bold hover:underline">View All Logs</button>
          </div>
          <div className="space-y-3">
            {[
              { icon: RefreshCw, color: 'text-blue-600', bg: 'bg-blue-100', title: 'Firmware Update', desc: 'Gateway GW-9900-M updated to v2.4.1', time: '2h ago' },
              { icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-100', title: 'Power Surge', desc: 'Main Pump House detected voltage spike', time: '5h ago' },
              { icon: WifiOff, color: 'text-red-600', bg: 'bg-red-100', title: 'Signal Loss', desc: 'Sensor Node SN-4409-X disconnected', time: '12h ago' },
            ].map((event, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-lg border border-[#bfcaba]/10 hover:shadow-md transition-shadow">
                <div className={`p-3 ${event.bg} rounded-lg`}>
                  <event.icon className={`w-5 h-5 ${event.color}`} />
                </div>
                <div className="flex-grow">
                  <h4 className="text-sm font-bold text-[#1a1c1c]">{event.title}</h4>
                  <p className="text-xs text-neutral-500">{event.desc}</p>
                </div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase">{event.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-neutral-900 text-white p-8 rounded-xl h-full flex flex-col shadow-xl border border-neutral-800">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#0d631b]/20 rounded-md">
              <Sliders className="w-5 h-5 text-[#88d982]" />
            </div>
            <div>
              <h3 className="text-xl font-headline font-semibold text-white">Hydraulic Settings</h3>
              <p className="text-[10px] text-neutral-400 uppercase tracking-widest">Pump Configuration</p>
            </div>
          </div>
          
          <div className="space-y-8 flex-grow">
            <div className="p-5 bg-neutral-800/50 rounded-lg border border-neutral-700">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">Network Health</h4>
              <div className="flex flex-col items-center py-6">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle className="text-neutral-700" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8" />
                    <circle className="text-[#88d982]" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="25.12" strokeLinecap="round" strokeWidth="8" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-headline font-bold text-white">92%</span>
                    <span className="text-[8px] text-neutral-400 uppercase">Stable</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-neutral-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Cpu className="w-4 h-4 text-neutral-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-tighter">Auto-Sync</span>
                </div>
                <div className="relative inline-flex h-4 w-8 items-center rounded-full bg-[#0d631b] cursor-pointer">
                  <span className="inline-block h-3 w-3 transform rounded-full bg-white transition translate-x-4"></span>
                </div>
              </div>

              <div className="flex justify-between items-center p-4 bg-neutral-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Router className="w-4 h-4 text-neutral-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-tighter">Mesh Network</span>
                </div>
                <div className="relative inline-flex h-4 w-8 items-center rounded-full bg-neutral-600 cursor-pointer">
                  <span className="inline-block h-3 w-3 transform rounded-full bg-white transition translate-x-1"></span>
                </div>
              </div>
            </div>

            <div className="p-5 bg-neutral-800/50 rounded-lg border border-neutral-700">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">System Uptime</h4>
              <div className="flex items-center gap-4">
                <div className="flex-grow h-1.5 bg-neutral-700 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0d631b] w-full"></div>
                </div>
                <span className="text-xs font-bold text-white">100%</span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-2 italic">Last restart: 14 days ago</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-neutral-800">
            <div className="flex items-center justify-between p-4 bg-[#0d631b]/10 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-[#88d982]" />
                <span className="text-xs font-bold text-white uppercase tracking-tighter">Hardware Verified</span>
              </div>
              <AlertOctagon className="w-4 h-4 text-neutral-500" />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
