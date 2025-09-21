import React, { useState } from 'react'
import { Activity, AlertTriangle, CheckCircle, Clock, TrendingDown, TrendingUp } from 'lucide-react'
import MetricChart from './MetricChart'

const Monitoring = () => {
  const [timeRange, setTimeRange] = useState('24h')
  
  const alerts = [
    {
      id: 1,
      type: 'critical',
      title: 'High Error Rate',
      model: 'Image Classifier',
      message: 'Error rate exceeded 5% threshold',
      time: '2 minutes ago',
      status: 'active'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Increased Latency',
      model: 'Sentiment Analyzer v2',
      message: 'Average response time increased to 450ms',
      time: '15 minutes ago',
      status: 'active'
    },
    {
      id: 3,
      type: 'info',
      title: 'Model Drift Detected',
      model: 'Text Generator',
      message: 'Input distribution has changed significantly',
      time: '1 hour ago',
      status: 'resolved'
    }
  ]

  const metrics = [
    {
      name: 'Response Time',
      value: '285ms',
      change: '+12%',
      trend: 'up',
      status: 'warning'
    },
    {
      name: 'Error Rate',
      value: '2.1%',
      change: '-0.5%',
      trend: 'down',
      status: 'good'
    },
    {
      name: 'Throughput',
      value: '1,247/min',
      change: '+8%',
      trend: 'up',
      status: 'good'
    },
    {
      name: 'Model Accuracy',
      value: '94.2%',
      change: '-0.3%',
      trend: 'down',
      status: 'warning'
    }
  ]

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical': return <AlertTriangle className="w-4 h-4 text-red-500" />
      case 'warning': return <Clock className="w-4 h-4 text-yellow-500" />
      case 'info': return <CheckCircle className="w-4 h-4 text-blue-500" />
      default: return <Activity className="w-4 h-4 text-gray-500" />
    }
  }

  const getAlertColor = (type, status) => {
    if (status === 'resolved') return 'bg-gray-50 border-gray-200'
    
    switch (type) {
      case 'critical': return 'bg-red-50 border-red-200'
      case 'warning': return 'bg-yellow-50 border-yellow-200'
      case 'info': return 'bg-blue-50 border-blue-200'
      default: return 'bg-gray-50 border-gray-200'
    }
  }

  const getMetricColor = (status) => {
    switch (status) {
      case 'good': return 'text-green-600'
      case 'warning': return 'text-yellow-600'
      case 'critical': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Model Monitoring</h2>
          <p className="text-sm text-gray-600">Real-time performance and health monitoring</p>
        </div>
        
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="1h">Last Hour</option>
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="glass-effect p-6 rounded-lg shadow-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">{metric.name}</h3>
              <div className={`p-1 rounded ${metric.status === 'good' ? 'bg-green-100' : metric.status === 'warning' ? 'bg-yellow-100' : 'bg-red-100'}`}>
                <Activity className={`w-3 h-3 ${getMetricColor(metric.status)}`} />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold text-gray-900">{metric.value}</span>
              <div className="flex items-center space-x-1">
                {metric.trend === 'up' ? (
                  <TrendingUp className={`w-4 h-4 ${metric.status === 'good' ? 'text-green-500' : 'text-red-500'}`} />
                ) : (
                  <TrendingDown className={`w-4 h-4 ${metric.status === 'good' ? 'text-green-500' : 'text-red-500'}`} />
                )}
                <span className={`text-sm ${getMetricColor(metric.status)}`}>{metric.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-effect p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Response Time Trend</h3>
          <MetricChart type="line" />
        </div>
        
        <div className="glass-effect p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Error Rate Distribution</h3>
          <MetricChart type="bar" />
        </div>
      </div>

      {/* Alerts */}
      <div className="glass-effect p-6 rounded-lg shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            View All Alerts
          </button>
        </div>
        
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div 
              key={alert.id} 
              className={`p-4 border rounded-lg ${getAlertColor(alert.type, alert.status)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-gray-900">{alert.title}</h4>
                      <span className="text-sm text-gray-500">• {alert.model}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {alert.status === 'resolved' ? (
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                      Resolved
                    </span>
                  ) : (
                    <>
                      <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                        Investigate
                      </button>
                      <button className="text-sm text-gray-600 hover:text-gray-800 font-medium">
                        Dismiss
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Health Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-effect p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Model Performance Comparison</h3>
          <div className="space-y-4">
            {['Sentiment Analyzer v2', 'Image Classifier', 'Text Generator'].map((model, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-green-500' : index === 1 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                  <span className="font-medium text-gray-900">{model}</span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>Latency: {index === 0 ? '285ms' : index === 1 ? '450ms' : '120ms'}</span>
                  <span>Accuracy: {index === 0 ? '94.2%' : index === 1 ? '89.7%' : '91.8%'}</span>
                  <span>Uptime: {index === 0 ? '99.9%' : index === 1 ? '98.5%' : '95.2%'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass-effect p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Alert Configuration</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Error Rate Threshold</span>
              <span className="text-sm font-medium">5%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Latency Threshold</span>
              <span className="text-sm font-medium">500ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Accuracy Threshold</span>
              <span className="text-sm font-medium">90%</span>
            </div>
            <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg text-sm hover:bg-blue-600 transition-colors">
              Update Thresholds
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Monitoring