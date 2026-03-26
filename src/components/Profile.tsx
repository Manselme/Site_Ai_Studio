import React from 'react';
import { 
  User, 
  ShieldCheck, 
  BellRing, 
  Settings, 
  ImagePlus, 
  AtSign, 
  Lock, 
  ChevronRight,
  Save,
  Undo
} from 'lucide-react';

export const Profile: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="bg-white p-8 rounded-xl border border-[#bfcaba]/10 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-10">
            <div>
              <p className="text-[10px] font-bold text-[#707a6c] uppercase tracking-[0.1em] mb-1">User Settings</p>
              <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Profile Configuration</h3>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#1a1c1c] border border-[#bfcaba]/20 text-xs font-semibold rounded-md shadow-sm hover:bg-neutral-50 transition-colors">
                <Undo className="w-4 h-4" />
                Reset
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0d631b] text-white text-xs font-semibold rounded-md shadow-sm hover:opacity-90 transition-opacity">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex flex-col items-center gap-4">
              <div className="relative group">
                <img 
                  alt="Profile Large" 
                  className="w-32 h-32 rounded-full object-cover border-4 border-neutral-50 shadow-lg" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOlOW08Qagmo6r8fC0gPutAgOA6saBzbR9mWKvccZo5gcI-0A6e_jYZlNFOl59O8mjpiMK3x_VfsLwBg_jNwR_WHD5LSvjUATbmF9s1O5rfGruIgh2Tqn58uuIvVwV941tnNUa40fuz4vkG44SHLWmm5EJSJqlm5mOFLldGLfJuhpukm7xXS88qWEZnUYI6Pp4pffCCPJTdvo3oBB9REhZOivr1CkWM_dIjIZAhSahCffdDi2VJoaJPppD_N8RPaqcFiNz9DWx9A"
                />
                <button className="absolute bottom-0 right-0 p-2 bg-[#0d631b] text-white rounded-full shadow-md hover:scale-110 transition-transform">
                  <ImagePlus className="w-4 h-4" />
                </button>
              </div>
              <div className="text-center">
                <h4 className="text-lg font-headline font-bold text-[#1a1c1c]">P. Agronomist</h4>
                <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest">Senior Admin</p>
              </div>
            </div>

            <div className="flex-grow space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                    <input className="w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-100 rounded-lg text-sm focus:ring-1 focus:ring-[#0d631b] transition-all" defaultValue="Pierre Agronomist" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                    <input className="w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-100 rounded-lg text-sm focus:ring-1 focus:ring-[#0d631b] transition-all" defaultValue="p.agronomist@ceres.farm" type="email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Department</label>
                  <select className="w-full px-4 py-3 bg-neutral-50 border border-neutral-100 rounded-lg text-sm focus:ring-1 focus:ring-[#0d631b] transition-all appearance-none">
                    <option>Precision Agronomy</option>
                    <option>Field Operations</option>
                    <option>Hydraulic Engineering</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Timezone</label>
                  <select className="w-full px-4 py-3 bg-neutral-50 border border-neutral-100 rounded-lg text-sm focus:ring-1 focus:ring-[#0d631b] transition-all appearance-none">
                    <option>Europe/Paris (GMT+1)</option>
                    <option>America/New_York (GMT-5)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl border border-[#bfcaba]/10 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Security & Access</h3>
            <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded border border-green-100 uppercase">2FA Enabled</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg border border-neutral-100 hover:border-neutral-200 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white rounded-md shadow-sm">
                  <Lock className="w-5 h-5 text-neutral-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1a1c1c]">Change Password</h4>
                  <p className="text-xs text-neutral-500">Last updated 3 months ago</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-[#1a1c1c] transition-colors" />
            </div>

            <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg border border-neutral-100 hover:border-neutral-200 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white rounded-md shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-neutral-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1a1c1c]">API Access Tokens</h4>
                  <p className="text-xs text-neutral-500">Manage external integration keys</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-[#1a1c1c] transition-colors" />
            </div>
          </div>
        </div>
      </section>

      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-[#f3f3f3] p-8 rounded-xl h-full border border-[#bfcaba]/10 flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#0d631b]/10 rounded-md">
              <BellRing className="w-5 h-5 text-[#0d631b]" />
            </div>
            <div>
              <h3 className="text-xl font-headline font-semibold text-[#1a1c1c]">Notifications</h3>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Alert Preferences</p>
            </div>
          </div>
          
          <div className="space-y-6 flex-grow">
            {[
              { label: 'Critical Alerts', desc: 'Pump failure, low pressure', active: true },
              { label: 'System Updates', desc: 'New firmware, maintenance', active: true },
              { label: 'Weekly Reports', desc: 'Efficiency and usage summary', active: false },
              { label: 'Field Activity', desc: 'Irrigation start/stop events', active: true },
            ].map((pref, i) => (
              <div key={i} className="flex justify-between items-start">
                <div className="max-w-[70%]">
                  <h4 className="text-sm font-bold text-[#1a1c1c]">{pref.label}</h4>
                  <p className="text-[10px] text-neutral-500 mt-1">{pref.desc}</p>
                </div>
                <div className={`relative inline-flex h-4 w-8 items-center rounded-full cursor-pointer transition-colors ${pref.active ? 'bg-[#0d631b]' : 'bg-neutral-300'}`}>
                  <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition ${pref.active ? 'translate-x-4' : 'translate-x-1'}`}></span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-[#bfcaba]/20">
            <div className="p-4 bg-white rounded-lg border border-[#bfcaba]/10">
              <div className="flex items-center gap-3 mb-3">
                <Settings className="w-4 h-4 text-neutral-400" />
                <span className="text-xs font-bold text-[#1a1c1c] uppercase tracking-tighter">App Preferences</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-neutral-500">Dark Mode</span>
                <span className="text-[10px] font-bold text-neutral-400 uppercase">Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
