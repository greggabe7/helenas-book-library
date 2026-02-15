import { useState } from 'react'
import StarRating from './StarRating'
import CustomFieldMenu from './CustomFieldMenu'
import './BookDetail.css'

const DEFAULT_FIELD_LABELS = {
  favoritePart: 'My Favorite Part',
  summary: 'Summary of the Book',
  whyThisRating: 'Why I Gave It This Rating',
  favoriteCharacter: 'Favorite Character',
}

function EditableField({ label, value, onSave, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(value)

  function handleSave() {
    onSave(draft)
    setIsEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSave()
    }
    if (e.key === 'Escape') {
      setDraft(value)
      setIsEditing(false)
    }
  }

  return (
    <div className="detail-field" onClick={(e) => e.stopPropagation()}>
      <div className="detail-field-header">
        <span className="detail-field-label">{label}</span>
        {onDelete && (
          <button
            className="detail-field-delete"
            onClick={onDelete}
            aria-label={`Delete ${label} field`}
          >
            &times;
          </button>
        )}
      </div>
      {isEditing ? (
        <textarea
          className="detail-field-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
          rows={2}
        />
      ) : (
        <p
          className={`detail-field-value ${!value ? 'detail-field-value--empty' : ''}`}
          onClick={() => setIsEditing(true)}
        >
          {value || 'Click to add...'}
        </p>
      )}
    </div>
  )
}

function EditInfoField({ label, value, onSave }) {
  const [draft, setDraft] = useState(value)

  function handleBlur() {
    onSave(draft)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      e.target.blur()
    }
  }

  return (
    <label className="edit-info-field">
      <span className="edit-info-label">{label}</span>
      <input
        className="edit-info-input"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />
    </label>
  )
}

function BookDetail({ book, onUpdate, onAddCustomField, onUpdateCustomField, onDeleteCustomField }) {
  const [contextMenu, setContextMenu] = useState(null)
  const [showEditInfo, setShowEditInfo] = useState(false)

  function handleContextMenu(e) {
    e.preventDefault()
    setContextMenu({ x: e.clientX, y: e.clientY })
  }

  function handleDefaultFieldSave(fieldKey, value) {
    onUpdate(book.id, {
      defaultFields: { ...book.defaultFields, [fieldKey]: value },
    })
  }

  function handleRatingChange(newRating) {
    onUpdate(book.id, { rating: newRating })
  }

  function handleInfoFieldSave(key, value) {
    onUpdate(book.id, { [key]: value.trim() })
  }

  return (
    <div className="book-detail" onContextMenu={handleContextMenu}>
      <div className="book-detail-header">
        <h3 className="book-detail-title">{book.title}</h3>
        <p className="book-detail-author">by {book.author}</p>
        {book.seriesName && (
          <p className="book-detail-author">
            {book.seriesName}{book.seriesNumber ? ` — Book ${book.seriesNumber}` : ''}
          </p>
        )}
        <div className="book-detail-rating" onClick={(e) => e.stopPropagation()}>
          <StarRating rating={book.rating} onChange={handleRatingChange} size="medium" />
        </div>
        <button
          className="edit-info-btn"
          onClick={(e) => { e.stopPropagation(); setShowEditInfo(!showEditInfo) }}
        >
          {showEditInfo ? 'Done Editing' : 'Edit Book Info'}
        </button>
      </div>

      {showEditInfo && (
        <div className="edit-info-panel" onClick={(e) => e.stopPropagation()}>
          <EditInfoField label="Title" value={book.title} onSave={(v) => handleInfoFieldSave('title', v)} />
          <EditInfoField label="Author" value={book.author} onSave={(v) => handleInfoFieldSave('author', v)} />
          <EditInfoField label="Illustrator" value={book.illustrator || ''} onSave={(v) => handleInfoFieldSave('illustrator', v)} />
          <EditInfoField label="Series Name" value={book.seriesName || ''} onSave={(v) => handleInfoFieldSave('seriesName', v)} />
          <EditInfoField label="Book #" value={book.seriesNumber || ''} onSave={(v) => handleInfoFieldSave('seriesNumber', v)} />
        </div>
      )}

      <div className="book-detail-fields">
        {Object.entries(DEFAULT_FIELD_LABELS).map(([key, label]) => (
          <EditableField
            key={key}
            label={label}
            value={book.defaultFields[key]}
            onSave={(value) => handleDefaultFieldSave(key, value)}
          />
        ))}

        {book.customFields.map((field) => (
          <EditableField
            key={field.id}
            label={field.name}
            value={field.value}
            onSave={(value) => onUpdateCustomField(book.id, field.id, value)}
            onDelete={() => onDeleteCustomField(book.id, field.id)}
          />
        ))}
      </div>

      <p className="book-detail-hint">Right-click to add a custom field</p>

      {contextMenu && (
        <CustomFieldMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onAdd={(name) => onAddCustomField(book.id, name)}
          onClose={() => setContextMenu(null)}
        />
      )}
    </div>
  )
}

export default BookDetail
