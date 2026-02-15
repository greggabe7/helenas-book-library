import './ThemePicker.css'

const THEMES = [
  { id: 'turquoise', label: 'Turquoise', bg: 'linear-gradient(135deg, #0d0d0d 0%, #1a2a2a 50%, #0d0d0d 100%)' },
  { id: 'purple', label: 'Purple', bg: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 50%, #0d0d0d 100%)' },
  { id: 'red', label: 'Crimson', bg: 'linear-gradient(135deg, #0d0d0d 0%, #2a1a1a 50%, #0d0d0d 100%)' },
  { id: 'green', label: 'Emerald', bg: 'linear-gradient(135deg, #0d0d0d 0%, #1a2a1a 50%, #0d0d0d 100%)' },
  { id: 'blue', label: 'Midnight', bg: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a2a 50%, #0d0d0d 100%)' },
  { id: 'black', label: 'Pure Black', bg: '#0d0d0d' },
]

function ThemePicker({ currentTheme, onThemeChange }) {
  return (
    <div className="theme-picker">
      <span className="theme-picker-label">Background:</span>
      <div className="theme-swatches">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            className={`theme-swatch ${currentTheme === theme.id ? 'theme-swatch--active' : ''}`}
            style={{ background: theme.bg }}
            onClick={() => onThemeChange(theme.id)}
            aria-label={theme.label}
            title={theme.label}
          />
        ))}
      </div>
    </div>
  )
}

export { THEMES }
export default ThemePicker
