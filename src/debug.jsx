import { useEffect, useState } from 'react';
import * as webllm from '@mlc-ai/web-llm';

/**
 * Debug component to test web-llm initialization
 */
export default function DebugPage() {
  const [logs, setLogs] = useState([]);
  const [availableModels, setAvailableModels] = useState([]);
  const [testModel, setTestModel] = useState('TinyLlama-1.1B-Chat-v1.0-q4f16_1-MLC');

  const addLog = (message, type = 'info') => {
    console.log(`[${type.toUpperCase()}]`, message);
    setLogs(prev => [...prev, { message, type, time: new Date().toLocaleTimeString() }]);
  };

  useEffect(() => {
    // Check browser capabilities
    addLog('=== Browser Capabilities ===');
    addLog(`WebGPU available: ${'gpu' in navigator}`);
    addLog(`WebAssembly available: ${typeof WebAssembly !== 'undefined'}`);
    addLog(`SharedArrayBuffer available: ${typeof SharedArrayBuffer !== 'undefined'}`);
    addLog(`IndexedDB available: ${!!window.indexedDB}`);

    // Get available models
    try {
      const models = webllm.prebuiltAppConfig.model_list.map(m => m.model_id);
      setAvailableModels(models);
      addLog(`Found ${models.length} available models`);
      addLog('Available models: ' + models.slice(0, 5).join(', ') + '...');
    } catch (err) {
      addLog('Error getting model list: ' + err.message, 'error');
    }
  }, []);

  const testModelLoad = async () => {
    addLog('=== Starting Model Load Test ===');
    addLog(`Testing model: ${testModel}`);

    try {
      addLog('Creating MLCEngine...');

      const engine = await webllm.CreateMLCEngine(testModel, {
        initProgressCallback: (report) => {
          addLog(`Progress: ${JSON.stringify(report)}`, 'progress');

          if (report.progress !== undefined) {
            addLog(`Download progress: ${(report.progress * 100).toFixed(1)}%`, 'progress');
          }

          if (report.text) {
            addLog(`Status: ${report.text}`, 'progress');
          }
        },
        logLevel: 'DEBUG',
      });

      addLog('Model loaded successfully!', 'success');

      // Test a simple completion
      addLog('Testing completion...');
      const response = await engine.chat.completions.create({
        messages: [{ role: 'user', content: 'Say "Hello World"' }],
        max_tokens: 10,
      });

      addLog('Response: ' + response.choices[0].message.content, 'success');

    } catch (err) {
      addLog('ERROR: ' + err.message, 'error');
      addLog('Stack: ' + err.stack, 'error');
    }
  };

  const clearLogs = () => {
    setLogs([]);
  };

  const checkIndexedDB = async () => {
    addLog('=== Checking IndexedDB ===');

    try {
      const dbs = await window.indexedDB.databases();
      addLog(`Found ${dbs.length} IndexedDB databases`);
      dbs.forEach(db => {
        addLog(`  - ${db.name} (v${db.version})`);
      });
    } catch (err) {
      addLog('Error checking IndexedDB: ' + err.message, 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Web-LLM Debug Console</h1>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Controls</h2>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Select Model:</label>
            <select
              value={testModel}
              onChange={(e) => setTestModel(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              {availableModels.map(model => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <button
              onClick={testModelLoad}
              className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700"
            >
              Test Model Load
            </button>
            <button
              onClick={checkIndexedDB}
              className="bg-green-600 text-white px-6 py-2 rounded font-medium hover:bg-green-700"
            >
              Check IndexedDB
            </button>
            <button
              onClick={clearLogs}
              className="bg-gray-600 text-white px-6 py-2 rounded font-medium hover:bg-gray-700"
            >
              Clear Logs
            </button>
          </div>
        </div>

        {/* Logs */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Debug Logs ({logs.length})</h2>

          <div className="bg-black text-green-400 font-mono text-sm p-4 rounded h-96 overflow-y-auto">
            {logs.length === 0 && (
              <div className="text-gray-500">No logs yet. Click "Test Model Load" to start.</div>
            )}
            {logs.map((log, i) => (
              <div key={i} className={`mb-1 ${
                log.type === 'error' ? 'text-red-400' :
                log.type === 'success' ? 'text-green-400' :
                log.type === 'progress' ? 'text-yellow-400' :
                'text-blue-400'
              }`}>
                [{log.time}] {log.message}
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
          <p className="font-medium mb-2">What to look for:</p>
          <ul className="list-disc list-inside space-y-1 text-blue-900">
            <li>Check if WebGPU/SharedArrayBuffer are available</li>
            <li>Verify the model name is in the available models list</li>
            <li>Watch for download progress updates</li>
            <li>Check IndexedDB for cached models</li>
            <li>Look for any error messages in the stack trace</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
