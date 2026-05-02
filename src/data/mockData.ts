import { Trek, BlogPost, Review } from '../types';

export const treks: Trek[] = [
  {
    id: '1',
    name: 'Everest Base Camp',
    duration: '14 Days',
    difficulty: 'Challenging',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=600&fit=crop',
    description: 'Experience the ultimate adventure to the base of the world\'s highest mountain.',
    altitude: '5,364m',
    bestSeason: 'March-May, September-November',
    price: '$2,299',
    highlights: [
      'Stunning views of Mount Everest',
      'Sherpa culture and hospitality',
      'Sagarmatha National Park',
      'Tengboche Monastery'
    ],
    itinerary: [
      { day: 1, title: 'Fly to Lukla', description: 'Scenic flight and trek to Phakding', altitude: '2,610m', duration: '3-4 hours' },
      { day: 2, title: 'Trek to Namche Bazaar', description: 'Gateway to Everest region', altitude: '3,440m', duration: '6-7 hours' },
      { day: 3, title: 'Acclimatization Day', description: 'Rest and explore Namche', altitude: '3,440m', duration: 'Rest day' },
      { day: 4, title: 'Acclimatization Day', description: 'Rest and explore Namche', altitude: '3,440m', duration: 'Rest day' },
      { day: 3, title: 'Acclimatization Day', description: 'Rest and explore Namche', altitude: '3,440m', duration: 'Rest day' },
      { day: 3, title: 'Acclimatization Day', description: 'Rest and explore Namche', altitude: '3,440m', duration: 'Rest day' },
      { day: 3, title: 'Acclimatization Day', description: 'Rest and explore Namche', altitude: '3,440m', duration: 'Rest day' },
      { day: 3, title: 'Acclimatization Day', description: 'Rest and explore Namche', altitude: '3,440m', duration: 'Rest day' },
    ],
    videoUrl: 'https://www.youtube.com/embed/p0QQbJqIRC4'
  },
  {
    id: '2',
    name: 'Annapurna Circuit',
    duration: '16 Days',
    difficulty: 'Moderate',
    image: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&h=600&fit=crop',
    description: 'Classic trek around the Annapurna massif with diverse landscapes.',
    altitude: '5,416m',
    bestSeason: 'March-May, September-November',
    price: '$1,899',
    highlights: [
      'Thorong La Pass crossing',
      'Diverse ecosystems',
      'Cultural diversity',
      'Hot springs at Tatopani'
    ],
    itinerary: [
      { day: 1, title: 'Drive to Besisahar', description: 'Start of the circuit', altitude: '760m', duration: '6-7 hours' },
      { day: 2, title: 'Trek to Chame', description: 'Through pine forests', altitude: '2,710m', duration: '6-7 hours' },
    ],
    videoUrl: 'https://www.youtube.com/embed/FiuWQJP-Knw'
  },
  {
    id: '3',
    name: 'Langtang Valley',
    duration: '10 Days',
    difficulty: 'Moderate',
    image: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?w=800&h=600&fit=crop',
    description: 'Beautiful valley trek close to Kathmandu with stunning mountain views.',
    altitude: '4,984m',
    bestSeason: 'March-May, September-November',
    price: '$1,299',
    highlights: [
      'Kyanjin Gompa monastery',
      'Langtang Lirung views',
      'Tamang culture',
      'Cheese factory visit'
    ],
    itinerary: [
      { day: 1, title: 'Drive to Dhunche', description: 'Journey to trailhead', altitude: '1,960m', duration: '7-8 hours' },
      { day: 2, title: 'Trek to Langtang Village', description: 'Through forests', altitude: '3,430m', duration: '6-7 hours' },
    ],
    videoUrl: 'https://www.youtube.com/embed/iTKYXcso2Mo'
  },
  {
    id: '4',
    name: 'Mardi Himal',
    duration: '8 Days',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    description: 'Hidden gem trek with spectacular views of Annapurna and Machapuchare.',
    altitude: '4,500m',
    bestSeason: 'March-May, September-November',
    price: '$899',
    highlights: [
      'Close-up Machapuchare views',
      'Less crowded trails',
      'Rhododendron forests',
      'Sunrise from viewpoints'
    ],
    itinerary: [
      { day: 1, title: 'Drive to Kande', description: 'Start of trek', altitude: '1,770m', duration: '1 hour drive' },
      { day: 2, title: 'Trek to Forest Camp', description: 'Through rhododendron forests', altitude: '2,550m', duration: '5-6 hours' },
    ],
    videoUrl: 'https://www.youtube.com/embed/KfD1sh956u8'
  },
  {
    id: '5',
    name: 'Manaslu Circuit',
    duration: '18 Days',
    difficulty: 'Challenging',
    image: 'https://images.unsplash.com/photo-1611872110600-b619b39fa69d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Remote and less crowded circuit around the eighth highest mountain.',
    altitude: '5,213m',
    bestSeason: 'March-May, September-November',
    price: '$2,599',
    highlights: [
      'Larkya La Pass',
      'Authentic Tibetan culture',
      'Pristine wilderness',
      'Mount Manaslu views'
    ],
    itinerary: [
      { day: 1, title: 'Drive to Soti Khola', description: 'Journey to trailhead', altitude: '700m', duration: '8-9 hours' },
      { day: 2, title: 'Trek to Machha Khola', description: 'Along Budhi Gandaki', altitude: '930m', duration: '6-7 hours' },
    ],
    videoUrl: 'https://www.youtube.com/embed/I2I4EySGYEU'
  },
  {
    id: '6',
    name: 'Gokyo Lakes',
    duration: '12 Days',
    difficulty: 'Moderate',
    image: 'https://images.unsplash.com/photo-1505058439590-d86bd136dcec?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Pristine alpine lakes with spectacular mountain reflections.',
    altitude: '5,357m',
    bestSeason: 'March-May, September-November',
    price: '$1,799',
    highlights: [
      'Sacred Gokyo Lakes',
      'Gokyo Ri summit',
      'Ngozumpa Glacier',
      'Cho Oyu views'
    ],
    itinerary: [
      { day: 1, title: 'Fly to Lukla', description: 'Start of adventure', altitude: '2,840m', duration: '3-4 hours' },
      { day: 2, title: 'Trek to Namche', description: 'Sherpa capital', altitude: '3,440m', duration: '6-7 hours' },
    ],
    videoUrl: 'https://www.youtube.com/embed/nfqKK73XFnI'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Ultimate Guide to Trekking in Nepal',
    excerpt: 'Everything you need to know before embarking on your Himalayan adventure.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    content: `Nepal offers some of the world's most spectacular trekking experiences, from the iconic Everest Base Camp to hidden gems like Mardi Himal. This comprehensive guide will help you prepare for your Himalayan adventure.

## Planning Your Trek

The key to a successful trek in Nepal lies in proper planning. Consider factors like weather, altitude, physical fitness, and cultural sensitivity. The best trekking seasons are typically March-May and September-November, when the weather is clear and stable.

## Essential Preparations

### Physical Fitness
Start training at least 2-3 months before your trek. Focus on cardiovascular endurance, leg strength, and hiking with a loaded backpack. Regular cardio exercises like running, cycling, and swimming will build the stamina you need for long days on the trail.

### Gear and Equipment
Invest in quality trekking gear, especially boots, clothing layers, and a good sleeping bag. The mountain weather can be unpredictable, so being prepared for all conditions is crucial.

### Permits and Documentation
Most trekking areas in Nepal require permits. Research the specific requirements for your chosen route and ensure all documentation is in order before departure.

## Cultural Considerations

Nepal's mountains are home to diverse ethnic communities with rich cultural traditions. Respect local customs, dress modestly when visiting monasteries, and always ask permission before photographing people.

## Safety Tips

- Never trek alone - always go with a guide or group
- Carry emergency communication devices
- Know the signs of altitude sickness
- Have comprehensive travel insurance
- Inform someone of your trekking plans

## Conclusion

Trekking in Nepal is a life-changing experience that combines physical challenge with spiritual enrichment. With proper preparation and respect for the mountains and local culture, your Himalayan adventure will create memories to last a lifetime.`,
    author: 'Sarah Johnson',
    date: '2024-01-15',
    readTime: '8 min read',
    category: 'Guide'
  },
  {
    id: '2',
    title: 'Best Time to Trek in Nepal',
    excerpt: 'Discover the perfect seasons for different trekking routes in Nepal.',
    image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&h=600&fit=crop',
    content: `The timing of your trek can make all the difference between an amazing adventure and a challenging ordeal. Nepal's diverse geography and monsoon climate create distinct seasons that affect trekking conditions throughout the year.

## Spring Season (March-May)

Spring is considered one of the best times for trekking in Nepal. The weather is generally stable, with clear mountain views and comfortable temperatures.

### Advantages:
- Clear mountain views with excellent visibility
- Rhododendrons in full bloom, creating spectacular displays
- Moderate temperatures, perfect for trekking
- Stable weather conditions

### Considerations:
- Popular routes can be crowded
- Accommodation may be more expensive
- Some high passes may still have snow

## Autumn Season (September-November)

Autumn is the most popular trekking season in Nepal, offering the clearest mountain views and most stable weather conditions.

### Advantages:
- Crystal clear mountain views
- Stable weather with minimal precipitation
- Comfortable temperatures during the day
- Excellent visibility for photography

### Considerations:
- Peak season means crowded trails and higher prices
- Accommodation fills up quickly
- Cold nights at higher altitudes

## Winter Season (December-February)

Winter trekking offers unique advantages for those willing to brave the cold.

### Advantages:
- Fewer crowds on popular routes
- Lower accommodation costs
- Clear, crisp mountain views
- Unique winter landscapes

### Considerations:
- Very cold temperatures, especially at night
- Some high-altitude routes may be inaccessible
- Shorter daylight hours
- Risk of snowfall blocking passes

## Monsoon Season (June-August)

While generally not recommended for most treks, some rain-shadow areas like Upper Mustang and Dolpo can be trekked during monsoon.

### Considerations:
- Heavy rainfall and cloudy skies
- Leeches on lower altitude trails
- Risk of landslides and flooding
- Poor mountain visibility

## Route-Specific Recommendations

### Everest Base Camp
Best: October-November, March-May
Avoid: June-September (monsoon)

### Annapurna Circuit
Best: October-November, March-May
Possible: December-February (with proper gear)

### Langtang Valley
Best: October-November, March-May
Good: December-February (lower sections)

## Conclusion

Choose your trekking season based on your priorities: clear views, fewer crowds, or specific experiences like rhododendron blooms. Whatever season you choose, proper preparation and flexibility will ensure a memorable Himalayan adventure.`,
    author: 'Mike Chen',
    date: '2024-01-10',
    readTime: '6 min read',
    category: 'Planning'
  },
  {
    id: '3',
    title: 'Essential Gear for High Altitude Trekking',
    excerpt: 'Complete packing list for safe and comfortable trekking above 4000m.',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop',
    content: `High altitude trekking requires specific gear to ensure safety, comfort, and success. This comprehensive guide covers everything you need for treks above 4000 meters.

## Clothing System

### Base Layers
- Merino wool or synthetic moisture-wicking underwear
- Long-sleeve base layer tops (2-3 pieces)
- Thermal leggings for cold conditions

### Insulation Layers
- Fleece or down jacket for warmth
- Insulated pants for extreme cold
- Warm hat and gloves (multiple pairs)

### Outer Shell
- Waterproof, breathable jacket
- Waterproof pants
- Gaiters to keep snow out of boots

## Footwear

### Trekking Boots
- Waterproof, insulated mountaineering boots
- Broken in before the trek
- Compatible with crampons if needed

### Camp Shoes
- Lightweight shoes or sandals for camp
- Down booties for extreme cold

### Socks
- Wool or synthetic hiking socks (5-7 pairs)
- Liner socks to prevent blisters

## Sleep System

### Sleeping Bag
- Rated for temperatures 10°C below expected minimum
- Down fill for better warmth-to-weight ratio
- Compression sack for packing

### Sleeping Pad
- Insulated pad with high R-value
- Closed-cell foam backup pad

## Technical Equipment

### Navigation
- GPS device or smartphone with offline maps
- Compass and paper maps as backup
- Altimeter for altitude tracking

### Safety Equipment
- Headlamp with extra batteries
- Emergency whistle
- First aid kit with altitude sickness medication
- Emergency shelter or bivy

## Personal Care

### Sun Protection
- High SPF sunscreen (30+ SPF)
- Lip balm with UV protection
- Glacier glasses and regular sunglasses

### Hygiene
- Biodegradable soap
- Quick-dry towel
- Wet wipes for cleaning

## Electronics

### Power Management
- Power bank with high capacity
- Solar charger for extended trips
- Universal charging cables

### Communication
- Satellite communicator for emergencies
- Two-way radios for group communication

## Packing Tips

1. **Weight Distribution**: Keep heavy items close to your back
2. **Accessibility**: Pack frequently used items in easily accessible pockets
3. **Waterproofing**: Use dry bags for critical items
4. **Redundancy**: Carry backup for essential items

## Gear Testing

Never use untested gear on a major trek. Test all equipment during training hikes to ensure:
- Proper fit and comfort
- Functionality in various conditions
- Compatibility with other gear

## Conclusion

Quality gear is an investment in your safety and enjoyment. While the initial cost may be high, proper equipment will serve you well for many adventures and could save your life in extreme conditions.

Remember: the mountains don't care about your schedule, but they do respect proper preparation.`,
    author: 'Emma Wilson',
    date: '2024-01-05',
    readTime: '10 min read',
    category: 'Gear'
  }
];

export const reviews: Review[] = [
  {
    id: '1',
    name: 'David Thompson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    comment: 'Absolutely incredible experience! The views were breathtaking and our guide was fantastic. Highly recommend this trek to anyone seeking adventure.',
    trek: 'Everest Base Camp',
    date: '2024-01-20'
  },
  {
    id: '2',
    name: 'Lisa Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    comment: 'Perfect organization and amazing landscapes. The Annapurna Circuit exceeded all my expectations. Thank you for this unforgettable journey!',
    trek: 'Annapurna Circuit',
    date: '2024-01-18'
  },
  {
    id: '3',
    name: 'James Park',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    comment: 'Beautiful hidden gem! Mardi Himal offered stunning views with fewer crowds. Great for those seeking a more peaceful trekking experience.',
    trek: 'Mardi Himal',
    date: '2024-01-15'
  },
  {
    id: '4',
    name: 'Anna Mueller',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    comment: 'Langtang Valley was absolutely magical. The local culture, mountain views, and hospitality were beyond amazing. Will definitely come back!',
    trek: 'Langtang Valley',
    date: '2024-01-12'
  }
];