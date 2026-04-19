import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import AdminLayout from '../components/Layout/AdminLayout'
import { useTheme } from '../context/ThemeContext'

const defaultSettings = {
  siteName: 'MAPAO Admin',
  siteDescription: 'Configure how your community works and stays secure.',
  allowRegistrations: true,
  defaultPostPrivacy: 'public',
  sessionTimeout: 30,
  requireStrongPassword: true,
  requireTwoFactor: false
}

const AdminSettingsPage = () => {
  const { theme, setThemeMode } = useTheme()
  const [settings, setSettings] = useState(defaultSettings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const savedSettings = localStorage.getItem('adminSettings')
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings))
      } catch (error) {
        console.error('Invalid saved admin settings', error)
      }
    }
  }, [])

  const handleChange = (field, value) => {
    setSettings((current) => ({ ...current, [field]: value }))
    setSaved(false)
  }

  const saveSettings = () => {
    localStorage.setItem('adminSettings', JSON.stringify(settings))
    setSaved(true)
    toast.success('Admin settings saved')
  }

  const resetSettings = () => {
    setSettings(defaultSettings)
    localStorage.removeItem('adminSettings')
    setSaved(false)
    toast.success('Admin settings reset')
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 shadow-xl text-white">
          <h2 className="text-3xl font-bold mb-2">Admin Settings</h2>
          <p className="text-slate-300">Use this panel to control core site behavior, security, and the visible admin experience.</p>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <div className="rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">General Settings</h3>
                  <p className="text-slate-500 dark:text-slate-400">Customize site defaults and registration behavior.</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-green-100 text-green-700 px-3 py-1 text-xs font-semibold dark:bg-green-900/40 dark:text-green-200">
                  {theme === 'dark' ? 'Dark mode' : 'Light mode'}
                </span>
              </div>

              <label className="block mb-4 text-slate-700 dark:text-slate-200">
                <span className="block text-sm font-medium mb-2">Site name</span>
                <input
                  value={settings.siteName}
                  onChange={(e) => handleChange('siteName', e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </label>

              <label className="block mb-4 text-slate-700 dark:text-slate-200">
                <span className="block text-sm font-medium mb-2">Site description</span>
                <textarea
                  value={settings.siteDescription}
                  onChange={(e) => handleChange('siteDescription', e.target.value)}
                  rows={3}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                  <input
                    type="checkbox"
                    checked={settings.allowRegistrations}
                    onChange={(e) => handleChange('allowRegistrations', e.target.checked)}
                    className="h-5 w-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                  />
                  <span>Allow new registrations</span>
                </label>

                <label className="block text-slate-700 dark:text-slate-200">
                  <span className="text-sm font-medium mb-2 block">Default post visibility</span>
                  <select
                    value={settings.defaultPostPrivacy}
                    onChange={(e) => handleChange('defaultPostPrivacy', e.target.value)}
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="public">Public</option>
                    <option value="friends">Friends</option>
                    <option value="private">Private</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Security</h3>
                <p className="text-slate-500 dark:text-slate-400">Strengthen login and session rules for your team.</p>
              </div>

              <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <span>Force strong passwords</span>
                <input
                  type="checkbox"
                  checked={settings.requireStrongPassword}
                  onChange={(e) => handleChange('requireStrongPassword', e.target.checked)}
                  className="h-5 w-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                />
              </label>

              <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <span>Require two-factor auth</span>
                <input
                  type="checkbox"
                  checked={settings.requireTwoFactor}
                  onChange={(e) => handleChange('requireTwoFactor', e.target.checked)}
                  className="h-5 w-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                />
              </label>

              <label className="block mt-4 text-slate-700 dark:text-slate-200">
                <span className="block text-sm font-medium mb-2">Session timeout (minutes)</span>
                <input
                  type="number"
                  min={5}
                  max={180}
                  value={settings.sessionTimeout}
                  onChange={(e) => handleChange('sessionTimeout', Number(e.target.value))}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </label>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Theme Controls</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-4">Set the preferred admin interface theme.</p>
              <div className="flex gap-3">
                {['light', 'dark'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setThemeMode(mode)}
                    className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold transition ${theme === mode ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'}`}
                  >
                    {mode === 'light' ? 'Light' : 'Dark'}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Status</h3>
              <div className="space-y-3 text-sm">
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <p className="text-slate-600 dark:text-slate-300">Current theme</p>
                  <p className="font-semibold text-slate-900 dark:text-white">{theme.charAt(0).toUpperCase() + theme.slice(1)}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <p className="text-slate-600 dark:text-slate-300">Saved settings</p>
                  <p className={`font-semibold ${saved ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                    {saved ? 'All changes saved' : 'Unsaved changes'}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={resetSettings}
            className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Reset
          </button>
          <button
            onClick={saveSettings}
            className="rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
          >
            Save settings
          </button>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminSettingsPage
