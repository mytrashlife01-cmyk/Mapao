import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

const HomePage = lazy(() => import('./pages_old/HomePage'))
const ExplorePage = lazy(() => import('./pages_old/ExplorePage'))
const ExploreTrendingPage = lazy(() => import('./pages_old/ExploreTrendingPage'))
const ExploreNewPage = lazy(() => import('./pages_old/ExploreNewPage'))
const ExploreByTopicPage = lazy(() => import('./pages_old/ExploreByTopicPage'))
const PostPage = lazy(() => import('./pages_old/PostPage'))
const Dashboard = lazy(() => import('./pages_old/Dashboard'))
const CreatePost = lazy(() => import('./pages_old/CreatePost'))
const EditPost = lazy(() => import('./pages_old/EditPost'))
const Login = lazy(() => import('./pages_old/Login'))
const Register = lazy(() => import('./pages_old/Register'))
const ProfilePage = lazy(() => import('./pages_old/ProfilePage'))
const AuthSuccess = lazy(() => import('./pages_old/AuthSuccess'))
const CommentsManagement = lazy(() => import('./pages_old/CommentsManagement'))
const PostsManagement = lazy(() => import('./pages_old/PostsManagement'))
const MediaLibrary = lazy(() => import('./pages_old/MediaLibrary'))
const UsersManagement = lazy(() => import('./pages_old/UsersManagement'))
const AdminSettingsPage = lazy(() => import('./pages_old/AdminSettingsPage'))
const Settings = lazy(() => import('./pages_old/Settings'))
const ProfileCompletion = lazy(() => import('./pages_old/ProfileCompletion'))
const SessionManagement = lazy(() => import('./pages_old/SessionManagement'))
const TwoFactorSetup = lazy(() => import('./pages_old/TwoFactorSetup'))
const SavedPostsPage = lazy(() => import('./pages_old/SavedPostsPage'))
const PostDraftsPage = lazy(() => import('./pages_old/PostDraftsPage'))
const MessagesPage = lazy(() => import('./pages_old/MessagesPage'))
const TrendingPage = lazy(() => import('./pages_old/TrendingPage'))
const AnalyticsPage = lazy(() => import('./pages_old/AnalyticsPage'))
const NotificationsPage = lazy(() => import('./pages_old/NotificationsPage'))
const FilteredPostsPage = lazy(() => import('./pages_old/FilteredPostsPage'))
const HirePage = lazy(() => import('./pages_old/HirePage'))
const HireBriefPage = lazy(() => import('./pages_old/HireBriefPage'))
const BrowseCreatorsPage = lazy(() => import('./pages_old/BrowseCreatorsPage'))
const ExploreServicesPage = lazy(() => import('./pages_old/ExploreServicesPage'))
const LearnHiringPage = lazy(() => import('./pages_old/LearnHiringPage'))
const LearnGettingHiredPage = lazy(() => import('./pages_old/LearnGettingHiredPage'))
const DomainBuilderPage = lazy(() => import('./pages_old/DomainBuilderPage'))
const OpportunitiesBriefsPage = lazy(() => import('./pages_old/OpportunitiesBriefsPage'))
const OpportunitiesPositionsPage = lazy(() => import('./pages_old/OpportunitiesPositionsPage'))
const ProfileServicesPage = lazy(() => import('./pages_old/ProfileServicesPage'))
const ForumsPage = lazy(() => import('./pages_old/ForumsPage'))
const ShowcasePage = lazy(() => import('./pages_old/ShowcasePage'))
const EventsPage = lazy(() => import('./pages_old/EventsPage'))
const ResourcesPage = lazy(() => import('./pages_old/ResourcesPage'))

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Toaster position="top-right" />
        <Router>
        <Navbar />
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200">
            <div className="text-center p-6 rounded-xl bg-white dark:bg-slate-800 shadow">Loading...</div>
          </div>
        }>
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
      </Suspense>
      <Footer />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
