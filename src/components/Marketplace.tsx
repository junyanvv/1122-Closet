import React, { useState } from 'react'
import { useAppStore } from '../store'
import { Heart, MessageCircle, MapPin, ShoppingBag, Search } from 'lucide-react'
import type { User, MarketplaceItem } from '../store'

const Marketplace: React.FC = () => {
  const { toggleMarketplaceLike } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [selectedCondition, setSelectedCondition] = useState('all')

  // Mock secondhand marketplace data
  const mockMarketplaceItems = [
    {
      id: '1',
      title: 'Vintage Red Silk Scarf',
      description: '90% new, almost no signs of use, vibrant color, soft and comfortable material',
      price: 45,
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20red%20silk%20scarf%20fashion%20photography&image_size=square',
      seller: {
        id: 'seller1',
        name: 'Sarah',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20woman%20avatar%20friendly%20smile&image_size=square',
        stats: { totalClothes: 23, totalOutfits: 12, carbonSaved: 5.2 }
      },
      category: 'accessories',
      size: 'One Size',
      condition: 'like_new',
      brand: 'Hermès',
      location: 'Chaoyang District',
      distance: 1.2,
      createdAt: '2024-11-20',
      likes: 12,
      isLiked: false,
      pastLifeStory: 'This exquisite silk scarf once belonged to a renowned art gallery owner in Paris who wore it to countless exhibition openings. It witnessed the unveiling of masterpieces and intimate conversations with artists like Picasso and Dior. The previous owner, Madame Dubois, gifted it to her granddaughter who studied fashion design in New York, carrying the legacy of artistic elegance across continents.'
    },
    {
      id: '2',
      title: 'Beige Knit Cardigan',
      description: 'Gentle beige color, perfect for fall/winter styling, warm and comfortable, French casual style',
      price: 89,
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=beige%20knit%20cardigan%20cozy%20fashion&image_size=square',
      seller: {
        id: 'seller2',
        name: 'Xiaoyu',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=asian%20woman%20avatar%20stylish&image_size=square',
        stats: { totalClothes: 31, totalOutfits: 18, carbonSaved: 8.1 }
      },
      category: 'outerwear',
      size: 'M',
      condition: 'good',
      brand: 'Uniqlo',
      location: 'Haidian District',
      distance: 2.5,
      createdAt: '2024-11-19',
      likes: 8,
      isLiked: true,
      pastLifeStory: 'This cozy cardigan was hand-knitted by a loving grandmother in the French countryside as a gift for her daughter\'s first winter in London. It accompanied her through countless study sessions at Central Saint Martins, where she pursued her dream of becoming a fashion designer. Years later, it became her lucky charm during important presentations and client meetings, carrying the warmth of family love and creative ambition.'
    },
    {
      id: '3',
      title: 'Black Leather Shoes',
      description: 'Classic black leather shoes, suitable for commuting and formal occasions, well maintained',
      price: 156,
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=black%20leather%20shoes%20elegant%20fashion&image_size=square',
      seller: {
        id: 'seller3',
        name: 'Emma',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20woman%20avatar%20professional&image_size=square',
        stats: { totalClothes: 45, totalOutfits: 25, carbonSaved: 15.3 }
      },
      category: 'shoes',
      size: 'Size 38',
      condition: 'good',
      brand: 'Clarks',
      location: 'Xicheng District',
      distance: 3.8,
      createdAt: '2024-11-18',
      likes: 15,
      isLiked: false,
      pastLifeStory: 'These elegant leather shoes once graced the feet of a young lawyer during her first major court victory. They walked her through countless important meetings, job interviews, and eventually down the aisle at her wedding. Purchased as a gift from her mentor, they symbolized professionalism and confidence, carrying her through the most transformative decade of her career from junior associate to partner.'
    },
    {
      id: '4',
      title: 'White Dress',
      description: 'Simple white dress, perfect for spring/summer seasons, fresh and elegant',
      price: 128,
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=white%20summer%20dress%20elegant%20fashion&image_size=square',
      seller: {
        id: 'seller4',
        name: 'Lily',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=sweet%20girl%20avatar%20fashion&image_size=square',
        stats: { totalClothes: 28, totalOutfits: 16, carbonSaved: 6.8 }
      },
      category: 'dresses',
      size: 'S',
      condition: 'like_new',
      brand: 'ZARA',
      location: 'Dongcheng District',
      distance: 1.8,
      createdAt: '2024-11-17',
      likes: 22,
      isLiked: false,
      pastLifeStory: 'This ethereal white dress was originally purchased for a destination wedding in Santorini, where it witnessed one of the most romantic proposals ever seen. The bride-to-be wore it during the sunset proposal overlooking the Aegean Sea, making it part of a love story that spanned three continents. Later, it became her go-to dress for anniversary dinners, carrying the magic of that special moment wherever it went.'
    }
  ]

  // 分类选项
  const categories = [
    { value: 'all', label: 'All Categories', icon: '🛍️' },
    { value: 'tops', label: 'Tops', icon: '👕' },
    { value: 'bottoms', label: 'Bottoms', icon: '👖' },
    { value: 'outerwear', label: 'Outerwear', icon: '🧥' },
    { value: 'dresses', label: 'Dresses', icon: '👗' },
    { value: 'shoes', label: 'Shoes', icon: '👟' },
    { value: 'accessories', label: 'Accessories', icon: '👜' }
  ]

  // 状态选项
  const conditionOptions = [
    { value: 'all', label: 'All Conditions' },
    { value: 'new', label: 'New' },
    { value: 'like_new', label: 'Like New' },
    { value: 'good', label: 'Good' },
    { value: 'fair', label: 'Fair' }
  ]

  // 筛选商品
  const filteredItems = mockMarketplaceItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    const matchesCondition = selectedCondition === 'all' || item.condition === selectedCondition
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1]
    
    return matchesSearch && matchesCategory && matchesCondition && matchesPrice
  })

  // 获取状态标签样式
  const getConditionLabel = (condition: string) => {
    switch (condition) {
      case 'new': return 'New'
      case 'like_new': return 'Like New'
      case 'good': return 'Good'
      case 'fair': return 'Fair'
      default: return 'Unknown'
    }
  }

  // 处理点赞
  const handleLike = (itemId: string) => {
    toggleMarketplaceLike(itemId)
  }

  // 处理联系卖家
  const handleContactSeller = (seller: User) => {
    alert(`Contacting ${seller.name}...`)
  }

  // 处理立即购买
  const handleBuyNow = (item: MarketplaceItem) => {
    alert(`Redirecting to purchase page for ${item.title}...`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-stone-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* 头部 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-800 mb-2 flex items-center gap-3 tracking-wide">
                <div className="bg-gradient-to-r from-green-700 to-stone-700 text-white p-2 rounded-xl">
                  <ShoppingBag className="w-6 h-6" />
                </div>
Secondhand Fashion Marketplace
              </h1>
              <p className="text-gray-700 italic">Discover quality secondhand fashion items nearby, support sustainable fashion</p>
            </div>
            <div className="bg-gradient-to-r from-green-100 to-stone-100 text-green-800 px-4 py-2 rounded-xl">
              <div className="text-sm">Carbon Emission Reduced</div>
              <div className="text-lg font-bold">45.2kg CO₂</div>
            </div>
          </div>

          {/* 统计信息 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">{mockMarketplaceItems.length}</div>
              <div className="text-sm opacity-90">Items for Sale</div>
            </div>
            <div className="bg-gradient-to-r from-stone-700 to-green-700 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">156</div>
              <div className="text-sm opacity-90">Active Users</div>
            </div>
            <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">89%</div>
              <div className="text-sm opacity-90">Positive Rating</div>
            </div>
            <div className="bg-gradient-to-r from-stone-700 to-amber-600 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">2.3km</div>
              <div className="text-sm opacity-90">Average Distance</div>
            </div>
          </div>
        </div>

        {/* 搜索和筛选 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            {/* 搜索框 */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search product name, brand, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            {/* 价格筛选 */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Price:</span>
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-32"
              />
              <span className="text-sm font-medium text-gray-800">${priceRange[1]}</span>
            </div>
          </div>

          {/* 分类筛选 */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map(category => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
                  selectedCategory === category.value
                    ? 'bg-gradient-to-r from-green-700 to-stone-700 text-white shadow-lg'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                <span>{category.icon}</span>
                {category.label}
              </button>
            ))}
          </div>

          {/* 状态筛选 */}
          <div className="flex flex-wrap gap-2">
            {conditionOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setSelectedCondition(option.value)}
                className={`px-3 py-1 rounded-lg text-sm transition-all ${
                  selectedCondition === option.value
                    ? 'bg-green-100 text-green-800 ring-2 ring-green-600'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* 商品列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200">
              {/* 商品图片 */}
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <button
                  onClick={() => handleLike(item.id)}
                  className={`absolute top-4 right-4 p-2 rounded-full transition-all ${
                    item.isLiked 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${item.isLiked ? 'fill-current' : ''}`} />
                </button>
                <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                  {getConditionLabel(item.condition)}
                </div>
              </div>

              {/* 商品信息 */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">{item.title}</h3>
                  <span className="text-lg font-bold text-green-600">${item.price}</span>
                </div>
                
                <p className="text-gray-700 text-sm mb-4 line-clamp-2 italic">{item.description}</p>
                
                {/* Past Life Story */}
                {item.pastLifeStory && (
                  <div className="mb-4 p-3 bg-gradient-to-r from-green-50 to-stone-50 rounded-lg border border-stone-200">
                    <h4 className="text-sm font-semibold text-stone-800 mb-2 flex items-center gap-1 underline decoration-green-600">
                      ✨ Past Life Story
                    </h4>
                    <p className="text-xs text-stone-700 leading-relaxed italic">{item.pastLifeStory}</p>
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-700">{item.brand} • {item.size}</span>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span>{item.distance}km</span>
                  </div>
                </div>

                {/* 卖家信息 */}
                <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
                  <img
                    src={item.seller.avatar}
                    alt={item.seller.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{item.seller.name}</p>
                    <p className="text-xs text-gray-500">Carbon saved {item.seller.stats.carbonSaved}kg</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Heart className="w-4 h-4" />
                      <span>{item.likes}</span>
                    </div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleContactSeller(item.seller)}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
Contact Seller
                  </button>
                  <button
                    onClick={() => handleBuyNow(item as MarketplaceItem)}
                    className="flex-1 bg-gradient-to-r from-green-700 to-stone-700 text-white py-2 rounded-lg hover:from-green-800 hover:to-stone-800 transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 空状态 */}
        {filteredItems.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🛍️</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No matching items found</h3>
            <p className="text-gray-600">Try adjusting filters or search for other keywords</p>
          </div>
        )}

        {/* 底部提示 */}
        <div className="bg-gradient-to-r from-green-100 to-stone-100 rounded-2xl p-6 mt-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-green-800 mb-2">🌱 Support Sustainable Fashion</h3>
            <p className="text-green-800 mb-4 italic">
              Every secondhand transaction contributes to environmental protection. Buying secondhand items can reduce about 2.1kg of carbon emissions,
              equivalent to the annual carbon absorption of a small tree.
            </p>
            <div className="flex justify-center gap-4 text-sm text-green-700">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-700 rounded-full"></div>
  Quality Guaranteed
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-700 rounded-full"></div>
  Local Trading
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-700 rounded-full"></div>
  Eco Contribution
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Marketplace
