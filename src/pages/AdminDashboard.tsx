import React, { useState } from 'react';
import { Shield, Users, FileCheck, DollarSign, AlertTriangle, CheckCircle, X } from 'lucide-react';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { name: 'Total NGOs', value: '1,247', icon: Users, change: '+23 this month', changeType: 'increase' },
    { name: 'Pending Verifications', value: '18', icon: AlertTriangle, change: '5 urgent', changeType: 'warning' },
    { name: 'Total Funds Raised', value: '$2.8M', icon: DollarSign, change: '+$250K this month', changeType: 'increase' },
    { name: 'Platform Commission', value: '$84K', icon: DollarSign, change: '+$7.5K this month', changeType: 'increase' }
  ];

  const pendingNGOs = [
    {
      id: 1,
      name: 'Hope Foundation',
      email: 'contact@hopefoundation.org',
      type: 'Education',
      submittedDate: '2024-01-20',
      documents: ['Registration Certificate', 'Tax Exemption', 'Financial Statement'],
      status: 'Under Review'
    },
    {
      id: 2,
      name: 'Green Earth Initiative',
      email: 'info@greenearth.org',
      type: 'Environment',
      submittedDate: '2024-01-18',
      documents: ['Registration Certificate', 'Tax Exemption'],
      status: 'Documents Missing'
    },
    {
      id: 3,
      name: 'Care for All',
      email: 'admin@careforall.org',
      type: 'Healthcare',
      submittedDate: '2024-01-15',
      documents: ['Registration Certificate', 'Tax Exemption', 'Financial Statement'],
      status: 'Ready for Approval'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'verification', name: 'NGO Verification' },
    { id: 'projects', name: 'Project Moderation' },
    { id: 'transactions', name: 'Transactions' },
    { id: 'reports', name: 'Reports' },
    { id: 'settings', name: 'Platform Settings' }
  ];

  const handleApproveNGO = (id: number) => {
    console.log('Approving NGO:', id);
    // Implementation for approving NGO
  };

  const handleRejectNGO = (id: number) => {
    console.log('Rejecting NGO:', id);
    // Implementation for rejecting NGO
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Platform Administration</h1>
          <p className="text-gray-600 mt-1">Manage NGOs, projects, and platform operations</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
            <Shield className="h-4 w-4 mr-1" />
            Super Admin Access
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.name} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <stat.icon className={`h-8 w-8 ${
                      stat.changeType === 'warning' ? 'text-yellow-400' : 'text-gray-400'
                    }`} />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                      </dd>
                      <dd className={`text-sm ${
                        stat.changeType === 'warning' ? 'text-yellow-600' : 'text-gray-500'
                      }`}>
                        {stat.change}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Urgent Actions</h3>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-yellow-600">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  5 NGOs awaiting urgent verification
                </div>
                <div className="flex items-center text-sm text-red-600">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  2 disputed transactions need review
                </div>
                <div className="flex items-center text-sm text-blue-600">
                  <FileCheck className="h-4 w-4 mr-2" />
                  12 projects pending content moderation
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Hope Foundation</span> verified
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-medium">$15K</span> donation processed
                </div>
                <div className="text-sm text-gray-600">
                  New project <span className="font-medium">"Clean Water"</span> approved
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">System Health</h3>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-green-600">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Payment system operational
                </div>
                <div className="flex items-center text-sm text-green-600">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  All services running normally
                </div>
                <div className="flex items-center text-sm text-green-600">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  99.8% uptime this month
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'verification' && (
        <div className="space-y-6">
          {/* Pending NGOs */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Pending NGO Verifications</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {pendingNGOs.map((ngo) => (
                <div key={ngo.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className="text-lg font-medium text-gray-900">{ngo.name}</h3>
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          ngo.status === 'Ready for Approval'
                            ? 'bg-green-100 text-green-800'
                            : ngo.status === 'Documents Missing'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {ngo.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{ngo.email}</p>
                      <p className="text-sm text-gray-600 mb-2">Type: {ngo.type}</p>
                      <p className="text-sm text-gray-600 mb-3">
                        Submitted: {new Date(ngo.submittedDate).toLocaleDateString()}
                      </p>
                      
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Submitted Documents:</h4>
                        <div className="flex flex-wrap gap-2">
                          {ngo.documents.map((doc, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded"
                            >
                              <FileCheck className="h-3 w-3 mr-1" />
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="ml-6 flex space-x-3">
                      <button
                        onClick={() => handleApproveNGO(ngo.id)}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectNGO(ngo.id)}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                      >
                        <X className="h-4 w-4 mr-1" />
                        Reject
                      </button>
                      <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'projects' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-center py-12">
            <FileCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Project Moderation</h3>
            <p className="text-gray-600">Review and moderate project submissions for content compliance.</p>
          </div>
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Transaction Management</h3>
            <p className="text-gray-600">Monitor all platform transactions and resolve payment issues.</p>
          </div>
        </div>
      )}
    </div>
  );
}