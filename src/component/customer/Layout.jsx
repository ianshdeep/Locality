import Footer from "./Footer"
import Header from "./Header"
import Signup from "./Signup"

function Layout({ openSignup, showSignup, closeSignup, children, user, profile, onLogout }) {
  return (
    <>
      <Header openSignup={openSignup} user={user} profile={profile} onLogout={onLogout} />
      {children}
      <Footer />
      <Signup show={showSignup} onClose={closeSignup} />
    </>
  )
}
export default Layout