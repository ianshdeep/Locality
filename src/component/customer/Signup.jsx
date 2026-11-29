import { useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import {
  auth,
  createOrUpdateUserProfile,
  getUserProfile,
  saveCustomerPersonalInfo,
} from "../../firebase";

const emptyPersonalInfo = { name: "", phone: "", address: "", city: "" };

export default function Signup({ show, onClose }) {
  const navigate = useNavigate();
  const [step, setStep] = useState("role");
  const [mode, setMode] = useState("signup");
  const [questionnaireOpen, setQuestionnaireOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "customer" });
  const [personalInfo, setPersonalInfo] = useState(emptyPersonalInfo);

  useEffect(() => {
    if (show) {
      setStep("role");
      setMode("signup");
      setError("");
      setSuccess("");
    }
  }, [show]);

  const resetAndClose = () => {
    setStep("role");
    setMode("signup");
    setQuestionnaireOpen(false);
    setError("");
    setSuccess("");
    onClose();
  };

  const closeAndOpenDashboard = () => {
    setQuestionnaireOpen(false);
    setError("");
    setSuccess("");
    onClose();
    navigate("/dashboard", { replace: true });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handlePersonalInfoChange = (event) => {
    const { name, value } = event.target;
    setPersonalInfo((previous) => ({ ...previous, [name]: value }));
  };

  const needsPersonalInfo = async (user, role) => {
    if (role !== "customer") return false;
    const profile = await getUserProfile(user.uid);
    return !profile?.profileComplete || !profile?.phone || !profile?.address || !profile?.city;
  };

  const finishAuthentication = async (user, provider, role = formData.role) => {
    await createOrUpdateUserProfile(user, {
      displayName: user.displayName || formData.name || "",
      provider,
      role,
    });

    if (await needsPersonalInfo(user, role)) {
      setPersonalInfo((previous) => ({ ...previous, name: user.displayName || formData.name || "" }));
      setQuestionnaireOpen(true);
      onClose();
      return;
    }

    closeAndOpenDashboard();
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      if (mode === "login") {
        const profile = await getUserProfile(result.user.uid);
        await finishAuthentication(result.user, "google", profile?.role || formData.role);
      } else {
        await finishAuthentication(result.user, "google");
      }
    } catch (err) {
      setError(err.message || "Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (!formData.email || !formData.password) throw new Error("Enter your email and password.");
      const result = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      const profile = await getUserProfile(result.user.uid);
      await finishAuthentication(result.user, "email", profile?.role || "customer");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignUp = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { name, email, password } = formData;
      if (!name || !email || !password) throw new Error("Please fill in all fields.");
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await finishAuthentication(result.user, "email");
    } catch (err) {
      setError(err.message || "Account creation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handlePersonalInfoSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (!personalInfo.name || !personalInfo.phone || !personalInfo.address || !personalInfo.city) {
        throw new Error("Please complete all required personal details.");
      }
      await saveCustomerPersonalInfo(auth.currentUser.uid, personalInfo);
      closeAndOpenDashboard();
    } catch (err) {
      setError(err.message || "Could not save your personal details.");
    } finally {
      setLoading(false);
    }
  };

  if (!show && !questionnaireOpen) return null;

  return (
    <>
      {(show || questionnaireOpen) && <div className="modal-backdrop fade show" style={{ zIndex: questionnaireOpen ? 1070 : 1050 }} />}
      {show && <div className="modal d-block" tabIndex={-1} role="dialog" style={{ zIndex: 1060 }}>
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content" style={{ backgroundColor: "#fff" }}>
            <div className="modal-header">
              <h5 className="modal-title">{step === "role" ? "Join LoCality" : mode === "login" ? "Welcome back" : "Create your account"}</h5>
              <button type="button" className="btn-close" aria-label="Close" onClick={resetAndClose} />
            </div>
            <div className="modal-body">
              {step === "role" ? (
                <div className="text-center py-2">
                  <p className="mb-4">How would you like to join LoCality?</p>
                  <div className="d-grid gap-3">
                    <button type="button" className="btn btn-primary rounded-3 py-3" onClick={() => { setFormData((previous) => ({ ...previous, role: "customer" })); setStep("signup"); }}><i className="fa fa-search me-2" />Customer<small className="d-block mt-1 opacity-75">Find trusted local services</small></button>
                    <button type="button" className="btn btn-outline-primary rounded-3 py-3" onClick={() => { setFormData((previous) => ({ ...previous, role: "provider" })); setStep("signup"); }}><i className="fa fa-store me-2" />Provider<small className="d-block mt-1 opacity-75">Offer services in your locality</small></button>
                  </div>
                  <p className="mt-4 mb-0 text-muted">Already have an account? <button type="button" className="btn btn-link p-0" onClick={() => { setMode("login"); setStep("signup"); }}>Log in</button></p>
                </div>
              ) : (
                <>
                  <div className="d-flex align-items-center justify-content-between mb-3"><span className="badge text-bg-light">{mode === "login" ? "Log in to your account" : `Joining as ${formData.role === "provider" ? "Provider" : "Customer"}`}</span><button type="button" className="btn btn-link btn-sm" onClick={() => setStep("role")}>{mode === "login" ? "Back" : "Change"}</button></div>
                  <button type="button" className="btn btn-outline-danger w-100 mb-3" onClick={handleGoogleSignIn} disabled={loading}>{loading ? "Please wait..." : "Continue with Google"}</button>
                  {error && <div className="alert alert-danger py-2 mb-3" role="alert">{error}</div>}
                  {success && <div className="alert alert-success py-2 mb-3" role="alert">{success}</div>}
                  <div className="text-center text-muted mb-3">or</div>
                  <form onSubmit={mode === "login" ? handleLogin : handleEmailSignUp}>
                    {mode === "signup" && <div className="mb-3"><label className="form-label" htmlFor="signup-name">Full name</label><input id="signup-name" type="text" name="name" value={formData.name} className="form-control" placeholder="Your name" onChange={handleChange} /></div>}
                    <div className="mb-3"><label className="form-label" htmlFor="signup-email">Email</label><input id="signup-email" type="email" name="email" value={formData.email} className="form-control" placeholder="name@example.com" onChange={handleChange} /></div>
                    <div className="mb-3"><label className="form-label" htmlFor="signup-password">Password</label><input id="signup-password" type="password" name="password" value={formData.password} className="form-control" placeholder="Password" onChange={handleChange} /></div>
                    <div className="d-flex justify-content-end"><button type="button" className="btn btn-secondary me-2" onClick={resetAndClose}>Cancel</button><button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}</button></div>
                  </form>
                  <p className="text-center text-muted mt-3 mb-0">{mode === "login" ? "Need an account?" : "Already have an account?"} <button type="button" className="btn btn-link p-0" onClick={() => { setMode(mode === "login" ? "signup" : "login"); if (mode === "login") setStep("role"); }}>{mode === "login" ? "Sign up" : "Log in"}</button></p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>}
      {questionnaireOpen && <div className="modal d-block" tabIndex={-1} role="dialog" style={{ zIndex: 1080 }}>
        <div className="modal-dialog modal-dialog-centered" role="document"><div className="modal-content" style={{ backgroundColor: "#fff" }}>
          <div className="modal-header"><h5 className="modal-title">Complete your customer profile</h5><button type="button" className="btn-close" aria-label="Close" onClick={resetAndClose} /></div>
          <div className="modal-body"><p className="text-muted">We’ll share these details with a provider when you book a service. You only need to complete this once.</p>
            {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
            {success && <div className="alert alert-success py-2" role="alert">{success}</div>}
            <form onSubmit={handlePersonalInfoSubmit}>
              <div className="mb-3"><label className="form-label" htmlFor="personal-name">Full name</label><input id="personal-name" name="name" value={personalInfo.name} onChange={handlePersonalInfoChange} className="form-control" required /></div>
              <div className="mb-3"><label className="form-label" htmlFor="personal-phone">Mobile number</label><input id="personal-phone" name="phone" type="tel" value={personalInfo.phone} onChange={handlePersonalInfoChange} className="form-control" placeholder="+91 98765 43210" required /></div>
              <div className="mb-3"><label className="form-label" htmlFor="personal-address">Address</label><textarea id="personal-address" name="address" value={personalInfo.address} onChange={handlePersonalInfoChange} className="form-control" rows="2" placeholder="House number and street" required /></div>
              <div className="mb-3"><label className="form-label" htmlFor="personal-city">City or locality</label><input id="personal-city" name="city" value={personalInfo.city} onChange={handlePersonalInfoChange} className="form-control" placeholder="Indiranagar, Bengaluru" required /></div>
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>{loading ? "Saving..." : "Save and continue"}</button>
            </form>
          </div>
        </div></div>
      </div>}
    </>
  );
}
