// ds-page-plan: docs/plans/pages/Airbnb.md 35bbcdbc63055f76d2742e3143be17c32a4cc1118b30ec4bf104b8e34fc899b4
import { useState } from "react";
import { Card } from "@/components/Card";
import { Review, ReviewScale } from "@/components/Reviews";
import "./ListingDetailPage.css";

/* ── Icon components using real asset files ── */
const AirbnbLogo = () => (
  <img src="/icons/airbnb-logo.svg" alt="Airbnb" className="page-detail__logo-img" />
);

const GlobeIcon = () => (
  <img src="/icons/globe.svg" alt="" className="page-detail__icon-sm" />
);

const MenuIcon = () => (
  <img src="/icons/menu.svg" alt="" className="page-detail__icon-sm" />
);

const ProfileIcon = () => (
  <img src="/icons/profile.svg" alt="" className="page-detail__profile-icon" />
);

const ShareIcon = () => (
  <img src="/icons/share.svg" alt="" className="page-detail__icon-sm" />
);

const HeartOutlineIcon = () => (
  <img src="/icons/save.svg" alt="" className="page-detail__icon-sm page-detail__heart-outline" />
);

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 0.5L8.5 4.5L13 5L9.5 8L10.5 12.5L7 10L3.5 12.5L4.5 8L1 5L5.5 4.5L7 0.5Z" fill="#222222"/>
  </svg>
);

const GridIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    <rect x="10" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    <rect x="1" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    <rect x="10" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const FacebookIcon = () => (
  <img src="/icons/facebook.svg" alt="" className="page-detail__social-icon" />
);

const TwitterIcon = () => (
  <img src="/icons/twitter.svg" alt="" className="page-detail__social-icon" />
);

const InstagramIcon = () => (
  <img src="/icons/instagram.svg" alt="" className="page-detail__social-icon" />
);

/* ── Highlight icons from assets ── */
const highlightIcons: Record<string, string> = {
  top: "/images/highlight-top.png",
  near: "/images/highlight-near.png",
  kitchen: "/images/highlight-kitchen.png",
  cleanliness: "/images/highlight-cleanliness.png",
  host: "/images/highlight-host.png",
};

/* ── Amenity icons from assets ── */
const amenityIcons: Record<string, string> = {
  gym: "/icons/gym.svg",
  elevator: "/icons/elevator.svg",
  ac: "/icons/ac.svg",
  workspace: "/icons/workspace.svg",
  wifi: "/icons/wifi.svg",
  tv: "/icons/tv.svg",
};

/* ── Data ── */
const highlights = [
  { iconKey: "top", title: "Top 10% of homes", desc: "This home is highly ranked based on ratings, reviews and reliability." },
  { iconKey: "near", title: "Near Anmok Beach", desc: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." },
  { iconKey: "kitchen", title: "Roomy home with a full kitchen", desc: "A roomy private home with a full kitchen gives your group space to cook and settle in." },
  { iconKey: "cleanliness", title: "Guests praise the cleanliness", desc: "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home." },
  { iconKey: "host", title: "Hosted by 준구", desc: "Superhost · 6 years hosting" },
];

const amenities = [
  { iconKey: "gym", label: "Gym" },
  { iconKey: "elevator", label: "Elevator" },
  { iconKey: "ac", label: "Air conditioning" },
  { iconKey: "workspace", label: "Workspace" },
  { iconKey: "wifi", label: "Wifi" },
  { iconKey: "tv", label: "TV" },
];

const reviewScaleItems = [
  { label: "Cleanliness", score: 4.8 },
  { label: "Accuracy", score: 4.8 },
  { label: "Communication", score: 4.8 },
  { label: "Location", score: 4.8 },
  { label: "Check-in", score: 4.8 },
  { label: "Value", score: 4.8 },
];

const reviews = [
  { name: "Hanna", date: "January 2023", text: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face" },
  { name: "Luna", date: "January 2023", text: "Our host was so kind, and the place was absolutely beautiful! He replied right away whenever we needed help and quickly sorted things out for us.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face" },
];

const inspirationTabs = ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"];

const inspirationDestinations = [
  { name: "Washington", type: "Apartment rentals" },
  { name: "West Palm Beach", type: "Cottage rentals" },
  { name: "Savannah", type: "Villa rentals" },
  { name: "Manhattan", type: "Vacation rentals" },
  { name: "Kansas City", type: "Apartment rentals" },
  { name: "Destin", type: "House rentals" },
  { name: "Amsterdam", type: "Cabin rentals" },
  { name: "St. Petersburg", type: "Vacation rentals" },
  { name: "Las Vegas", type: "House rentals" },
  { name: "Cartagena", type: "Villa rentals" },
  { name: "Milan", type: "Condo rentals" },
  { name: "Pocono Mountains", type: "Monthly Rentals" },
  { name: "Sacramento", type: "Apartment rentals" },
  { name: "Jersey City", type: "House rentals" },
  { name: "Broken Bow", type: "Cottage rentals" },
  { name: "Osaka", type: "House rentals" },
  { name: "Sarasota", type: "House rentals" },
];

const footerSupport = ["Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern"];
const footerHosting = ["Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co-host", "Refer a host"];
const footerAirbnb = ["2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays"];

export default function ListingDetailPage() {
  const [activeInspirationTab, setActiveInspirationTab] = useState(0);

  return (
    <div className="page-detail">
      {/* ── Header (stays variant) ── */}
      <header className="page-detail__header">
        <div className="page-detail__header-inner">
          <a href="/" className="page-detail__logo" aria-label="Airbnb home">
            <AirbnbLogo />
          </a>
          <div className="page-detail__search-bar">
            <div className="page-detail__search-field">
              <span className="page-detail__search-label">Anywhere</span>
            </div>
            <div className="page-detail__search-divider" />
            <div className="page-detail__search-field">
              <span className="page-detail__search-label">Any week</span>
            </div>
            <div className="page-detail__search-divider" />
            <div className="page-detail__search-field">
              <span className="page-detail__search-label page-detail__search-label--regular">Add guests</span>
            </div>
            <button className="page-detail__search-btn" aria-label="Search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="11" r="7" stroke="#FFFFFF" strokeWidth="2.5"/>
                <path d="M16 16L21 21" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
          <div className="page-detail__header-right">
            <a href="#" className="page-detail__host-link">Become a Host</a>
            <button className="page-detail__globe-btn" aria-label="Choose language">
              <GlobeIcon />
            </button>
            <button className="page-detail__menu-pill" aria-label="Main menu">
              <MenuIcon />
              <div className="page-detail__menu-avatar">
                <ProfileIcon />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* ── Title bar ── */}
      <div className="page-detail__title-bar">
        <div className="page-detail__title-bar-inner">
          <h1 className="page-detail__listing-title">Kalani's guesthouse TAHAA</h1>
          <div className="page-detail__title-actions">
            <button className="page-detail__action-btn">
              <ShareIcon />
              <span>Share</span>
            </button>
            <button className="page-detail__action-btn">
              <HeartOutlineIcon />
              <span>Save</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Photo collage ── */}
      <section className="page-detail__photos">
        <div className="page-detail__photos-inner">
          <div className="page-detail__photo-grid">
            <div className="page-detail__photo-main">
              <img src="/images/home1.png" alt="Main living space" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div className="page-detail__photo-side">
              <div className="page-detail__photo-row">
                <img src="/images/home2.png" alt="Dining area" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <img src="/images/home3.png" alt="Kitchen detail" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className="page-detail__photo-row">
                <img src="/images/home4.png" alt="Interior detail" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div className="page-detail__photo-placeholder page-detail__photo--show-all">
                  <img src="/images/home5.png" alt="Living room" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", position: "absolute", top: 0, left: 0 }} />
                  <button className="page-detail__show-all-btn">
                    <GridIcon />
                    <span>Show all photos</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main content: two-column (ends after Popular amenities) ── */}
      <div className="page-detail__main">
        <div className="page-detail__main-inner">
          {/* Left column */}
          <div className="page-detail__left">
            {/* Listing info */}
            <div className="page-detail__listing-info">
              <h2 className="page-detail__listing-subtitle">Entire home in Gangneung-si, South Korea</h2>
              <p className="page-detail__listing-meta">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
            </div>

            {/* Highlights */}
            <div className="page-detail__highlights">
              {highlights.map((h, i) => (
                <div key={i} className="page-detail__highlight-row">
                  <div className="page-detail__highlight-icon">
                    <img src={highlightIcons[h.iconKey]} alt="" className="page-detail__highlight-img" />
                  </div>
                  <div className="page-detail__highlight-text">
                    <p className="page-detail__highlight-title">{h.title}</p>
                    <p className="page-detail__highlight-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Translation notice */}
            <div className="page-detail__translation-notice">
              <span>Some info has been automatically translated.</span>
              <button className="page-detail__show-original-btn">Show original</button>
            </div>

            {/* Description */}
            <div className="page-detail__description">
              <p className="page-detail__description-text">
                Inbyulgram | @stay_2572<br/>
                This is' stay 2572 ', located on the way to Anmok Coffee Street.<br/>
                We will try to provide a complete 'rest' for our guests.
              </p>
              <p className="page-detail__description-text">
                Stay 2572 provides a 40-pyeong space used by the host as a private house.<br/>
                (This is for 4 people)
              </p>
              <button className="page-detail__show-more-btn" style={{ background: "#F3F3F3", border: "none", borderRadius: "12px", color: "#222222", padding: "12px 24px", fontFamily: "var(--font-type-body-copy-14pt-semibold)", fontSize: "var(--text-type-body-copy-14pt-semibold)", fontWeight: "var(--font-weight-type-body-copy-14pt-semibold)", cursor: "pointer" }}>Show more</button>
            </div>

            <hr className="page-detail__divider" />

            {/* Where you'll sleep */}
            <section className="page-detail__sleep">
              <h2 className="page-detail__section-heading">Where you'll sleep</h2>
              <div className="page-detail__sleep-grid">
                <div className="page-detail__sleep-card">
                  <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop" alt="Bedroom 1" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "var(--radius-lg)", display: "block" }} />
                  <p className="page-detail__sleep-title">Bedroom 1</p>
                  <p className="page-detail__sleep-beds">1 queen bed</p>
                </div>
                <div className="page-detail__sleep-card">
                  <img src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=400&h=300&fit=crop" alt="Bedroom 2" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "var(--radius-lg)", display: "block" }} />
                  <p className="page-detail__sleep-title">Bedroom 2</p>
                  <p className="page-detail__sleep-beds">1 queen bed</p>
                </div>
              </div>
            </section>

            <hr className="page-detail__divider" />

            {/* Popular amenities */}
            <section className="page-detail__amenities">
              <h2 className="page-detail__section-heading">Popular amenities</h2>
              <div className="page-detail__amenities-grid">
                {amenities.map((a, i) => (
                  <div key={i} className="page-detail__amenity-item">
                    <span className="page-detail__amenity-icon">
                      <img src={amenityIcons[a.iconKey]} alt="" className="page-detail__amenity-img" />
                    </span>
                    <span className="page-detail__amenity-label">{a.label}</span>
                  </div>
                ))}
              </div>
            </section>
            {/* ── Two-column layout ENDS here ── */}
          </div>

          {/* Right column: sticky checkout card */}
          <div className="page-detail__right">
            <div className="page-detail__checkout-card">
              <div className="page-detail__checkout-header">
                <div className="page-detail__checkout-price">
                  <span className="page-detail__checkout-original">$500</span>
                  <span className="page-detail__checkout-current">$440</span>
                  <span className="page-detail__checkout-night">night</span>
                </div>
                <div className="page-detail__checkout-rating">
                  <StarIcon />
                  <span>4.99</span>
                  <span className="page-detail__checkout-dot">·</span>
                  <span className="page-detail__checkout-review-count">337 reviews</span>
                </div>
              </div>

              <div className="page-detail__checkout-picker">
                <div className="page-detail__checkout-picker-row">
                  <div className="page-detail__checkout-picker-cell">
                    <span className="page-detail__checkout-picker-label">CHECK-IN</span>
                    <span className="page-detail__checkout-picker-value">2/6/2023</span>
                  </div>
                  <div className="page-detail__checkout-picker-divider-v" />
                  <div className="page-detail__checkout-picker-cell">
                    <span className="page-detail__checkout-picker-label">CHECKOUT</span>
                    <span className="page-detail__checkout-picker-value">2/11/2023</span>
                  </div>
                </div>
                <div className="page-detail__checkout-picker-divider-h" />
                <div className="page-detail__checkout-picker-row">
                  <div className="page-detail__checkout-picker-cell">
                    <span className="page-detail__checkout-picker-label">GUESTS</span>
                    <span className="page-detail__checkout-picker-value">1 guest</span>
                  </div>
                </div>
              </div>

              <button className="page-detail__reserve-btn">Reserve</button>
              <p className="page-detail__reserve-note">You won't be charged yet</p>

              <div className="page-detail__fee-breakdown">
                <div className="page-detail__fee-row">
                  <span className="page-detail__fee-label">500 x 5 nights</span>
                  <span className="page-detail__fee-amount">$2,500</span>
                </div>
                <div className="page-detail__fee-row">
                  <span className="page-detail__fee-link">Long stay discount</span>
                  <span className="page-detail__fee-amount page-detail__fee-amount--discount">-$300</span>
                </div>
                <div className="page-detail__fee-row">
                  <span className="page-detail__fee-link">Cleaning fee</span>
                  <span className="page-detail__fee-amount">$200</span>
                </div>
                <div className="page-detail__fee-row">
                  <span className="page-detail__fee-link">Service fee</span>
                  <span className="page-detail__fee-amount">$0</span>
                </div>
              </div>

              <div className="page-detail__checkout-divider" />

              <div className="page-detail__total-row">
                <span className="page-detail__total-label">Total before taxes</span>
                <span className="page-detail__total-amount">$2,400</span>
              </div>
            </div>

            <button className="page-detail__report-btn" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", width: "100%" }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 1V13M2 1H10L8 4L10 7H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Report this listing</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── What guests says: full-width section below two-column ── */}
      <section className="page-detail__reviews-section">
        <div className="page-detail__reviews-inner">
          <h2 className="page-detail__section-heading">What guests says</h2>

          {/* Guest favourite banner */}
          <div className="page-detail__guest-fav-banner">
            <div className="page-detail__guest-fav-left">
              <img src="/icons/guest-favourite.png" alt="Guest favourite" style={{ width: "130px", height: "40px", objectFit: "contain", flexShrink: 0 }} />
              <div className="page-detail__guest-fav-desc-block">
                <p className="page-detail__guest-fav-desc">One of the most loved homes on<br/>Airbnb, according to guests</p>
              </div>
            </div>
            <div className="page-detail__guest-fav-right">
              <div className="page-detail__guest-fav-rating">
                <span className="page-detail__guest-fav-score">4.98</span>
                <div className="page-detail__guest-fav-stars">
                  {[1,2,3,4,5].map(i => <StarIcon key={i} />)}
                </div>
              </div>
              <div className="page-detail__guest-fav-divider" />
              <div className="page-detail__guest-fav-count">
                <span className="page-detail__guest-fav-num">487</span>
                <span className="page-detail__guest-fav-label">Reviews</span>
              </div>
            </div>
          </div>

          {/* Review scales + reviews: two-column grid */}
          <div className="page-detail__reviews-layout">
            <div className="page-detail__review-scales">
              <ReviewScale items={reviewScaleItems} />
            </div>
            <div className="page-detail__review-list">
              {reviews.map((r, i) => (
                <Review key={i} name={r.name} date={r.date} text={r.text} />
              ))}
              <button className="page-detail__see-all-reviews">See all reviews</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Inspiration ── */}
      <section className="page-detail__inspiration">
        <div className="page-detail__inspiration-inner">
          <h2 className="page-detail__section-heading">Inspiration for future getaways</h2>
          <div className="page-detail__inspiration-tabs">
            {inspirationTabs.map((tab, i) => (
              <button
                key={tab}
                className={`page-detail__inspiration-tab${i === activeInspirationTab ? " page-detail__inspiration-tab--active" : ""}`}
                onClick={() => setActiveInspirationTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="page-detail__inspiration-grid">
            {inspirationDestinations.map((dest, i) => (
              <a key={i} href="#" className="page-detail__inspiration-item">
                <span className="page-detail__inspiration-name">{dest.name}</span>
                <span className="page-detail__inspiration-type">{dest.type}</span>
              </a>
            ))}
            <button className="page-detail__inspiration-show-more">
              Show more
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="page-detail__footer">
        <div className="page-detail__footer-inner">
          <div className="page-detail__footer-columns">
            <div className="page-detail__footer-col">
              <h3 className="page-detail__footer-col-title">Support</h3>
              <ul className="page-detail__footer-links">
                {footerSupport.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
            <div className="page-detail__footer-col">
              <h3 className="page-detail__footer-col-title">Hosting</h3>
              <ul className="page-detail__footer-links">
                {footerHosting.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
            <div className="page-detail__footer-col">
              <h3 className="page-detail__footer-col-title">Airbnb</h3>
              <ul className="page-detail__footer-links">
                {footerAirbnb.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="page-detail__footer-bottom">
            <div className="page-detail__footer-bottom-left">
              <span>© 2026 Airbnb, Inc.</span>
              <span className="page-detail__footer-dot">·</span>
              <a href="#">Privacy</a>
              <span className="page-detail__footer-dot">·</span>
              <a href="#">Terms</a>
              <span className="page-detail__footer-dot">·</span>
              <a href="#">Your Privacy Choices</a>
            </div>
            <div className="page-detail__footer-bottom-right">
              <button className="page-detail__footer-lang-btn">
                <GlobeIcon />
                English (US)
              </button>
              <span className="page-detail__footer-currency">₩ KRW</span>
              <a href="#" className="page-detail__footer-social" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" className="page-detail__footer-social" aria-label="Twitter"><TwitterIcon /></a>
              <a href="#" className="page-detail__footer-social" aria-label="Instagram"><InstagramIcon /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
