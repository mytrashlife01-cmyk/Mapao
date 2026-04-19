import { Link } from 'react-router-dom'

const LearnHiringPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <Link to="/hire" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 mb-6 transition">
            ← Back to Hire Talent
          </Link>
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">📚 Learn More About Hiring on MAPAO</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">Everything you need to know to find and hire the perfect creator for your project</p>
        </div>

        {/* Content Sections */}
        <div className="space-y-12">
          {/* Getting Started */}
          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 animate-fadeInUp">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">🚀 Getting Started</h2>
            <div className="space-y-4 text-slate-700 dark:text-slate-300">
              <p>
                MAPAO's hiring platform connects you with talented creators across design, development, writing, animation, and more. Whether you need a one-time project or ongoing support, we've made it easy to find and work with the best talent.
              </p>
              <p>
                Our platform is designed for project owners and creators alike, ensuring fair pricing, clear communication, and secure payments.
              </p>
            </div>
          </section>

          {/* For Project Owners */}
          <section className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-800 p-8 animate-fadeInUp">
            <h2 className="text-3xl font-bold text-blue-900 dark:text-blue-300 mb-6">💼 For Project Owners</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-3">1. Post a Project Brief</h3>
                <ul className="space-y-2 text-blue-800 dark:text-blue-200 ml-4">
                  <li>✓ Click "Post a Project" and fill in your project details</li>
                  <li>✓ Describe what you need in clear, specific terms</li>
                  <li>✓ Set your budget range and project deadline</li>
                  <li>✓ List required skills and deliverables</li>
                  <li>✓ Our platform will match you with relevant creators</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-3">2. Review Proposals</h3>
                <ul className="space-y-2 text-blue-800 dark:text-blue-200 ml-4">
                  <li>✓ Receive proposals from interested creators</li>
                  <li>✓ Review portfolios, ratings, and past work</li>
                  <li>✓ Message creators to ask questions</li>
                  <li>✓ Compare different options before deciding</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-3">3. Collaborate & Deliver</h3>
                <ul className="space-y-2 text-blue-800 dark:text-blue-200 ml-4">
                  <li>✓ Communicate directly with your chosen creator</li>
                  <li>✓ Set milestones and track progress</li>
                  <li>✓ Provide feedback and revisions</li>
                  <li>✓ Make payments through secure escrow</li>
                </ul>
              </div>
            </div>
          </section>

          {/* For Creators */}
          <section className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800 p-8 animate-fadeInUp">
            <h2 className="text-3xl font-bold text-purple-900 dark:text-purple-300 mb-6">🎨 For Creators</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-purple-900 dark:text-purple-300 mb-3">1. Browse Projects & Services</h3>
                <ul className="space-y-2 text-purple-800 dark:text-purple-200 ml-4">
                  <li>✓ Filter projects by category, budget, and skills required</li>
                  <li>✓ Browse pre-packaged services template</li>
                  <li>✓ Find projects that match your expertise</li>
                  <li>✓ Save projects to your watchlist</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-purple-900 dark:text-purple-300 mb-3">2. Submit Proposals or Services</h3>
                <ul className="space-y-2 text-purple-800 dark:text-purple-200 ml-4">
                  <li>✓ Create compelling proposals with portfolio samples</li>
                  <li>✓ Set up service packages for recurring clients</li>
                  <li>✓ Highlight your unique skills and experience</li>
                  <li>✓ Offer competitive pricing</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-purple-900 dark:text-purple-300 mb-3">3. Build Your Reputation</h3>
                <ul className="space-y-2 text-purple-800 dark:text-purple-200 ml-4">
                  <li>✓ Deliver quality work and meet deadlines</li>
                  <li>✓ Maintain professional communication</li>
                  <li>✓ Collect reviews and testimonials</li>
                  <li>✓ Grow your follower base and get more opportunities</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 animate-fadeInUp">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">✨ Best Practices</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-6">
                <h3 className="font-bold text-green-900 dark:text-green-300 mb-3">For Clear Communication</h3>
                <ul className="space-y-2 text-sm text-green-800 dark:text-green-200">
                  <li>• Be specific about requirements and expectations</li>
                  <li>• Ask questions early if anything is unclear</li>
                  <li>• Use the messaging system to keep records</li>
                  <li>• Provide regular feedback throughout the project</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg p-6">
                <h3 className="font-bold text-orange-900 dark:text-orange-300 mb-3">For Fair Pricing</h3>
                <ul className="space-y-2 text-sm text-orange-800 dark:text-orange-200">
                  <li>• Research market rates for your skill level</li>
                  <li>• Factor in complexity and timeline</li>
                  <li>• Offer transparent pricing breakdowns</li>
                  <li>• Consider milestone-based payments</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 rounded-lg p-6">
                <h3 className="font-bold text-pink-900 dark:text-pink-300 mb-3">For Quality Delivery</h3>
                <ul className="space-y-2 text-sm text-pink-800 dark:text-pink-200">
                  <li>• Meet deadlines or communicate delays early</li>
                  <li>• Deliver files in agreed-upon formats</li>
                  <li>• Include documentation and guides</li>
                  <li>• Be available for revisions within scope</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6">
                <h3 className="font-bold text-indigo-900 dark:text-indigo-300 mb-3">For Safe Transactions</h3>
                <ul className="space-y-2 text-sm text-indigo-800 dark:text-indigo-200">
                  <li>• Always use the platform for contracts</li>
                  <li>• Use milestone-based payments</li>
                  <li>• Keep communication on-platform</li>
                  <li>• Report disputes through official channels</li>
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 animate-fadeInUp">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">❓ Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">How much does it cost to use MAPAO's hiring platform?</h3>
                <p className="text-slate-600 dark:text-slate-400">MAPAO takes a small commission on completed projects to maintain the platform and ensure safety. This is clearly communicated during project setup.</p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">What payment methods are supported?</h3>
                <p className="text-slate-600 dark:text-slate-400">We support major credit cards, bank transfers, and digital wallets. All payments are processed securely through our escrow system.</p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">What if there's a dispute between a creator and a project owner?</h3>
                <p className="text-slate-600 dark:text-slate-400">Our support team is available to mediate disputes. We review evidence from both parties and work to reach a fair resolution for everyone involved.</p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Can I work with the same creator on multiple projects?</h3>
                <p className="text-slate-600 dark:text-slate-400">Absolutely! Many project owners build long-term relationships with their preferred creators. You can hire the same person for multiple projects.</p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">How do I know if a creator is reliable?</h3>
                <p className="text-slate-600 dark:text-slate-400">Check their profile rating, read client reviews, browse their portfolio, and look at their completion history. You can also ask for references or examples of their work.</p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Can creators see my project before I hire them?</h3>
                <p className="text-slate-600 dark:text-slate-400">Yes! Project briefs are visible to creators on the platform so they can submit proposals. You can also keep projects private while discussing details with specific creators.</p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl p-12 text-center text-white animate-fadeInUp">
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-white/90">Join thousands of creators and project owners on MAPAO</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                to="/hire/brief"
                className="px-8 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:shadow-lg transition"
              >
                📝 Post a Project
              </Link>
              <Link
                to="/hire/profiles"
                className="px-8 py-3 bg-white/20 border border-white text-white font-semibold rounded-lg hover:bg-white/30 transition"
              >
                👥 Browse Creators
              </Link>
              <Link
                to="/hire/services"
                className="px-8 py-3 bg-white/20 border border-white text-white font-semibold rounded-lg hover:bg-white/30 transition"
              >
                🎁 Explore Services
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default LearnHiringPage
