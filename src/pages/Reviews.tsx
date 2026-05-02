import React from 'react';
import { motion } from 'framer-motion';
import { Star, Users, Award, ThumbsUp } from 'lucide-react';
import ReviewCard from '../components/ReviewCard';
import { reviews } from '../data/mockData';

const Reviews: React.FC = () => {
  const stats = [
    { icon: Star, value: '4.9', label: 'Average Rating' },
    { icon: Users, value: '2500+', label: 'Happy Trekkers' },
    { icon: Award, value: '98%', label: 'Satisfaction Rate' },
    { icon: ThumbsUp, value: '500+', label: 'Five Star Reviews' },
  ];

  return (
    <div className="min-h-screen bg-off-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-dark-charcoal mb-4">
            What Our Trekkers Say
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Read authentic reviews from adventurers who have experienced the magic of Nepal's 
            mountains with us. Their stories inspire our commitment to excellence.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <stat.icon className="h-8 w-8 text-forest-green mx-auto mb-3" />
              <div className="text-2xl font-bold text-dark-charcoal mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Overall Rating */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-12"
        >
          <div className="text-center">
            <div className="text-6xl font-bold text-forest-green mb-4">4.9</div>
            <div className="flex items-center justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-8 w-8 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-xl text-gray-600 mb-6">Based on 2,500+ verified reviews</p>
            
            {/* Rating Distribution */}
            <div className="max-w-md mx-auto space-y-2">
              {[
                { stars: 5, percentage: 89 },
                { stars: 4, percentage: 8 },
                { stars: 3, percentage: 2 },
                { stars: 2, percentage: 1 },
                { stars: 1, percentage: 0 },
              ].map((rating) => (
                <div key={rating.stars} className="flex items-center">
                  <span className="text-sm text-gray-600 w-8">{rating.stars}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 mx-3">
                    <div
                      className="bg-forest-green h-2 rounded-full"
                      style={{ width: `${rating.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12">{rating.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-forest-green text-white rounded-2xl p-8 mt-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Own Story?</h2>
          <p className="text-xl text-green-100 mb-6">
            Join thousands of satisfied trekkers and start your Himalayan adventure today.
          </p>
          <button className="bg-white text-forest-green px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Start Planning Your Trek
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Reviews;