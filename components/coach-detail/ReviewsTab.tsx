import { Star } from "lucide-react";
import { getReviewsByCoachId } from "@/data/reviews";
import { Coach } from "@/data/coaches";

interface ReviewsTabProps {
  coach: Coach;
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${i <= rating ? "fill-golf-gold text-golf-gold" : "text-gray-200"}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsTab({ coach }: ReviewsTabProps) {
  const reviews = getReviewsByCoachId(coach.id);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-6 mb-12 pb-10 border-b border-gray-100">
        <div>
          <p className="font-serif text-6xl font-bold text-golf-green">{coach.rating}</p>
          <Stars rating={Math.round(coach.rating)} />
          <p className="text-xs text-gray-300 mt-1 tracking-widest uppercase">{coach.reviewCount} reviews</p>
        </div>
        <div className="h-16 w-px bg-gray-100" />
        <div>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
            すべてのレビューは実際にセッションを受講したゲストからの投稿です。
            匿名での掲載となっています。
          </p>
        </div>
      </div>

      {/* Reviews */}
      <div className="space-y-10">
        {reviews.length === 0 ? (
          <p className="text-gray-300 text-center py-12 font-serif text-lg">No reviews yet.</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="flex gap-5 pb-10 border-b border-gray-50 last:border-none">
              <img
                src={review.authorAvatar}
                alt={review.authorName}
                className="h-10 w-10 shrink-0 mt-0.5"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <div>
                    <span className="font-semibold text-sm text-gray-800">{review.authorName}</span>
                    <span className="text-xs text-gray-300 ml-2">{review.authorTitle}</span>
                  </div>
                  <Stars rating={review.rating} />
                </div>
                <p className="text-[10px] tracking-widest uppercase text-gray-300 mb-3">
                  {review.date} · {review.lessonType}
                </p>
                <p className="text-sm text-gray-600 leading-loose">{review.comment}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
