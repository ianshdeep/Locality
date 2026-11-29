import { useEffect, useState } from "react"
import Layout from "./component/customer/Layout"
import { BrowserRouter, Navigate, Routes, Route, useLocation, useNavigate } from "react-router-dom"
import Home from "./component/customer/Home"
import About from "./component/customer/About"
import Service from "./component/customer/Service"
import Project from "./component/customer/Project"
import Contact from "./component/customer/Contact"
import Team from "./component/customer/Team"
import Testimonial from "./component/customer/Testimonial"
import NotFound from "./component/customer/NotFound"
import { onAuthStateChanged, signOut } from "firebase/auth"
import { doc, onSnapshot } from "firebase/firestore"
import { auth, db } from "./firebase"
import CustomerDashboard from "./component/dashboard/CustomerDashboard"
import ProviderDashboard from "./component/dashboard/ProviderDashboard"
import ProviderBookings from "./component/dashboard/ProviderBookings"
import ProviderServices from "./component/dashboard/ProviderServices"
import CustomerBookings from "./component/dashboard/CustomerBookings"
import CustomerProfile from "./component/dashboard/CustomerProfile"

function AuthRedirect({ user, profile }) {
  const location = useLocation()
  const navigate = useNavigate()
  const dashboardPaths = ["/dashboard", "/customer-dashboard", "/provider-dashboard", "/provider-bookings", "/provider-services", "/customer-bookings", "/customer-profile"]

  useEffect(() => {
    if (user && profile && !dashboardPaths.includes(location.pathname) && !location.pathname.endsWith("-dashboard")) {
      navigate("/dashboard", { replace: true })
    }
  }, [location.pathname, navigate, profile, user])

  return null
}

function App() {
  const [showSignup, setShowSignup] = useState(false)
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)

  const openSignup = () => setShowSignup(true)
  const closeSignup = () => setShowSignup(false)

  useEffect(() => {
    let unsubscribeProfile = () => {}

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      unsubscribeProfile()
      setUser(currentUser)

      if (!currentUser) {
        setProfile(null)
        return
      }

      unsubscribeProfile = onSnapshot(doc(db, "users", currentUser.uid), (snapshot) => {
        setProfile(snapshot.exists() ? snapshot.data() : null)
      })
    })

    return () => {
      unsubscribeProfile()
      unsubscribe()
    }
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
  }

  return (
    <BrowserRouter>
      <AuthRedirect user={user} profile={profile} />
      <Layout
        openSignup={openSignup}
        showSignup={showSignup}
        closeSignup={closeSignup}
        user={user}
        profile={profile}
        onLogout={handleLogout}
      >
        <Routes>
          <Route path="/" element={<Home openSignup={openSignup} />} />
          <Route
            path="dashboard"
            element={user ? (
              profile?.role === "provider" ? <ProviderDashboard user={user} /> : <CustomerDashboard user={user} />
            ) : <Navigate to="/" replace />}
          />
          <Route
            path="customer-dashboard"
            element={user && profile?.role === "customer" ? <CustomerDashboard user={user} /> : <Navigate to="/dashboard" replace />}
          />
          <Route
            path="customer-bookings"
            element={user && profile?.role === "customer" ? <CustomerBookings user={user} /> : <Navigate to="/dashboard" replace />}
          />
          <Route
            path="customer-profile"
            element={user && profile?.role === "customer" ? <CustomerProfile user={user} /> : <Navigate to="/dashboard" replace />}
          />
          <Route
            path="provider-dashboard"
            element={user && profile?.role === "provider" ? <ProviderDashboard user={user} /> : <Navigate to="/dashboard" replace />}
          />
          <Route
            path="provider-bookings"
            element={user && profile?.role === "provider" ? <ProviderBookings user={user} /> : <Navigate to="/dashboard" replace />}
          />
          <Route
            path="provider-services"
            element={user && profile?.role === "provider" ? <ProviderServices user={user} /> : <Navigate to="/dashboard" replace />}
          />
          <Route path="about" element={<About />} />
          <Route path="service" element={<Service />} />
          <Route path="project" element={<Project />} />
          <Route path="contact" element={<Contact />} />
          <Route path="team" element={<Team />} />
          <Route path="testimonial" element={<Testimonial />} />
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
