import React, { useState } from 'react'
import { Plus, Upload, Brain, Download, Settings, Play, Pause } from 'lucide-react'
import ModelCard from './ModelCard'

const Models = () => {
  const [showUpload, setShowUpload] = useState(false)
  
  const models = [
    {
      id: 1,
      name: 'Sentiment Analyzer v2',
      framework: 'TensorFlow',
      version: '2.1.0',
      status: 'deployed',
      accuracy: '94.2%',
      size: '45MB',
      lastUpdated: '2 hours ago'
    },
    {
      id: 2,
      name: 'Image Classifier',
      framework: 'PyTorch',
      version: '1.3.1',
      status: 'deploying',
      accuracy: '89.7%',
      size: '120MB',
      lastUpdated: '1 day ago'
    },
    {
      id: 3,
      name: 'Text Generator',
      framework: 'Hugging Face',
      version: '3.0.2',
      status: 'error',
      accuracy: '91.8%',
      size: '230MB',
      lastUpdated: '3 days ago'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">AI Models</h2>
          <p className="text-sm text-gray-600">Manage and deploy your machine learning models</p>
        </div>
        
        <button
          onClick={() => setShowUpload(!showUpload)}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Model</span>
        </button>
      </div>

      {/* Upload Form */}
      {showUpload && (
        <div className="glass-effect p-6 rounded-lg shadow-card animate-slide-up">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload New Model</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Model Name</label>
              <input 
                type="text" 
                placeholder="Enter model name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Framework</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>TensorFlow</option>
                <option>PyTorch</option>
                <option>Hugging Face</option>
                <option>ONNX</option>
              </select>
            </div>
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Model File</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Drag and drop your model file or click to browse</p>
              <input type="file" className="hidden" />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 mt-6">
            <button 
              onClick={() => setShowUpload(false)}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
              Upload Model
            </button>
          </div>
        </div>
      )}

      {/* Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {models.map((model) => (
          <ModelCard key={model.id} model={model} />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="glass-effect p-6 rounded-lg shadow-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Brain className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-medium">Model Zoo</span>
          </button>
          <button className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-5 h-5 text-green-500" />
            <span className="text-sm font-medium">Import from HF</span>
          </button>
          <button className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Settings className="w-5 h-5 text-purple-500" />
            <span className="text-sm font-medium">Batch Config</span>
          </button>
          <button className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Play className="w-5 h-5 text-orange-500" />
            <span className="text-sm font-medium">Test Models</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Models