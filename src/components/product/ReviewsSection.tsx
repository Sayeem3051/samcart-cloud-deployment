const reviews = [
  {
    author: "Priya Anand",
    rating: 5,
    date: "3 weeks ago",
    quote:
      "The build quality is immediately obvious. It feels like a considered object rather than a mass-produced accessory.",
  },
  {
    author: "Daniel Ferro",
    rating: 4,
    date: "1 month ago",
    quote:
      "Exactly as described, arrived quickly, and the packaging alone felt premium. Would buy from SamCart again.",
  },
  {
    author: "Elena Kovacs",
    rating: 5,
    date: "2 months ago",
    quote: "Understated design that performs well day to day. This is now part of my daily routine.",
  },
];

export function ReviewsSection({ rating, reviewCount }: { rating: number; reviewCount: number }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.6fr_1fr]">
      <div className="space-y-4">
        <p className="text-5xl font-medium tracking-[-0.05em] text-ink">{rating}</p>
        <p className="text-sm text-muted">Based on {reviewCount} verified reviews</p>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-3 text-xs text-muted">
              <span className="w-10">{star} star</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full bg-gold"
                  style={{ width: `${star === Math.round(rating) ? 68 : star === 5 ? 20 : 6}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-4">
        {reviews.map((review) => (
          <article key={review.author} className="rounded-[1.25rem] border border-line bg-surface p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink">{review.author}</p>
              <p className="text-xs text-muted">{review.date}</p>
            </div>
            <p className="mt-2 text-sm text-gold">{"★".repeat(review.rating)}</p>
            <p className="mt-3 text-sm leading-6 text-slate">{review.quote}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
