import { useEffect, useState } from "react"
import { addDoc, collection, onSnapshot, query, serverTimestamp, where } from "firebase/firestore"
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"
import { db } from "../../firebase"
import { uploadProviderImages } from "../../cloudinary"

const initialForm = {
  businessName: "",
  category: "",
  locality: "",
  description: "",
  phone: "",
  latitude: "20.5937",
  longitude: "78.9629",
}

const providerMarkerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

function LocationPicker({ position, onSelect }) {
  useMapEvents({
    click(event) {
      onSelect([event.latlng.lat, event.latlng.lng])
    },
  })

  return <Marker position={position} icon={providerMarkerIcon} />
}

function RecenterMap({ position }) {
  const map = useMap()

  useEffect(() => {
    map.flyTo(position, 15, { duration: 1.2 })
  }, [map, position])

  return null
}

export default function ProviderDashboard({ user }) {
  const [formData, setFormData] = useState(initialForm)
  const [mapPosition, setMapPosition] = useState([
    Number(initialForm.latitude),
    Number(initialForm.longitude),
  ])
  const [imageFiles, setImageFiles] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const [status, setStatus] = useState({ type: "", message: "" })
  const [saving, setSaving] = useState(false)
  const [bookings, setBookings] = useState([])
  const [listedServices, setListedServices] = useState([])

  useEffect(() => {
    const previews = imageFiles.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }))
    setImagePreviews(previews)

    return () => previews.forEach((preview) => URL.revokeObjectURL(preview.url))
  }, [imageFiles])

  useEffect(() => {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => selectLocation([coords.latitude, coords.longitude]),
      () => {},
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }, [])

  useEffect(() => {
    const bookingsQuery = query(collection(db, "bookings"), where("providerId", "==", user.uid))
    return onSnapshot(bookingsQuery, (snapshot) => {
      setBookings(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
    })
  }, [user.uid])

  useEffect(() => {
    const servicesQuery = query(collection(db, "providers"), where("ownerId", "==", user.uid))
    return onSnapshot(servicesQuery, (snapshot) => {
      setListedServices(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
    })
  }, [user.uid])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const selectLocation = ([latitude, longitude]) => {
    const nextPosition = [Number(latitude.toFixed(6)), Number(longitude.toFixed(6))]
    setMapPosition(nextPosition)
    setFormData((previous) => ({
      ...previous,
      latitude: String(nextPosition[0]),
      longitude: String(nextPosition[1]),
    }))
  }

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setStatus({ type: "warning", message: "Location is not available in this browser." })
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => selectLocation([coords.latitude, coords.longitude]),
      () => setStatus({ type: "warning", message: "Location permission was not granted." }),
    )
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setStatus({ type: "", message: "" })

    try {
      const imageUrls = await uploadProviderImages(imageFiles)
      await addDoc(collection(db, "providers"), {
        ...formData,
        imageUrls,
        imageUrl: imageUrls[0] || "",
        latitude: Number(formData.latitude),
        longitude: Number(formData.longitude),
        ownerId: user.uid,
        ownerEmail: user.email || "",
        createdAt: serverTimestamp(),
      })
      setFormData((previous) => ({
        ...initialForm,
        latitude: previous.latitude,
        longitude: previous.longitude,
      }))
      setImageFiles([])
      setStatus({ type: "success", message: "Your service is now visible to nearby customers." })
    } catch (error) {
      setStatus({ type: "danger", message: error.message || "Could not save your service listing." })
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="container py-5">
        <div className="dashboard-heading mb-4">
          <div>
            <span className="hero-badge dashboard-badge">Provider dashboard</span>
            <h1 className="mb-2">Put your local service on the map.</h1>
            <p className="mb-0">Create a listing customers can discover by category and locality.</p>
          </div>
          <div className="provider-status"><i className="fa fa-circle me-2" />Available to grow</div>
        </div>

        <div className="provider-dashboard-card" id="new-service">
          <div className="provider-card-intro">
            <span className="eyebrow">New listing</span>
            <h2>Tell customers what you do</h2>
            <p>Your listing will be stored in Firestore and appear in customer searches.</p>
          </div>
          {status.message && <div className={`alert alert-${status.type}`}>{status.message}</div>}
          <div className="provider-location-picker mb-4">
            <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
              <div>
                <span className="eyebrow">Exact service location</span>
                <p className="mb-0 text-muted">Click your business location on the map or use your current location.</p>
              </div>
              <button type="button" className="btn btn-outline-primary btn-sm rounded-pill text-nowrap" onClick={useCurrentLocation}>
                <i className="fa fa-location-arrow me-2" />Use my location
              </button>
            </div>
            <MapContainer center={mapPosition} zoom={5} scrollWheelZoom className="provider-map">
              <RecenterMap position={mapPosition} />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <LocationPicker position={mapPosition} onSelect={selectLocation} />
            </MapContainer>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="businessName">Business or service name</label>
                <input id="businessName" name="businessName" value={formData.businessName} onChange={handleChange} className="form-control" required placeholder="Brightline Plumbing" />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="category">Category</label>
                <input id="category" name="category" value={formData.category} onChange={handleChange} className="form-control" required placeholder="Plumbing, tutoring, salon..." />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="locality">Locality or neighborhood</label>
                <input id="locality" name="locality" value={formData.locality} onChange={handleChange} className="form-control" required placeholder="Indiranagar, Bengaluru" />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="description">Short description</label>
                <textarea id="description" name="description" value={formData.description} onChange={handleChange} className="form-control" rows="3" placeholder="What makes your service useful to this community?" />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="phone">Mobile number</label>
                <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} className="form-control" required placeholder="+91 98765 43210" />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="serviceImages">Business photos</label>
                <input id="serviceImages" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => setImageFiles(Array.from(event.target.files || []))} className="form-control" />
                <small className="text-muted">Choose up to 5 JPG, PNG, or WebP photos. Maximum 5 MB each.</small>
                {imagePreviews.length > 0 && <div className="provider-image-gallery mt-3">{imagePreviews.map((preview) => <img key={`${preview.name}-${preview.url}`} src={preview.url} alt={preview.name} title={preview.name} />)}</div>}
              </div>
            </div>
            <button type="submit" className="btn btn-primary rounded-pill px-4 mt-4" disabled={saving}>
              <i className="fa fa-plus me-2" />{saving ? "Uploading and publishing..." : "Publish service"}
            </button>
          </form>
        </div>

        <div className="provider-dashboard-card provider-bookings-card" id="bookings">
          <div className="provider-card-intro">
            <span className="eyebrow">Booking requests</span>
            <h2>Customers who need your service</h2>
            <p>Their saved contact and address details are included with each request.</p>
          </div>
          {bookings.length === 0 ? <p className="text-muted">No booking requests yet.</p> : <div className="booking-list">
            {bookings.map((booking) => <article className="booking-item" key={booking.id}>
              <div><h3>{booking.customerName}</h3><p>{booking.serviceCategory} · {booking.customerCity}</p><small>{booking.customerAddress}</small></div>
              <a className="btn btn-sm btn-primary rounded-pill" href={`tel:${booking.customerPhone}`}>Contact</a>
            </article>)}
          </div>}
        </div>

        <div className="provider-dashboard-card provider-bookings-card" id="services">
          <div className="provider-card-intro">
            <span className="eyebrow">My listed services</span>
            <h2>Services visible to customers</h2>
            <p>These listings appear on the customer map and in service searches.</p>
          </div>
          {listedServices.length === 0 ? <p className="text-muted">You have not published a service yet.</p> : <div className="booking-list">
            {listedServices.map((service) => <article className="booking-item" key={service.id}>
              <div className="d-flex align-items-center gap-3">
                {(service.imageUrls?.[0] || service.imageUrl) && <img className="service-result-image" src={service.imageUrls?.[0] || service.imageUrl} alt="" />}
                <div><h3>{service.businessName}</h3><p>{service.category} · {service.locality}</p><small>{service.phone}</small></div>
              </div>
              <span className="badge text-bg-success">Published</span>
            </article>)}
          </div>}
        </div>
      </section>
    </main>
  )
}
