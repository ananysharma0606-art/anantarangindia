import React from 'react';
import { ProductReview } from '@/types/domain';
import { Star, ShieldCheck } from 'lucide-react';

export interface ReviewListProps {
  reviews: ProductReview[];
  overallRating: number;
}

export const ReviewList: React.FC<ReviewListProps> = ({ reviews, overallRating }) => {
  return (
    <div className="space-y-6 pt-8 border-t border-hairline text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-serif text-2xl text-ink font-normal">Customer Appraisals</h3>
          <p className="text-xs text-muted">Direct buyer evaluations from homes across India</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center text-highlight">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(overallRating)
                    ? 'fill-highlight text-highlight'
                    : 'text-hairline fill-hairline'
                }`}
                strokeWidth={1}
              />
            ))}
          </div>
          <span className="font-sans font-semibold text-sm text-ink">{overallRating} out of 5</span>
        </div>
      </div>

      <div className="divide-y divide-hairline">
        {reviews.map((rev) => (
          <div key={rev.id} className="py-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-medium text-ink">{rev.authorName}</span>
                <span className="text-muted/50">•</span>
                <span className="text-muted">{rev.city}</span>
                {rev.verifiedPurchase && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-1.5 py-0.2 rounded font-sans font-medium">
                    <ShieldCheck className="w-3 h-3 text-emerald-700" strokeWidth={1.5} />
                    Verified Direct Buyer
                  </span>
                )}
              </div>
              <span className="text-muted text-[11px] font-mono">{rev.date}</span>
            </div>

            <div className="flex items-center text-highlight">
              {[...Array(rev.rating)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-highlight text-highlight" strokeWidth={1} />
              ))}
            </div>

            <p className="text-xs text-muted leading-relaxed font-sans">{rev.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
