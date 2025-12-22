import React, { useState } from 'react'
import { useAppStore } from '../store'
import { Heart, MessageCircle, Share2, Plus, Camera } from 'lucide-react'
import type { CommunityPost } from '../store'

const Community: React.FC = () => {
  const { togglePostLike } = useAppStore()
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [newPostContent, setNewPostContent] = useState('')

  // Mock community posts data
  const mockCommunityPosts = [
    {
      id: '1',
      author: {
        id: 'user1',
        name: 'Fashion Blogger Xiaoli',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20blogger%20avatar%20stylish%20confident&image_size=square',
        stats: { totalClothes: 67, totalOutfits: 34, carbonSaved: 18.5 }
      },
      content: 'Tried a new color scheme today, blue and white combination is really refreshing! The shirt and jeans combo recommended by AI is amazing, perfect for office formality while staying fashionable. Sharing with everyone~',
      images: [
        'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20and%20white%20outfit%20office%20fashion%20photography&image_size=square',
        'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=office%20fashion%20details%20accessories&image_size=square'
      ],
      likes: 24,
      comments: 8,
      isLiked: false,
      createdAt: '2024-11-21T10:30:00Z',
      tags: ['Commute Style', 'Blue White Color', 'AI Recommendation', 'Office Fashion']
    },
    {
      id: '2',
      author: {
        id: 'user2',
        name: 'Eco Expert Xiaozhang',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=eco%20friendly%20woman%20avatar%20nature%20style&image_size=square',
        stats: { totalClothes: 34, totalOutfits: 21, carbonSaved: 25.8 }
      },
      content: 'Just found this vintage trench coat from the secondhand market! Not only was it affordable, but also contributed to environmental protection. The seller was super nice and shared lots of styling advice. Secondhand trading is really meaningful!',
      images: [
        'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20trench%20coat%20secondhand%20fashion&image_size=square'
      ],
      likes: 18,
      comments: 12,
      isLiked: true,
      createdAt: '2024-11-20T15:45:00Z',
      tags: ['Secondhand Trading', 'Eco Fashion', 'Vintage Trench Coat', 'Sustainable Living']
    },
    {
      id: '3',
      author: {
        id: 'user3',
        name: 'Workplace Newcomer Xiaowang',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20avatar%20office%20style&image_size=square',
        stats: { totalClothes: 23, totalOutfits: 15, carbonSaved: 8.2 }
      },
      content: 'As a workplace newcomer, I worry about what to wear every day. Fortunately, the AI styling assistant helped solve my big problem! Today\'s outfit received compliments from colleagues, and my confidence has improved a lot. Recommended for friends also working hard in the workplace!',
      images: [
        'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20work%20outfit%20young%20woman%20confident&image_size=square',
        'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=office%20work%20environment%20fashion&image_size=square',
        'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=work%20accessories%20professional%20details&image_size=square'
      ],
      likes: 31,
      comments: 15,
      isLiked: false,
      createdAt: '2024-11-19T09:20:00Z',
      tags: ['Workplace Style', 'AI Styling', 'Newcomer Help', 'Confidence Boost']
    },
    {
      id: '4',
      author: {
        id: 'user4',
        name: 'Fashion Mom',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=stylish%20mom%20avatar%20warm%20friendly&image_size=square',
        stats: { totalClothes: 89, totalOutfits: 45, carbonSaved: 22.1 }
      },
      content: 'Taking kids out to play on weekends while maintaining fashion sense! This casual outfit is both comfortable and good-looking, and most importantly, allows me to play with my kids without restrictions. Moms\' fashion philosophy: practicality and aesthetics combined!',
      images: [
        'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=mom%20casual%20outfit%20weekend%20family%20time&image_size=square',
        'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=comfortable%20mom%20fashion%20practical%20style&image_size=square'
      ],
      likes: 27,
      comments: 9,
      isLiked: true,
      createdAt: '2024-11-18T14:10:00Z',
      tags: ['Mom Style', 'Casual Fashion', 'Parent-Child Time', 'Practicality']
    }
  ]

  // Handle create new post
  const handleCreatePost = () => {
    if (newPostContent.trim()) {
      // Here should call API to create new post
      alert('Post published successfully!')
      setNewPostContent('')
      // setNewPostImages([])
      setShowCreatePost(false)
    }
  }

  // 处理点赞
  const handleLikePost = (postId: string) => {
    togglePostLike(postId)
  }

  // Handle sharing
  const handleSharePost = (post: CommunityPost) => {
    if (navigator.share) {
      navigator.share({
        title: `${post.author.name}'s Style Sharing`,
        text: post.content,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(post.content)
      alert('Post content copied to clipboard')
    }
  }

  // Handle comments
  const handleComment = () => {
    alert('Comment feature coming soon...')
  }

  // Format time
  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-stone-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white p-2 rounded-xl">
                  <MessageCircle className="w-6 h-6" />
                </div>
Fashion Community
              </h1>
              <p className="text-gray-600">Share styling inspiration, exchange fashion insights, meet like-minded friends</p>
            </div>
            <button
              onClick={() => setShowCreatePost(true)}
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-200 flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-5 h-5" />
Create Post
            </button>
          </div>

          {/* Community stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">{mockCommunityPosts.length}</div>
              <div className="text-sm opacity-90">Popular Posts</div>
            </div>
            <div className="bg-gradient-to-r from-stone-700 to-green-700 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">98</div>
              <div className="text-sm opacity-90">Active Users</div>
            </div>
            <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">156</div>
              <div className="text-sm opacity-90">Today's Interactions</div>
            </div>
            <div className="bg-gradient-to-r from-stone-700 to-amber-600 text-white p-4 rounded-xl">
              <div className="text-2xl font-bold">89%</div>
              <div className="text-sm opacity-90">Positive Rating</div>
            </div>
          </div>
        </div>

        {/* Community posts list */}
        <div className="space-y-6">
          {mockCommunityPosts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Post header - user info */}
              <div className="p-6 pb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{post.author.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{formatTimeAgo(post.createdAt)}</span>
                      <span>•</span>
                      <span>Carbon saved {post.author.stats.carbonSaved}kg</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Post content */}
              <div className="px-6 pb-4">
                <p className="text-gray-800 leading-relaxed mb-4">{post.content}</p>
                
                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Post images */}
              {post.images && post.images.length > 0 && (
                <div className="px-6 pb-4">
                  <div className={`grid gap-2 ${
                    post.images.length === 1 ? 'grid-cols-1' :
                    post.images.length === 2 ? 'grid-cols-2' :
                    'grid-cols-3'
                  }`}>
                    {post.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Post image ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Post bottom - interaction buttons */}
              <div className="px-6 py-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className={`flex items-center gap-2 transition-all ${
                        post.isLiked 
                          ? 'text-red-500' 
                          : 'text-gray-500 hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span className="text-sm font-medium">{post.likes}</span>
                    </button>
                    
                    <button
                      onClick={() => handleComment()}
                      className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-all"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </button>
                    
                    <button
                      onClick={() => handleSharePost(post)}
                      className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-all"
                    >
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm font-medium">Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create post modal */}
        {showCreatePost && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Create New Post</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Share Content</label>
                  <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Share your styling tips, fashion insights, or life moments..."
                    className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Add Images</label>
                  <div className="flex gap-2">
                    <button className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-400 hover:border-orange-500 hover:text-orange-500 transition-all">
                      <Camera className="w-6 h-6" />
                    </button>
                    <div className="text-sm text-gray-500 flex items-center">
Click to add images, up to 9
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Add Tags</label>
                  <input
                    type="text"
                    placeholder="Add relevant tags, separated by spaces"
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-all"
                >
Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all"
                >
Publish Post
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Community
