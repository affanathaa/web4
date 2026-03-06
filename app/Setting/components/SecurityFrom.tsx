export const SecurityForm = () => (
  <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
    <h3 className="text-lg font-semibold mb-4 border-b pb-2">Security Settings</h3>
    <div className="space-y-4 max-w-md">
      <div>
        <label className="block text-sm font-medium text-gray-700">Current Password</label>
        <input type="password" name="old-password" title="old-password"  className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">New Password</label>
        <input type="password" name="new-password" title="new-password"  className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>
      <button className="bg-red-500 text-white px-5 py-2 rounded-md hover:bg-red-600 transition shadow-sm">
        Update Password
      </button>
    </div>
  </section>
);