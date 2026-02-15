import { useState } from 'react'
import './StarRating.css'

function StarRating({ rating = 0, onChange, size = 'medium' }) {
  const [hovered, setHovered] = useState(0)

  const displayRating = hovered || rating

  return (
    <div
      className={`star-rating star-rating--${size}`}
      onMouseLeave={() => setHovered(0)}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const diff = displayRating - (star - 1)
        const fillType = diff >= 1 ? 'full' : diff >= 0.5 ? 'half' : 'empty'

        return (
          <span
            key={star}
            className={`star star--${fillType} ${!onChange ? 'star--readonly' : ''}`}
          >
            <span className="star-bg">★</span>
            <span className="star-fill">★</span>
            {onChange && (
              <>
                <span
                  className="star-zone star-zone--left"
                  onClick={() => onChange(star - 0.5)}
                  onMouseEnter={() => setHovered(star - 0.5)}
                />
                <span
                  className="star-zone star-zone--right"
                  onClick={() => onChange(star)}
                  onMouseEnter={() => setHovered(star)}
                />
              </>
            )}
          </span>
        )
      })}
    </div>
  )
}

export default StarRating
