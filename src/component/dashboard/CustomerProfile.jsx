import { useEffect, useState } from "react"
import { getUserProfile, saveCustomerPersonalInfo } from "../../firebase"

const initialForm = { name: "", phone: "", address: "", city: "" }

export default function CustomerProfile({ user }) {
  const [formData, setFormData] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: "", text: "" })

  useEffect(() => {
    let active = true

    getUserProfile(user.uid)
      .then((profile) => {
        if (!active) return
        setFormData({
          name: profile?.name || profile?.displayName || user.displayName || "",
          phone: profile?.phone || "",
          address: profile?.address || "",
          city: profile?.city || "",
        })
      })
      .catch(() => {
        if (active) setMessage({ type: "danger", text: "Could not load your profile. Check your Firestore permissions." })
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [user.displayName, user.uid])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setMessage({ type: "", text: "" })

    try {
      await saveCustomerPersonalInfo(user.uid, formData)
      setMessage({ type: "success", text: "Your profile details were saved." })
    } catch (error) {
      setMessage({
        type: "danger",
        text: error.code === "permission-denied"
          ? "Firestore denied this update. Check that the published rules allow customers to update their own profile."
          : error.message || "Could not save your profile details.",
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="container py-5">
        <div className="dashboard-heading mb-4">
          <div>
            <span className="hero-badge dashboard-badge">Customer dashboard</span>
            <h1 className="mb-2">Edit my profile</h1>
            <p className="mb-0">Keep your contact and service address details up to date.</p>
          </div>
        </div>

        <div className="provider-dashboard-card customer-profile-card">
          <div className="provider-card-intro">
            <span className="eyebrow">Personal information</span>
            <h2>Your contact details</h2>
            <p>These details are shared with a provider when you send a booking request.</p>
          </div>
          {message.text && <div className={`alert alert-${message.type}`} role="status">{message.text}</div>}
          {loading ? <p className="text-muted">Loading your profile...</p> : (
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="customer-profile-name">Full name</label>
                  <input id="customer-profile-name" name="name" className="form-control" value={formData.name} onChange={handleChange} autoComplete="name" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="customer-profile-phone">Phone number</label>
                  <input id="customer-profile-phone" name="phone" type="tel" className="form-control" value={formData.phone} onChange={handleChange} autoComplete="tel" required />
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="customer-profile-address">Street address</label>
                  <textarea id="customer-profile-address" name="address" className="form-control" rows="3" value={formData.address} onChange={handleChange} autoComplete="street-address" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="customer-profile-city">City or locality</label>
                  <input id="customer-profile-city" name="city" className="form-control" value={formData.city} onChange={handleChange} autoComplete="address-level2" required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary rounded-pill px-4 mt-4" disabled={saving || loading}>
                <i className="fa fa-save me-2" />{saving ? "Saving..." : "Save profile"}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
