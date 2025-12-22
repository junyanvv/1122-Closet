import React, { useState } from 'react'
import { useAppStore } from '../store'
import { Camera, Plus, Search, Grid, List } from 'lucide-react'
import type { ClothingItem } from '../store'

const ClosetManager: React.FC = () => {
  const { 
    closet, 
    selectedItems, 
    selectClothingItem, 
    deselectClothingItem,
    addClothingItem 
  } = useAppStore()
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)

  // Category options
  const categories = [
    { value: 'all', label: 'All', icon: '🏠' },
    { value: 'tops', label: 'Tops', icon: '👕' },
    { value: 'bottoms', label: 'Bottoms', icon: '👖' },
    { value: 'outerwear', label: 'Outerwear', icon: '🧥' },
    { value: 'shoes', label: 'Shoes', icon: '👟' },
    { value: 'accessories', label: 'Accessories', icon: '👜' }
  ]

  // Filter clothing items
  const filteredCloset = closet.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  // Add new clothing item (simulated)
  const handleAddClothing = () => {
    const newItem = {
      id: `item-${Date.now()}`,
      name: 'New Item',
      category: 'tops' as const,
      color: 'Blue',
      brand: 'ZARA',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20fashion%20clothing%20item%20photography&image_size=square',
      tags: ['New'],
      wearCount: 0,
      condition: 'new' as const
    }
    addClothingItem(newItem)
    setShowAddModal(false)
  }

  // Handle clothing item selection
  const handleItemClick = (item: ClothingItem) => {
    const isSelected = selectedItems.some(selected => selected.id === item.id)
    if (isSelected) {
      deselectClothingItem(item.id)
    } else {
      selectClothingItem(item)
    }
  }

  // 获取衣物状态颜色
  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'new': return 'text-green-700 bg-green-100'
      case 'like_new': return 'text-green-600 bg-green-100'
      case 'good': return 'text-green-800 bg-green-100'
      case 'fair': return 'text-amber-800 bg-amber-100'
      case 'worn': return 'text-stone-800 bg-stone-200'
      default: return 'text-stone-700 bg-stone-100'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-stone-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* 头部 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-wide">My Closet</h1>
              <p className="text-gray-700 italic">Manage your fashion items and discover more styling possibilities</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-green-700 to-stone-700 text-white px-6 py-3 rounded-xl hover:from-green-800 hover:to-stone-800 transition-all duration-200 flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-5 h-5" />
Add Clothing
            </button>
          </div>

          {/* 统计信息 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">{closet.length}</div>
              <div className="text-sm opacity-90">Total Items</div>
            </div>
            <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">{closet.filter(item => item.condition === 'new').length}</div>
              <div className="text-sm opacity-90">New Items</div>
            </div>
            <div className="bg-gradient-to-r from-amber-600 to-stone-600 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">{closet.reduce((sum, item) => sum + item.wearCount, 0)}</div>
              <div className="text-sm opacity-90">Total Wears</div>
            </div>
            <div className="bg-gradient-to-r from-stone-700 to-amber-600 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">12.5kg</div>
              <div className="text-sm opacity-90">Carbon Saved</div>
            </div>
          </div>
        </div>

        {/* 搜索和筛选 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* 搜索框 */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search clothing name, brand, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent"
              />
            </div>

            {/* 视图模式切换 */}
            <div className="flex bg-stone-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-md text-green-700' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Grid className="w-4 h-4" />
Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-md text-green-700' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <List className="w-4 h-4" />
List
              </button>
            </div>
          </div>

          {/* 分类筛选 */}
          <div className="flex flex-wrap gap-2 mt-4">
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
        </div>

        {/* 衣物展示 */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              {selectedCategory === 'all' ? 'All Clothing' : categories.find(c => c.value === selectedCategory)?.label}
            </h2>
            <span className="text-gray-500">{filteredCloset.length} items</span>
          </div>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCloset.map(item => (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className={`bg-gradient-to-br from-stone-50 to-white rounded-xl p-4 cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    selectedItems.some(selected => selected.id === item.id)
                      ? 'ring-2 ring-green-700 shadow-lg'
                      : 'hover:scale-105'
                  }`}
                >
                  <div className="relative mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${getConditionColor(item.condition)}`}>
                      {item.condition === 'new' ? 'New' : 'Good'}
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.brand}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-stone-100 text-stone-700 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Worn {item.wearCount} times</span>
                    {item.purchasePrice && (
                      <span className="font-medium text-gray-700">¥{item.purchasePrice}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCloset.map(item => (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                    selectedItems.some(selected => selected.id === item.id)
                      ? 'bg-green-50 ring-2 ring-green-700'
                      : 'bg-stone-50 hover:bg-stone-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.brand} • {item.color}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-gray-500">Worn {item.wearCount} times</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${getConditionColor(item.condition)}`}>
                        {item.condition === 'new' ? 'New' : 'Good'}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    {item.purchasePrice && (
                      <div className="font-medium text-gray-800">¥{item.purchasePrice}</div>
                    )}
                    <div className="text-sm text-gray-500">
                      {item.tags.slice(0, 2).join(' • ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredCloset.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">👗</div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">No matching clothing found</h3>
              <p className="text-gray-500">Try adjusting filters or add new clothing items</p>
            </div>
          )}
        </div>

        {/* 添加衣物模态框 */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Add New Clothing</h3>
              <p className="text-gray-600 mb-6">Choose how to add:</p>
              
              <div className="space-y-3">
                <button
                  onClick={handleAddClothing}
                  className="w-full bg-gradient-to-r from-green-700 to-stone-700 text-white py-3 rounded-xl hover:from-green-800 hover:to-stone-800 transition-all duration-200 flex items-center justify-center gap-2"
                >
                 <Camera className="w-5 h-5" />
Camera Recognition
                </button>
                <button
                  onClick={handleAddClothing}
                  className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-all duration-200"
                >
Choose from Gallery
                </button>
                <button
                  onClick={handleAddClothing}
                  className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-all duration-200"
                >
Manual Entry
                </button>
              </div>
              
              <button
                onClick={() => setShowAddModal(false)}
                className="w-full mt-4 text-gray-500 py-2 hover:text-gray-700 transition-colors"
              >
Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ClosetManager
