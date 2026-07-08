export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/70">
      <div className="shell grid gap-12 py-14 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="text-xl font-semibold tracking-[-0.06em] text-ink">SamCart</p>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Premium commerce designed for modern brands that want a flagship digital experience.
          </p>
        </div>
        <div>
          <p className="mb-4 text-sm font-medium text-ink">Shop</p>
          <ul className="space-y-3 text-sm text-muted">
            <li>New Arrivals</li>
            <li>Best Sellers</li>
            <li>Collections</li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-sm font-medium text-ink">Support</p>
          <ul className="space-y-3 text-sm text-muted">
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-sm font-medium text-ink">Contact</p>
          <ul className="space-y-3 text-sm text-muted">
            <li>support@samcart.co</li>
            <li>+1 (800) 240-1820</li>
            <li>New York, NY</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
