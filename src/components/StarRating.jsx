import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar as fullStar, faStarHalfAlt } from '@fortawesome/free-solid-svg-icons'

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.25

  return (
    <div className="text-yellow-500 text-md flex items-center gap-1">
      {[...Array(fullStars)].map((_, i) => (
        <FontAwesomeIcon icon={fullStar} key={i} />
      ))}
      {hasHalfStar && <FontAwesomeIcon icon={faStarHalfAlt} />}
    </div>
  )
}

export default StarRating
