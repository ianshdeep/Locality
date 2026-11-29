import { useEffect, useState } from "react"
import { collection, doc, onSnapshot, query, updateDoc, where } from "firebase/firestore"
import { db } from "../../firebase"

export default function ProviderBookings({ user }) {
  const [bookings, setBookings] = useState([])
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [approving, setApproving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const bookingsQuery = query(collection(db, "bookings"), where("providerId", "==", user.uid))
    return onSnapshot(
      bookingsQuery,
      (snapshot) => {
        setBookings(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
        setLoading(false)
      },
      () => {
        setError("Booking requests could not be loaded. Check your Firestore rules.")
        setLoading(false)
      },
    )
  }, [user.uid])

  const locationQuery = (booking) => encodeURIComponent(
    [booking.customerAddress, booking.customerCity].filter(Boolean).join(", "),
  )

  const approveBooking = async () => {
    if (!selectedBooking || approving) return

    setApproving(true)
    setError("")
    try {
      await updateDoc(doc(db, "bookings", selectedBooking.id), { status: "accepted" })
      setSelectedBooking((booking) => booking ? { ...booking, status: "accepted" } : booking)
    } catch (approveError) {
      setError(approveError.code === "permission-denied"
        ? "Firestore denied approval. Publish the latest firestore.rules and try again."
        : approveError.message || "Could not approve this booking.")
    } finally {
      setApproving(false)
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="container py-5">
        <div className="dashboard-heading mb-4">
          <div>
            <span className="hero-badge dashboard-badge">Provider dashboard</span>
            <h1 className="mb-2">Your booking requests</h1>
            <p className="mb-0">Select a customer to view their saved contact and service location.</p>
          </div>
          <span className="booking-count">{bookings.length} {bookings.length === 1 ? "booking" : "bookings"}</span>
        </div>

        {error && <div className="alert alert-warning">{error}</div>}
        {loading && <div className="provider-dashboard-card"><p className="text-muted mb-0">Loading booking requests...</p></div>}
        {!loading && bookings.length === 0 && (
          <div className="provider-dashboard-card empty-bookings">
            <i className="fa fa-calendar-check" />
            <h2>No bookings yet</h2>
            <p className="text-muted mb-0">New customer requests will appear here.</p>
          </div>
        )}

        {!loading && bookings.length > 0 && (
          <div className="booking-page-grid">
            <div className="provider-dashboard-card booking-customer-list">
              <div className="provider-card-intro">
                <span className="eyebrow">Customers</span>
                <h2>People who booked you</h2>
              </div>
              <div className="booking-list">
                {bookings.map((booking) => (
                  <button
                    type="button"
                    className={`booking-customer-row ${selectedBooking?.id === booking.id ? "selected" : ""}`}
                    key={booking.id}
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <span className="customer-avatar">{(booking.customerName || "C").slice(0, 1).toUpperCase()}</span>
                    <span className="customer-row-copy">
                      <strong>{booking.customerName || "Customer"}</strong>
                      <small>{booking.serviceCategory || "Service request"}</small>
                    </span>
                    <span className={`booking-status booking-status-${booking.status || "new"}`}>
                      {(booking.status || "new") === "new" ? "Pending" : booking.status}
                    </span>
                    <i className="fa fa-chevron-right" />
                  </button>
                ))}
              </div>
            </div>

            <div className="provider-dashboard-card booking-details-card">
              {selectedBooking ? (
                <>
                  <div className="provider-card-intro">
                    <span className="eyebrow">Customer details</span>
                    <h2>{selectedBooking.customerName || "Customer"}</h2>
                    <p>{selectedBooking.serviceCategory || "Service request"}</p>
                  </div>
                  <div className={`booking-status booking-status-${selectedBooking.status || "new"} mb-3`}>
                    Status: {(selectedBooking.status || "new") === "new" ? "Pending" : selectedBooking.status}
                  </div>
                  <div className="customer-detail-list">
                    <div><i className="fa fa-phone" /><span><small>Phone</small><a href={`tel:${selectedBooking.customerPhone}`}>{selectedBooking.customerPhone || "Not provided"}</a></span></div>
                    <div><i className="fa fa-envelope" /><span><small>Email</small><a href={`mailto:${selectedBooking.customerEmail}`}>{selectedBooking.customerEmail || "Not provided"}</a></span></div>
                    <div><i className="fa fa-map-marker-alt" /><span><small>Service location</small><strong>{selectedBooking.customerAddress || "Not provided"}</strong><strong>{selectedBooking.customerCity || ""}</strong></span></div>
                  </div>
                  {selectedBooking.customerAddress && (
                    <a className="btn btn-primary rounded-pill mt-4" target="_blank" rel="noreferrer" href={`https://www.openstreetmap.org/search?query=${locationQuery(selectedBooking)}`}>
                      <i className="fa fa-map-marked-alt me-2" />Open customer location
                    </a>
                  )}
                  {(selectedBooking.status === "new" || selectedBooking.status === "pending") && (
                    <button type="button" className="btn btn-primary rounded-pill mt-4 ms-2" onClick={approveBooking} disabled={approving}>
                      <i className="fa fa-check me-2" />{approving ? "Approving..." : "Approve request"}
                    </button>
                  )}
                </>
              ) : (
                <div className="select-customer-prompt"><i className="fa fa-hand-pointer" /><h2>Select a customer</h2><p className="text-muted mb-0">Their contact and location details will appear here.</p></div>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  )
}
