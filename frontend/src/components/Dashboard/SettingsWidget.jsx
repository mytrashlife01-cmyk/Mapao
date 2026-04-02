const prompts = [
  'Write about your first memory of coding.',
  'What would you build if you had 24 hours and no limitations?',
  'Describe your favorite productivity hack.'
]

const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)]

const SettingsWidget = () => {
  const prompt = randomPrompt

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <h3 className="text-lg font-semibold mb-3">Daily writing prompt</h3>
      <p className="text-slate-600 dark:text-slate-300 mb-4">{prompt}</p>
      <h4 className="text-base font-semibold mb-2">Collections</h4>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-700 dark:text-slate-300">Inspiration</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-700 dark:text-slate-300">Work</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-700 dark:text-slate-300">Personal</span>
      </div>
    </div>
  )
}

export default SettingsWidget
