import { useState, useEffect } from 'react'
import useBooks from './hooks/useBooks'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import AddBookForm from './components/AddBookForm'
import ThemePicker, { THEMES } from './components/ThemePicker'
import './styles/App.css'

function App() {
  const {
    books,
    addBook,
    updateBook,
    deleteBook,
    addCustomField,
    updateCustomField,
    deleteCustomField,
  } = useBooks()

  const [activeSection, setActiveSection] = useState('book')
  const [showAddForm, setShowAddForm] = useState(false)
  const [ratingFilter, setRatingFilter] = useState(0)
  const [seriesFilter, setSeriesFilter] = useState('')
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('helenas-book-theme') || 'turquoise'
  })

  useEffect(() => {
    const selected = THEMES.find((t) => t.id === theme)
    if (selected) {
      document.body.style.background = selected.bg
    }
    localStorage.setItem('helenas-book-theme', theme)
  }, [theme])

  // Reset filters when switching sections
  function handleSectionChange(section) {
    setActiveSection(section)
    setRatingFilter(0)
    setSeriesFilter('')
  }

  // Filter books by section type (existing books without type default to 'book')
  const sectionBooks = books.filter((b) => (b.type || 'book') === activeSection)

  // Get unique series names and author names for this section
  const seriesNames = [...new Set(
    sectionBooks.map((b) => b.seriesName).filter(Boolean)
  )].sort()

  const authorNames = [...new Set(
    sectionBooks.map((b) => b.author).filter(Boolean)
  )].sort()

  const filteredBooks = sectionBooks.filter((book) => {
    if (ratingFilter !== 0 && Math.floor(book.rating) !== ratingFilter) return false
    if (seriesFilter && book.seriesName !== seriesFilter) return false
    return true
  })

  const isGraphicNovels = activeSection === 'graphic-novel'

  return (
    <div className="app">
      <header className="app-header">
        <h1>Helena's Amazing Book Library</h1>
        <ThemePicker currentTheme={theme} onThemeChange={setTheme} />
      </header>

      <nav className="section-tabs">
        <button
          className={`section-tab ${activeSection === 'book' ? 'section-tab--active' : ''}`}
          onClick={() => handleSectionChange('book')}
        >
          Novels
        </button>
        <button
          className={`section-tab ${activeSection === 'graphic-novel' ? 'section-tab--active' : ''}`}
          onClick={() => handleSectionChange('graphic-novel')}
        >
          Graphic Novels
        </button>
      </nav>

      <main className="app-main">
        <div className="toolbar">
          <FilterBar
            filter={ratingFilter}
            onFilterChange={setRatingFilter}
            seriesFilter={seriesFilter}
            onSeriesFilterChange={setSeriesFilter}
            seriesNames={seriesNames}
            bookCount={filteredBooks.length}
          />
          <button className="add-book-btn" onClick={() => setShowAddForm(true)}>
            {isGraphicNovels ? '+ Add New Graphic Novel' : '+ Add New Book'}
          </button>
        </div>

        <BookGrid
          books={filteredBooks}
          onUpdate={updateBook}
          onDelete={deleteBook}
          onAddCustomField={addCustomField}
          onUpdateCustomField={updateCustomField}
          onDeleteCustomField={deleteCustomField}
        />
      </main>

      {showAddForm && (
        <AddBookForm
          onAdd={addBook}
          onClose={() => setShowAddForm(false)}
          existingSeriesNames={seriesNames}
          existingAuthorNames={authorNames}
          bookType={activeSection}
        />
      )}
    </div>
  )
}

export default App
