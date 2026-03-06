import { HomeIcon, UserIcon, BellIcon, ShieldCheckIcon } from "lucide-react"; // Install lucide-react jika belum
import Link from "next/link";

export const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const menus = [
    { id: "profile", label: "Profile", icon: <UserIcon size={18} /> },
    { id: "notifications", label: "Notifications", icon: <BellIcon size={18} /> },
    { id: "security", label: "Security", icon: <ShieldCheckIcon size={18} /> },
  ];

  return (
    <aside className="w-full md:w-64 bg-gray-50 border-r border-gray-200 p-4 flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold mb-6 px-2 text-gray-800">Settings</h2>
        <nav className="space-y-1">
          {menus.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition ${
                activeTab === item.id 
                ? "bg-blue-600 text-white font-medium" 
                : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tombol Kembali ke Home */}
      <div className="mt-10 pt-4 border-t border-gray-200">
        <Link 
          href="/Dashboard" 
          className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition font-medium"
        >
          <HomeIcon size={18} />
          Back to Home
        </Link>
      </div>
    </aside>
  );
};