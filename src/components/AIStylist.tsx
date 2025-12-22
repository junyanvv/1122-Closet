import React, { useState, useEffect } from 'react'
import { useAppStore } from '../store'
import { Sparkles, Heart, Share2, RefreshCw, Settings, ShoppingBag, ExternalLink, Sun, CloudRain, Wind, Snowflake, Flame, Dumbbell, Music2, Users, Shirt, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Outfit } from '../store'

const AIStylist: React.FC = () => {
  const { 
    selectedItems, 
    recommendedOutfits, 
    generateOutfits,
    clearSelection 
  } = useAppStore()
  
  const [sceneInput, setSceneInput] = useState('')
  const [weather, setWeather] = useState('warm')
  const [occasion, setOccasion] = useState('casual')
  const [colorTheme, setColorTheme] = useState('orange')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Generate initial outfits on component mount
  useEffect(() => {
    if (recommendedOutfits.length === 0) {
      generateOutfits()
    }
  }, [generateOutfits, recommendedOutfits.length])

  const weatherChips = [
    { value: 'warm', label: 'Warm', icon: Flame },
    { value: 'hot_sun', label: 'Hot Sun', icon: Sun },
    { value: 'rainy', label: 'Rainy', icon: CloudRain },
    { value: 'huge_wind', label: 'Huge Wind', icon: Wind },
    { value: 'cold', label: 'Cold', icon: Snowflake }
  ]

  const occasionChips = [
    { value: 'casual', label: 'Casual', icon: Shirt },
    { value: 'dating', label: 'Dating', icon: Heart },
    { value: 'sports', label: 'Sports', icon: Dumbbell },
    { value: 'concert', label: 'Concert', icon: Music2 },
    { value: 'citywalking', label: 'Citywalking', icon: Building2 },
    { value: 'reunion', label: 'Reunion', icon: Users }
  ]

  const colorChips = [
    { value: 'purple', label: 'Purple', className: 'bg-purple-500' },
    { value: 'orange', label: 'Orange', className: 'bg-orange-500' },
    { value: 'rose', label: 'Rose', className: 'bg-rose-500' },
    { value: 'amber', label: 'Amber', className: 'bg-amber-500' }
  ]

  // Handle AI outfit generation
  const handleGenerateOutfit = () => {
    generateOutfits()
  }

  // Share outfit
  const handleShareOutfit = (outfit: Outfit) => {
    if (navigator.share) {
      navigator.share({
        title: `Smart Outfit Recommendation - ${outfit.name}`,
        text: `Today's recommended outfit: ${outfit.name}, perfect for ${outfit.occasion} occasions, ${outfit.style} style`,
        url: window.location.href
      })
    } else {
      // Copy to clipboard
      navigator.clipboard.writeText(`Today's recommended outfit: ${outfit.name}, perfect for ${outfit.occasion} occasions, ${outfit.style} style`)
      alert('Outfit plan copied to clipboard')
    }
  }

  // Save outfit
  const handleSaveOutfit = () => {
    alert('Outfit plan saved to your favorites')
  }

  // Refresh recommendations
  const handleRefreshOutfit = async () => {
    setIsRefreshing(true)
    // Add a small delay to show loading state
    await new Promise(resolve => setTimeout(resolve, 500))
    generateOutfits()
    setIsRefreshing(false)
  }

  // Get weather icon
  const getWeatherIcon = (w: string) => {
    if (w.toLowerCase() === 'sunny') return '☀️'
    if (w.toLowerCase() === 'cloudy') return '☁️'
    if (w.toLowerCase() === 'rainy') return '🌧️'
    if (w.toLowerCase() === 'cold') return '❄️'
    return '☀️'
  }

  // Mock AI-recommended items not in user's closet
  const mockRecommendedItems = [
    {
      id: 'ai-1',
      title: 'Navy Blue Blazer',
      description: 'Professional blazer perfect for business casual looks',
      price: 89,
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=navy%20blue%20blazer%20professional%20business%20casual&image_size=square',
      category: 'outerwear',
      condition: 'like_new',
      brand: 'Banana Republic',
      reason: 'AI recommends this to complete your professional outfit',
      matchScore: 92
    },
    {
      id: 'ai-2',
      title: 'White Cotton Shirt',
      description: 'Classic white shirt, essential for versatile styling',
      price: 45,
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=white%20cotton%20shirt%20classic%20versatile&image_size=square',
      category: 'tops',
      condition: 'good',
      brand: 'Uniqlo',
      reason: 'Perfect match for your existing bottoms',
      matchScore: 88
    },
    {
      id: 'ai-3',
      title: 'Brown Leather Belt',
      description: 'Genuine leather belt to elevate your outfit',
      price: 35,
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=brown%20leather%20belt%20genuine%20classic&image_size=square',
      category: 'accessories',
      condition: 'like_new',
      brand: 'Coach',
      reason: 'Complements your casual and formal looks',
      matchScore: 85
    },
    {
      id: 'ai-4',
      title: 'Gray Wool Scarf',
      description: 'Cozy wool scarf for autumn/winter styling',
      price: 28,
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=gray%20wool%20scarf%20cozy%20autumn%20winter&image_size=square',
      category: 'accessories',
      condition: 'good',
      brand: 'Zara',
      reason: 'Recommended based on current weather preferences',
      matchScore: 82
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-stone-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                <div className="bg-gradient-to-r from-green-700 to-stone-700 text-white p-2 rounded-xl">
                  <Sparkles className="w-6 h-6" />
                </div>
AI Smart Stylist
              </h1>
              <p className="text-gray-600">Let AI recommend the best outfit combinations for you</p>
            </div>
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="bg-stone-100 text-stone-800 px-4 py-2 rounded-xl hover:bg-stone-200 transition-all flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
Advanced Settings
            </button>
          </div>

          {/* Selected items hint */}
          {selectedItems.length > 0 && (
            <div className="bg-gradient-to-r from-green-50 to-stone-50 border border-green-200 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-green-800 mb-1">Selected {selectedItems.length} items</h3>
                  <p className="text-green-700 text-sm">AI will recommend outfits based on these items</p>
                </div>
                <button
                  onClick={clearSelection}
                  className="text-green-700 hover:text-green-900 text-sm font-medium"
                >
Clear Selection
                </button>
              </div>
            </div>
          )}
        </div>

          {/* Scene input area */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-4 tracking-wide">🎯 Describe Your Styling Needs</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2 underline decoration-amber-500">Natural Language Description (Optional)</label>
              <textarea
                value={sceneInput}
                onChange={(e) => setSceneInput(e.target.value)}
                placeholder="For example: Going to an art exhibition tomorrow, want French casual style, weather around 20 degrees..."
                className="w-full p-4 border border-rose-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none italic"
                rows={3}
              />
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm font-semibold text-gray-800 mb-2">今日天气</div>
                <div className="flex flex-wrap gap-2">
                  {weatherChips.map(chip => {
                    const Icon = chip.icon
                    const active = weather === chip.value
                    return (
                      <button
                        key={chip.value}
                        onClick={() => setWeather(chip.value)}
                        className={`px-3 py-2 rounded-xl text-sm flex items-center gap-2 border transition-all ${
                          active ? 'bg-rose-50 border-rose-300 text-rose-700 ring-2 ring-rose-400' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="font-medium">{chip.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-gray-800 mb-2">场合</div>
                <div className="flex flex-wrap gap-2">
                  {occasionChips.map(chip => {
                    const Icon = chip.icon
                    const active = occasion === chip.value
                    return (
                      <button
                        key={chip.value}
                        onClick={() => setOccasion(chip.value)}
                        className={`px-3 py-2 rounded-xl text-sm flex items-center gap-2 border transition-all ${
                          active ? 'bg-orange-50 border-orange-300 text-orange-800 ring-2 ring-orange-400' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="font-medium">{chip.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-gray-800 mb-2">颜色主题</div>
                <div className="flex flex-wrap gap-2">
                  {colorChips.map(chip => {
                    const active = colorTheme === chip.value
                    return (
                      <button
                        key={chip.value}
                        onClick={() => setColorTheme(chip.value)}
                        className={`px-3 py-2 rounded-xl text-sm flex items-center gap-2 border transition-all ${
                          active ? 'bg-amber-50 border-amber-300 text-amber-800 ring-2 ring-amber-400' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className={`w-4 h-4 rounded-full ${chip.className}`}></span>
                        <span className="font-medium">{chip.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Advanced options */}
            {showAdvanced && (
              <div className="bg-gray-50 rounded-xl p-4 space-y-4">
                <h3 className="font-medium text-gray-800">Advanced Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color Preference</label>
                    <div className="flex gap-2">
                      {['🔴', '🟡', '🟢', '🔵', '🟣', '⚫', '⚪'].map(color => (
                        <button
                          key={color}
                          className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-purple-500 transition-colors"
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                    <select className="w-full p-2 border border-gray-200 rounded-lg">
                      <option>No Budget Limit</option>
                      <option>$15-45</option>
                      <option>$45-75</option>
                      <option>$75-150</option>
                      <option>Above $150</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={handleGenerateOutfit}
              className="w-full bg-gradient-to-r from-green-700 to-stone-700 text-white py-4 rounded-xl hover:from-green-800 hover:to-stone-800 transition-all duration-200 flex items-center justify-center gap-3 text-lg font-medium shadow-lg"
            >
              <Sparkles className="w-6 h-6" />
Generate Smart Outfit
            </button>
          </div>
        </div>

        {/* Recommendation results */}
        {recommendedOutfits.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                ✨ Recommended Outfits for You
              </h2>
              <button
                onClick={handleRefreshOutfit}
                disabled={isRefreshing}
                className="bg-stone-100 text-stone-800 px-4 py-2 rounded-xl hover:bg-stone-200 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
  Refresh
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recommendedOutfits.map((outfit) => (
                <div key={outfit.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">{outfit.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{getWeatherIcon(outfit.weather)}</span>
                      <span className="text-sm text-gray-500">{outfit.occasion}</span>
                    </div>
                  </div>

                  {/* Outfit items display */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Outfit Items:</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {outfit.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="text-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg mx-auto mb-2"
                          />
                          <p className="text-xs text-gray-600">{item.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outfit preview */}
                  <div className="bg-gradient-to-br from-stone-50 to-white rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-center h-32 bg-gradient-to-br from-green-100 to-stone-100 rounded-lg">
                      <div className="text-center">
                        <div className="text-4xl mb-2">👗</div>
                        <p className="text-sm text-gray-600">Outfit Preview</p>
                      </div>
                    </div>
                  </div>

                  {/* Outfit information */}
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span>Style: {outfit.style}</span>
                    <span>Occasion: {outfit.occasion}</span>
                    <span>Weather: {outfit.weather}</span>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSaveOutfit()}
                      className="flex-1 bg-gradient-to-r from-green-700 to-stone-700 text-white py-2 rounded-lg hover:from-green-800 hover:to-stone-800 transition-all flex items-center justify-center gap-2"
                    >
                      <Heart className="w-4 h-4" />
Save
                    </button>
                    <button
                      onClick={() => handleShareOutfit(outfit)}
                      className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-4 h-4" />
Share
                    </button>
                  </div>

                  {/* Rating display */}
                  {outfit.rating && (
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < Math.floor(outfit.rating!) ? 'text-yellow-400' : 'text-gray-300'}>
                            ⭐
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">{outfit.rating.toFixed(1)}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI-recommended items not in closet */}
        {recommendedOutfits.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                🛍️ AI-Recommended Items for You
              </h2>
              <Link
                to="/marketplace"
                className="bg-gradient-to-r from-green-700 to-stone-700 text-white px-4 py-2 rounded-xl hover:from-green-800 hover:to-stone-800 transition-all flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Browse Marketplace
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockRecommendedItems.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all">
                  <div className="relative mb-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {item.matchScore}% Match
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-gray-800 mb-1 text-sm">{item.title}</h3>
                  <p className="text-gray-600 text-xs mb-2 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-green-600 font-bold text-sm">${item.price}</span>
                    <span className="text-xs text-gray-500">{item.condition}</span>
                  </div>
                  
                  <div className="text-xs text-green-700 bg-green-50 rounded-lg p-2 mb-3">
                    🤖 {item.reason}
                  </div>
                  
                  <Link
                    to="/marketplace"
                    className="w-full bg-gradient-to-r from-green-700 to-stone-700 text-white py-2 rounded-lg hover:from-green-800 hover:to-stone-800 transition-all flex items-center justify-center gap-1 text-xs"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Buy Now
                  </Link>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-stone-50 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-green-800 mb-1">🌱 Smart Shopping</h4>
                  <p className="text-green-800 text-sm italic">
                    AI analyzes your wardrobe and recommends items that perfectly complement your style. 
                    Buy secondhand to save money and protect the environment!
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-700">45kg</div>
                  <div className="text-xs text-green-700">CO₂ Saved</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {recommendedOutfits.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">AI Stylist is Ready</h3>
            <p className="text-gray-600 mb-4">Tell us your styling needs and let AI recommend the best outfit combinations for you</p>
            <div className="text-sm text-gray-500">
              💡 Tip: You can select a few items first, and AI will intelligently style based on these items
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AIStylist
