import React from 'react';
import { 
  CloudRain, 
  Thermometer, 
  Wallet, 
  TrendingUp, 
  Download, 
  Filter, 
  ChevronRight,
  Clock,
  BarChart3,
  Map as MapIcon
} from 'lucide-react';

export const History: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="bg-white p-8 rounded-xl border border-[#bfcaba]/10 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-[10px] font-bold text-[#707a6c] uppercase tracking-[0.1em] mb-1">Analytics Hub</p>
              <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Irrigation Performance</h3>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#1a1c1c] border border-[#bfcaba]/20 text-xs font-semibold rounded-md shadow-sm hover:bg-neutral-50 transition-colors">
                <Filter className="w-4 h-4" />
                Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0d631b] text-white text-xs font-semibold rounded-md shadow-sm hover:opacity-90 transition-opacity">
                <Download className="w-4 h-4" />
                Export Data
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {[
              { label: 'Cumulative Irrigation', value: '1,240', unit: 'm³', icon: CloudRain, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Total Rain', value: '45', unit: 'mm', icon: CloudRain, color: 'text-cyan-600', bg: 'bg-cyan-50' },
              { label: 'Avg Tension', value: '32', unit: 'cb', icon: Thermometer, color: 'text-orange-600', bg: 'bg-orange-50' },
              { label: 'Water Balance', value: '+12', unit: '%', icon: Wallet, color: 'text-green-600', bg: 'bg-green-50' },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-lg border border-neutral-100 hover:border-neutral-200 transition-all">
                <div className={`w-8 h-8 ${stat.bg} rounded-md flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-tight mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-headline font-bold text-[#1a1c1c]">{stat.value}</span>
                  <span className="text-[10px] font-medium text-neutral-400">{stat.unit}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-100">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-sm font-bold text-[#1a1c1c] uppercase tracking-wider">7-Day Trend Analysis</h4>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#0d631b]"></div>
                  <span className="text-[10px] font-bold text-neutral-500 uppercase">Irrigation</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                  <span className="text-[10px] font-bold text-neutral-500 uppercase">Rain</span>
                </div>
              </div>
            </div>
            
            <div className="h-64 flex items-end justify-between gap-2 px-2">
              {[65, 40, 85, 30, 95, 55, 75].map((h, i) => (
                <div key={i} className="flex-grow flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col-reverse gap-0.5 h-full">
                    <div className="w-full bg-[#0d631b] rounded-t-sm" style={{ height: `${h}%` }}></div>
                    {i % 3 === 0 && <div className="w-full bg-blue-400 rounded-t-sm" style={{ height: '20%' }}></div>}
                  </div>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">Day {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl border border-[#bfcaba]/10 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Recent Activity Log</h3>
            <button className="text-[#0d631b] text-xs font-bold hover:underline">View Full History</button>
          </div>
          <div className="space-y-4">
            {[
              { type: 'Irrigation', title: 'Zone A-1 Completed', desc: '45m³ delivered over 2.5 hours', time: '1h ago', icon: CloudRain, color: 'text-blue-600', bg: 'bg-blue-50' },
              { type: 'Maintenance', title: 'Pump Filter Cleaned', desc: 'Routine maintenance performed by system', time: '4h ago', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
              { type: 'Alert', title: 'Pressure Spike Resolved', desc: 'Automatic valve adjustment successful', time: 'Yesterday', icon: BarChart3, color: 'text-green-600', bg: 'bg-green-50' },
            ].map((log, i) => (
              <div key={i} className="flex items-center gap-4 p-4 border border-neutral-50 rounded-lg hover:bg-neutral-50 transition-colors">
                <div className={`p-3 ${log.bg} rounded-lg`}>
                  <log.icon className={`w-5 h-5 ${log.color}`} />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{log.type}</span>
                    <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
                    <span className="text-[10px] font-bold text-neutral-400 uppercase">{log.time}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1a1c1c]">{log.title}</h4>
                  <p className="text-xs text-neutral-500">{log.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-[#f3f3f3] p-8 rounded-xl h-full flex flex-col border border-[#bfcaba]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#0d631b]/10 rounded-md">
              <MapIcon className="w-5 h-5 text-[#0d631b]" />
            </div>
            <div>
              <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Zone Map</h3>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Spatial Distribution</p>
            </div>
          </div>
          
          <div className="flex-grow relative bg-neutral-200 rounded-lg overflow-hidden min-h-[300px] border border-neutral-300">
            <div className="absolute inset-0 technical-grid opacity-30"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-2 w-4/5 h-4/5">
                <div className="bg-green-800/40 border-2 border-green-800 rounded flex items-center justify-center text-[10px] font-bold text-green-900">A-1</div>
                <div className="bg-green-800/20 border-2 border-green-800 rounded flex items-center justify-center text-[10px] font-bold text-green-900">A-2</div>
                <div className="bg-green-800/60 border-2 border-green-800 rounded flex items-center justify-center text-[10px] font-bold text-green-900">B-1</div>
                <div className="bg-neutral-300 border-2 border-neutral-400 rounded flex items-center justify-center text-[10px] font-bold text-neutral-500">B-2</div>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Efficiency Metrics</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-neutral-600">Water Usage Efficiency</span>
                <span className="text-xs font-bold text-green-700">94%</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-700 w-[94%]"></div>
              </div>
              
              <div className="flex justify-between items-center pt-2">
                <span className="text-xs text-neutral-600">Energy Consumption</span>
                <span className="text-xs font-bold text-orange-600">82%</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                <div className="h-full bg-orange-600 w-[82%]"></div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#bfcaba]/20">
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-[#bfcaba]/20 text-xs font-bold text-[#1a1c1c] rounded-lg hover:bg-neutral-50 transition-colors">
              <TrendingUp className="w-4 h-4" />
              Comparative Report
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
