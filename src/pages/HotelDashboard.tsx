import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Calendar, Users, DollarSign, Star, Clock, Plus } from 'lucide-react';

export function HotelDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { name: 'Total Bookings', value: '142', icon: Calendar, change: '+18 this month', changeType: 'increase' },
    { name: 'Revenue', value: '$28,400', icon: DollarSign, change: '+$3,200 this month', changeType: 'increase' },
    { name: 'Average Rating', value: '4.8', icon: Star, change: '+0.2 points', changeType: 'increase' },
    { name: 'Pending Requests', value: '7', icon: Clock, change: '3 urgent', changeType: 'warning' }
  ];

  const upcomingBookings = [
    {
      id: 1,
      ngoName: 'WaterAid Global',
      eventName: 'Clean Water Summit',
      date: '2024-02-15',
      time: '09:00 AM',
      attendees: 150,
      venue: 'Main Conference Hall',
      status: 'Confirmed',
      revenue: 1200
    },
    {
      id: 2,
      ngoName: 'Teach for Tomorrow',
      eventName: 'Education Workshop',
      date: '2024-02-18',
      time: '02:00 PM',
      attendees: 80,
      venue: 'Meeting Room A',
      status: 'Confirmed',
      revenue: 800
    },
    {
      id: 3,
      ngoName: 'Green Earth Foundation',
      eventName: 'Environmental Awareness',
      date: '2024-02-20',
      time: '10:00 AM',
      attendees: 200,
      venue: 'Grand Ballroom',
      status: 'Pending',
      revenue: 1500
    }
  ];

  const venues = [
    {
      id: 1,
      name: 'Main Conference Hall',
      capacity: 200,
      pricePerHour: 150,
      amenities: ['Projector', 'Sound System', 'Wi-Fi', 'Catering'],
      availability: 'Available'
    },
    {
      id: 2,
      name: 'Meeting Room A',
      capacity: 50,
      pricePerHour: 80,
      amenities: ['Projector', 'Wi-Fi', 'Whiteboard'],
      availability: 'Available'
    },
    {
      id: 3,
      name: 'Grand Ballroom',
      capacity: 300,
      pricePerHour: 200,
      amenities: ['Stage', 'Sound System', 'Lighting', 'Catering', 'Wi-Fi'],
      availability: 'Booked'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'bookings', name: 'Bookings' },
    { id: 'venues', name: 'Venues' },
    { id: 'calendar', name: 'Calendar' },
    { id: 'reviews', name: 'Reviews' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Hotel Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your venue bookings and NGO events</p>
        </div>
        <button className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Add New Venue
        </button>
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

          {/* Upcoming Bookings */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Upcoming Bookings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Event Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      NGO
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date & Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Venue
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Revenue
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {upcomingBookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{booking.eventName}</div>
                        <div className="text-sm text-gray-500">{booking.attendees} attendees</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {booking.ngoName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{new Date(booking.date).toLocaleDateString()}</div>
                        <div className="text-sm text-gray-500">{booking.time}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {booking.venue}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          booking.status === 'Confirmed' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${booking.revenue}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'venues' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {venues.map((venue) => (
              <div key={venue.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">{venue.name}</h3>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      venue.availability === 'Available' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {venue.availability}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      Capacity: {venue.capacity} people
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <DollarSign className="h-4 w-4 mr-2" />
                      ${venue.pricePerHour}/hour
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Amenities:</h4>
                    <div className="flex flex-wrap gap-1">
                      {venue.amenities.map((amenity, index) => (
                        <span
                          key={index}
                          className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors">
                      Edit Venue
                    </button>
                    <button className="flex-1 border border-gray-300 text-gray-700 px-3 py-2 rounded-md text-sm hover:bg-gray-50 transition-colors">
                      View Calendar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Booking Management</h3>
            <p className="text-gray-600">Manage all your venue bookings and event requests.</p>
          </div>
        </div>
      )}
    </div>
  );
}