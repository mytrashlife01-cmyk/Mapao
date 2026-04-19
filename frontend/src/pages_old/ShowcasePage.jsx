import { useState } from 'react'
import { Link } from 'react-router-dom'

const ShowcasePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [hoveredId, setHoveredId] = useState(null)

  const categories = [
    { id: 'all', name: '🎨 All Work' },
    { id: 'design', name: '✨ Design' },
    { id: 'writing', name: '📝 Writing' },
    { id: 'animation', name: '🎬 Animation' },
    { id: 'photography', name: '📸 Photography' },
    { id: 'branding', name: '🏷️ Branding' }
  ]

  const showcases = [
    {
      id: 1,
      title: 'Minimalist Brand Identity System',
      creator: 'Priya Patel',
      category: 'design',
      image: '🎨',
      imgSrc: 'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Minimalist brand design mockup',
      views: 2345,
      likes: 567,
      saves: 234,
      featured: true,
      description: 'Complete brand identity design including logo, color palette, and typography guidelines'
    },
    {
      id: 2,
      title: 'The Art of Storytelling: A Writer\'s Guide',
      creator: 'Jordan Lee',
      category: 'writing',
      image: '📚',
      imgSrc: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Notebook and coffee for writing',
      views: 3456,
      likes: 789,
      saves: 456,
      featured: true,
      description: 'In-depth article on narrative techniques and story structure for modern writers'
    },
    {
      id: 3,
      title: 'Motion Graphics - Product Explainer',
      creator: 'Alex Rivera',
      category: 'animation',
      image: '🎬',
      imgSrc: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Animation storyboard and production workspace',
      views: 1876,
      likes: 345,
      saves: 123,
      description: '60-second 3D product animation with smooth transitions and visual effects'
    },
    {
      id: 4,
      title: 'Urban Landscape Photography Series',
      creator: 'Emma Wilson',
      category: 'photography',
      image: '🏙️',
      imgSrc: 'https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Urban architecture photography',
      views: 4231,
      likes: 892,
      saves: 567,
      description: 'Collection of architectural and street photography from major cities'
    },
    {
      id: 5,
      title: 'Tech Startup Branding Package',
      creator: 'Marcus Johnson',
      category: 'branding',
      image: '🚀',
      imgSrc: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Branding materials for startup launch',
      views: 2123,
      likes: 456,
      saves: 234,
      description: 'Complete visual identity for an AI startup including brand guide and assets'
    },
    {
      id: 6,
      title: 'Content Strategy Framework',
      creator: 'Sophie Martin',
      category: 'writing',
      image: '📊',
      imgSrc: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Planning content strategy on a desk',
      views: 1654,
      likes: 312,
      saves: 145,
      description: 'Strategic approach to planning and executing social media content'
    },
    {
      id: 7,
      title: 'Typography Exploration: Sans Serifs',
      creator: 'David Kim',
      category: 'design',
      image: '✍️',
      imgSrc: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Typography design posters on desk',
      views: 987,
      likes: 234,
      saves: 89,
      description: 'Deep dive into typeface selection and pairing for web and print'
    },
    {
      id: 8,
      title: 'Animated Data Visualization',
      creator: 'Lisa Zhang',
      category: 'animation',
      image: '📈',
      imgSrc: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Animated data dashboard on screen',
      views: 2341,
      likes: 567,
      saves: 289,
      description: 'Interactive charts and graphs with smooth animations for presentations'
    },
    {
      id: 9,
      title: 'Mobile App UI Refresh',
      creator: 'Nina Brooks',
      category: 'design',
      image: '📱',
      imgSrc: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Mobile app UI concept',
      views: 1789,
      likes: 415,
      saves: 198,
      description: 'Smart layout updates for an onboarding flow with a modern interface'
    },
    {
      id: 10,
      title: 'Brand Voice Playbook',
      creator: 'Mia Torres',
      category: 'writing',
      image: '📝',
      imgSrc: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Writing notes and branding voice cards',
      views: 1982,
      likes: 512,
      saves: 231,
      description: 'A complete guide to consistent brand messaging for websites and campaigns'
    },
    {
      id: 11,
      title: 'Character Loop Animation',
      creator: 'Sasha Morales',
      category: 'animation',
      image: '🐾',
      imgSrc: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Character design sketches on paper',
      views: 2294,
      likes: 501,
      saves: 210,
      description: 'Playful looping character animation with polished motion and timing'
    },
    {
      id: 12,
      title: 'Minimalist Product Flatlay',
      creator: 'Olivia Reed',
      category: 'photography',
      image: '📷',
      imgSrc: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Minimalist styling desk photography',
      views: 1567,
      likes: 378,
      saves: 142,
      description: 'Clean product photography with soft lighting and premium styling'
    },
    {
      id: 13,
      title: 'Luxury Packaging Design',
      creator: 'Noelle Adams',
      category: 'branding',
      image: '🎁',
      imgSrc: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Luxury packaging mockups',
      views: 1420,
      likes: 285,
      saves: 118,
      description: 'High-end packaging concepts for a beauty launch with elegant finishes'
    },
    {
      id: 14,
      title: 'SEO Copy Masterclass',
      creator: 'Noah Bennett',
      category: 'writing',
      image: '🔎',
      imgSrc: 'https://images.unsplash.com/photo-1515375192953-7f13db933aa0?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'SEO copy brainstorming session',
      views: 2110,
      likes: 450,
      saves: 203,
      description: 'Actionable writing techniques to improve search rankings and conversions'
    },
    {
      id: 15,
      title: 'Illustration System for Podcast',
      creator: 'Aiden Green',
      category: 'design',
      image: '🎧',
      imgSrc: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Podcast illustration system sketches',
      views: 1327,
      likes: 276,
      saves: 134,
      description: 'Custom illustration library to support a media brand across platforms'
    },
    {
      id: 16,
      title: 'Explainer Scene Transitions',
      creator: 'Ethan Clark',
      category: 'animation',
      image: '🔄',
      imgSrc: 'https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Animation scenes on multiple screens',
      views: 1639,
      likes: 319,
      saves: 167,
      description: 'Seamless animation transitions for an explainer video series'
    },
    {
      id: 17,
      title: 'Golden Hour Portraits',
      creator: 'Jamal Singh',
      category: 'photography',
      image: '🌇',
      imgSrc: 'https://images.unsplash.com/photo-1490213973437-5a4d67b95274?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Portrait photography in golden hour',
      views: 1890,
      likes: 420,
      saves: 192,
      description: 'Warm outdoor portraits captured in soft evening light'
    },
    {
      id: 18,
      title: 'Personal Brand Logo Suite',
      creator: 'Samuel Cruz',
      category: 'branding',
      image: '👤',
      imgSrc: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Logo suite and brand assets for personal brand',
      views: 1755,
      likes: 331,
      saves: 159,
      description: 'Logo system and identity assets for a freelancer portfolio'
    },
    {
      id: 19,
      title: 'UX Microcopy Patterns',
      creator: 'Leah Ortiz',
      category: 'writing',
      image: '💬',
      imgSrc: 'https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'UX writing notes and user flows',
      views: 1243,
      likes: 241,
      saves: 109,
      description: 'Best practices for microcopy that improves user onboarding and trust'
    },
    {
      id: 20,
      title: 'Futuristic Dashboard Layout',
      creator: 'Hana Patel',
      category: 'design',
      image: '🖥️',
      imgSrc: 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Futuristic dashboard interface design',
      views: 1488,
      likes: 292,
      saves: 136,
      description: 'Dashboard design using bold color, glassmorphism, and clear hierarchy'
    },
    {
      id: 21,
      title: 'Architecture Monochrome Set',
      creator: 'Chloe Nguyen',
      category: 'photography',
      image: '🏛️',
      imgSrc: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Monochrome architecture photography',
      views: 1422,
      likes: 298,
      saves: 127,
      description: 'Monochrome architectural photography capturing form and texture'
    },
    {
      id: 22,
      title: 'Event Campaign Identity',
      creator: 'Talia Brooks',
      category: 'branding',
      image: '🎪',
      imgSrc: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Event campaign branding materials',
      views: 1589,
      likes: 343,
      saves: 184,
      description: 'Brand identity for a live event with bold typography and color'
    },
    {
      id: 23,
      title: 'UI Motion Study',
      creator: 'Kai Turner',
      category: 'animation',
      image: '📱',
      imgSrc: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Motion design on mobile UI',
      views: 1170,
      likes: 222,
      saves: 105,
      description: 'Micro-interactions and motion refinements for mobile interface flows'
    },
    {
      id: 24,
      title: 'Nature + Tech Photo Concept',
      creator: 'Isabella Hart',
      category: 'photography',
      image: '🌿',
      imgSrc: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Nature and technology photo concept',
      views: 1314,
      likes: 266,
      saves: 121,
      description: 'A visual series blending natural landscapes with futuristic technology'
    },
    {
      id: 25,
      title: 'Start-up Launch Brand Guide',
      creator: 'Finn Zhao',
      category: 'branding',
      image: '📈',
      imgSrc: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      imgAlt: 'Brand guide for startup launch materials',
      views: 1298,
      likes: 298,
      saves: 142,
      description: 'Launch-ready branding guide with messaging, logo, and rollout assets'
    }
  ]

  const filtered =
    selectedCategory === 'all'
      ? showcases
      : showcases.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">🎨 Community Showcase</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Discover amazing creative work from talented creators across MAPAO
          </p>
        </div>

        {/* Featured Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">⭐ Featured This Week</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {showcases
              .filter(item => item.featured)
              .map(item => (
                <div
                  key={item.id}
                  className="group relative bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all animate-fadeInUp"
                >
                  <div className="relative overflow-hidden h-64 md:h-72">
                    <img
                      src={item.imgSrc}
                      alt={item.imgAlt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      ✨ Featured
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-pink-500 transition">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">{item.description}</p>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">by {item.creator}</p>
                    <div className="flex gap-4 mt-4 text-xs text-slate-500 dark:text-slate-400">
                      <span>👁️ {item.views}</span>
                      <span>❤️ {item.likes}</span>
                      <span>💾 {item.saves}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Categories Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-pink-500 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-pink-500 dark:hover:border-pink-500'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filtered.map(item => (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer animate-fadeInUp"
            >
              <div className="relative overflow-hidden h-72">
                <img
                  src={item.imgSrc}
                  alt={item.imgAlt}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${hoveredId === item.id ? 'scale-105' : 'scale-100'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                {hoveredId === item.id && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <button className="bg-white text-slate-900 font-semibold px-6 py-2 rounded-lg hover:bg-slate-100 transition">
                      View Work
                    </button>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-2 group-hover:text-pink-500 transition">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">by {item.creator}</p>
                <div className="flex gap-3 mt-3 text-xs text-slate-600 dark:text-slate-400">
                  <span>👁️ {item.views}</span>
                  <span>❤️ {item.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-900 dark:to-pink-900 rounded-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Showcase Your Work?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Share your projects and get discovered by thousands of creators and clients on MAPAO
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/create-post"
              className="bg-white text-purple-600 font-bold px-8 py-3 rounded-lg hover:bg-slate-100 transition"
            >
              Share Your Work
            </Link>
            <button className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition">
              Learn How to Showcase
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowcasePage
