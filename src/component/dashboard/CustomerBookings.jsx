import { useEffect, useState } from "react"
import { collection, onSnapshot, query, where } from "firebase/firestore"
import { db } from "../../firebase"

const statusLabels = {
  new: "Pending",
  pending: "Pending",
  accepted: "Accepted",
  rejected: "Declined",
  cancelled: "Cancelled",
  completed: "Completed",
}

function formatBookingDate(timestamp) {
  if (!timestamp?.toDate) return ""
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(timestamp.toDate())
}

export default function CustomerBookings({ user }) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const bookingsQuery = query(
      collection(db, "bookings"),
      where("customerId", "==", user.uid),
    )

    return onSnapshot(
      bookingsQuery,
      (snapshot) => {
        const customerBookings = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }))
        customerBookings.sort((bookingA, bookingB) =>
          (bookingB.createdAt?.toMillis?.() || 0) - (bookingA.createdAt?.toMillis?.() || 0),
        )
        setBookings(customerBookings)
        setLoading(false)
        setError("")
      },
      () => {
        setError("Your bookings could not be loaded. Check your Firestore rules.")
        setLoading(false)
      },
    )
  }, [user.uid])

  return (
    <main className="dashboard-shell">
      <section className="container py-5">
        <div className="dashboard-heading mb-4">
          <div>
            <span className="hero-badge dashboard-badge">Customer dashboard</span>
            <h1 className="mb-2">My bookings</h1>
            <p className="mb-0">Review the services you requested and their latest status.</p>
          </div>
          <span className="booking-count">{bookings.length} {bookings.length === 1 ? "booking" : "bookings"}</span>
        </div>

        {error && <div className="alert alert-warning">{error}</div>}
        {loading && <div className="provider-dashboard-card"><p className="text-muted mb-0">Loading your bookings...</p></div>}
        {!loading && !error && bookings.length === 0 && (
          <div className="provider-dashboard-card empty-bookings">
            <i className="fa fa-calendar-check" />
            <h2>No bookings yet</h2>
            <p className="text-muted mb-0">When you book a local service, it will appear here.</p>
          </div>
        )}

        {!loading && bookings.length > 0 && (
          <div className="customer-bookings-list">
            {bookings.map((booking) => {
              const status = (booking.status || "new").toLowerCase()
              return (
                <article className="customer-booking-card" key={booking.id}>
                  <div className="customer-booking-icon"><i className="fa fa-tools" /></div>
                  <div className="customer-booking-main">
                    <span className="eyebrow">{booking.serviceCategory || "Local service"}</span>
                    <h2>{booking.providerName || "Service provider"}</h2>
                    <p className="mb-1">Provider</p>
                    {formatBookingDate(booking.createdAt) && <small>Requested {formatBookingDate(booking.createdAt)}</small>}
                  </div>
                  <span className={`booking-status booking-status-${status}`}>
                    <i className="fa fa-circle" />
                    {statusLabels[status] || status.replace(/^./, (letter) => letter.toUpperCase())}
                  </span>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
