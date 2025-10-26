/**
 * Component to render structured emergency responses with rich UI
 */
export default function StructuredResponse({ data }) {
  const { summary, immediateActions, whatToDo, whatNotToDo, guidance, callEmergency } = data;

  return (
    <div className="space-y-3">
      {/* Emergency Call Alert */}
      {callEmergency && (
        <div className="bg-accent-red/20 border border-accent-red/40 rounded-lg p-4 flex items-start gap-3">
          <svg className="w-6 h-6 text-accent-red flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p className="font-bold text-accent-red text-base">CALL 911 IMMEDIATELY</p>
            <p className="text-slate-300 text-sm mt-1">This is a life-threatening emergency requiring professional help.</p>
          </div>
        </div>
      )}

      {/* Summary */}
      {summary && (
        <div className="bg-primary-500/10 border-l-4 border-primary-500 p-4 rounded">
          <p className="text-slate-200 font-medium text-sm">{summary}</p>
        </div>
      )}

      {/* Immediate Actions */}
      {immediateActions && immediateActions.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <h3 className="font-semibold text-slate-100 mb-3 flex items-center gap-2 text-sm">
            <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Immediate Actions
          </h3>
          <ul className="space-y-2">
            {immediateActions.map((action, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="text-amber-400 font-semibold mt-0.5 flex-shrink-0">{i + 1}.</span>
                <span className="text-slate-300">{action}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* What To Do */}
      {whatToDo && whatToDo.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <h3 className="font-semibold text-slate-100 mb-3 flex items-center gap-2 text-sm">
            <svg className="w-4 h-4 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            What To Do
          </h3>
          <ul className="space-y-2">
            {whatToDo.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="text-accent-green flex-shrink-0 mt-1">•</span>
                <span className="text-slate-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* What NOT To Do */}
      {whatNotToDo && whatNotToDo.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <h3 className="font-semibold text-slate-100 mb-3 flex items-center gap-2 text-sm">
            <svg className="w-4 h-4 text-accent-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            What NOT To Do
          </h3>
          <ul className="space-y-2">
            {whatNotToDo.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="text-accent-red flex-shrink-0 mt-1">•</span>
                <span className="text-slate-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Guidance */}
      {guidance && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <h3 className="font-semibold text-slate-100 mb-2 flex items-center gap-2 text-sm">
            <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Additional Guidance
          </h3>
          <p className="text-slate-300 whitespace-pre-wrap text-sm leading-relaxed">{guidance}</p>
        </div>
      )}
    </div>
  );
}
