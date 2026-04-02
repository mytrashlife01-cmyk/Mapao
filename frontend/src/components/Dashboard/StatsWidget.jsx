const StatsWidget = ({ title, value, icon: Icon, loading }) => {
  if (loading) {
    return (
      <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
        <div className="animate-pulse">
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 mb-2"></div>
          <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-slate-500">{title}</h3>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className="text-indigo-600 dark:text-indigo-300">
          <Icon size={24} />
        </div>
      </div>
    </div>
  )
}

export default StatsWidget
