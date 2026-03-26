import React from 'react';
import { 
  Droplets, 
  Play, 
  Square, 
  Clock, 
  Waves, 
  ChevronRight,
  Map as MapIcon,
  Info,
  Sliders,
  CheckCircle
} from 'lucide-react';

export const Irrigation: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="bg-white p-8 rounded-xl border border-[#bfcaba]/10 shadow-sm relative overflow-hidden min-h-[500px] flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-[10px] font-bold text-[#707a6c] uppercase tracking-[0.1em] mb-1">Live Map View</p>
              <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Zone Management</h3>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#1a1c1c] border border-[#bfcaba]/20 text-xs font-semibold rounded-md shadow-sm hover:bg-neutral-50 transition-colors">
                <MapIcon className="w-4 h-4" />
                Satellite
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0d631b] text-white text-xs font-semibold rounded-md shadow-sm hover:opacity-90 transition-opacity">
                <Sliders className="w-4 h-4" />
                Edit Layout
              </button>
            </div>
          </div>

          <div className="flex-grow relative bg-neutral-100 rounded-xl overflow-hidden border border-neutral-200 technical-grid">
            <div className="absolute inset-0 flex items-center justify-center p-10">
              <div className="grid grid-cols-3 grid-rows-2 gap-4 w-full h-full">
                <div className="relative group cursor-pointer bg-green-800/40 border-2 border-green-800 rounded-lg flex flex-col items-center justify-center transition-all hover:bg-green-800/50">
                  <span className="text-xs font-bold text-green-900">Zone A-1</span>
                  <span className="text-[10px] text-green-800 font-medium">Active • 42m³</span>
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                </div>
                <div className="relative group cursor-pointer bg-green-800/20 border-2 border-green-800/40 rounded-lg flex flex-col items-center justify-center transition-all hover:bg-green-800/30">
                  <span className="text-xs font-bold text-green-900">Zone A-2</span>
                  <span className="text-[10px] text-green-800 font-medium">Scheduled • 18:00</span>
                </div>
                <div className="relative group cursor-pointer bg-red-100 border-2 border-red-300 rounded-lg flex flex-col items-center justify-center transition-all hover:bg-red-200">
                  <span className="text-xs font-bold text-red-900">Zone B-North</span>
                  <span className="text-[10px] text-red-800 font-medium">Stress • 45cb</span>
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500"></div>
                </div>
                <div className="relative group cursor-pointer bg-green-800/60 border-2 border-green-800 rounded-lg flex flex-col items-center justify-center transition-all hover:bg-green-800/70">
                  <span className="text-xs font-bold text-white">Zone B-South</span>
                  <span className="text-[10px] text-green-100 font-medium">Active • 12m³</span>
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                </div>
                <div className="relative group cursor-pointer bg-neutral-200 border-2 border-neutral-300 rounded-lg flex flex-col items-center justify-center transition-all hover:bg-neutral-300">
                  <span className="text-xs font-bold text-neutral-500">Zone C-1</span>
                  <span className="text-[10px] text-neutral-400 font-medium">Idle</span>
                </div>
                <div className="relative group cursor-pointer bg-neutral-200 border-2 border-neutral-300 rounded-lg flex flex-col items-center justify-center transition-all hover:bg-neutral-300">
                  <span className="text-xs font-bold text-neutral-500">Zone C-2</span>
                  <span className="text-[10px] text-neutral-400 font-medium">Idle</span>
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-white/90 backdrop-blur-sm p-4 rounded-lg border border-neutral-200 shadow-lg">
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-[10px] font-bold text-neutral-600 uppercase">Irrigating</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-[10px] font-bold text-neutral-600 uppercase">Water Stress</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-neutral-300"></div>
                  <span className="text-[10px] font-bold text-neutral-600 uppercase">Idle</span>
                </div>
              </div>
              <div className="text-[10px] font-bold text-neutral-400 uppercase">Last Sync: 2 mins ago</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl border border-[#bfcaba]/10 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Irrigation Queue</h3>
            <button className="text-[#0d631b] text-xs font-bold hover:underline">Clear Queue</button>
          </div>
          <div className="space-y-3">
            {[
              { zone: 'Zone A-2', duration: '2h 30m', volume: '45m³', start: '18:00', status: 'Next' },
              { zone: 'Zone C-1', duration: '1h 45m', volume: '32m³', start: '20:45', status: 'Scheduled' },
              { zone: 'Zone C-2', duration: '2h 00m', volume: '38m³', start: '22:30', status: 'Scheduled' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-neutral-50 rounded-lg border border-neutral-100">
                <div className="w-10 h-10 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-xs font-bold text-[#1a1c1c]">
                  {i + 1}
                </div>
                <div className="flex-grow grid grid-cols-4 gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase">Zone</p>
                    <p className="text-sm font-bold text-[#1a1c1c]">{item.zone}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase">Duration</p>
                    <p className="text-sm text-neutral-600">{item.duration}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase">Est. Volume</p>
                    <p className="text-sm text-neutral-600">{item.volume}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase">Start Time</p>
                    <p className="text-sm font-bold text-[#0d631b]">{item.start}</p>
                  </div>
                </div>
                <button className="p-2 text-neutral-400 hover:text-red-600 transition-colors">
                  <Square className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-neutral-900 text-white p-8 rounded-xl h-full flex flex-col shadow-xl border border-neutral-800">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#0d631b]/20 rounded-md">
              <Droplets className="w-5 h-5 text-[#88d982]" />
            </div>
            <div>
              <h3 className="text-xl font-headline font-semibold text-white">Quick Controls</h3>
              <p className="text-[10px] text-neutral-400 uppercase tracking-widest">Manual Override</p>
            </div>
          </div>
          
          <div className="space-y-8 flex-grow">
            <div className="p-6 bg-neutral-800 rounded-xl border border-neutral-700">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider">Active: Zone A-1</h4>
                <div className="px-2 py-1 bg-green-900/40 text-[#88d982] text-[10px] font-bold rounded border border-green-700/50">RUNNING</div>
              </div>
              
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[10px] text-neutral-400 uppercase">Elapsed Time</p>
                    <p className="text-2xl font-headline font-bold">01:42:05</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-[10px] text-neutral-400 uppercase">Remaining</p>
                    <p className="text-sm font-bold text-[#88d982]">00:47:55</p>
                  </div>
                </div>
                
                <div className="w-full h-2 bg-neutral-700 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0d631b] w-2/3"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 py-3 bg-neutral-700 text-white text-xs font-bold rounded-lg hover:bg-neutral-600 transition-colors">
                    <Square className="w-4 h-4" />
                    Stop
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 bg-[#0d631b] text-white text-xs font-bold rounded-lg hover:opacity-90 transition-opacity">
                    <Play className="w-4 h-4" />
                    Pause
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Sensor Feedback</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-neutral-800 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Waves className="w-4 h-4 text-blue-400" />
                    <span className="text-[10px] text-neutral-400 uppercase">Pressure</span>
                  </div>
                  <p className="text-lg font-bold">2.4 BAR</p>
                </div>
                <div className="p-4 bg-neutral-800 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-orange-400" />
                    <span className="text-[10px] text-neutral-400 uppercase">Flow Rate</span>
                  </div>
                  <p className="text-lg font-bold">42.5 m³/h</p>
                </div>
              </div>
            </div>

            <div className="p-5 bg-neutral-800/50 rounded-lg border border-neutral-700">
              <div className="flex items-center gap-3 mb-4">
                <Info className="w-4 h-4 text-neutral-400" />
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Next Action</h4>
              </div>
              <p className="text-xs text-white font-medium">Auto-switch to <span className="text-[#88d982]">Zone A-2</span> in 48 minutes.</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-neutral-800">
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 border border-white/10 text-xs font-bold text-white rounded-lg hover:bg-white/20 transition-colors">
              <CheckCircle className="w-4 h-4" />
              Confirm Schedule
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
