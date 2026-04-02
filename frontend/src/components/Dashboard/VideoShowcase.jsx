import { useState } from 'react'

const VideoShowcase = ({ videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ', title = 'Discover Your Creative Platform' }) => {
  const [isPlaying, setIsPlaying] = useState(false)

  const youtubeVideoId = videoUrl.includes('youtube.com') 
    ? new URL(videoUrl).searchParams.get('v') || videoUrl.split('/').pop()
    : videoUrl

  const embedUrl = `https://www.youtube.com/embed/${youtubeVideoId}${isPlaying ? '' : '?autoplay=1'}`

  return (
    <div className="card animate-fadeInUp bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 overflow-hidden group h-full">
      <div className="relative w-full bg-black">
        {/* Video Container */}
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          {isPlaying ? (
            <iframe
              className="absolute inset-0 w-full h-full rounded-2xl"
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              {/* Video Thumbnail */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl mb-4 animate-bounce">▶️</div>
                  <h3 className="text-white text-2xl font-black mb-2">{title}</h3>
                  <p className="text-gray-200 text-sm">Click to watch demo video</p>
                </div>
              </div>

              {/* Play Button Overlay */}
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 w-full h-full flex items-center justify-center group hover:bg-black/20 transition"
                aria-label="Play video"
              >
                <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm group-hover:bg-white/40 flex items-center justify-center transition-all hover:scale-110 shadow-2xl">
                  <div className="text-5xl">▶️</div>
                </div>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Info Section */}
      <div className="p-6 bg-gradient-to-b from-slate-800 to-slate-900">
        <h3 className="text-xl font-black text-white mb-2">📹 Platform Demo</h3>
        <p className="text-slate-400 text-sm mb-4">
          Discover how to create amazing content, engage with your audience, and grow your creative career.
        </p>
        <div className="flex gap-2 flex-wrap">
          <span className="badge badge-primary text-xs">🎬 Tutorial</span>
          <span className="badge badge-secondary text-xs">💡 Tips & Tricks</span>
          <span className="badge badge-accent text-xs">🚀 Getting Started</span>
        </div>

        {isPlaying && (
          <button
            onClick={() => setIsPlaying(false)}
            className="mt-4 w-full btn-secondary px-4 py-2 text-sm"
          >
            ✕ Close Video
          </button>
        )}
      </div>
    </div>
  )
}

export default VideoShowcase
