import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// User type definition
interface User {
  id: string
  name: string
  avatar: string
  stats: {
    totalClothes: number
    totalOutfits: number
    carbonSaved: number
  }
}

// Clothing item type definition
interface ClothingItem {
  id: string
  name: string
  category: 'tops' | 'bottoms' | 'outerwear' | 'shoes' | 'accessories'
  color: string
  brand: string
  image: string
  tags: string[]
  purchasePrice?: number
  purchaseDate?: string
  wearCount: number
  lastWorn?: string
  condition: 'new' | 'good' | 'fair' | 'worn'
}

// Outfit type definition
interface Outfit {
  id: string
  name: string
  items: ClothingItem[]
  occasion: string
  style: string
  weather: string
  rating?: number
  createdAt: string
  image?: string
}

// Marketplace item type definition
interface MarketplaceItem {
  id: string
  title: string
  description: string
  price: number
  image: string
  seller: User
  category: string
  size: string
  condition: 'new' | 'like_new' | 'good' | 'fair'
  brand: string
  location: string
  distance: number
  createdAt: string
  likes: number
  isLiked: boolean
}

// 社区帖子类型定义
interface CommunityPost {
  id: string
  author: User
  content: string
  images: string[]
  outfit?: Outfit
  likes: number
  comments: number
  isLiked: boolean
  createdAt: string
  tags: string[]
}

// 应用状态接口
interface AppState {
  // 用户相关
  currentUser: User | null
  isLoggedIn: boolean
  
  // Closet management
  closet: ClothingItem[]
  selectedItems: ClothingItem[]
  
  // 搭配推荐
  outfits: Outfit[]
  recommendedOutfits: Outfit[]
  
  // 二手市场
  marketplaceItems: MarketplaceItem[]
  
  // 社区
  communityPosts: CommunityPost[]
  
  // 加载状态
  loading: boolean
  
  // 操作方法
  login: (user: User) => void
  logout: () => void
  addClothingItem: (item: ClothingItem) => void
  removeClothingItem: (id: string) => void
  selectClothingItem: (item: ClothingItem) => void
  deselectClothingItem: (id: string) => void
  clearSelection: () => void
  addOutfit: (outfit: Outfit) => void
  rateOutfit: (id: string, rating: number) => void
  toggleMarketplaceLike: (id: string) => void
  togglePostLike: (id: string) => void
  generateOutfits: () => void
  searchMarketplace: (query: string) => void
}

// Mock user data
const mockUser: User = {
  id: '1',
  name: 'Fashion Enthusiast',
  avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fashionable%20young%20woman%20avatar%20portrait%20modern%20stylish&image_size=square',
  stats: {
    totalClothes: 47,
    totalOutfits: 23,
    carbonSaved: 12.5
  }
}

// Mock clothing data
const mockClothingItems: ClothingItem[] = [
  {
    id: '1',
    name: 'White Shirt',
    category: 'tops',
    color: '白色',
    brand: 'ZARA',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=white%20casual%20shirt%20fashion%20photography%20clean%20background&image_size=square',
    tags: ['Commute', 'Versatile', 'Minimalist'],
    purchasePrice: 199,
    purchaseDate: '2024-01-15',
    wearCount: 12,
    lastWorn: '2024-11-20',
    condition: 'good'
  },
  {
    id: '2',
    name: 'Jeans',
    category: 'bottoms',
    color: '蓝色',
    brand: 'Levi\'s',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20denim%20jeans%20fashion%20photography%20clean%20background&image_size=square',
    tags: ['Casual', 'Classic', 'Comfortable'],
    purchasePrice: 599,
    purchaseDate: '2023-09-10',
    wearCount: 28,
    lastWorn: '2024-11-21',
    condition: 'good'
  },
  {
    id: '3',
    name: 'Black Trench Coat',
    category: 'outerwear',
    color: '黑色',
    brand: 'H&M',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=black%20trench%20coat%20fashion%20photography%20elegant&image_size=square',
    tags: ['Formal', 'Warm', 'Classic'],
    purchasePrice: 399,
    purchaseDate: '2023-11-01',
    wearCount: 8,
    lastWorn: '2024-11-18',
    condition: 'good'
  },
  {
    id: '4',
    name: 'White Sneakers',
    category: 'shoes',
    color: '白色',
    brand: 'Nike',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=white%20sneakers%20fashion%20photography%20clean&image_size=square',
    tags: ['Athletic', 'Comfortable', 'Versatile'],
    purchasePrice: 699,
    purchaseDate: '2024-03-20',
    wearCount: 35,
    lastWorn: '2024-11-21',
    condition: 'good'
  },
  {
    id: '5',
    name: 'Beige Scarf',
    category: 'accessories',
    color: '米色',
    brand: 'Uniqlo',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=beige%20scarf%20fashion%20photography%20cozy&image_size=square',
    tags: ['Warm', 'Gentle', 'Fall/Winter'],
    purchasePrice: 89,
    purchaseDate: '2024-10-15',
    wearCount: 3,
    lastWorn: '2024-11-15',
    condition: 'good'
  }
]

// Create app state store
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentUser: mockUser,
      isLoggedIn: true,
      closet: mockClothingItems,
      selectedItems: [],
      outfits: [],
      recommendedOutfits: [],
      marketplaceItems: [],
      communityPosts: [],
      loading: false,

      // User operations
      login: (user) => set({ currentUser: user, isLoggedIn: true }),
      logout: () => set({ currentUser: null, isLoggedIn: false }),

      // 衣橱管理
      addClothingItem: (item) => set((state) => ({
        closet: [...state.closet, item]
      })),

      removeClothingItem: (id) => set((state) => ({
        closet: state.closet.filter(item => item.id !== id),
        selectedItems: state.selectedItems.filter(item => item.id !== id)
      })),

      selectClothingItem: (item) => set((state) => ({
        selectedItems: [...state.selectedItems, item]
      })),

      deselectClothingItem: (id) => set((state) => ({
        selectedItems: state.selectedItems.filter(item => item.id !== id)
      })),

      clearSelection: () => set({ selectedItems: [] }),

      // Outfit management
      addOutfit: (outfit) => set((state) => ({
        outfits: [...state.outfits, outfit]
      })),

      rateOutfit: (id, rating) => set((state) => ({
        outfits: state.outfits.map(outfit => 
          outfit.id === id ? { ...outfit, rating } : outfit
        )
      })),

      // Community interaction
      toggleMarketplaceLike: (id) => set((state) => ({
        marketplaceItems: state.marketplaceItems.map(item =>
          item.id === id 
            ? { 
                ...item, 
                isLiked: !item.isLiked,
                likes: item.isLiked ? item.likes - 1 : item.likes + 1
              }
            : item
        )
      })),

      togglePostLike: (id) => set((state) => ({
        communityPosts: state.communityPosts.map(post =>
          post.id === id 
            ? { 
                ...post, 
                isLiked: !post.isLiked,
                likes: post.isLiked ? post.likes - 1 : post.likes + 1
              }
            : post
        )
      })),

      // AI outfit generation (simulation)
      generateOutfits: () => {
        const { selectedItems, closet } = get()
        
        if (selectedItems.length === 0) {
          // Generate dynamic outfits based on available clothes
          const outfitTemplates = [
            {
              name: 'Commute Minimalist Style',
              items: [closet[0], closet[1], closet[3]],
              occasion: 'Work',
              style: 'Minimalist',
              weather: 'Sunny'
            },
            {
              name: 'Casual Weekend Outfit', 
              items: [closet[1], closet[3]],
              occasion: 'Casual',
              style: 'Athletic',
              weather: 'Sunny'
            },
            {
              name: 'Elegant Evening Look',
              items: [closet[2], closet[0], closet[4]],
              occasion: 'Formal',
              style: 'Elegant',
              weather: 'Cloudy'
            },
            {
              name: 'Sporty Street Style',
              items: [closet[3], closet[1]],
              occasion: 'Casual',
              style: 'Sporty',
              weather: 'Sunny'
            }
          ]
          
          // Randomly select 2 outfits and add unique IDs and ratings
          const selectedTemplates = outfitTemplates.sort(() => 0.5 - Math.random()).slice(0, 2)
          const mockOutfits: Outfit[] = selectedTemplates.map((template, index) => ({
            id: `outfit-${Date.now()}-${index}`,
            name: template.name,
            items: template.items,
            occasion: template.occasion,
            style: template.style,
            weather: template.weather,
            createdAt: new Date().toISOString(),
            rating: 4.0 + Math.random() * 0.9 // Random rating between 4.0-4.9
          }))
          
          set({ recommendedOutfits: mockOutfits })
        } else {
          // Generate dynamic outfit based on selected items
          const occasions = ['Work', 'Casual', 'Date', 'Formal', 'Sport']
          const styles = ['Minimalist', 'Elegant', 'Sporty', 'Vintage', 'Modern']
          const weathers = ['Sunny', 'Cloudy', 'Rainy', 'Cold']
          
          const randomOccasion = occasions[Math.floor(Math.random() * occasions.length)]
          const randomStyle = styles[Math.floor(Math.random() * styles.length)]
          const randomWeather = weathers[Math.floor(Math.random() * weathers.length)]
          
          const mockOutfit: Outfit = {
            id: `outfit-${Date.now()}`,
            name: `${randomStyle} ${randomOccasion} Look`,
            items: selectedItems,
            occasion: randomOccasion,
            style: randomStyle,
            weather: randomWeather,
            createdAt: new Date().toISOString(),
            rating: 4.0 + Math.random() * 0.9
          }
          set({ recommendedOutfits: [mockOutfit] })
        }
      },

      // Search functionality
      searchMarketplace: (query) => {
        // 模拟搜索功能
        console.log('Search marketplace:', query)
      }
    }),
    {
      name: 'app-store'
    }
  )
)

// 导出类型定义
export type { 
  User, 
  ClothingItem, 
  Outfit, 
  MarketplaceItem, 
  CommunityPost 
}