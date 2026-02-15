import BookCard from './BookCard'
import './BookGrid.css'

function BookGrid({ books, onUpdate, onDelete, onAddCustomField, onUpdateCustomField, onDeleteCustomField }) {
  if (books.length === 0) {
    return (
      <p className="empty-message">Your bookshelf is empty — time to add some books!</p>
    )
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onAddCustomField={onAddCustomField}
          onUpdateCustomField={onUpdateCustomField}
          onDeleteCustomField={onDeleteCustomField}
        />
      ))}
    </div>
  )
}

export default BookGrid
