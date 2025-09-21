import React, { useState } from 'react'
import { Rocket, Globe, Server, DollarSign, Filter } from 'lucide-react'

const Deployments = () => {
  const [filter, setFilter] = useState('all')
  
  const deployments = [
    {
      id: 1,
      model: 'Sentiment Analyzer v2',
      endpoint: 'https://api.lodeai.com/sentiment-v2',
      provider: 'AWS',
      region: 'us-east-1',
      instance: 't3.medium',
      status: 'active',
      requests: '1.2M',
      cost: '$89.50',
      uptime: '99.9%'
    },
    {
      id: 2,
      model: 'Image Classifier',
      endpoint: 'https://api.lodeai.com/image-classify',
      provider: 'GCP',
      region: 'us-central1',
      instance: 'n1-standard-2',
      status: 'deploying',
      requests: '0',
      cost: '$0.00',
      uptime: '--'
    },
    {
      id: 3,
      model: 'Text Generator',
      endpoint: 'https://api.lodeai.com/text-gen',
      provider: 'Azure',
      region: 'eastus',
      instance: 'Standard_D2s_v3',
      status: 'error',
      requests: '45K',
      cost: '$23.75',
      uptime: '95.2%'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'deploying': return 'bg-yellow-100 text-yellow-800'
      case 'error': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getProviderLogo = (provider) => {
    const colors = {
      'AWS': 'bg-orange-500',
      'GCP': 'bg-blue-500',
      'Azure': 'bg-blue-600'
    }
    return colors[provider] || 'bg-gray-500'
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Deployments</h2>
          <p className="text-sm text-gray-600">Monitor and manage your deployed models</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="deploying">Deploying</option>
            <option value="error">Error</option>
          </select>
          
          <button className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200">
            <Rocket className="w-4 h-4" />
            <span>New Deployment</span>
          </button>
        </div>
      </div>

      {/* Deployments Table */}
      <div className="glass-effect rounded-lg shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Model & Endpoint
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Infrastructure
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Metrics
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {deployments.map((deployment) => (
                <tr key={deployment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{deployment.model}</div>
                      <div className="flex items-center space-x-1 mt-1">
                        <Globe className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500 font-mono">{deployment.endpoint}</span>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-6 h-6 ${getProviderLogo(deployment.provider)} rounded text-white text-xs flex items-center justify-center font-bold`}>
                        {deployment.provider.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm text-gray-900">{deployment.provider}</div>
                        <div className="text-xs text-gray-500">{deployment.region} • {deployment.instance}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(deployment.status)}`}>
                      {deployment.status}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Requests:</span>
                        <span className="text-sm font-medium">{deployment.requests}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Cost:</span>
                        <span className="text-sm font-medium text-green-600">{deployment.cost}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Uptime:</span>
                        <span className="text-sm font-medium">{deployment.uptime}</span>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                        Configure
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost Optimization Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-effect p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Optimization Recommendations</h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <DollarSign className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900">Switch to Spot Instances</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Save up to 60% on compute costs by using spot instances for non-critical workloads.
                  </p>
                  <button className="text-sm text-blue-600 font-medium mt-2 hover:text-blue-800">
                    Apply Recommendation →
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <Server className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-green-900">Auto-scaling Enabled</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Your sentiment analyzer is automatically scaling based on demand, saving $15/month.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="glass-effect p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Spend</span>
              <span className="font-semibold text-gray-900">$245.30</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Estimated Savings</span>
              <span className="font-semibold text-green-600">$32.50</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Active Deployments</span>
              <span className="font-semibold text-gray-900">3</span>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-900">Net Cost</span>
              <span className="font-bold text-gray-900">$212.80</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Deployments