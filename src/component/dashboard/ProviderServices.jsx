import { useEffect, useState } from "react"
import { collection, deleteDoc, doc, onSnapshot, query, updateDoc, where } from "firebase/firestore"
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"
import { db } from "../../firebase"
import { uploadProviderImages } from "../../cloudinary"

const emptyForm = { businessName: "", category: "", locality: "", description: "", phone: "", imageUrl: "", imageUrls: [] }
const defaultLocation = [20.5937, 78.9629]

function getListingErrorMessage(error) {
  if (error?.code === "permission-denied") {
    return "Firestore denied this update. Publish the latest firestore.rules, and confirm this listing belongs to your signed-in account."
  }

  return error?.message || "Could not update this service."
}

const serviceMarkerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

function EditLocationPicker({ position, onSelect }) {
  useMapEvents({ click: ({ latlng }) => onSelect([latlng.lat, latlng.lng]) })
  return <Marker position={position} icon={serviceMarkerIcon} />
}

function RecenterEditMap({ position }) {
  const map = useMap()

  useEffect(() => {
    map.flyTo(position, 14)
  }, [map, position])

  return null
}

export default function ProviderServices({ user }) {
  const [services, setServices] = useState([])
  const [editingService, setEditingService] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [editLocation, setEditLocation] = useState(defaultLocation)
  const [imageFiles, setImageFiles] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: "", text: "" })

  useEffect(() => {
    const servicesQuery = query(collection(db, "providers"), where("ownerId", "==", user.uid))
    return onSnapshot(servicesQuery, (snapshot) => {
      setServices(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
      setLoading(false)
    }, () => {
      setMessage({ type: "danger", text: "Your services could not be loaded." })
      setLoading(false)
    })
  }, [user.uid])

  useEffect(() => {
    const previews = imageFiles.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }))
    setImagePreviews(previews)

    return () => previews.forEach((preview) => URL.revokeObjectURL(preview.url))
  }, [imageFiles])

  const startEditing = (service) => {
    setEditingService(service)
    setFormData({
      businessName: service.businessName || "",
      category: service.category || "",
      locality: service.locality || "",
      description: service.description || "",
      phone: service.phone || "",
      imageUrl: service.imageUrl || "",
      imageUrls: service.imageUrls?.length ? service.imageUrls : (service.imageUrl ? [service.imageUrl] : []),
    })
    setImageFiles([])
    setEditLocation([
      Number(service.latitude) || defaultLocation[0],
      Number(service.longitude) || defaultLocation[1],
    ])
    setMessage({ type: "", text: "" })
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleImageSelection = (event) => {
    const files = Array.from(event.target.files || [])
    const existingCount = formData.imageUrls?.length || 0
    if (existingCount + files.length > 5) {
      setMessage({ type: "warning", text: "A service can have up to 5 photos. Remove an existing photo before adding more." })
      event.target.value = ""
      return
    }
    setImageFiles(files)
    setMessage({ type: "", text: "" })
  }

  const removeExistingImage = (imageUrl) => {
    const imageUrls = formData.imageUrls.filter((url) => url !== imageUrl)
    setFormData((previous) => ({ ...previous, imageUrls, imageUrl: imageUrls[0] || "" }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      const uploadedImageUrls = await uploadProviderImages(imageFiles)
      const imageUrls = [...(formData.imageUrls || []), ...uploadedImageUrls]
      await updateDoc(doc(db, "providers", editingService.id), {
        ...formData,
        imageUrls,
        imageUrl: imageUrls[0] || "",
        latitude: editLocation[0],
        longitude: editLocation[1],
      })
      setEditingService(null)
      setImageFiles([])
      setMessage({ type: "success", text: "Your service was updated successfully." })
    } catch (error) {
      setMessage({ type: "danger", text: getListingErrorMessage(error) })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (service) => {
    if (!window.confirm(`Delete ${service.businessName || "this service"}?`)) return
    try {
      await deleteDoc(doc(db, "providers", service.id))
      if (editingService?.id === service.id) setEditingService(null)
      setMessage({ type: "success", text: "The service was deleted." })
    } catch (error) {
      setMessage({ type: "danger", text: error.message || "Could not delete this service." })
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="container py-5">
        <div className="dashboard-heading mb-4">
          <div>
            <span className="hero-badge dashboard-badge">Provider dashboard</span>
            <h1 className="mb-2">My listed services</h1>
            <p className="mb-0">Manage the services customers can discover in your locality.</p>
          </div>
          <span className="booking-count">{services.length} {services.length === 1 ? "service" : "services"}</span>
        </div>

        {message.text && <div className={`alert alert-${message.type}`}>{message.text}</div>}
        {loading && <div className="provider-dashboard-card"><p className="text-muted mb-0">Loading your services...</p></div>}
        {!loading && services.length === 0 && <div className="provider-dashboard-card empty-bookings"><i className="fa fa-store" /><h2>No listed services</h2><p className="text-muted mb-0">Publish a service from your provider dashboard to see it here.</p></div>}

        {!loading && services.length > 0 && <div className="provider-service-page-grid">
          <div className="provider-dashboard-card">
            <div className="provider-card-intro"><span className="eyebrow">Your listings</span><h2>Visible to customers</h2></div>
            <div className="booking-list">
              {services.map((service) => <article className={`listed-service-row ${editingService?.id === service.id ? "selected" : ""}`} key={service.id}>
                {(service.imageUrls?.[0] || service.imageUrl) ? <img className="service-result-image" src={service.imageUrls?.[0] || service.imageUrl} alt="" /> : <div className="service-result-icon"><i className="fa fa-tools" /></div>}
                <div className="customer-row-copy"><strong>{service.businessName || "Untitled service"}</strong><small>{service.category} · {service.locality}</small><small>{service.phone}</small></div>
                <div className="d-flex gap-2"><button type="button" className="btn btn-sm btn-light rounded-circle" onClick={() => startEditing(service)} aria-label={`Edit ${service.businessName || "service"}`}><i className="fa fa-pen" /></button><button type="button" className="btn btn-sm btn-light rounded-circle text-danger" onClick={() => handleDelete(service)} aria-label={`Delete ${service.businessName || "service"}`}><i className="fa fa-trash" /></button></div>
              </article>)}
            </div>
          </div>

          <div className="provider-dashboard-card">
            {editingService ? <>
              <div className="provider-card-intro"><span className="eyebrow">Edit listing</span><h2>{editingService.businessName || "Service details"}</h2><p>Update the information and map location customers see.</p></div>
              <div className="provider-location-picker mb-4">
                <span className="eyebrow">Service location</span>
                <p className="mb-3 text-muted">Click the correct position on the map to update where customers find this listing.</p>
                <MapContainer center={editLocation} zoom={5} scrollWheelZoom className="provider-map">
                  <RecenterEditMap position={editLocation} />
                  <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <EditLocationPicker position={editLocation} onSelect={setEditLocation} />
                </MapContainer>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6"><label className="form-label" htmlFor="edit-businessName">Business or service name</label><input id="edit-businessName" name="businessName" value={formData.businessName} onChange={handleChange} className="form-control" required /></div>
                  <div className="col-md-6"><label className="form-label" htmlFor="edit-category">Category</label><input id="edit-category" name="category" value={formData.category} onChange={handleChange} className="form-control" required /></div>
                  <div className="col-12"><label className="form-label" htmlFor="edit-locality">Locality or neighborhood</label><input id="edit-locality" name="locality" value={formData.locality} onChange={handleChange} className="form-control" required /></div>
                  <div className="col-12"><label className="form-label" htmlFor="edit-description">Description</label><textarea id="edit-description" name="description" value={formData.description} onChange={handleChange} className="form-control" rows="4" /></div>
                  <div className="col-md-6"><label className="form-label" htmlFor="edit-phone">Mobile number</label><input id="edit-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} className="form-control" required /></div>
                  <div className="col-12">
                    <label className="form-label" htmlFor="edit-service-images">Business photos</label>
                    {formData.imageUrls?.length > 0 && <div className="provider-image-gallery mb-3">{formData.imageUrls.map((imageUrl) => <div className="provider-image-item" key={imageUrl}><img src={imageUrl} alt="Current business" /><button type="button" className="btn btn-sm btn-danger rounded-circle" onClick={() => removeExistingImage(imageUrl)} aria-label="Remove photo"><i className="fa fa-times" /></button></div>)}</div>}
                    <input id="edit-service-images" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={handleImageSelection} className="form-control" />
                    <small className="text-muted">Up to 5 JPG, PNG, or WebP photos total, 5 MB each.</small>
                    {imagePreviews.length > 0 && <div className="provider-image-gallery mt-3">{imagePreviews.map((preview) => <img key={`${preview.name}-${preview.url}`} src={preview.url} alt={preview.name} title={preview.name} />)}</div>}
                  </div>
                </div>
                <div className="d-flex gap-2 mt-4"><button type="submit" className="btn btn-primary rounded-pill" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button><button type="button" className="btn btn-outline-secondary rounded-pill" onClick={() => setEditingService(null)}>Cancel</button></div>
              </form>
            </> : <div className="select-customer-prompt"><i className="fa fa-pen-to-square" /><h2>Select a service</h2><p className="text-muted mb-0">Choose a listing to edit its customer-facing details.</p></div>}
          </div>
        </div>}
      </section>
    </main>
  )
}
