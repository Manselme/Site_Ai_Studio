import React from 'react';
import { 
  LayoutDashboard, 
  Droplets, 
  History, 
  AlertTriangle, 
  Package, 
  User, 
  Settings, 
  HelpCircle,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'irrigation', label: 'Irrigation', icon: Droplets },
    { id: 'history', label: 'History', icon: History },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
    { id: 'material', label: 'Material', icon: Package },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <aside className="fixed left-0 h-full w-64 bg-neutral-100 border-r border-neutral-200 flex flex-col py-6 z-50">
      <div className="px-6 mb-8">
        <h1 className="font-headline font-bold text-green-900 text-xl tracking-tight">CeresAnalytics</h1>
        <p className="text-xs text-neutral-500 font-label mt-1 uppercase tracking-widest">System Active</p>
      </div>
      
      <nav className="flex-grow space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 mx-2 transition-all duration-200 ease-in-out text-left ${
              activeTab === item.id 
                ? 'bg-neutral-200 text-green-800 rounded-md' 
                : 'text-neutral-600 hover:bg-neutral-200/50'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'fill-current' : ''}`} />
            <span className="font-body font-medium text-sm antialiased">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="px-4 mt-auto space-y-1">
        <div className="p-4 bg-neutral-200 rounded-lg mb-4">
          <div className="flex items-center gap-3 mb-2">
            <img 
              alt="User Profile" 
              className="w-10 h-10 rounded-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOlOW08Qagmo6r8fC0gPutAgOA6saBzbR9mWKvccZo5gcI-0A6e_jYZlNFOl59O8mjpiMK3x_VfsLwBg_jNwR_WHD5LSvjUATbmF9s1O5rfGruIgh2Tqn58uuIvVwV941tnNUa40fuz4vkG44SHLWmm5EJSJqlm5mOFLldGLfJuhpukm7xXS88qWEZnUYI6Pp4pffCCPJTdvo3oBB9REhZOivr1CkWM_dIjIZAhSahCffdDi2VJoaJPppD_N8RPaqcFiNz9DWx9A"
            />
            <div>
              <p className="text-xs font-bold text-[#1a1c1c]">P. Agronomist</p>
              <p className="text-[10px] text-neutral-500 uppercase">Auto-Pump Secured</p>
            </div>
          </div>
          <button className="w-full py-2 bg-[#0d631b] text-white text-xs font-semibold rounded-md hover:opacity-90 transition-opacity">
            Manual Override
          </button>
        </div>
        
        <button className="w-full flex items-center gap-3 text-neutral-500 hover:text-neutral-900 px-4 py-2 transition-colors text-left">
          <Settings className="w-4 h-4" />
          <span className="font-body text-xs">Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 text-neutral-500 hover:text-neutral-900 px-4 py-2 transition-colors text-left">
          <HelpCircle className="w-4 h-4" />
          <span className="font-body text-xs">Support</span>
        </button>
        <button 
          onClick={() => setActiveTab('login')}
          className="w-full flex items-center gap-3 text-neutral-500 hover:text-neutral-900 px-4 py-2 transition-colors text-left"
        >
          <LogOut className="w-4 h-4" />
          <span className="font-body text-xs">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
