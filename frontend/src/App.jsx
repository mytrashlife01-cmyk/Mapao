import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import ExploreTrendingPage from './pages/ExploreTrendingPage'
import ExploreNewPage from './pages/ExploreNewPage'
import ExploreByTopicPage from './pages/ExploreByTopicPage'
import PostPage from './pages/PostPage'
import Dashboard from './pages/Dashboard'
import CreatePost from './pages/CreatePost'
import EditPost from './pages/EditPost'
import Login from './pages/Login'
import Register from './pages/Register'
import ProfilePage from './pages/ProfilePage'
import AuthSuccess from './pages/AuthSuccess'
import CommentsManagement from './pages/CommentsManagement'
import PostsManagement from './pages/PostsManagement'
import MediaLibrary from './pages/MediaLibrary'
import UsersManagement from './pages/UsersManagement'
import AdminSettingsPage from './pages/AdminSettingsPage'
import Settings from './pages/Settings'
import ProfileCompletion from './pages/ProfileCompletion'
import SessionManagement from './pages/SessionManagement'
import TwoFactorSetup from './pages/TwoFactorSetup'
import SavedPostsPage from './pages/SavedPostsPage'
import PostDraftsPage from './pages/PostDraftsPage'
import MessagesPage from './pages/MessagesPage'
import TrendingPage from './pages/TrendingPage'
import AnalyticsPage from './pages/AnalyticsPage'
import NotificationsPage from './pages/NotificationsPage'
import FilteredPostsPage from './pages/FilteredPostsPage'
import HirePage from './pages/HirePage'
import HireBriefPage from './pages/HireBriefPage'
import BrowseCreatorsPage from './pages/BrowseCreatorsPage'
import ExploreServicesPage from './pages/ExploreServicesPage'
import LearnHiringPage from './pages/LearnHiringPage'
import LearnGettingHiredPage from './pages/LearnGettingHiredPage'
import DomainBuilderPage from './pages/DomainBuilderPage'
import OpportunitiesBriefsPage from './pages/OpportunitiesBriefsPage'
import OpportunitiesPositionsPage from './pages/OpportunitiesPositionsPage'
import ProfileServicesPage from './pages/ProfileServicesPage'
import ForumsPage from './pages/ForumsPage'
import ShowcasePage from './pages/ShowcasePage'
import EventsPage from './pages/EventsPage'
import ResourcesPage from './pages/ResourcesPage'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/trending" element={<ExploreTrendingPage />} />
          <Route path="/explore/new" element={<ExploreNewPage />} />
          <Route path="/explore/topic/:topic" element={<ExploreByTopicPage />} />
          <Route path="/explore/discover" element={<FilteredPostsPage />} />
          <Route path="/post/:id" element={<PostPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile/services" element={<ProfileServicesPage />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/auth/success" element={<AuthSuccess />} />
          
          {/* Hire Talent Routes */}
          <Route path="/hire" element={<HirePage />} />
          <Route path="/hire/brief" element={<ProtectedRoute><HireBriefPage /></ProtectedRoute>} />
          <Route path="/hire/profiles" element={<BrowseCreatorsPage />} />
          <Route path="/hire/services" element={<ExploreServicesPage />} />
          <Route path="/learn/hiring" element={<LearnHiringPage />} />
          
          {/* Get Hired / Opportunities Routes */}
          <Route path="/opportunities/briefs" element={<OpportunitiesBriefsPage />} />
          <Route path="/opportunities/positions" element={<OpportunitiesPositionsPage />} />
          <Route path="/profile/services" element={<ProfileServicesPage />} />
          <Route path="/learn/getting-hired" element={<LearnGettingHiredPage />} />
          <Route path="/domain-builder" element={<DomainBuilderPage />} />

          {/* Community Routes */}
          <Route path="/community/forums" element={<ForumsPage />} />
          <Route path="/community/showcase" element={<ShowcasePage />} />
          <Route path="/community/events" element={<EventsPage />} />
          <Route path="/community/resources" element={<ResourcesPage />} />

          <Route path="/create-post" element={
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          } />
          <Route path="/edit-post/:id" element={
            <ProtectedRoute>
              <EditPost />
            </ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/posts" element={
            <ProtectedRoute>
              <AdminRoute>
                <PostsManagement />
              </AdminRoute>
            </ProtectedRoute>
          } />
          <Route path="/admin/media" element={
            <ProtectedRoute>
              <AdminRoute>
                <MediaLibrary />
              </AdminRoute>
            </ProtectedRoute>
          } />
          <Route path="/admin/comments" element={
            <ProtectedRoute>
              <AdminRoute>
                <CommentsManagement />
              </AdminRoute>
            </ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute>
              <AdminRoute>
                <UsersManagement />
              </AdminRoute>
            </ProtectedRoute>
          } />
          <Route path="/admin/settings" element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminSettingsPage />
              </AdminRoute>
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } />
          <Route path="/profile-completion" element={
            <ProtectedRoute>
              <ProfileCompletion />
            </ProtectedRoute>
          } />
          <Route path="/sessions" element={
            <ProtectedRoute>
              <SessionManagement />
            </ProtectedRoute>
          } />
          <Route path="/2fa" element={
            <ProtectedRoute>
              <TwoFactorSetup />
            </ProtectedRoute>
          } />
          <Route path="/saved" element={
            <ProtectedRoute>
              <SavedPostsPage />
            </ProtectedRoute>
          } />
          <Route path="/drafts" element={
            <ProtectedRoute>
              <PostDraftsPage />
            </ProtectedRoute>
          } />
          <Route path="/messages" element={
            <ProtectedRoute>
              <MessagesPage />
            </ProtectedRoute>
          } />
          <Route path="/trending" element={<TrendingPage />} />
          <Route path="/notifications" element={
            <ProtectedRoute>
              <NotificationsPage />
            </ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute>
              <AnalyticsPage />
            </ProtectedRoute>
          } />
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200">
              <div className="text-center p-8 rounded-xl bg-white dark:bg-slate-800 shadow">
                <h1 className="text-3xl font-bold mb-4">Oops! Page not found.</h1>
                <p className="mb-4">The page you are looking for does not exist yet or was moved.</p>
                <a href="/" className="inline-block bg-pink-500 text-white px-4 py-2 rounded-lg">Go Home</a>
              </div>
            </div>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App