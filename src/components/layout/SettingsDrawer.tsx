export default function SettingsDrawer() {
  return (
    <button
      type="button"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700"
      aria-label="Settings"
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.592c.55 0 1.02.398 1.11.94l.213 1.28a1.125 1.125 0 00.848.909l1.172.293c.535.134.87.667.767 1.208l-.245 1.301c-.064.338.038.687.271.935l.891.94c.38.401.38 1.03 0 1.43l-.891.94a1.125 1.125 0 00-.271.935l.245 1.301a1.125 1.125 0 01-.767 1.208l-1.172.293a1.125 1.125 0 00-.848.909l-.213 1.28c-.09.542-.56.94-1.11.94h-2.592c-.55 0-1.02-.398-1.11-.94l-.213-1.28a1.125 1.125 0 00-.848-.909l-1.172-.293a1.125 1.125 0 01-.767-1.208l.245-1.301a1.125 1.125 0 00-.271-.935l-.891-.94a1.125 1.125 0 010-1.43l.891-.94c.233-.248.335-.597.271-.935l-.245-1.301a1.125 1.125 0 01.767-1.208l1.172-.293a1.125 1.125 0 00.848-.909l.213-1.28z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15.75A3.75 3.75 0 1012 8.25a3.75 3.75 0 000 7.5z" />
      </svg>
    </button>
  );
}
