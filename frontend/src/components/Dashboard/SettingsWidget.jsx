const prompts = [
  'Write about your first memory of coding.',
  'What would you build if you had 24 hours and no limitations?',
  'Describe your favorite productivity hack.'
]

const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)]

const SettingsWidget = () => {
  const prompt = randomPrompt

  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Daily prompt</p>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Kickstart your next idea</h3>
        </div>
        <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-900 dark:text-rose-300">Inspire</span>
      </div>
      <p className="text-slate-600 dark:text-slate-300 leading-7">{prompt}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">Inspiration</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">Work</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">Personal</span>
      </div>
    </div>
  )
}

export default SettingsWidget
