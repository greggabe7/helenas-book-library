import { useState, useRef } from 'react'
import StarRating from './StarRating'
import './AddBookForm.css'

function AddBookForm({ onAdd, onClose, existingSeriesNames = [], existingAuthorNames = [], bookType = 'book' }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [illustrator, setIllustrator] = useState('')
  const [seriesName, setSeriesName] = useState('')
  const [seriesNumber, setSeriesNumber] = useState('')
  const [rating, setRating] = useState(0)
  const [coverPhoto, setCoverPhoto] = useState('')
  const fileInputRef = useRef(null)

  function handlePhotoUpload(e) {
    const file = e.target.files[0]
    if (!file) return

    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const MAX_SIZE = 600
      let { width, height } = img
      if (width > MAX_SIZE || height > MAX_SIZE) {
        if (width > height) {
          height = Math.round((height * MAX_SIZE) / width)
          width = MAX_SIZE
        } else {
          width = Math.round((width * MAX_SIZE) / height)
          height = MAX_SIZE
        }
      }
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, width, height)
      setCoverPhoto(canvas.toDataURL('image/jpeg', 0.7))
    }
    img.src = URL.createObjectURL(file)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !author.trim() || rating === 0) return

    onAdd({
      type: bookType,
      title: title.trim(),
      author: author.trim(),
      illustrator: illustrator.trim(),
      seriesName: seriesName.trim(),
      seriesNumber: seriesNumber.trim(),
      rating,
      coverPhoto,
    })

    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="add-book-form" onClick={(e) => e.stopPropagation()}>
        <button className="form-close-btn" onClick={onClose} aria-label="Close">
          &times;
        </button>
        <h2>{bookType === 'graphic-novel' ? 'Add a New Graphic Novel' : 'Add a New Book'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-cover-section">
            {coverPhoto ? (
              <div className="cover-preview-wrapper">
                <img src={coverPhoto} alt="Cover preview" className="cover-preview" />
                <button
                  type="button"
                  className="change-cover-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change Photo
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="upload-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <span className="upload-icon">+</span>
                <span>Add Cover Photo</span>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              hidden
            />
          </div>

          <div className="form-fields">
            <label className="form-label">
              Title <span className="required">*</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What's the book called?"
                required
              />
            </label>

            <label className="form-label">
              Author <span className="required">*</span>
              <input
                type="text"
                list="author-names-list"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Pick an author or type a new one"
                required
              />
              <datalist id="author-names-list">
                {existingAuthorNames.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>

            <label className="form-label">
              Illustrator
              <input
                type="text"
                value={illustrator}
                onChange={(e) => setIllustrator(e.target.value)}
                placeholder="Who drew the pictures? (optional)"
              />
            </label>

            <label className="form-label">
              Series Name
              <input
                type="text"
                list="series-names-list"
                value={seriesName}
                onChange={(e) => setSeriesName(e.target.value)}
                placeholder="Pick a series or type a new one (optional)"
              />
              <datalist id="series-names-list">
                {existingSeriesNames.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>

            <label className="form-label">
              Book # in Series
              <input
                type="text"
                value={seriesNumber}
                onChange={(e) => setSeriesNumber(e.target.value)}
                placeholder="e.g., 3 (optional)"
              />
            </label>

            <div className="form-label">
              Rating <span className="required">*</span>
              <div className="form-rating">
                <StarRating rating={rating} onChange={setRating} size="large" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={!title.trim() || !author.trim() || rating === 0}
          >
            {bookType === 'graphic-novel' ? 'Add to My Collection' : 'Add to My Bookshelf'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddBookForm
