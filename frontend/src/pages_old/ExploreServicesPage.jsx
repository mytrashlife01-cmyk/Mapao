import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const ExploreServicesPage = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Design', 'Development', 'Writing', 'Animation', 'Marketing']

  const mockServices = [
    {
      id: 1,
      title: 'Professional Logo Design',
      creator: 'manigojude',
      avatar: 'https://i.pravatar.cc/150?u=manigojude',
      price: '$150 - $500',
      description: 'Custom logo design with unlimited revisions',
      category: 'Design',
      reviews: 4.9,
      deliveryTime: '5 days',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Full-Stack Web Development',
      creator: 'devmaster',
      avatar: 'https://i.pravatar.cc/150?u=devmaster',
      price: '$500 - $2000',
      description: 'React + Node.js web applications',
      category: 'Development',
      reviews: 4.8,
      deliveryTime: '15 days',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
      id: 3,
      title: '2D Animation & Motion Graphics',
      creator: 'animationpro',
      avatar: 'https://i.pravatar.cc/150?u=animationpro',
      price: '$200 - $1000',
      description: 'Engaging 2D animations for your brand',
      category: 'Animation',
      reviews: 4.9,
      deliveryTime: '10 days',
      image: 'https://images.unsplash.com/photo-1536657957676-7ce4ee4a2135?w=500&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Blog Post Writing & Copywriting',
      creator: 'wordsmith',
      avatar: 'https://i.pravatar.cc/150?u=wordsmith',
      price: '$50 - $200 per post',
      description: 'SEO-optimized content for your blog',
      category: 'Writing',
      reviews: 4.7,
      deliveryTime: '3 days',
      image: 'https://images.unsplash.com/photo-1455849318169-8d265aa64d5f?w=500&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'Brand Identity Package',
      creator: 'branddesigner',
      avatar: 'https://i.pravatar.cc/150?u=branddesigner',
      price: '$300 - $1500',
      description: 'Complete branding: logo, colors, fonts, guidelines',
      category: 'Design',
      reviews: 4.9,
      deliveryTime: '14 days',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop'
    },
    {
      id: 6,
      title: 'SEO & Digital Marketing Strategy',
      creator: 'marketingpro',
      avatar: 'https://i.pravatar.cc/150?u=marketingpro',
      price: '$400 - $1200',
      description: 'Boost your online visibility and traffic',
      category: 'Marketing',
      reviews: 4.8,
      deliveryTime: '7 days',
      image: 'https://images.unsplash.com/photo-1460925895917-aeb19be489c7?w=500&h=300&fit=crop'
    }
  ]

  useEffect(() => {
    // Simulate loading services
    setTimeout(() => {
      setServices(mockServices)
      setLoading(false)
    }, 500)
  }, [])

  const filteredServices = services.filter(service =>
    selectedCategory === 'All' || service.category === selectedCategory
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-pink-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">🎁 Explore Services</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Browse pre-packaged services from talented creators</p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-pink-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-pink-200 dark:border-pink-900 border-t-pink-500"></div>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400 text-lg">No services found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => (
              <div key={service.id} className="animate-fadeInUp bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-lg transition h-full flex flex-col">
                {/* Service Image */}
                <div className="relative h-40 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Creator Info */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={service.avatar}
                      alt={service.creator}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{service.creator}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">@{service.creator}</p>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-1">{service.description}</p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1">
                      <span>⭐ {service.reviews}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>⏱️ {service.deliveryTime}</span>
                    </div>
                  </div>

                  {/* Price & Button */}
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
                    <p className="text-xl font-bold text-pink-600 dark:text-pink-400 mb-3">{service.price}</p>
                    <button className="w-full px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-lg hover:shadow-lg transition">
                      📬 Contact Creator
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ExploreServicesPage
