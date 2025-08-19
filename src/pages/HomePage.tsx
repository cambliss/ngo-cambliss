import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, ShoppingBag, Calendar, TrendingUp, Shield, Globe, Search, Star, MapPin } from 'lucide-react';

export function HomePage() {
  const features = [
    {
      icon: Heart,
      title: 'Zero Commission',
      titleKannada: 'ಶೂನ್ಯ ಕಮಿಷನ್',
      description: 'Every rupee you give goes directly to the cause.',
      descriptionKannada: 'ನೀವು ನೀಡುವ ಪ್ರತಿ ರೂಪಾಯಿ ನೇರವಾಗಿ ಕಾರಣಕ್ಕೆ ಹೋಗುತ್ತದೆ.'
    },
    {
      icon: Shield,
      title: 'Government-Verified NGOs',
      titleKannada: 'ಸರ್ಕಾರಿ ಪರಿಶೀಲಿತ ಎನ್‌ಜಿಒಗಳು',
      description: 'Trust and transparency in every project.',
      descriptionKannada: 'ಪ್ರತಿ ಯೋಜನೆಯಲ್ಲಿ ನಂಬಿಕೆ ಮತ್ತು ಪಾರದರ್ಶಕತೆ.'
    },
    {
      icon: Globe,
      title: 'Local Language Support',
      titleKannada: 'ಸ್ಥಳೀಯ ಭಾಷಾ ಬೆಂಬಲ',
      description: 'Browse and donate in Kannada or English.',
      descriptionKannada: 'ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬ್ರೌಸ್ ಮಾಡಿ ಮತ್ತು ದೇಣಿಗೆ ನೀಡಿ.'
    },
    {
      icon: TrendingUp,
      title: 'All-in-One Platform',
      titleKannada: 'ಎಲ್ಲವೂ ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ',
      description: 'Fundraisers, NGO marketplace, and event booking in one place.',
      descriptionKannada: 'ಧನಸಂಗ್ರಹ, ಎನ್‌ಜಿಒ ಮಾರುಕಟ್ಟೆ, ಮತ್ತು ಕಾರ್ಯಕ್ರಮ ಬುಕಿಂಗ್ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ.'
    }
  ];

  const howItWorksSteps = [
    {
      icon: Search,
      title: 'Find a Cause',
      titleKannada: 'ಕಾರಣ ಹುಡುಕಿ',
      description: 'Browse projects from verified Karnataka NGOs – from rural education to healthcare to environment.',
      descriptionKannada: 'ಪರಿಶೀಲಿತ ಕರ್ನಾಟಕ ಎನ್‌ಜಿಒಗಳ ಯೋಜನೆಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ - ಗ್ರಾಮೀಣ ಶಿಕ್ಷಣದಿಂದ ಆರೋಗ್ಯ ಸೇವೆ ಮತ್ತು ಪರಿಸರದವರೆಗೆ.'
    },
    {
      icon: Heart,
      title: 'Donate or Buy',
      titleKannada: 'ದೇಣಿಗೆ ನೀಡಿ ಅಥವಾ ಖರೀದಿಸಿ',
      description: 'Support projects directly or shop handmade goods from NGO artisans.',
      descriptionKannada: 'ಯೋಜನೆಗಳನ್ನು ನೇರವಾಗಿ ಬೆಂಬಲಿಸಿ ಅಥವಾ ಎನ್‌ಜಿಒ ಕುಶಲಕರ್ಮಿಗಳ ಕೈಯಿಂದ ತಯಾರಿಸಿದ ವಸ್ತುಗಳನ್ನು ಖರೀದಿಸಿ.'
    },
    {
      icon: TrendingUp,
      title: 'See the Impact',
      titleKannada: 'ಬದಲಾವಣೆಯನ್ನು ನೋಡಿ',
      description: 'Track how your contribution changes lives through updates & reports.',
      descriptionKannada: 'ನಿಮ್ಮ ಕೊಡುಗೆ ಹೇಗೆ ಜೀವನವನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಅಪ್‌ಡೇಟ್‌ಗಳು ಮತ್ತು ವರದಿಗಳ ಮೂಲಕ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              Namma Karnataka NGO Hub
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
              ನಮ್ಮ ಕರ್ನಾಟಕ ಎನ್‌ಜಿಒ ಹಬ್
            </h2>
            <p className="text-xl text-gray-700 font-medium mb-4">
              One State. One Platform. Infinite Impact.
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              Connecting Karnataka's NGOs with donors, buyers, and event spaces – all in one place.
            </p>
            <p className="text-lg text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
              ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಎನ್‌ಜಿಒಗಳನ್ನು ದಾನಿಗಳು, ಖರೀದಿದಾರರು, ಹಾಗೂ ಕಾರ್ಯಕ್ರಮ ಸ್ಥಳಗಳೊಂದಿಗೆ ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ಜೋಡಿಸುತ್ತೇವೆ.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup?role=ngo_admin"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Post Your Project
                <span className="block text-sm font-normal">ನಿಮ್ಮ ಯೋಜನೆಯನ್ನು ಪ್ರಕಟಿಸಿ</span>
              </Link>
              <Link
                to="/projects"
                className="bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Donate Now
                <span className="block text-sm font-normal">ಈಗ ದೇಣಿಗೆ ನೀಡಿ</span>
              </Link>
              <Link
                to="/marketplace"
                className="bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Explore Marketplace
                <span className="block text-sm font-normal">ಮಾರುಕಟ್ಟೆ ನೋಡಿ</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">1,250+</div>
              <div className="text-gray-600">Verified NGOs</div>
              <div className="text-sm text-gray-500">ಪರಿಶೀಲಿತ ಎನ್‌ಜಿಒಗಳು</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">₹2.8Cr+</div>
              <div className="text-gray-600">Funds Raised</div>
              <div className="text-sm text-gray-500">ಸಂಗ್ರಹಿಸಿದ ಹಣ</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">15,000+</div>
              <div className="text-gray-600">Active Donors</div>
              <div className="text-sm text-gray-500">ಸಕ್ರಿಯ ದಾನಿಗಳು</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">500+</div>
              <div className="text-gray-600">Partner Venues</div>
              <div className="text-sm text-gray-500">ಪಾಲುದಾರ ಸ್ಥಳಗಳು</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Namma Karnataka NGO Hub Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">For Karnataka, By Karnataka, With Pride.</h2>
            <h3 className="text-3xl font-bold text-blue-600 mb-8">ಕರ್ನಾಟಕಕ್ಕಾಗಿ, ಕರ್ನಾಟಕದವರಿಂದ, ಗೌರವದಿಂದ.</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center">
                <feature.icon className="h-12 w-12 text-blue-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <h4 className="text-lg font-medium text-blue-600 mb-3">{feature.titleKannada}</h4>
                <p className="text-gray-600 leading-relaxed mb-2">{feature.description}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.descriptionKannada}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple Steps to Create Big Change.</h2>
            <h3 className="text-3xl font-bold text-green-600 mb-8">ಸಣ್ಣ ಹೆಜ್ಜೆಗಳು – ದೊಡ್ಡ ಬದಲಾವಣೆ.</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {howItWorksSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 rounded-full p-6 w-24 h-24 flex items-center justify-center mx-auto mb-6">
                  <step.icon className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <h4 className="text-xl font-medium text-blue-600 mb-4">{step.titleKannada}</h4>
                <p className="text-gray-600 leading-relaxed mb-2">{step.description}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{step.descriptionKannada}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketplace Section */}
      <section className="py-20 bg-gradient-to-r from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Handmade in Karnataka. Heartmade for the World.</h2>
            <h3 className="text-3xl font-bold text-orange-600 mb-8">ಕರ್ನಾಟಕದಲ್ಲಿ ಕೈಯಿಂದ ತಯಾರಿಸಿದದು – ಹೃದಯದಿಂದ ವಿಶ್ವಕ್ಕೆ.</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              From handloom sarees in Ilkal to organic coffee from Chikmagalur – buy authentic products while supporting local NGOs.
            </p>
            <Link
              to="/marketplace"
              className="inline-flex items-center bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <ShoppingBag className="h-6 w-6 mr-2" />
              Explore Marketplace
              <span className="ml-2">ಮಾರುಕಟ್ಟೆ ನೋಡಿ</span>
            </Link>
          </div>
          
          {/* Sample Products Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <img src="https://images.pexels.com/photos/1007018/pexels-photo-1007018.jpeg" alt="Handwoven products" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-2">Handwoven Textiles</h4>
                <p className="text-gray-600 text-sm">Traditional Karnataka handloom products</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <img src="https://images.pexels.com/photos/33629/honey-yellow-sweet-organic.jpg" alt="Organic products" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-2">Organic Products</h4>
                <p className="text-gray-600 text-sm">Farm-fresh organic goods from rural Karnataka</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <img src="https://images.pexels.com/photos/1246955/pexels-photo-1246955.jpeg" alt="Handicrafts" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-2">Handicrafts</h4>
                <p className="text-gray-600 text-sm">Beautiful handicrafts supporting artisan communities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Booking Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Host Your NGO Events with Ease.</h2>
            <h3 className="text-3xl font-bold text-purple-600 mb-8">ನಿಮ್ಮ ಎನ್‌ಜಿಒ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಸುಲಭವಾಗಿ ನಡೆಸಿ.</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Book government-partnered hotels, convention halls, and community spaces for NGO events, training sessions, and fundraisers. Special NGO rates available.
            </p>
            <Link
              to="/events"
              className="inline-flex items-center bg-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Calendar className="h-6 w-6 mr-2" />
              Book an Event Space
              <span className="ml-2">ಕಾರ್ಯಕ್ರಮ ಸ್ಥಳವನ್ನು ಬುಕ್ ಮಾಡಿ</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Local Pride Section */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">From Karnataka to the World.</h2>
            <h3 className="text-3xl font-bold text-green-600 mb-8">ಕರ್ನಾಟಕದಿಂದ ವಿಶ್ವಕ್ಕೆ.</h3>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We believe Karnataka's NGOs deserve a global stage. Whether it's a village school project or an environmental campaign, Namma Karnataka NGO Hub connects you to supporters everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Be Part of the Change.</h2>
          <h3 className="text-3xl font-bold text-blue-100 mb-8">ಬದಲಾವಣೆಯ ಭಾಗವಾಗಿರಿ.</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="text-xl font-semibold text-white mb-3">For NGOs</h4>
              <p className="text-blue-100 mb-4">Sign up, get verified, post your project or products.</p>
              <p className="text-blue-200 text-sm">ಸೈನ್ ಅಪ್ ಮಾಡಿ, ಪರಿಶೀಲನೆ ಪಡೆಯಿರಿ, ನಿಮ್ಮ ಯೋಜನೆ ಅಥವಾ ಉತ್ಪನ್ನಗಳನ್ನು ಪೋಸ್ಟ್ ಮಾಡಿ.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="text-xl font-semibold text-white mb-3">For Donors</h4>
              <p className="text-blue-100 mb-4">Discover causes you care about and make a difference today.</p>
              <p className="text-blue-200 text-sm">ನಿಮಗೆ ಕಾಳಜಿಯಿರುವ ಕಾರಣಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ ಮತ್ತು ಇಂದೇ ಬದಲಾವಣೆ ಮಾಡಿ.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup?role=ngo_admin"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-all"
            >
              Join as NGO
              <span className="block text-sm font-normal">ಎನ್‌ಜಿಒ ಆಗಿ ಸೇರಿ</span>
            </Link>
            <Link
              to="/signup?role=donor"
              className="bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-800 transition-all border-2 border-blue-500"
            >
              Start Donating
              <span className="block text-sm font-normal">ದೇಣಿಗೆ ಪ್ರಾರಂಭಿಸಿ</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">Namma Karnataka NGO Hub</span>
              </div>
              <p className="text-gray-400 mb-4">
                Connecting Karnataka's NGOs with supporters worldwide.
              </p>
              <p className="text-gray-400 text-sm">
                ಕರ್ನಾಟಕದ ಎನ್‌ಜಿಒಗಳನ್ನು ವಿಶ್ವಾದ್ಯಂತ ಬೆಂಬಲಿಗರೊಂದಿಗೆ ಜೋಡಿಸುತ್ತಿದೆ.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
                <li><Link to="/marketplace" className="hover:text-white transition-colors">Marketplace</Link></li>
                <li><Link to="/events" className="hover:text-white transition-colors">Events</Link></li>
                <li><Link to="/signup" className="hover:text-white transition-colors">Join Us</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Partners</h4>
              <p className="text-gray-400 text-sm mb-2">Government of Karnataka</p>
              <p className="text-gray-400 text-sm mb-2">Partner Hotels & Venues</p>
              <p className="text-gray-400 text-sm mb-4">Payment Partners</p>
              <div className="flex space-x-4">
                <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors">
                  English
                </button>
                <button className="bg-gray-700 text-white px-3 py-1 rounded text-sm hover:bg-gray-600 transition-colors">
                  ಕನ್ನಡ
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Namma Karnataka NGO Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}