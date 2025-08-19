import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Heart, MapPin, Target, Clock } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  ngoName: string;
  category: string;
  location: string;
  goalAmount: number;
  raisedAmount: number;
  daysLeft: number;
  image: string;
  verified: boolean;
}

export function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  // Mock data
  const projects: Project[] = [
    {
      id: '1',
      title: 'Clean Water for Rural Communities',
      description: 'Providing safe drinking water access to 500 families in remote villages through solar-powered water purification systems.',
      ngoName: 'WaterAid Global',
      category: 'Healthcare',
      location: 'Bangladesh',
      goalAmount: 50000,
      raisedAmount: 32000,
      daysLeft: 24,
      image: 'https://images.pexels.com/photos/618612/pexels-photo-618612.jpeg',
      verified: true
    },
    {
      id: '2',
      title: 'Education for All Children',
      description: 'Building schools and providing educational materials for underprivileged children in urban slums.',
      ngoName: 'Teach for Tomorrow',
      category: 'Education',
      location: 'India',
      goalAmount: 25000,
      raisedAmount: 18500,
      daysLeft: 45,
      image: 'https://images.pexels.com/photos/8613080/pexels-photo-8613080.jpeg',
      verified: true
    },
    {
      id: '3',
      title: 'Forest Restoration Initiative',
      description: 'Planting native trees and restoring degraded forest ecosystems to combat climate change.',
      ngoName: 'Green Earth Foundation',
      category: 'Environment',
      location: 'Brazil',
      goalAmount: 75000,
      raisedAmount: 42000,
      daysLeft: 60,
      image: 'https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg',
      verified: true
    },
    {
      id: '4',
      title: 'Emergency Food Distribution',
      description: 'Providing nutritious meals and emergency food packages to families affected by natural disasters.',
      ngoName: 'Global Relief Network',
      category: 'Disaster Relief',
      location: 'Philippines',
      goalAmount: 40000,
      raisedAmount: 28000,
      daysLeft: 12,
      image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg',
      verified: true
    }
  ];

  const categories = [
    'all',
    'Education',
    'Healthcare',
    'Environment',
    'Poverty',
    'Disaster Relief',
    'Human Rights'
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.ngoName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'goal':
        return b.goalAmount - a.goalAmount;
      case 'progress':
        return (b.raisedAmount / b.goalAmount) - (a.raisedAmount / a.goalAmount);
      case 'urgent':
        return a.daysLeft - b.daysLeft;
      default:
        return 0;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover Projects</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Support verified NGO projects making real impact around the world. Every donation is tracked and reported transparently.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[180px]"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[150px]"
            >
              <option value="recent">Recent</option>
              <option value="goal">Funding Goal</option>
              <option value="progress">Progress</option>
              <option value="urgent">Most Urgent</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedProjects.map(project => {
          const progressPercent = (project.raisedAmount / project.goalAmount) * 100;
          
          return (
            <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                {project.verified && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    ✓ Verified
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                  {project.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{project.description}</p>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Heart className="h-4 w-4 mr-2" />
                    {project.ngoName}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {project.location}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>${project.raisedAmount.toLocaleString()} raised</span>
                    <span>{progressPercent.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(progressPercent, 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>Goal: ${project.goalAmount.toLocaleString()}</span>
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {project.daysLeft} days left
                    </span>
                  </div>
                </div>

                <Link
                  to={`/projects/${project.id}`}
                  className="block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors mt-4"
                >
                  View Project
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {sortedProjects.length === 0 && (
        <div className="text-center py-12">
          <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
          <p className="text-gray-600">Try adjusting your search terms or filters.</p>
        </div>
      )}
    </div>
  );
}