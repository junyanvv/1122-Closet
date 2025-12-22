import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Shirt, ShoppingBag, Users, ArrowRight, Star } from 'lucide-react'
import { useAppStore } from '../store'

const Home: React.FC = () => {
  const { closet, recommendedOutfits } = useAppStore()

  // Core features
  const features = [
    {
      title: 'Smart Wardrobe',
      description: 'AI automatically identifies clothing with intelligent categorization for an organized wardrobe',
      icon: Shirt,
      color: 'from-green-700 to-emerald-600',
      link: '/closet',
      stats: `${closet.length} Items`
    },
    {
      title: 'AI Styling',
      description: 'Intelligent outfit recommendations based on personal style and occasion needs',
      icon: Sparkles,
      color: 'from-stone-700 to-green-700',
      link: '/stylist',
      stats: `${recommendedOutfits.length} Outfits`
    },
    {
      title: 'Second-hand Market',
      description: 'Discover quality pre-owned items nearby and support sustainable fashion',
      icon: ShoppingBag,
      color: 'from-emerald-600 to-green-700',
      link: '/marketplace',
      stats: '156 Items'
    },
    {
      title: 'Fashion Community',
      description: 'Connect with fashion enthusiasts, share styling inspiration, and make new friends',
      icon: Users,
      color: 'from-stone-700 to-emerald-700',
      link: '/community',
      stats: '98 Influencers'
    }
  ]

  // User testimonials
  const testimonials = [
    {
      name: 'Sarah, Marketing Manager',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20woman%20avatar%20confident%20smile&image_size=square',
      content: 'Every morning I used to stress about what to wear. Now with the AI stylist, I can get a perfect work outfit in minutes. It saves me so much time and worry!',
      rating: 5
    },
    {
      name: 'Amy, Fashion Blogger',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20blogger%20avatar%20stylish%20trendy&image_size=square',
      content: 'The second-hand marketplace is amazing! I can find unique pieces I love, contribute to environmental protection, and connect with like-minded fashion enthusiasts.',
      rating: 5
    },
    {
      name: 'Emma, Environmentalist',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=eco%20friendly%20woman%20avatar%20nature%20lover&image_size=square',
      content: 'Through second-hand trading, I not only cleared out unused clothes but also earned extra income. Most importantly, I contributed to environmental protection!',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* 英雄区域 */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-2 tracking-wide">
                <span className="bg-gradient-to-r from-green-700 via-stone-700 to-emerald-600 bg-clip-text text-transparent">
                  Fitura
                </span>
              </h1>
              <div className="text-lg md:text-xl text-gray-800 mb-4 font-bold italic underline decoration-green-500">Fit + Aura</div>
              <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed italic">
                Let AI be your personal fashion consultant - intelligently manage your wardrobe, recommend outfits, 
                discover second-hand treasures, and create a personalized sustainable fashion lifestyle.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/stylist"
                className="bg-gradient-to-r from-green-700 via-stone-700 to-emerald-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-200 flex items-center gap-3"
              >
                <Sparkles className="w-6 h-6" />
                Start AI Styling
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/closet"
                className="bg-white text-gray-800 px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200 border border-stone-200 flex items-center gap-3"
              >
                <Shirt className="w-6 h-6" />
                Manage Wardrobe
              </Link>
            </div>

            {/* 统计数据 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-700 mb-2">100K+</div>
                <div className="text-gray-600">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-emerald-700 mb-2">5M+</div>
                <div className="text-gray-600">Items Managed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-lime-700 mb-2">20M+</div>
                <div className="text-gray-600">Outfit Recommendations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-stone-700 mb-2">1M kg</div>
                <div className="text-gray-600">Carbon Saved</div>
              </div>
            </div>
          </div>
        </div>

        {/* 装饰性背景元素 */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-pink-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-200 rounded-full opacity-40 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-200 rounded-full opacity-35 animate-pulse delay-500"></div>
      </div>

      {/* 核心功能区域 */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            One-Stop Fashion Solution
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From wardrobe management to AI styling, from second-hand trading to community sharing, 
            we provide you with comprehensive intelligent fashion services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Link
                key={index}
                to={feature.link}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-gray-100"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">{feature.stats}</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-pink-500 transition-colors" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* 用户评价区域 */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600">
            Hear from our satisfied users - their happiness is our greatest motivation
          </p>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA区域 */}
      <div className="bg-gradient-to-r from-green-700 via-stone-700 to-emerald-700">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Your Smart Fashion Journey
          </h2>
          <p className="text-xl text-white opacity-90 mb-8 italic">
            Join our fashion community and experience the personalized styling revolution powered by AI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-gray-900 px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-200 flex items-center gap-3"
            >
              Sign Up Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/stylist"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-200"
            >
              Try Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
