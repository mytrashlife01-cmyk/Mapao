import AdminLayout from '../components/Layout/AdminLayout'

const AdminSettingsPage = () => {
  return (
    <AdminLayout>
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Admin Settings</h2>
        <section className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800">
          <h3 className="text-lg font-medium">General Settings</h3>
          <p className="text-slate-500">Customize your admin panel behavior and site configuration here.</p>
        </section>
        <section className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800">
          <h3 className="text-lg font-medium">Security</h3>
          <p className="text-slate-500">Manage login policies, session timeouts, and password rules.</p>
        </section>
      </div>
    </AdminLayout>
  )
}

export default AdminSettingsPage
