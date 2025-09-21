import React from 'react'
import { Brain, Rocket, Activity, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react'
import MetricChart from './MetricChart'

const Dashboard = () => {
  const stats = [
    {
      title: 'Active Models',
      value: '12',
      change: '+2.3%',
      icon: Brain,
      color: 'bg-blue-500'
    },
    {
      title: 'Deployments',
      value: '8',
      change: '+12.5%',
      icon: Rocket,
      color: 'bg-green-500'
    },
    {
      title: 'Inference Requests',
      value: '1.2M',
      change: '+8.1%',
      icon: Activity,
      color: 'bg-purple-500'
    },
    {
      title: 'Monthly Cost',
      value: '$245',
      change: '-5.2%',
      icon: DollarSign,
      color: 'bg-orange-500'
    }
  ]

  const recentActivity = [
    {
      type: 'deployment',
      message: 'Model "sentiment-analyzer-v2" deployed successfully',
      time: '2 minutes ago',
      status: 'success'
    },
    {
      type: 'alert',
      message: 'High latency detected on "image-classifier"',
      time: '15 minutes ago',
      status: 'warning'
    },
    {
      type: 'optimization',
      message: 'Model compression completed for "text-generator"',
      time: '1 hour ago',
      status: 'info'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="glass-effect p-6 rounded-lg shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">{stat.change}</span>
                  </div>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-effect p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inference Volume</h3>
          <MetricChart type="line" />
        </div>
        
        <div className="glass-effect p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Response Time</h3>
          <MetricChart type="bar" />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-effect p-6 rounded-lg shadow-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className={`
                w-2 h-2 rounded-full mt-2
                ${activity.status === 'success' ? 'bg-green-500' : 
                  activity.status === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}
              `} />
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.message}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
              {activity.status === 'warning' && (
                <AlertTriangle className="w-4 h-4 text-yellow-500" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard