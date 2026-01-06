import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Copy, Check, Settings, Code, Monitor, Database, BarChart3, RotateCcw } from 'lucide-react';

const InteractiveElements = ({ project }) => {
  const [activeTab, setActiveTab] = useState('code-editor');
  const [code, setCode] = useState('// Your code here\nfunction helloWorld() {\n  console.log("Hello, World!");\n}');
  const [copied, setCopied] = useState(false);
  const [executionResult, setExecutionResult] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [apiEndpoint, setApiEndpoint] = useState('/api/users');
  const [apiMethod, setApiMethod] = useState('GET');
  const [apiResponse, setApiResponse] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);

  // Sample code snippets for different technologies
  const codeSnippets = {
    javascript: {
      title: 'JavaScript Function',
      code: `// Calculate Fibonacci sequence
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // 55`
    },
    react: {
      title: 'React Component',
      code: `import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};

export default Counter;`
    },
    python: {
      title: 'Python Script',
      code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
sorted_numbers = bubble_sort(numbers)
print(sorted_numbers)`
    }
  };

  // Sample API endpoints
  const apiEndpoints = [
    { method: 'GET', endpoint: '/api/users', description: 'Get all users' },
    { method: 'POST', endpoint: '/api/users', description: 'Create new user' },
    { method: 'GET', endpoint: '/api/projects', description: 'Get all projects' },
    { method: 'POST', endpoint: '/api/contact', description: 'Send contact form' }
  ];

  // Sample data for visualization
  const sampleData = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 200 },
    { name: 'Apr', value: 278 },
    { name: 'May', value: 189 },
    { name: 'Jun', value: 239 }
  ];

  const handleRunCode = async () => {
    setIsRunning(true);
    setExecutionResult('Running code...');
    
    // Simulate code execution
    setTimeout(() => {
      try {
        // This is a simplified simulation - in a real app, you'd want to use a safe execution environment
        const result = `Code executed successfully! Output would appear here.`;
        setExecutionResult(result);
      } catch (error) {
        setExecutionResult(`Error: ${error.message}`);
      } finally {
        setIsRunning(false);
      }
    }, 1000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApiCall = async () => {
    setApiLoading(true);
    setApiResponse(null);
    
    // Simulate API call
    setTimeout(() => {
      const mockResponse = {
        status: 200,
        data: {
          message: `Mock ${apiMethod} response from ${apiEndpoint}`,
          timestamp: new Date().toISOString(),
          data: [
            { id: 1, name: 'Sample Data', value: Math.random() * 100 }
          ]
        }
      };
      setApiResponse(mockResponse);
      setApiLoading(false);
    }, 1500);
  };

  const loadCodeSnippet = (language) => {
    setCode(codeSnippets[language].code);
    setActiveTab('code-editor');
  };

  return (
    <div className="interactive-elements">
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Code className="w-5 h-5" />
        Interactive Elements
      </h3>
      
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
        {[
          { id: 'code-editor', label: 'Code Editor', icon: Code },
          { id: 'web-demo', label: 'Web Demo', icon: Monitor },
          { id: 'api-playground', label: 'API Playground', icon: Database },
          { id: 'data-viz', label: 'Data Visualization', icon: BarChart3 }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 font-medium text-sm flex items-center gap-2 ${
              activeTab === tab.id
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {/* Code Editor Tab */}
        {activeTab === 'code-editor' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-900 rounded-lg overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800 text-gray-300 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <span>Code Editor</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value=""
                  onChange={(e) => loadCodeSnippet(e.target.value)}
                  className="bg-gray-700 text-white text-xs px-2 py-1 rounded"
                >
                  <option value="">Load Snippet...</option>
                  <option value="javascript">JavaScript</option>
                  <option value="react">React</option>
                  <option value="python">Python</option>
                </select>
                <button
                  onClick={handleCopyCode}
                  className="p-1 hover:bg-gray-700 rounded"
                  title="Copy Code"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="p-1 hover:bg-gray-700 rounded flex items-center gap-1 disabled:opacity-50"
                  title="Run Code"
                >
                  <Play className="w-4 h-4" />
                  {isRunning && <span className="animate-spin">...</span>}
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-64 bg-gray-800 text-green-400 font-mono text-sm p-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                spellCheck={false}
              />
              
              <div className="mt-4">
                <h4 className="text-white font-medium mb-2">Output:</h4>
                <div className="bg-gray-800 text-green-400 font-mono text-sm p-4 rounded min-h-16">
                  {executionResult || 'Click "Run" to execute code...'}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Web Demo Tab */}
        {activeTab === 'web-demo' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg"
          >
            <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                <span>Interactive Demo</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
                  <Settings className="w-4 h-4" />
                </button>
                <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Interactive Counter</h4>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-6 text-center">
                    <div className="text-4xl font-bold mb-4">0</div>
                    <div className="flex gap-2 justify-center">
                      <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                        Increment
                      </button>
                      <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                        Decrement
                      </button>
                      <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Form Input</h4>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Enter your name..."
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    />
                    <textarea
                      placeholder="Enter your message..."
                      rows="3"
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    ></textarea>
                    <button className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* API Playground Tab */}
        {activeTab === 'api-playground' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg"
          >
            <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4" />
                <span>API Playground</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                  <h4 className="font-medium mb-3">Endpoints</h4>
                  <div className="space-y-2">
                    {apiEndpoints.map((endpoint, index) => (
                      <div
                        key={index}
                        className="p-3 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                        onClick={() => {
                          setApiEndpoint(endpoint.endpoint);
                          setApiMethod(endpoint.method);
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            endpoint.method === 'GET' ? 'bg-green-100 text-green-800' :
                            endpoint.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                            endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {endpoint.method}
                          </span>
                          <span className="text-sm">{endpoint.endpoint}</span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{endpoint.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="lg:col-span-2">
                  <h4 className="font-medium mb-3">Request</h4>
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <select
                        value={apiMethod}
                        onChange={(e) => setApiMethod(e.target.value)}
                        className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                      >
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="DELETE">DELETE</option>
                      </select>
                      <input
                        type="text"
                        value={apiEndpoint}
                        onChange={(e) => setApiEndpoint(e.target.value)}
                        className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                      />
                    </div>
                    
                    <button
                      onClick={handleApiCall}
                      disabled={apiLoading}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 flex items-center gap-2"
                    >
                      <Play className="w-4 h-4" />
                      {apiLoading ? 'Sending...' : 'Send Request'}
                    </button>
                    
                    {apiResponse && (
                      <div className="mt-4">
                        <h5 className="font-medium mb-2">Response:</h5>
                        <pre className="bg-gray-100 dark:bg-gray-700 p-4 rounded text-sm overflow-x-auto">
                          {JSON.stringify(apiResponse, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Data Visualization Tab */}
        {activeTab === 'data-viz' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg"
          >
            <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span>Data Visualization</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-4">Sample Chart</h4>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 h-64 flex items-center justify-center">
                    <div className="w-full">
                      {sampleData.map((item, index) => (
                        <div key={index} className="flex items-center mb-2">
                          <span className="w-12 text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
                          <div className="flex-1 ml-2">
                            <div 
                              className="h-6 bg-blue-500 rounded"
                              style={{ width: `${(item.value / 400) * 100}%` }}
                            ></div>
                          </div>
                          <span className="w-12 text-right text-sm">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-4">Interactive Features</h4>
                  <div className="space-y-4">
                    <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <h5 className="font-medium mb-2">Real-time Updates</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Simulated real-time data streaming with mock data updates every 5 seconds.
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs">Live data stream</span>
                      </div>
                    </div>
                    
                    <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <h5 className="font-medium mb-2">Interactive Controls</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Drag, zoom, and filter data points to explore different aspects of the dataset.
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button className="px-3 py-1 text-xs bg-gray-200 dark:bg-gray-600 rounded">Zoom In</button>
                        <button className="px-3 py-1 text-xs bg-gray-200 dark:bg-gray-600 rounded">Zoom Out</button>
                        <button className="px-3 py-1 text-xs bg-gray-200 dark:bg-gray-600 rounded">Reset</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default InteractiveElements;