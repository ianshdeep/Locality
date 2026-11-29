import React, { useState } from "react"
import { Link, useLocation } from "react-router-dom"

export default function Header({ openSignup, user, profile, onLogout }) {
    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()
    const isDashboard = location.pathname === "/dashboard" || location.pathname.endsWith("-dashboard") || location.pathname === "/provider-bookings" || location.pathname === "/provider-services" || location.pathname === "/customer-bookings" || location.pathname === "/customer-profile"
    const isProvider = profile?.role === "provider"

    const displayName = profile?.name || profile?.displayName || user?.displayName || user?.email?.split("@")[0] || "User"
    const initials = displayName
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()

    const handleSignOutClick = () => {
        const confirmed = window.confirm("Are you sure you want to sign out?")
        if (confirmed && onLogout) {
            onLogout()
        }
        setMenuOpen(false)
    }

    const profileControl = user ? (
        <div className="position-relative">
            <button
                type="button"
                className="btn d-flex align-items-center gap-2 rounded-pill bg-light border px-3 py-2"
                onClick={() => setMenuOpen((prev) => !prev)}
            >
                <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{ width: 30, height: 30, fontSize: 12, fontWeight: 700 }}>
                    {user.photoURL ? (
                        <img
                            src={user.photoURL}
                            alt={displayName}
                            style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
                        />
                    ) : (
                        initials
                    )}
                </div>
                <span className="text-dark fw-semibold" style={{ fontSize: 14 }}>
                    {displayName}
                </span>
            </button>

            {menuOpen && (
                <div className="position-absolute end-0 mt-2 bg-white border rounded shadow-sm" style={{ minWidth: 180, zIndex: 1000 }}>
                    <Link
                        to="/dashboard"
                        className="btn btn-link text-start text-dark text-decoration-none w-100 px-3 py-2"
                        onClick={() => setMenuOpen(false)}
                    >
                        My dashboard
                    </Link>
                    {isProvider && <>
                        <Link
                            to="/provider-bookings"
                            className="btn btn-link text-start text-dark text-decoration-none w-100 px-3 py-2"
                            onClick={() => setMenuOpen(false)}
                        >
                            My bookings
                        </Link>
                        <Link
                            to="/provider-services"
                            className="btn btn-link text-start text-dark text-decoration-none w-100 px-3 py-2"
                            onClick={() => setMenuOpen(false)}
                        >
                            My listed services
                        </Link>
                    </>}
                    {!isProvider && (
                        <>
                            <Link
                                to="/customer-bookings"
                                className="btn btn-link text-start text-dark text-decoration-none w-100 px-3 py-2"
                                onClick={() => setMenuOpen(false)}
                            >
                                My bookings
                            </Link>
                            <Link
                                to="/customer-profile"
                                className="btn btn-link text-start text-dark text-decoration-none w-100 px-3 py-2"
                                onClick={() => setMenuOpen(false)}
                            >
                                Edit profile
                            </Link>
                        </>
                    )}
                    <button
                        type="button"
                        className="btn btn-link text-start text-dark w-100 px-3 py-2"
                        onClick={handleSignOutClick}
                    >
                        Sign out
                    </button>
                </div>
            )}
        </div>
    ) : null

    if (isDashboard) {
        return (
            <div className="dashboard-profile-bar">
                {profileControl}
            </div>
        )
    }

    return (
        <>
            {/* Navbar Start */}
            <div className="container-xxl position-relative p-0">
                <nav className="navbar site-header navbar-expand-lg navbar-light px-4 px-lg-5 py-3 py-lg-0">
                    <Link to="/" className="navbar-brand p-0">
                        <h1 className="m-0">LoCality</h1>
                    </Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarCollapse"
                    >
                        <span className="fa fa-bars" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarCollapse">
                        <div className="navbar-nav mx-auto py-0">
                            <Link to="/" className="nav-item nav-link active">
                                Home
                            </Link>
                            <Link to="/about" className="nav-item nav-link">
                                About
                            </Link>
                            <Link to="/service" className="nav-item nav-link">
                                Service
                            </Link>
                            <Link to="/project" className="nav-item nav-link">
                                Project
                            </Link>
                            <div className="nav-item dropdown">
                                <a
                                    href="#"
                                    className="nav-link dropdown-toggle"
                                    data-bs-toggle="dropdown"
                                >
                                    Pages
                                </a>
                                <div className="dropdown-menu m-0">
                                    <Link to="/team" className="dropdown-item">
                                        Our Team
                                    </Link>
                                    <Link to="/testimonial" className="dropdown-item">
                                        Testimonial
                                    </Link>
                                    <Link to="/404" className="dropdown-item">
                                        404 Page
                                    </Link>
                                </div>
                            </div>
                            <Link to="/contact" className="nav-item nav-link">
                                Contact
                            </Link>
                        </div>

                        {user ? profileControl : (
                            <button
                                type="button"
                                className="btn rounded-pill btn-primary py-2 px-4 ms-3 d-none d-lg-block nav-cta"
                                onClick={openSignup}
                            >
                                Get Started
                            </button>
                        )}
                    </div>
                </nav>
            </div>
            {/* Navbar End */}
        </>
    )
}
