import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, Mountain, Clock, Users, Star, ArrowLeft, 
  MapPin, Thermometer, Backpack, Heart, Share2 
} from 'lucide-react';
import { treks } from '../data/mockData';

const TrekDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('overview');
  const [isBookmarked, setIsBookmarked] = useState(false);
  
  const trek = treks.find(t => t.id === id);

  if (!trek) {
    return (
      <div className="min-h-screen bg-off-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-dark-charcoal mb-4">Trek not found</h1>
          <Link to="/treks" className="text-forest-green hover:underline">
            Back to all treks
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'preparation', label: 'Preparation' },
  ];

  return (
    <div className="min-h-screen bg-off-white pt-16">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={trek.image}
          alt={trek.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        <div className="absolute bottom-8 left-8 text-white">
          <Link
            to="/treks"
            className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Treks
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{trek.name}</h1>
          <p className="text-xl text-gray-200">{trek.description}</p>
        </div>

        <div className="absolute top-8 right-8 flex space-x-2">
          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`p-3 rounded-full transition-colors ${
              isBookmarked ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Heart className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
          <button className="p-3 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors">
            <Share2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Key Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6 mb-8"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <Calendar className="h-8 w-8 text-forest-green mx-auto mb-2" />
                  <div className="text-2xl font-bold text-dark-charcoal">{trek.duration}</div>
                  <div className="text-sm text-gray-600">Duration</div>
                </div>
                <div className="text-center">
                  <Mountain className="h-8 w-8 text-forest-green mx-auto mb-2" />
                  <div className="text-2xl font-bold text-dark-charcoal">{trek.altitude}</div>
                  <div className="text-sm text-gray-600">Max Altitude</div>
                </div>
                <div className="text-center">
                  <Thermometer className="h-8 w-8 text-forest-green mx-auto mb-2" />
                  <div className="text-2xl font-bold text-dark-charcoal">{trek.difficulty}</div>
                  <div className="text-sm text-gray-600">Difficulty</div>
                </div>
                <div className="text-center">
                  <Users className="h-8 w-8 text-forest-green mx-auto mb-2" />
                  <div className="text-2xl font-bold text-dark-charcoal">2-16</div>
                  <div className="text-sm text-gray-600">Group Size</div>
                </div>
              </div>
            </motion.div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
              <div className="border-b">
                <nav className="flex space-x-8 px-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? 'border-forest-green text-forest-green'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {activeTab === 'overview' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bold text-dark-charcoal mb-4">About This Trek</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {trek.description} This incredible journey takes you through diverse landscapes, 
                      from lush forests to alpine meadows, offering spectacular mountain views and 
                      cultural experiences that will create memories to last a lifetime.
                    </p>

                    <h4 className="text-xl font-semibold text-dark-charcoal mb-4">Highlights</h4>
                    <ul className="space-y-2 mb-6">
                      {trek.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start">
                          <Star className="h-5 w-5 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-dark-charcoal mb-2">Best Season</h4>
                        <p className="text-gray-600">{trek.bestSeason}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-dark-charcoal mb-2">Maximum Altitude</h4>
                        <p className="text-gray-600">{trek.altitude}</p>
                      </div>
                    </div>

                    {trek.videoUrl && (
                      <div className="mt-8">
                        <h4 className="text-xl font-semibold text-dark-charcoal mb-4">Trek Preview</h4>
                        <div className="relative rounded-2xl overflow-hidden">
                          <iframe
                            src={trek.videoUrl}
                            title={`${trek.name} Preview`}
                            className="w-full h-80"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'itinerary' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bold text-dark-charcoal mb-6">Day by Day Itinerary</h3>
                    <div className="space-y-6">
                      {trek.itinerary.map((day, index) => (
                        <div key={index} className="border border-gray-200 rounded-xl p-6">
                          <div className="flex items-start">
                            <div className="bg-forest-green text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">
                              {day.day}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-semibold text-dark-charcoal mb-2">{day.title}</h4>
                              <p className="text-gray-600 mb-3">{day.description}</p>
                              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                <div className="flex items-center">
                                  <Mountain className="h-4 w-4 mr-1" />
                                  {day.altitude}
                                </div>
                                <div className="flex items-center">
                                  <Clock className="h-4 w-4 mr-1" />
                                  {day.duration}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'preparation' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bold text-dark-charcoal mb-6">Preparation Guide</h3>
                    
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-xl font-semibold text-dark-charcoal mb-4 flex items-center">
                          <Backpack className="h-5 w-5 mr-2 text-forest-green" />
                          Essential Gear
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            'Waterproof trekking boots',
                            'Insulated sleeping bag (-15°C)',
                            'Waterproof jacket and pants',
                            'Warm layers (down jacket)',
                            'Trekking poles',
                            'Headlamp with extra batteries',
                            'Water bottles/hydration system',
                            'First aid kit',
                            'Sunglasses and sunscreen',
                            'Personal medications'
                          ].map((item, index) => (
                            <div key={index} className="flex items-center">
                              <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                              <span className="text-gray-600">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xl font-semibold text-dark-charcoal mb-4">Physical Preparation</h4>
                        <p className="text-gray-600 mb-4">
                          Start training at least 2-3 months before your trek. Focus on cardiovascular endurance, 
                          leg strength, and hiking with a loaded backpack.
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-sky-blue rounded-full mr-3 mt-2"></div>
                            <span className="text-gray-600">Regular cardio exercise (running, cycling, swimming)</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-sky-blue rounded-full mr-3 mt-2"></div>
                            <span className="text-gray-600">Strength training for legs and core</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-sky-blue rounded-full mr-3 mt-2"></div>
                            <span className="text-gray-600">Practice hikes with increasing difficulty</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Trek Info Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-forest-green mb-2">{trek.price}</div>
                  <div className="text-sm text-gray-600">per person</div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium">{trek.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Difficulty</span>
                    <span className="font-medium">{trek.difficulty}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Group Size</span>
                    <span className="font-medium">2-16 people</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Rating</span>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-sm text-gray-600 ml-1">(4.9)</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="w-full bg-forest-green text-white py-3 px-4 rounded-xl font-semibold hover:bg-forest-green/90 transition-colors text-center block"
                >
                  Get More Information
                </Link>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h3 className="text-lg font-semibold text-dark-charcoal mb-4">Need Help?</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-forest-green mr-3" />
                    <span className="text-sm text-gray-600">Lakeside, Pokhara</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-forest-green mr-3" />
                    <span className="text-sm text-gray-600">24/7 Support</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrekDetail;