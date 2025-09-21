import React from 'react'
import { Play, Pause, Settings, MoreVertical, Activity } from 'lucide-react'

const ModelCard = ({ model }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'deployed': return 'bg-green-100 text-green-800'
      case 'deploying': return 'bg-yellow-100 text-yellow-800'
      case 'error': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'deployed': return <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      case 'deploying': return <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
      case 'error': return <div className="w-2 h-2 bg-red-500 rounded-full" />
      default: return <div className="w-2 h-2 bg-gray-500 rounded-full" />
    }
  }

  return (
    <div className="glass-effect p-6 rounded-lg shadow-card hover:shadow-lg transition-all duration-200 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {model.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{model.framework} • v{model.version}</p>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Status */}
      <div className="flex items-center space-x-2 mb-4">
        {getStatusIcon(model.status)}
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(model.status)}`}>
          {model.status}
        </span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500">Accuracy</p>
          <p className="text-sm font-medium text-gray-900">{model.accuracy}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Size</p>
          <p className="text-sm font-medium text-gray-900">{model.size}</p>
        </div>
      </div>

      {/* Last Updated */}
      <p className="text-xs text-gray-500 mb-4">Updated {model.lastUpdated}</p>

      {/* Actions */}
      <div className="flex items-center space-x-2">
        {model.status === 'deployed' ? (
          <button className="flex items-center space-x-1 bg-red-100 text-red-700 px-3 py-1 rounded-md text-sm hover:bg-red-200 transition-colors">
            <Pause className="w-3 h-3" />
            <span>Stop</span>
          </button>
        ) : (
          <button className="flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-1 rounded-md text-sm hover:bg-green-200 transition-colors">
            <Play className="w-3 h-3" />
            <span>Deploy</span>
          </button>
        )}
        
        <button className="flex items-center space-x-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm hover:bg-gray-200 transition-colors">
          <Activity className="w-3 h-3" />
          <span>Monitor</span>
        </button>
        
        <button className="p-1 hover:bg-gray-100 rounded-md">
          <Settings className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </div>
  )
}

export default ModelCard