import { Star } from 'lucide-react';

const StarRating = ({ rating, maxStars = 5, onRate = null, readOnly = true }) => {
  return (
    <div className="flex gap-1">
      {[...Array(maxStars)].map((_, i) => {
        const isFilled = i < rating;
        return (
          <Star
            key={i}
            size={20}
            className={`cursor-pointer ${isFilled ? 'fill-warning text-warning' : 'text-gray-300'}`}
            style={{ 
              fill: isFilled ? '#fbc02d' : 'none', 
              color: isFilled ? '#fbc02d' : '#d1d5db',
              cursor: readOnly ? 'default' : 'pointer' 
            }}
            onClick={() => {
              if (!readOnly && onRate) {
                onRate(i + 1);
              }
            }}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
