import React, { useState } from 'react';
import { Calendar, MapPin, Users, DollarSign, Star, Wifi, Coffee, Mic, Car } from 'lucide-react';

interface Venue {
  id: string;
  name: string;
  hotelName: string;
  location: string;
  capacity: number;
  pricePerHour: number;
  rating: number;
  reviews: number;
  image: string;
  amenities: string[];
  availability: 'Available' | 'Limited' | 'Booked';
  description: string;
  ngoDiscount?: number;
  suitableFor: string[];
}

export function EventsPage() {
  const [selectedDate, setSelectedDate] = useState('');
  const [attendeeCount, setAttendeeCount] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const venues: Venue[] = [
    {
      id: '1',
      name: 'Community Impact Hall',
      hotelName: 'Hotel Bangalore International',
      location: 'Bangalore, Karnataka',
      capacity: 300,
      pricePerHour: 180,
      rating: 4.8,
      reviews: 142,
      image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg',
      amenities: ['Wi-Fi', 'Projector', 'Sound System', 'Catering', 'Parking'],
      availability: 'Available',
      description: 'Spacious hall ideal for NGO fundraising galas, awareness campaigns, and large community meetings.',
      ngoDiscount: 25,
      suitableFor: ['Fundraising Galas', 'Awareness Campaigns', 'Annual Meetings', 'Award Ceremonies']
    },
    {
      id: '2',
      name: 'Training & Workshop Center',
      hotelName: 'The Lalit Ashok',
      location: 'Bangalore, Karnataka',
      capacity: 80,
      pricePerHour: 90,
      rating: 4.6,
      reviews: 89,
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
      amenities: ['Wi-Fi', 'Projector', 'Whiteboard', 'Coffee Service'],
      availability: 'Available',
      description: 'Perfect for NGO training programs, skill development workshops, and volunteer orientation sessions.',
      ngoDiscount: 30,
      suitableFor: ['Training Programs', 'Skill Development', 'Volunteer Orientation', 'Board Meetings']
    },
    {
      id: '3',
      name: 'Donor Relations Suite',
      hotelName: 'ITC Windsor',
      location: 'Bangalore, Karnataka',
      capacity: 25,
      pricePerHour: 120,
      rating: 4.9,
      reviews: 67,
      image: 'https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg',
      amenities: ['Wi-Fi', 'Video Conferencing', 'Premium Catering', 'Valet Parking'],
      availability: 'Limited',
      description: 'Elegant space for donor meetings, strategic planning sessions, and high-level NGO discussions.',
      ngoDiscount: 20,
      suitableFor: ['Donor Meetings', 'Strategic Planning', 'Board Meetings', 'Partnership Discussions']
    },
    {
      id: '4',
      name: 'Community Outreach Center',
      hotelName: 'Ramada Bangalore',
      location: 'Bangalore, Karnataka',
      capacity: 150,
      pricePerHour: 70,
      rating: 4.4,
      reviews: 156,
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg',
      amenities: ['Wi-Fi', 'Sound System', 'Stage', 'Basic Catering'],
      availability: 'Available',
      description: 'Affordable venue for community health camps, awareness drives, and grassroots mobilization events.',
      ngoDiscount: 35,
      suitableFor: ['Health Camps', 'Awareness Drives', 'Community Meetings', 'Volunteer Events']
    },
    {
      id: '5',
      name: 'Heritage Fundraising Hall',
      hotelName: 'Taj West End',
      location: 'Bangalore, Karnataka',
      capacity: 500,
      pricePerHour: 300,
      rating: 4.9,
      reviews: 234,
      image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg',
      amenities: ['Wi-Fi', 'Full A/V Setup', 'Luxury Catering', 'Valet Parking', 'Concierge'],
      availability: 'Available',
      description: 'Premium venue for major NGO fundraising galas, charity auctions, and high-profile awareness events.',
      ngoDiscount: 15,
      suitableFor: ['Charity Galas', 'Fundraising Auctions', 'Award Ceremonies', 'Major Campaigns']
    },
    {
      id: '6',
      name: 'Eco-Friendly Conference Space',
      hotelName: 'The Oberoi Bangalore',
      location: 'Bangalore, Karnataka',
      capacity: 120,
      pricePerHour: 110,
      rating: 4.7,
      reviews: 103,
      image: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg',
      amenities: ['Wi-Fi', 'Outdoor Space', 'Sound System', 'Garden Views'],
      availability: 'Available',
      description: 'Sustainable venue perfect for environmental NGO events, tree plantation drives, and eco-awareness programs.',
      ngoDiscount: 25,
      suitableFor: ['Environmental Events', 'Tree Plantation', 'Eco Workshops', 'Sustainability Conferences']
    }
  ];

  const locations = ['all', 'Bangalore, Karnataka', 'Mysore, Karnataka', 'Mangalore, Karnataka', 'Hubli, Karnataka'];

  const filteredVenues = venues.filter(venue => {
    const matchesLocation = selectedLocation === 'all' || venue.location === selectedLocation;
    const matchesCapacity = !attendeeCount || venue.capacity >= parseInt(attendeeCount);
    return matchesLocation && matchesCapacity;
  });

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wi-fi':
        return <Wifi className="h-4 w-4" />;
      case 'coffee service':
      case 'basic catering':
      case 'catering':
      case 'luxury catering':
        return <Coffee className="h-4 w-4" />;
      case 'sound system':
      case 'projector':
      case 'full a/v setup':
        return <Mic className="h-4 w-4" />;
      case 'parking':
      case 'valet parking':
        return <Car className="h-4 w-4" />;
      default:
        return <div className="h-4 w-4 bg-gray-400 rounded-full" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Event Venues</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Find and book premium venue spaces at partner hotels for your NGO events, workshops, fundraisers, and meetings.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Expected Attendees</label>
            <input
              type="number"
              placeholder="Number of guests"
              value={attendeeCount}
              onChange={(e) => setAttendeeCount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              {locations.map(location => (
                <option key={location} value={location}>
                  {location === 'all' ? 'All Locations' : location}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Search Venues
            </button>
          </div>
        </div>
      </div>

      {/* Venues Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredVenues.map(venue => (
          <div key={venue.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative">
              <img
                src={venue.image}
                alt={venue.name}
                className="w-full h-48 object-cover"
              />
              <div className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium ${
                venue.availability === 'Available'
                  ? 'bg-green-500 text-white'
                  : venue.availability === 'Limited'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-red-500 text-white'
              }`}>
                {venue.availability}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{venue.name}</h3>
                  <p className="text-gray-600 font-medium">{venue.hotelName}</p>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    {venue.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">₹{venue.pricePerHour}</div>
                  <div className="text-sm text-gray-500">per hour</div>
                  {venue.ngoDiscount && (
                    <div className="text-xs text-green-600 font-medium">
                      {venue.ngoDiscount}% NGO Discount
                    </div>
                  )}
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4">{venue.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-1" />
                  Up to {venue.capacity} guests
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 ml-1">{venue.rating}</span>
                  <span className="text-sm text-gray-500 ml-1">({venue.reviews} reviews)</span>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Amenities:</h4>
                <div className="flex flex-wrap gap-2">
                  {venue.amenities.map((amenity, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                    >
                      {getAmenityIcon(amenity)}
                      <span className="ml-1">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suitable For */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Perfect for:</h4>
                <div className="flex flex-wrap gap-2">
                  {venue.suitableFor.map((eventType, index) => (
                    <span
                      key={index}
                      className="inline-flex px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-medium"
                    >
                      {eventType}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Book Now
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Request Quote
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredVenues.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No venues found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or date selection.</p>
        </div>
      )}

      {/* Benefits Section */}
      <div className="mt-16 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Why NGOs Choose Namma Karnataka NGO Hub?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <DollarSign className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Up to 35% NGO Discounts</h3>
            <p className="text-gray-600">Exclusive discounted rates for verified NGOs - making quality venues affordable for social causes.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Star className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">NGO-Friendly Venues</h3>
            <p className="text-gray-600">Carefully selected venues experienced in hosting NGO events, fundraisers, and community programs.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Flexible Booking Terms</h3>
            <p className="text-gray-600">Understanding NGO needs with flexible cancellation, payment terms, and last-minute booking options.</p>
          </div>
        </div>
      </div>
    </div>
  );
}