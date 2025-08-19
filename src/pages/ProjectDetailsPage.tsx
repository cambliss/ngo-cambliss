import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, DollarSign, Heart, Share2, Flag, CheckCircle, Clock, Target } from 'lucide-react';

export function ProjectDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [donationAmount, setDonationAmount] = useState('50');

  // Mock project data - in real app, fetch based on id
  const project = {
    id: '1',
    title: 'Clean Water for Rural Communities',
    description: 'Our comprehensive clean water initiative aims to provide safe drinking water access to 500 families in remote villages through the installation of solar-powered water purification systems. This project will not only improve health outcomes but also reduce the time families spend collecting water, allowing children to attend school and parents to engage in income-generating activities.',
    longDescription: `
      This ambitious project addresses one of the most critical challenges facing rural communities today: access to clean, safe drinking water. Through our partnership with local communities and leveraging innovative solar technology, we're creating sustainable solutions that will benefit generations to come.

      Our approach includes:
      - Installation of 10 solar-powered water purification systems
      - Training local technicians for maintenance and operation
      - Community education programs on water hygiene and health
      - Establishment of water user committees for long-term sustainability
      
      The impact extends far beyond just clean water. By reducing waterborne diseases, we expect to see:
      - 40% reduction in child mortality rates
      - 60% increase in school attendance
      - 30% increase in family income through saved time and better health
      
      Every dollar contributed goes directly to system installation, training, and ongoing support. We provide monthly progress reports with photos and stories from the communities we serve.
    `,
    ngoName: 'WaterAid Global',
    ngoVerified: true,
    category: 'Healthcare',
    location: 'Rural Bangladesh',
    goalAmount: 50000,
    raisedAmount: 32000,
    donorCount: 234,
    daysLeft: 24,
    image: 'https://images.pexels.com/photos/618612/pexels-photo-618612.jpeg',
    gallery: [
      'https://images.pexels.com/photos/618612/pexels-photo-618612.jpeg',
      'https://images.pexels.com/photos/1738986/pexels-photo-1738986.jpeg',
      'https://images.pexels.com/photos/1739855/pexels-photo-1739855.jpeg'
    ],
    milestones: [
      { amount: 10000, description: 'Community assessment and site preparation', completed: true },
      { amount: 25000, description: 'Purchase and transport of purification systems', completed: true },
      { amount: 35000, description: 'Installation of first 5 systems', completed: false },
      { amount: 50000, description: 'Complete installation and training program', completed: false }
    ],
    updates: [
      {
        date: '2024-01-20',
        title: 'Site Assessment Complete',
        description: 'Our team has completed the comprehensive site assessment for all 10 locations. We\'ve identified the optimal placement for each purification system and begun community engagement sessions.',
        image: 'https://images.pexels.com/photos/1738986/pexels-photo-1738986.jpeg'
      },
      {
        date: '2024-01-15',
        title: 'Equipment Procurement Update',
        description: 'We\'ve successfully procured 6 out of 10 solar-powered purification systems. The remaining systems will be delivered next week, keeping us on track for our installation timeline.',
        image: null
      },
      {
        date: '2024-01-10',
        title: 'Project Launch',
        description: 'We\'re excited to officially launch our Clean Water Initiative! Thank you to all our early supporters who have made this possible.',
        image: null
      }
    ]
  };

  const progressPercent = (project.raisedAmount / project.goalAmount) * 100;
  const quickAmounts = [25, 50, 100, 250];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
              <Link to="/projects" className="hover:text-blue-600">Projects</Link>
              <span>/</span>
              <span>{project.category}</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{project.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Heart className="h-4 w-4 mr-1" />
                <span className="font-medium">{project.ngoName}</span>
                {project.ngoVerified && (
                  <CheckCircle className="h-4 w-4 ml-1 text-green-500" />
                )}
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {project.location}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {project.daysLeft} days left
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mb-8">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-96 object-cover rounded-lg mb-4"
            />
            <div className="grid grid-cols-3 gap-4">
              {project.gallery.slice(1).map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                />
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Project</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="whitespace-pre-line text-gray-600">{project.longDescription}</div>
            </div>
          </div>

          {/* Milestones */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Funding Milestones</h2>
            <div className="space-y-4">
              {project.milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-1 ${
                    milestone.completed ? 'bg-green-500' : project.raisedAmount >= milestone.amount ? 'bg-blue-500' : 'bg-gray-300'
                  }`}>
                    {milestone.completed ? (
                      <CheckCircle className="h-4 w-4 text-white" />
                    ) : (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900">${milestone.amount.toLocaleString()}</span>
                      <span className={`text-sm font-medium ${
                        milestone.completed ? 'text-green-600' : project.raisedAmount >= milestone.amount ? 'text-blue-600' : 'text-gray-500'
                      }`}>
                        {milestone.completed ? 'Completed' : project.raisedAmount >= milestone.amount ? 'In Progress' : 'Upcoming'}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Updates */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Updates</h2>
            <div className="space-y-6">
              {project.updates.map((update, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-6 pb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium text-gray-900">{update.title}</span>
                    <span className="text-sm text-gray-500">
                      {new Date(update.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{update.description}</p>
                  {update.image && (
                    <img
                      src={update.image}
                      alt={update.title}
                      className="w-full max-w-md h-48 object-cover rounded-lg"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Donation Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sticky top-4">
            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>${project.raisedAmount.toLocaleString()} raised</span>
                <span>{progressPercent.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{ width: `${Math.min(progressPercent, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Goal: ${project.goalAmount.toLocaleString()}</span>
                <span>{project.daysLeft} days left</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{project.donorCount}</div>
                <div className="text-sm text-gray-600">Donors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{project.daysLeft}</div>
                <div className="text-sm text-gray-600">Days Left</div>
              </div>
            </div>

            {/* Donation Form */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Make a Donation</h3>
              
              {/* Quick Amount Buttons */}
              <div className="grid grid-cols-2 gap-2">
                {quickAmounts.map(amount => (
                  <button
                    key={amount}
                    onClick={() => setDonationAmount(amount.toString())}
                    className={`px-3 py-2 border rounded-lg text-sm font-medium transition-colors ${
                      donationAmount === amount.toString()
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Custom Amount
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="number"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter amount"
                  />
                </div>
              </div>

              {/* Monthly Donation Toggle */}
              <div className="flex items-center">
                <input
                  id="monthly"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="monthly" className="ml-2 block text-sm text-gray-900">
                  Make this a monthly donation
                </label>
              </div>

              {/* Donate Button */}
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Donate ${donationAmount}
              </button>

              {/* Share Buttons */}
              <div className="flex space-x-2 pt-4 border-t border-gray-200">
                <button className="flex-1 flex items-center justify-center space-x-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="h-4 w-4" />
                  <span className="text-sm">Share</span>
                </button>
                <button className="flex-1 flex items-center justify-center space-x-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Flag className="h-4 w-4" />
                  <span className="text-sm">Follow</span>
                </button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Verified NGO
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Monthly reporting
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Tax deductible
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}