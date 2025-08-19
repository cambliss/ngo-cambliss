import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Heart, Calendar, TrendingUp, Gift, Star, Receipt } from 'lucide-react';

export function DonorDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { name: 'Total Donated', value: '$2,450', icon: Heart, change: '+$380 this month', changeType: 'increase' },
    { name: 'Projects Supported', value: '12', icon: TrendingUp, change: '+3 this month', changeType: 'increase' },
    { name: 'Impact Score', value: '850', icon: Star, change: '+120 points', changeType: 'increase' },
    { name: 'Tax Savings', value: '$612', icon: Receipt, change: 'This year', changeType: 'neutral' }
  ];

  const donations = [
    {
      id: 1,
      projectName: 'Clean Water Initiative',
      ngoName: 'WaterAid Global',
      amount: 150,
      date: '2024-01-15',
      status: 'Completed',
      impact: 'Provided clean water to 5 families'
    },
    {
      id: 2,
      projectName: 'Education Support Program',
      ngoName: 'Teach for Tomorrow',
      amount: 200,
      date: '2024-01-10',
      status: 'Completed',
      impact: 'Sponsored 2 students for 1 month'
    },
    {
      id: 3,
      projectName: 'Emergency Relief Fund',
      ngoName: 'Global Relief Network',
      amount: 300,
      date: '2024-01-05',
      status: 'Completed',
      impact: 'Provided emergency aid to 10 families'
    }
  ];

  const recurringDonations = [
    {
      id: 1,
      projectName: 'Monthly Education Support',
      ngoName: 'Teach for Tomorrow',
      amount: 50,
      frequency: 'Monthly',
      nextPayment: '2024-02-01',
      status: 'Active'
    },
    {
      id: 2,
      projectName: 'Healthcare Access Program',
      ngoName: 'Health for All',
      amount: 75,
      frequency: 'Monthly',
      nextPayment: '2024-02-05',
      status: 'Active'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'donations', name: 'My Donations' },
    { id: 'recurring', name: 'Recurring Donations' },
    { id: 'impact', name: 'Impact Report' },
    { id: 'tax', name: 'Tax Documents' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
          <p className="text-gray-600 mt-1">Your donations are making a real difference</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <Receipt className="h-4 w-4 mr-2" />
            Download Tax Receipt
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
            <Heart className="h-4 w-4 mr-2" />
            Make Donation
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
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
                    <stat.icon className="h-8 w-8 text-gray-400" />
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
                      <dd className="text-sm text-gray-500">
                        {stat.change}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Donations */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Recent Donations</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Project
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      NGO
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Impact
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {donations.map((donation) => (
                    <tr key={donation.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {donation.projectName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {donation.ngoName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${donation.amount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(donation.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                        {donation.impact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'recurring' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Active Recurring Donations</h2>
          </div>
          <div className="p-6">
            {recurringDonations.length > 0 ? (
              <div className="space-y-4">
                {recurringDonations.map((donation) => (
                  <div key={donation.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900">{donation.projectName}</h3>
                        <p className="text-sm text-gray-600">{donation.ngoName}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          ${donation.amount} · {donation.frequency} · Next payment: {new Date(donation.nextPayment).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">
                          Edit
                        </button>
                        <button className="text-red-600 hover:text-red-800 text-sm">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Recurring Donations</h3>
                <p className="text-gray-600 mb-4">Set up monthly donations to support causes you care about.</p>
                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                  <Heart className="h-4 w-4 mr-2" />
                  Set Up Recurring Donation
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'impact' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Your Impact Report</h3>
            <p className="text-gray-600 mb-4">Detailed reports on how your donations have made a difference.</p>
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
              Generate Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
}