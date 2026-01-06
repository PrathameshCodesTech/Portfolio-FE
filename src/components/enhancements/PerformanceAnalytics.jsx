import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Eye, Users, Clock, TrendingUp, TrendingDown, Activity, Server, Globe, Smartphone, Tablet, AlertTriangle, CheckCircle, BarChart2, PieChart, LineChart, Monitor } from 'lucide-react';

const PerformanceAnalytics = ({ profile }) => {
  const [timeRange, setTimeRange] = useState('7d');
  const [metrics, setMetrics] = useState({});
  const [loading, setLoading] = useState(true);

  // Mock data for analytics
  const mockData = {
    overview: {
      totalViews: 12487,
      uniqueVisitors: 8934,
      avgSessionDuration: '4m 22s',
      bounceRate: '32.4%',
      pageViewsPerSession: 3.2
    },
    trafficSources: [
      { source: 'Direct', percentage: 45, value: 5612 },
      { source: 'Search Engines', percentage: 28, value: 3494 },
      { source: 'Social Media', percentage: 15, value: 1871 },
      { source: 'Referrals', percentage: 12, value: 1507 }
    ],
    pageViews: [
      { date: '2024-01-15', views: 124 },
      { date: '2024-01-16', views: 189 },
      { date: '2024-01-17', views: 234 },
      { date: '2024-01-18', views: 198 },
      { date: '2024-01-19', views: 256 },
      { date: '2024-01-20', views: 321 },
      { date: '2024-01-21', views: 287 }
    ],
    performance: {
      avgLoadTime: '1.2s',
      uptime: '99.9%',
      responseTime: '80ms',
      serverHealth: 'Good',
      securityScore: 'A+'
    },
    devices: [
      { type: 'Desktop', percentage: 52, value: 6490 },
      { type: 'Mobile', percentage: 38, value: 4742 },
      { type: 'Tablet', percentage: 10, value: 1248 }
    ],
    popularPages: [
      { page: '/projects', views: 3421, percentage: 27.4 },
      { page: '/skills', views: 2156, percentage: 17.3 },
      { page: '/about', views: 1876, percentage: 15.0 },
      { page: '/contact', views: 1543, percentage: 12.4 },
      { page: '/blog', views: 1491, percentage: 12.0 }
    ]
  };

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setMetrics(mockData);
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [timeRange]);

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getTrendIcon = (value) => {
    return value > 0 ? 
      <TrendingUp className="w-4 h-4 text-green-500" /> : 
      <TrendingDown className="w-4 h-4 text-red-500" />;
  };

  if (loading) {
    return (
      <div className="performance-analytics">
        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Performance & Analytics
        </h3>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="performance-analytics">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Performance & Analytics
        </h3>
        <div className="flex gap-2">
          {['24h', '7d', '30d', '90d'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded-lg text-sm ${
                timeRange === range
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[
          { label: 'Total Views', value: formatNumber(metrics.overview?.totalViews), icon: Eye, change: '+12.5%', positive: true },
          { label: 'Unique Visitors', value: formatNumber(metrics.overview?.uniqueVisitors), icon: Users, change: '+8.2%', positive: true },
          { label: 'Avg. Duration', value: metrics.overview?.avgSessionDuration, icon: Clock, change: '+5.1%', positive: true },
          { label: 'Bounce Rate', value: metrics.overview?.bounceRate, icon: Activity, change: '-3.2%', positive: false },
          { label: 'Pages/Session', value: metrics.overview?.pageViewsPerSession, icon: BarChart2, change: '+4.7%', positive: true }
        ].map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-2">
              <metric.icon className="w-6 h-6 text-blue-500" />
              <div className="flex items-center gap-1">
                {getTrendIcon(metric.positive ? 1 : -1)}
                <span className={`text-xs ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change}
                </span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{metric.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic Sources */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Traffic Sources
            </h4>
            <div className="space-y-4">
              {metrics.trafficSources?.map((source, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ 
                        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][index % 4] 
                      }}
                    ></div>
                    <span className="text-sm">{source.source}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{formatNumber(source.value)}</div>
                    <div className="text-xs text-gray-500">{source.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Devices */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700 mt-6">
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Smartphone className="w-5 h-5" />
              Device Types
            </h4>
            <div className="space-y-4">
              {metrics.devices?.map((device, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {device.type === 'Desktop' && <Monitor className="w-4 h-4 text-gray-600" />}
                    {device.type === 'Mobile' && <Smartphone className="w-4 h-4 text-gray-600" />}
                    {device.type === 'Tablet' && <Tablet className="w-4 h-4 text-gray-600" />}
                    <span className="text-sm">{device.type}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{formatNumber(device.value)}</div>
                    <div className="text-xs text-gray-500">{device.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Page Views Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <LineChart className="w-5 h-5" />
              Page Views Over Time
            </h4>
            <div className="h-64 flex items-end justify-between gap-2">
              {metrics.pageViews?.map((day, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div 
                    className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                    style={{ height: `${(day.views / Math.max(...metrics.pageViews.map(p => p.views))) * 80}%` }}
                  ></div>
                  <div className="text-xs text-gray-500 mt-2 text-center">
                    {new Date(day.date).toLocaleDateString('en-US', { day: 'numeric' })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Server className="w-5 h-5" />
              Performance Metrics
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Load Time', value: metrics.performance?.avgLoadTime, icon: Clock, status: 'good' },
                { label: 'Uptime', value: metrics.performance?.uptime, icon: Activity, status: 'excellent' },
                { label: 'Response', value: metrics.performance?.responseTime, icon: TrendingUp, status: 'good' },
                { label: 'Security', value: metrics.performance?.securityScore, icon: CheckCircle, status: 'excellent' }
              ].map((metric, index) => (
                <div key={index} className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <metric.icon className={`w-6 h-6 mx-auto mb-2 ${
                    metric.status === 'excellent' ? 'text-green-500' : 
                    metric.status === 'good' ? 'text-blue-500' : 'text-yellow-500'
                  }`} />
                  <div className="text-lg font-bold text-gray-900 dark:text-white">{metric.value}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Pages */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <BarChart2 className="w-5 h-5" />
              Popular Pages
            </h4>
            <div className="space-y-3">
              {metrics.popularPages?.map((page, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{page.page}</div>
                    <div className="text-xs text-gray-500">{formatNumber(page.views)} views</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${page.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{page.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* A/B Testing Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700 mt-6">
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <PieChart className="w-5 h-5" />
          A/B Testing Results
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium mb-3">Homepage Layout A vs B</h5>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Layout A (Current)</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
                  </div>
                  <span className="text-sm">72% conversion</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>Layout B (New)</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-4/5"></div>
                  </div>
                  <span className="text-sm">81% conversion</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h5 className="font-medium mb-3">Call-to-Action Button</h5>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Blue Button</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full w-1/2"></div>
                  </div>
                  <span className="text-sm">45% click rate</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>Green Button</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-3/5"></div>
                  </div>
                  <span className="text-sm">58% click rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceAnalytics;