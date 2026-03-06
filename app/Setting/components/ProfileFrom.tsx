export const ProfileForm = () => (
  <section className="animate-in fade-in duration-300">
    <h3 className="text-lg font-semibold mb-4 border-b pb-2">Profile Information</h3>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Full Name</label>
        <input type="text" className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Nama Anda" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Email Address</label>
        <input type="email" className="mt-1 w-full p-2 border rounded-md bg-gray-100" value="user@example.com" disabled />
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">Save Changes</button>
    </div>
  </section>
);