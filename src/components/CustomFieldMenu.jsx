import { useState } from 'react'
import './CustomFieldMenu.css'

function CustomFieldMenu({ x, y, onAdd, onClose }) {
  const [isNaming, setIsNaming] = useState(false)
  const [fieldName, setFieldName] = useState('')

  function handleAdd() {
    if (fieldName.trim()) {
      onAdd(fieldName.trim())
      onClose()
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
    if (e.key === 'Escape') onClose()
  }

  return (
    <>
      <div className="context-menu-overlay" onClick={onClose} />
      <div
        className="context-menu"
        style={{ left: x, top: y }}
      >
        {!isNaming ? (
          <button className="context-menu-item" onClick={() => setIsNaming(true)}>
            + Add New Field
          </button>
        ) : (
          <div className="context-menu-input">
            <input
              type="text"
              value={fieldName}
              onChange={(e) => setFieldName(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Field name..."
              autoFocus
            />
            <button
              className="context-menu-add"
              onClick={handleAdd}
              disabled={!fieldName.trim()}
            >
              Add
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default CustomFieldMenu
