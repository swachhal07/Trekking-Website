import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Mountain, Star } from 'lucide-react';
import { Trek } from '../types';

interface TrekCardProps {
  trek: Trek;
}

const TrekCard: React.FC<TrekCardProps> = ({ trek }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      case 'Challenging': return 'bg-orange-100 text-orange-800';
      case 'Extreme': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="relative overflow-hidden">
        <img
          src={trek.image}
          alt={trek.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(trek.difficulty)}`}>
            {trek.difficulty}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
          <span className="text-sm font-semibold text-dark-charcoal">{trek.price}</span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-dark-charcoal mb-2 group-hover:text-forest-green transition-colors">
          {trek.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {trek.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1 text-gray-500">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">{trek.duration}</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-500">
            <Mountain className="h-4 w-4" />
            <span className="text-sm">{trek.altitude}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-sm text-gray-500 ml-1">(4.9)</span>
          </div>
          <Link
            to={`/trek/${trek.id}`}
            className="bg-forest-green text-white px-6 py-2 rounded-lg hover:bg-forest-green/90 transition-colors text-sm font-medium"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TrekCard;