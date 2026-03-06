"use client";

import { useState } from "react";
import { Sidebar } from "./components/sidebar";
import { ProfileForm } from "./components/ProfileFrom";
import { SecurityForm } from "./components/SecurityFrom";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-6 md:p-12 bg-white">
          {activeTab === "profile" && <ProfileForm />}
          {activeTab === "security" && <SecurityForm />}
          
          {activeTab === "notifications" && (
            <div className="text-center py-20">
              <p className="text-gray-400 italic">Notification settings coming soon...</p>
            </div>
          )}
        </main>
        
      </div>
    </div>
  );
}