/**
 * Component to render structured emergency responses with rich UI
 */
export default function StructuredResponse({ data }) {
  const { summary, immediateActions, whatToDo, whatNotToDo, guidance, callEmergency } = data;

  return (
    <div className="space-y-4">
      {/* Emergency Call Alert */}
      {callEmergency && (
        <div className="bg-red-100 border-2 border-red-500 rounded-lg p-4 flex items-start gap-3">
          <span className="text-3xl">🚨</span>
          <div>
            <p className="font-bold text-red-900 text-lg">CALL 911 IMMEDIATELY</p>
            <p className="text-red-800 text-sm">This is a life-threatening emergency requiring professional help.</p>
          </div>
        </div>
      )}

      {/* Summary */}
      {summary && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
          <p className="text-blue-900 font-medium">{summary}</p>
        </div>
      )}

      {/* Immediate Actions */}
      {immediateActions && immediateActions.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <h3 className="font-bold text-orange-900 mb-3 flex items-center gap-2">
            <span className="text-xl">⚡</span>
            Immediate Actions
          </h3>
          <ul className="space-y-2">
            {immediateActions.map((action, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-orange-600 font-bold mt-0.5">{i + 1}.</span>
                <span className="text-orange-900">{action}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* What To Do */}
      {whatToDo && whatToDo.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
            <span className="text-xl">✅</span>
            What To Do
          </h3>
          <ul className="space-y-2">
            {whatToDo.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-green-600">•</span>
                <span className="text-green-900">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* What NOT To Do */}
      {whatNotToDo && whatNotToDo.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
            <span className="text-xl">❌</span>
            What NOT To Do
          </h3>
          <ul className="space-y-2">
            {whatNotToDo.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-red-600">•</span>
                <span className="text-red-900">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Guidance */}
      {guidance && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
            <span className="text-xl">💡</span>
            Additional Guidance
          </h3>
          <p className="text-gray-700 whitespace-pre-wrap">{guidance}</p>
        </div>
      )}
    </div>
  );
}
