import { useState } from 'react'
import StarRating from './StarRating'
import BookDetail from './BookDetail'
import './BookCard.css'

function BookCard({ book, onUpdate, onDelete, onAddCustomField, onUpdateCustomField, onDeleteCustomField }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [editingField, setEditingField] = useState(null)
  const [editValue, setEditValue] = useState('')

  function handleFlipOpen() {
    if (!editingField) {
      setIsFlipped(true)
    }
  }

  function startEditing(field, value, e) {
    e.stopPropagation()
    setEditingField(field)
    setEditValue(value || '')
  }

  function saveEdit() {
    if (editingField) {
      onUpdate(book.id, { [editingField]: editValue.trim() })
      setEditingField(null)
    }
  }

  function cancelEdit() {
    setEditingField(null)
  }

  function handleEditKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      saveEdit()
    }
    if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  function renderEditableField(label, field, value) {
    return (
      <div className="book-card-field">
        <span className="book-card-field-label">{label}</span>
        {editingField === field ? (
          <input
            className="book-card-field-edit"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={handleEditKeyDown}
            onClick={(e) => e.stopPropagation()}
            autoFocus
          />
        ) : (
          <span
            className="book-card-field-value book-card-field-value--editable"
            onClick={(e) => startEditing(field, value, e)}
          >
            {value}
          </span>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Overlay behind the expanded card */}
      {isFlipped && (
        <div className="book-card-overlay" onClick={() => setIsFlipped(false)} />
      )}
      <div className={`book-card-wrapper ${isFlipped ? 'book-card-wrapper--flipped' : ''}`}>
        <div className="book-card">
          {/* Front of card */}
          <div className="book-card-front" onClick={handleFlipOpen}>
            <div className="book-card-cover">
              {book.coverPhoto ? (
                <img src={book.coverPhoto} alt={`Cover of ${book.title}`} />
              ) : (
                <div className="book-card-no-cover">
                  <span className="no-cover-icon">📖</span>
                </div>
              )}
            </div>
            <div className="book-card-info">
              {renderEditableField('Title', 'title', book.title)}
              {renderEditableField('Author', 'author', book.author)}
              {book.illustrator && renderEditableField('Illustrator', 'illustrator', book.illustrator)}
              {book.seriesName && (
                <>
                  {renderEditableField('Series', 'seriesName', book.seriesName)}
                  {book.seriesNumber && renderEditableField('Book #', 'seriesNumber', book.seriesNumber)}
                </>
              )}
              <div className="book-card-field" onClick={(e) => e.stopPropagation()}>
                <span className="book-card-field-label">Rating</span>
                <StarRating
                  rating={book.rating}
                  onChange={(r) => onUpdate(book.id, { rating: r })}
                  size="small"
                />
              </div>
            </div>
          </div>

          {/* Back of card */}
          <div className="book-card-back" onClick={() => setIsFlipped(false)}>
            <button className="book-card-close-btn" onClick={() => setIsFlipped(false)}>
              &times;
            </button>
            <BookDetail
              book={book}
              onUpdate={onUpdate}
              onAddCustomField={onAddCustomField}
              onUpdateCustomField={onUpdateCustomField}
              onDeleteCustomField={onDeleteCustomField}
            />
            <button className="book-card-delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(book.id) }}>
              Remove Book
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default BookCard
