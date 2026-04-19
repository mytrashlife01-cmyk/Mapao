const iconStyles = {
  blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300',
  green: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300',
  purple: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300',
  red: 'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-300'
}

const StatsWidget = ({ title, value, icon: Icon, color = 'blue', loading }) => {
  if (loading) {
    return (
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="animate-pulse">
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 mb-2"></div>
          <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{title}</h3>
          <p className="mt-3 text-3xl font-black text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${iconStyles[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  )
}

export default StatsWidget
