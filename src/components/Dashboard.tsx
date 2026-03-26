import React from 'react';
import { 
  CheckCircle, 
  ChevronRight, 
  CloudRain, 
  Thermometer, 
  Zap, 
  BatteryWarning, 
  AlertTriangle,
  Play,
  Info,
  Tractor
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="bg-neutral-900 text-white p-8 rounded-xl relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0d631b]/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-10">
              <div>
                <p className="text-[10px] font-bold text-[#88d982] uppercase tracking-[0.2em] mb-2">System Onboarding</p>
                <h3 className="text-3xl font-headline font-bold text-white tracking-tight">Welcome back, Agronomist.</h3>
                <p className="text-neutral-400 text-sm mt-2 max-w-md">Your autonomous irrigation network is currently operating at 94% efficiency across all sectors.</p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-4xl font-headline font-bold text-white">72%</span>
                <span className="text-[10px] font-bold text-neutral-500 uppercase">Setup Progress</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-neutral-800/50 rounded-lg border border-neutral-700 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0d631b]/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#88d982]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-500 uppercase">Sensors</p>
                  <p className="text-sm font-bold">42 Connected</p>
                </div>
              </div>
              <div className="p-4 bg-neutral-800/50 rounded-lg border border-neutral-700 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0d631b]/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#88d982]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-500 uppercase">Gateways</p>
                  <p className="text-sm font-bold">3 Active</p>
                </div>
              </div>
              <div className="p-4 bg-neutral-800/50 rounded-lg border border-neutral-700 flex items-center gap-4 group cursor-pointer hover:bg-neutral-700 transition-colors">
                <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center">
                  <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-500 uppercase">Next Step</p>
                  <p className="text-sm font-bold">Configure Alerts</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-[#bfcaba]/10 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-sm font-bold text-[#1a1c1c] uppercase tracking-wider">Top Stress Zones</h4>
              <Info className="w-4 h-4 text-neutral-300" />
            </div>
            <div className="space-y-4">
              {[
                { name: 'Zone B-North', val: 45, color: 'bg-[#ba1a1a]' },
                { name: 'Zone A-West', val: 32, color: 'bg-[#8e3e00]' },
                { name: 'Sector 4-C', val: 28, color: 'bg-[#00639a]' },
              ].map((zone, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#1a1c1c]">{zone.name}</span>
                    <span className="text-neutral-500">{zone.val} cb</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div className={`h-full ${zone.color}`} style={{ width: `${(zone.val / 60) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#bfcaba]/10 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-sm font-bold text-[#1a1c1c] uppercase tracking-wider">Weather & ET</h4>
              <span className="text-[10px] font-bold text-green-700 uppercase">Live Data</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-center">
                <CloudRain className="w-10 h-10 text-blue-500 mb-2" />
                <span className="text-2xl font-headline font-bold text-[#1a1c1c]">24°C</span>
                <span className="text-[10px] text-neutral-400 uppercase">Partly Cloudy</span>
              </div>
              <div className="h-12 w-px bg-neutral-100"></div>
              <div className="flex-grow space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-3 h-3 text-neutral-400" />
                    <span className="text-xs text-neutral-600">Humidity</span>
                  </div>
                  <span className="text-xs font-bold">62%</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Zap className="w-3 h-3 text-neutral-400" />
                    <span className="text-xs text-neutral-600">ET (24h)</span>
                  </div>
                  <span className="text-xs font-bold">4.2 mm</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl border border-[#bfcaba]/10 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Recent Alerts Log</h3>
            <button className="text-[#0d631b] text-xs font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {[
              { time: '14:22', entity: 'Zone B-North', msg: 'Low Pressure - Auto Stop', status: 'Critical', color: 'bg-[#ffdad6] text-[#93000a]' },
              { time: '13:45', entity: 'Main Pump', msg: 'System Offline - Connectivity', status: 'Warning', color: 'bg-[#ffdbca] text-[#773300]' },
              { time: '12:10', entity: 'Zone A-West', msg: 'High Pressure - Flow Restricted', status: 'Resolved', color: 'bg-[#a3f69c] text-[#005312]' },
            ].map((alert, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-neutral-50 rounded-lg border border-neutral-100 hover:bg-neutral-100 transition-colors">
                <span className="text-xs font-mono text-neutral-400">{alert.time}</span>
                <div className="flex-grow">
                  <h4 className="text-sm font-bold text-[#1a1c1c]">{alert.entity}</h4>
                  <p className="text-xs text-neutral-500">{alert.msg}</p>
                </div>
                <span className={`px-2 py-0.5 ${alert.color} text-[10px] font-bold rounded-full uppercase`}>{alert.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-[#f3f3f3] p-8 rounded-xl h-full border border-[#bfcaba]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#0d631b]/10 rounded-md">
              <Play className="w-5 h-5 text-[#0d631b]" />
            </div>
            <div>
              <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Live Activity</h3>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Pump Status</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="p-6 bg-white rounded-xl border border-[#bfcaba]/20 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#0d631b] animate-pulse"></div>
                  <span className="text-xs font-bold text-[#1a1c1c] uppercase">Pump House 01</span>
                </div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Active</span>
              </div>
              <div className="flex items-end gap-2 mb-4">
                <span className="text-3xl font-headline font-bold text-[#1a1c1c]">42.5</span>
                <span className="text-sm font-medium text-neutral-400 mb-1">m³/h</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0d631b] w-3/4"></div>
              </div>
            </div>

            <div className="p-6 bg-white rounded-xl border border-[#bfcaba]/20 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <BatteryWarning className="w-5 h-5 text-[#ba1a1a]" />
                <h4 className="text-sm font-bold text-[#1a1c1c] uppercase tracking-wider">Maintenance Required</h4>
              </div>
              <p className="text-xs text-neutral-500 mb-4">3 sensor nodes in <span className="font-bold text-[#1a1c1c]">Zone B</span> are below 10% battery threshold.</p>
              <button className="w-full py-2 bg-[#ba1a1a] text-white text-xs font-bold rounded-lg hover:opacity-90 transition-opacity">
                Generate Work Order
              </button>
            </div>

            <div className="p-6 bg-neutral-900 text-white rounded-xl shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <Tractor className="w-5 h-5 text-[#88d982]" />
                <h4 className="text-sm font-bold uppercase tracking-wider">Field Operations</h4>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400">Next Treatment</span>
                  <span className="text-white font-bold">Tomorrow, 06:00</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400">Soil Moisture</span>
                  <span className="text-[#88d982] font-bold">Optimal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
