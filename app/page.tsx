'use client'

import { useState } from 'react'
import { Plus, Clock, CheckCircle, XCircle, Twitter, Facebook, Linkedin, Instagram } from 'lucide-react'

interface SocialPost {
  id: string
  template: string
  content: string
  platforms: string[]
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'posted'
  createdAt: Date
  scheduledFor?: Date
}

export default function Home() {
  const [posts, setPosts] = useState<SocialPost[]>([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newPost, setNewPost] = useState({
    template: '',
    content: '',
    platforms: [] as string[],
    scheduledFor: ''
  })

  const templates = [
    {
      name: 'Product Launch',
      template: '🚀 Exciting News! {product_name} is now available! \n\n{description}\n\n{call_to_action}\n\n{hashtags}'
    },
    {
      name: 'Weekly Update',
      template: '📊 This week\'s highlights:\n\n✓ {achievement_1}\n✓ {achievement_2}\n✓ {achievement_3}\n\n{hashtags}'
    },
    {
      name: 'Engagement Post',
      template: '💭 Question for you: {question}\n\nLet us know in the comments! 👇\n\n{hashtags}'
    },
    {
      name: 'Custom',
      template: ''
    }
  ]

  const platforms = [
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'text-blue-400' },
    { id: 'facebook', name: 'Facebook', icon: Facebook, color: 'text-blue-600' },
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'text-blue-700' },
    { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'text-pink-500' }
  ]

  const handleCreatePost = () => {
    const post: SocialPost = {
      id: Date.now().toString(),
      template: newPost.template,
      content: newPost.content,
      platforms: newPost.platforms,
      status: 'pending',
      createdAt: new Date(),
      scheduledFor: newPost.scheduledFor ? new Date(newPost.scheduledFor) : undefined
    }
    setPosts([post, ...posts])
    setNewPost({ template: '', content: '', platforms: [], scheduledFor: '' })
    setShowCreateForm(false)
  }

  const handleApprove = (id: string) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, status: 'approved' as const } : post
    ))
  }

  const handleReject = (id: string) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, status: 'rejected' as const } : post
    ))
  }

  const handlePost = (id: string) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, status: 'posted' as const } : post
    ))
  }

  const togglePlatform = (platformId: string) => {
    setNewPost(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platformId)
        ? prev.platforms.filter(p => p !== platformId)
        : [...prev.platforms, platformId]
    }))
  }

  const getStatusColor = (status: SocialPost['status']) => {
    switch (status) {
      case 'draft': return 'bg-gray-500'
      case 'pending': return 'bg-yellow-500'
      case 'approved': return 'bg-green-500'
      case 'rejected': return 'bg-red-500'
      case 'posted': return 'bg-blue-500'
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Social Media Automation Agent</h1>
          <p className="text-gray-600">Create, review, and approve your social media posts</p>
        </div>

        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="mb-6 flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors shadow-lg"
        >
          <Plus size={20} />
          Create New Post
        </button>

        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Create New Post</h2>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Select Template</label>
              <select
                className="w-full p-3 border rounded-lg"
                value={newPost.template}
                onChange={(e) => setNewPost({ ...newPost, template: e.target.value })}
              >
                <option value="">Choose a template...</option>
                {templates.map((t) => (
                  <option key={t.name} value={t.template}>{t.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Post Content</label>
              <textarea
                className="w-full p-3 border rounded-lg h-40 font-mono text-sm"
                placeholder="Write your post content here..."
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
              />
              {newPost.template && (
                <p className="text-xs text-gray-500 mt-1">
                  Template placeholders: {newPost.template.match(/\{[^}]+\}/g)?.join(', ')}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Select Platforms</label>
              <div className="flex gap-4">
                {platforms.map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => togglePlatform(platform.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                      newPost.platforms.includes(platform.id)
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-300 bg-white'
                    }`}
                  >
                    <platform.icon size={20} className={platform.color} />
                    <span>{platform.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Schedule For (Optional)</label>
              <input
                type="datetime-local"
                className="w-full p-3 border rounded-lg"
                value={newPost.scheduledFor}
                onChange={(e) => setNewPost({ ...newPost, scheduledFor: e.target.value })}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCreatePost}
                disabled={!newPost.content || newPost.platforms.length === 0}
                className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Create Post
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <Clock size={48} className="mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No posts yet</h3>
              <p className="text-gray-500">Create your first social media post to get started</p>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getStatusColor(post.status)}`}>
                        {post.status.toUpperCase()}
                      </span>
                      <span className="text-sm text-gray-500">
                        {post.createdAt.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      {post.platforms.map((platformId) => {
                        const platform = platforms.find(p => p.id === platformId)
                        if (!platform) return null
                        return (
                          <span key={platformId} className="flex items-center gap-1 text-sm">
                            <platform.icon size={16} className={platform.color} />
                            {platform.name}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <pre className="whitespace-pre-wrap font-sans text-gray-800">{post.content}</pre>
                </div>

                {post.scheduledFor && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <Clock size={16} />
                    Scheduled for: {post.scheduledFor.toLocaleString()}
                  </div>
                )}

                <div className="flex gap-3">
                  {post.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(post.id)}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <CheckCircle size={18} />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(post.id)}
                        className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <XCircle size={18} />
                        Reject
                      </button>
                    </>
                  )}
                  {post.status === 'approved' && (
                    <button
                      onClick={() => handlePost(post.id)}
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Post Now
                    </button>
                  )}
                  {post.status === 'rejected' && (
                    <span className="text-red-600 font-medium">This post was rejected</span>
                  )}
                  {post.status === 'posted' && (
                    <span className="text-green-600 font-medium">✓ Posted successfully</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
