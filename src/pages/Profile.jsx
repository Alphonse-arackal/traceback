import { Mail, MapPin, Pencil, ShieldCheck } from 'lucide-react'

export default function Profile() {
  return (
    <section className="profile-page">
      <div className="profile-heading">
        <h1>My Profile</h1>
        <p>Manage your account information.</p>
      </div>

      <div className="profile-card">
        <div className="profile-cover" />

        <div className="profile-main">
          <div className="profile-avatar">A</div>

          <div className="profile-name">
            <h2>Alphonse</h2>
            <p>TraceBack member</p>
          </div>

          <button className="secondary-button" type="button">
            <Pencil size={15} /> Edit Profile
          </button>
        </div>

        <div className="profile-details">
          <h3>Personal Information</h3>

          <div>
            <Mail />
            <span>
              <small>Email address</small>
              <b>Update your email address</b>
            </span>
          </div>

          <div>
            <MapPin />
            <span>
              <small>Location</small>
              <b>Kerala, India</b>
            </span>
          </div>

          <div>
            <ShieldCheck />
            <span>
              <small>Account security</small>
              <b>Account protected</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
