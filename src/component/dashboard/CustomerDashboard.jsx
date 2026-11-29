import { useEffect, useMemo, useState } from "react"
import { addDoc, collection, getDoc, doc, onSnapshot, serverTimestamp } from "firebase/firestore"
import { Circle, MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"
import { db } from "../../firebase"

const defaultLocation = [20.5937, 78.9629]
const radiusOptions = [25, 50, 100, 250]

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const customerLocationIcon = L.divIcon({
  className: "customer-location-marker-wrapper",
  html: '<span class="customer-location-marker"></span>',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
})

function RecenterMap({ position }) {
  const map = useMap()

  useEffect(() => {
    map.flyTo(position, 13, { duration: 1.2 })
  }, [map, position])

  return null
}

function distanceInKilometers([latitudeOne, longitudeOne], [latitudeTwo, longitudeTwo]) {
  const earthRadius = 6371
  const latitudeDelta = (latitudeTwo - latitudeOne) * Math.PI / 180
  const longitudeDelta = (longitudeTwo - longitudeOne) * Math.PI / 180
  const latitudeOneRadians = latitudeOne * Math.PI / 180
  const latitudeTwoRadians = latitudeTwo * Math.PI / 180
  const value = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(latitudeOneRadians) * Math.cos(latitudeTwoRadians) * Math.sin(longitudeDelta / 2) ** 2

  return earthRadius * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value))
}

export default function CustomerDashboard({ user }) {
  const [services, setServices] = useState([])
  const [search, setSearch] = useState("")
  const [nearbyRadiusKm, setNearbyRadiusKm] = useState(25)
  const [location, setLocation] = useState(defaultLocation)
  const [selectedService, setSelectedService] = useState(null)
  const [locationLabel, setLocationLabel] = useState("Your nearby area")
  const [locationReady, setLocationReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [bookingId, setBookingId] = useState("")

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "providers"),
      (snapshot) => {
        setServices(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
        setLoading(false)
      },
      () => {
        setError("Services could not be loaded. Check your Firestore rules.")
        setLoading(false)
      },
    )

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Location is not available. Allow location access to see nearby services.")
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation([coords.latitude, coords.longitude])
        setLocationLabel(`Services within ${nearbyRadiusKm} km`)
        setLocationReady(true)
      },
      () => setError("Allow location access to see services near your region."),
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }, [])

  const filteredServices = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!locationReady) return []

    return services
      .map((service) => {
        const latitude = Number(service.latitude)
        const longitude = Number(service.longitude)
        if (service.latitude === undefined || service.longitude === undefined || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return null
        const distance = distanceInKilometers(location, [latitude, longitude])
        return { ...service, distance }
      })
      .filter((service) => service && service.distance <= nearbyRadiusKm)
      .filter((service) => {
        if (!term) return true
        return [service.businessName, service.category, service.locality, service.description]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(term)
      })
      .sort((serviceOne, serviceTwo) => serviceOne.distance - serviceTwo.distance)
  }, [location, locationReady, nearbyRadiusKm, search, services])

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Location is not available in this browser.")
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation([coords.latitude, coords.longitude])
        setLocationLabel(`Services within ${nearbyRadiusKm} km`)
        setLocationReady(true)
      },
      () => setError("Location permission was not granted. Nearby services cannot be shown."),
    )
  }

  const bookService = async (service) => {
    setError("")
    setBookingId(service.id)

    try {
      const profileSnapshot = await getDoc(doc(db, "users", user.uid))
      const profile = profileSnapshot.exists() ? profileSnapshot.data() : null

      if (!profile?.profileComplete) {
        throw new Error("Complete your personal profile before booking a service.")
      }

      await addDoc(collection(db, "bookings"), {
        providerId: service.ownerId,
        providerName: service.businessName || "Local provider",
        serviceId: service.id,
        serviceCategory: service.category || "Community service",
        customerId: user.uid,
        customerName: profile.name || profile.displayName || "Customer",
        customerEmail: profile.email || user.email || "",
        customerPhone: profile.phone,
        customerAddress: profile.address,
        customerCity: profile.city,
        status: "new",
        createdAt: serverTimestamp(),
      })
      setError("Booking request sent with your saved contact details.")
    } catch (bookingError) {
      setError(bookingError.message || "Could not send the booking request.")
    } finally {
      setBookingId("")
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="container py-5">
        <div className="dashboard-heading mb-4">
          <div>
            <span className="hero-badge dashboard-badge">Customer dashboard</span>
            <h1 className="mb-2">Find help close to home.</h1>
            <p className="mb-0">Search trusted providers by service, category, or locality.</p>
          </div>
          <button type="button" className="btn btn-outline-primary rounded-pill" onClick={useCurrentLocation}>
            <i className="fa fa-location-arrow me-2" />Use my location
          </button>
        </div>

        <div className="dashboard-search mb-4">
          <i className="fa fa-search" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search plumber, tutor, salon, locality..."
            aria-label="Search nearby services"
          />
          <label className="nearby-radius-control">
            <span>Within</span>
            <select value={nearbyRadiusKm} onChange={(event) => setNearbyRadiusKm(Number(event.target.value))} aria-label="Nearby search radius">
              {radiusOptions.map((radius) => <option key={radius} value={radius}>{radius} km</option>)}
            </select>
            <span>· {filteredServices.length} found</span>
          </label>
        </div>

        {error && <div className="alert alert-warning">{error}</div>}

        <div className="customer-dashboard-grid">
          <div className="dashboard-map-panel">
            <div className="map-label">
              <span><i className="fa fa-map-marker-alt me-2" />{locationLabel}</span>
              <small>OpenStreetMap</small>
            </div>
            <MapContainer center={location} zoom={5} scrollWheelZoom className="dashboard-map">
              <RecenterMap position={location} />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Circle center={location} radius={2500} pathOptions={{ color: "#f6b319", fillOpacity: 0.08 }} />
              {locationReady && (
                <Marker position={location} icon={customerLocationIcon} zIndexOffset={1000}>
                  <Popup>You are here</Popup>
                </Marker>
              )}
              {filteredServices.map((service) => (
                service.latitude && service.longitude ? (
                  <Marker key={service.id} position={[Number(service.latitude), Number(service.longitude)]} icon={markerIcon}>
                    <Popup>
                      <strong>{service.businessName}</strong><br />
                      {service.category} · {service.locality}
                    </Popup>
                  </Marker>
                ) : null
              ))}
            </MapContainer>
          </div>

          <aside className="nearby-services-panel">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <span className="eyebrow">Nearby services</span>
                <h2 className="h4 mb-0">Recommended for you</h2>
              </div>
              <i className="fa fa-compass text-secondary fs-3" />
            </div>

            {!locationReady && <p className="text-muted">Waiting for your location to find nearby providers...</p>}
            {loading && locationReady && <p className="text-muted">Loading local providers...</p>}
            {!loading && filteredServices.length === 0 && (
              <div className="empty-services">
                <i className="fa fa-map-marker-alt" />
                <p>{locationReady ? "No services found within 25 km." : "Location access is needed to find nearby services."}</p>
                <small>{locationReady ? "Increase the search radius or confirm providers selected their actual locations on the map." : "Use the location button above to try again."}</small>
              </div>
            )}
            <div className="service-results">
              {filteredServices.map((service) => (
                <article
                  className="service-result service-result-clickable"
                  key={service.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedService(service)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      setSelectedService(service)
                    }
                  }}
                >
                  {(service.imageUrls?.[0] || service.imageUrl) ? (
                    <img className="service-result-image" src={service.imageUrls?.[0] || service.imageUrl} alt="" />
                  ) : (
                    <div className="service-result-icon"><i className="fa fa-tools" /></div>
                  )}
                  <div>
                    <h3>{service.businessName || "Local provider"}</h3>
                    <p>{service.category || "Community service"}</p>
                    <small><i className="fa fa-map-marker-alt me-1" />{service.locality || "Nearby"} · {service.distance.toFixed(1)} km away</small>
                  </div>
                  {service.phone ? (
                    <div className="d-flex gap-2">
                      <a href={`tel:${service.phone}`} className="btn btn-sm btn-light rounded-circle" aria-label={`Call ${service.businessName || "provider"}`} onClick={(event) => event.stopPropagation()}><i className="fa fa-phone" /></a>
                      <button type="button" className="btn btn-sm btn-primary rounded-pill px-2" onClick={(event) => { event.stopPropagation(); bookService(service) }} disabled={bookingId === service.id}>{bookingId === service.id ? "..." : "Book"}</button>
                    </div>
                  ) : (
                    <button type="button" className="btn btn-sm btn-primary rounded-pill px-2" onClick={(event) => { event.stopPropagation(); bookService(service) }} disabled={bookingId === service.id}>{bookingId === service.id ? "..." : "Book"}</button>
                  )}
                </article>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {selectedService && (
        <div className="provider-detail-backdrop" role="presentation" onClick={() => setSelectedService(null)}>
          <section
            className="provider-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="provider-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="provider-detail-close" onClick={() => setSelectedService(null)} aria-label="Close provider details">
              <i className="fa fa-times" />
            </button>
            {(selectedService.imageUrls?.[0] || selectedService.imageUrl) ? (
              <img className="provider-detail-image" src={selectedService.imageUrls?.[0] || selectedService.imageUrl} alt={selectedService.businessName || "Provider"} />
            ) : (
              <div className="provider-detail-image provider-detail-placeholder"><i className="fa fa-store" /></div>
            )}
            <div className="provider-detail-content">
              <span className="eyebrow">Service provider</span>
              <h2 id="provider-detail-title">{selectedService.businessName || "Local provider"}</h2>
              <p className="provider-detail-category">{selectedService.category || "Community service"}</p>
              {(selectedService.imageUrls?.length > 1) && <div className="provider-detail-gallery">{selectedService.imageUrls.slice(1).map((imageUrl) => <img src={imageUrl} alt={`${selectedService.businessName} service`} key={imageUrl} />)}</div>}
              <div className="provider-detail-info">
                <div><i className="fa fa-map-marker-alt" /><span><small>Location</small><strong>{selectedService.locality || "Nearby"}</strong></span></div>
                {selectedService.phone && <div><i className="fa fa-phone" /><span><small>Contact number</small><a href={`tel:${selectedService.phone}`}>{selectedService.phone}</a></span></div>}
                {selectedService.ownerEmail && <div><i className="fa fa-envelope" /><span><small>Email</small><a href={`mailto:${selectedService.ownerEmail}`}>{selectedService.ownerEmail}</a></span></div>}
              </div>
              {selectedService.description && <p className="provider-detail-description">{selectedService.description}</p>}
              <div className="provider-detail-actions">
                {selectedService.phone && <a href={`tel:${selectedService.phone}`} className="btn btn-outline-primary rounded-pill"><i className="fa fa-phone me-2" />Call provider</a>}
                <button type="button" className="btn btn-primary rounded-pill" onClick={() => { bookService(selectedService); setSelectedService(null) }}><i className="fa fa-calendar-check me-2" />Book service</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
