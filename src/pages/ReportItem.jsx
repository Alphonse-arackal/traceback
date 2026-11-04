import { useState } from 'react'
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  ImagePlus,
  MapPin,
  Plus,
  X,
} from 'lucide-react'

import MapView from '../components/common/MapView'

const categories = [
  'Wallets & Purses',
  'Electronics',
  'Keys',
  'Books & Stationery',
  'Bags',
  'Documents',
  'Personal Items',
  'Other',
]

export default function ReportItem({ addItem }) {
  const [step, setStep] = useState(1),
    [type, setType] = useState('Lost'),
    [name, setName] = useState(''),
    [category, setCategory] = useState(categories[0]),
    [description, setDescription] = useState(''),
    [date, setDate] = useState(''),
    [time, setTime] = useState(''),
    [location, setLocation] = useState('Thrissur, Kerala'),
    [pin, setPin] = useState({ lat: 10.5276, lng: 76.2144 }),
    [images, setImages] = useState([])

  const upload = (e) => {
    const chosen = [...e.target.files].slice(0, 5 - images.length)
    setImages((old) => [
      ...old,
      ...chosen.map((f) => ({ file: f, url: URL.createObjectURL(f) })),
    ])
  }

  const submit = () => {
    addItem({
      name,
      category,
      description,
      type,
      location,
      date: date || 'Recently',
      image:
        images[0]?.url ||
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      lat: pin.lat,
      lng: pin.lng,
    })
    window.location.href = '/reports'
  }

  return (
    <section className="report-page">
      <div className="report-form-card">
        <div className="report-heading">
          <button className="back-button" onClick={() => window.history.back()}>
            <ArrowLeft size={19} />
          </button>
          <div>
            <h1>Report a {type} Item</h1>
            <p>
              Fill in the details below. The more details you provide, the higher
              the chance of finding it.
            </p>
          </div>
        </div>

        <div className="steps">
          <span className={step >= 1 ? 'current' : ''}>
            1 <small>Item Details</small>
          </span>
          <i />
          <span className={step >= 2 ? 'current' : ''}>
            2 <small>Location</small>
          </span>
          <i />
          <span className={step >= 3 ? 'current' : ''}>
            3 <small>Review</small>
          </span>
        </div>

        {step === 1 && (
          <div className="form-fields">
            <div className="type-toggle">
              <button
                className={type === 'Lost' ? 'chosen' : ''}
                onClick={() => setType('Lost')}
              >
                I lost an item
              </button>
              <button
                className={type === 'Found' ? 'chosen' : ''}
                onClick={() => setType('Found')}
              >
                I found an item
              </button>
            </div>

            <div className="field-grid">
              <label>
                Item Name <b>*</b>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. iPhone 13, Black Wallet, College ID Card"
                />
              </label>

              <label>
                Category <b>*</b>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="full-field">
              Description <b>*</b>
              <textarea
                maxLength="500"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter detailed description of the item (color, brand, unique features, etc.)"
              />
              <small className="char-count">{description.length}/500</small>
            </label>

            <div className="upload-section">
              <h3>
                <ImagePlus size={18} /> Upload Photos
              </h3>
              <p>Upload clear photos of your item (up to 5 images)</p>
              <div className="upload-row">
                <label className="upload-box">
                  <ImagePlus size={25} />
                  <span>Click to upload photos</span>
                  <small>PNG, JPG up to 5MB</small>
                  <input type="file" accept="image/*" multiple onChange={upload} />
                </label>
                {images.map((im, i) => (
                  <div className="preview-image" key={i}>
                    <img src={im.url} />
                    <button onClick={() => setImages((a) => a.filter((_, n) => n !== i))}>
                      <X size={14} />
                    </button>
                  </div>
                ))}
                {images.length < 5 && (
                  <label className="add-photo">
                    <Plus />
                    <span>Add more</span>
                    <input type="file" accept="image/*" multiple onChange={upload} />
                  </label>
                )}
              </div>
            </div>

            <div className="field-grid date-grid">
              <label>
                Date {type} <b>*</b>
                <span className="input-icon">
                  <CalendarDays />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </span>
              </label>

              <label>
                Time (Approximate)
                <span className="input-icon">
                  <Clock3 />
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </span>
              </label>
            </div>

            <button
              className="primary-button form-next"
              disabled={!name.trim() || !description.trim()}
              onClick={() => setStep(2)}
            >
              Next: Location <span>→</span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="form-fields">
            <h3>Pin the {type.toLowerCase()} location</h3>
            <p className="form-hint">
              Click anywhere on the map to choose the location.
            </p>
            <input
              className="location-input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Search location..."
            />
            <div className="report-map">
              <MapView onPick={setPin} selected={pin} />
            </div>
            <div className="step-actions">
              <button className="secondary-button" onClick={() => setStep(1)}>
                Back
              </button>
              <button className="primary-button" onClick={() => setStep(3)}>
                Review details →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="review-panel">
            <h3>Review your report</h3>
            <p>
              <b>Report type:</b> {type}
            </p>
            <p>
              <b>Item:</b> {name}
            </p>
            <p>
              <b>Category:</b> {category}
            </p>
            <p>
              <b>Description:</b> {description}
            </p>
            <p>
              <b>Location:</b> {location}
            </p>
            <div className="step-actions">
              <button className="secondary-button" onClick={() => setStep(2)}>
                Back
              </button>
              <button className="primary-button" onClick={submit}>
                Submit Report
              </button>
            </div>
          </div>
        )}
      </div>

      <aside className="report-location-panel">
        <div className="location-panel-title">
          <MapPin />
          <h2>Pin {type} Location</h2>
        </div>
        <p>
          Search for the location or click on the map to pin where you{' '}
          {type === 'Lost' ? 'lost' : 'found'} the item.
        </p>
        <div className="report-map tall">
          <MapView onPick={setPin} selected={pin} />
        </div>
        <div className="location-detail">
          <b>Location Details</b>
          <span>{location}</span>
          <small>Coordinates: {pin.lat.toFixed(5)}, {pin.lng.toFixed(5)}</small>
        </div>
      </aside>
    </section>
  )
}
