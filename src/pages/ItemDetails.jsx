import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, CalendarDays, Clock3, Phone, Mail, MessageCircle, ShieldCheck } from 'lucide-react'
import MapView from '../components/common/MapView'

export default function ItemDetails({ items }) {
  const { id } = useParams()
  const item = items.find(entry => String(entry.id) === id)
  if (!item) return <section className="item-details-page"><Link className="back-to-explore" to="/explore"><ArrowLeft size={17}/> Back to Explore</Link><div className="details-not-found"><h2>Report not found</h2><p>This report may have been removed.</p></div></section>
  const phone = item.contactPhone || ''
  const email = item.contactEmail || ''
  const whatsapp = item.contactWhatsapp || phone
  const phoneDigits = phone.replace(/[^\d+]/g, '')
  const whatsappDigits = whatsapp.replace(/\D/g, '')
  return <section className="item-details-page">
    <Link className="back-to-explore" to="/explore"><ArrowLeft size={17}/> Back to Explore</Link>
    <div className="details-layout">
      <div className="details-main">
        <div className="details-image-wrap"><img src={item.image} alt={item.name}/><span className={`status-pill ${item.type.toLowerCase()}`}>{item.type}</span></div>
        <div className="details-content">
          <span className="details-category">{item.category}</span><h1>{item.name}</h1>
          <p className="details-description">{item.description}</p>
          <div className="details-meta"><span><CalendarDays size={16}/>{item.date}</span>{item.time && <span><Clock3 size={16}/>{item.time}</span>}<span><MapPin size={16}/>{item.location}</span></div>
          <h2>Reported location</h2><div className="details-map"><MapView items={[item]} center={[item.lat, item.lng]} zoom={15}/></div>
        </div>
      </div>
      <aside className="contact-card">
        <div className="contact-card-icon"><MessageCircle size={21}/></div><span className="details-category">GET IN TOUCH</span><h2>Contact the reporter</h2>
        <p>If you recognise this item or have found it, contact the person who submitted this report.</p>
        {item.contactName && <div className="reporter-name">Reported by <b>{item.contactName}</b></div>}
        <div className="contact-actions">
          {phone && <a className="contact-action call" href={`tel:${phoneDigits}`}><Phone size={18}/><span><b>Call</b><small>{phone}</small></span></a>}
          {whatsapp && <a className="contact-action whatsapp" href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noreferrer"><MessageCircle size={18}/><span><b>WhatsApp</b><small>Send a message</small></span></a>}
          {email && <a className="contact-action email" href={`mailto:${email}`}><Mail size={18}/><span><b>Email</b><small>{email}</small></span></a>}
          {!phone && !whatsapp && !email && <div className="no-contact"><ShieldCheck size={18}/> The reporter has not provided public contact details yet.</div>}
        </div>
        <small className="contact-privacy"><ShieldCheck size={14}/> Contact details are shown only when the reporter chooses to publish them.</small>
      </aside>
    </div>
  </section>
}
