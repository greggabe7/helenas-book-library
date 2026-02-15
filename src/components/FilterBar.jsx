import './FilterBar.css'

function FilterBar({ filter, onFilterChange, seriesFilter, onSeriesFilterChange, seriesNames, bookCount }) {
  const options = [
    { value: 0, label: 'All Books' },
    { value: 5, label: '5 Stars' },
    { value: 4, label: '4 Stars' },
    { value: 3, label: '3 Stars' },
    { value: 2, label: '2 Stars' },
    { value: 1, label: '1 Star' },
  ]

  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        {options.map((opt) => (
          <button
            key={opt.value}
            className={`filter-btn ${filter === opt.value ? 'filter-btn--active' : ''}`}
            onClick={() => onFilterChange(opt.value)}
          >
            {opt.value > 0 && <span className="filter-star">★</span>}
            {opt.label}
          </button>
        ))}
        {seriesNames.length > 0 && (
          <select
            className="filter-series-select"
            value={seriesFilter}
            onChange={(e) => onSeriesFilterChange(e.target.value)}
          >
            <option value="">All Series</option>
            {seriesNames.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        )}
      </div>
      <span className="filter-count">
        {bookCount} book{bookCount !== 1 ? 's' : ''}
      </span>
    </div>
  )
}

export default FilterBar
