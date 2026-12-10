// ds-page-plan: docs/plans/pages/Airbnb.md 35bbcdbc63055f76d2742e3143be17c32a4cc1118b30ec4bf104b8e34fc899b4
import { useState } from "react";
import "./HomePage.css";

export default function HomePage() {
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [activeStayFilter, setActiveStayFilter] = useState(0);
  const [activeInspirationTab, setActiveInspirationTab] = useState(0);
  const [flashFavorites, setFlashFavorites] = useState<Set<number>>(new Set());
  const [stayFavorites, setStayFavorites] = useState<Set<number>>(new Set());

  const toggleFlashFavorite = (i: number) => {
    setFlashFavorites(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const toggleStayFavorite = (i: number) => {
    setStayFavorites(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  /* ── Icon components using real asset files ── */
  const AirbnbLogo = () => (
    <img src="/icons/airbnb-logo.svg" alt="Airbnb" className="page-home__logo-img" />
  );

  const GlobeIcon = () => (
    <img src="/icons/globe.svg" alt="" className="page-home__icon-sm" />
  );

  const MenuIcon = () => (
    <img src="/icons/menu.svg" alt="" className="page-home__icon-sm" />
  );

  const ProfileIcon = () => (
    <img src="/icons/profile.svg" alt="" className="page-home__profile-icon" />
  );

  const SearchIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="7" stroke="#FFFFFF" strokeWidth="2.5"/>
      <path d="M16 16L21 21" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );

  const HeartIcon = ({ filled }: { filled?: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.3))" }}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill={filled ? "#FF385C" : "rgba(0, 0, 0, 0.5)"} stroke="#FFFFFF" strokeWidth="2"/>
    </svg>
  );

  const StarIcon = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 0.5L8.5 4.5L13 5L9.5 8L10.5 12.5L7 10L3.5 12.5L4.5 8L1 5L5.5 4.5L7 0.5Z" fill="#222222"/>
    </svg>
  );

  const ChevronRight = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const FacebookIcon = () => (
    <img src="/icons/facebook.svg" alt="" className="page-home__social-icon" />
  );

  const TwitterIcon = () => (
    <img src="/icons/twitter.svg" alt="" className="page-home__social-icon" />
  );

  const InstagramIcon = () => (
    <img src="/icons/instagram.svg" alt="" className="page-home__social-icon" />
  );

  /* ── Service tab icons from assets ── */
  const serviceTabIcons: Record<string, string> = {
    all: "/images/service-all.png",
    homes: "/images/service-homes.png",
    hotels: "/images/service-hotels.png",
    experience: "/images/service-experiences.png",
    services: "/images/service-services.png",
  };

  /* ── Data ── */
  const serviceTabs = [
    { id: "all", label: "All" },
    { id: "homes", label: "Homes" },
    { id: "hotels", label: "Hotels" },
    { id: "experience", label: "Experience" },
    { id: "services", label: "Services" },
  ];

  const stayFilterItems = ["Hotels", "Motel", "Guesthouse", "Resort"];

  const reservationCards = [
    { status: "CANCELED", title: "tiny house, tiny farm", code: "XMPQKAFZ6D", image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=160&h=160&fit=crop" },
    { status: "CANCELED", title: "tiny house, tiny farm", code: "XMPQKAFZ6D", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=160&h=160&fit=crop" },
    { status: "CANCELED", title: "tiny house, tiny farm", code: "XMPQKAFZ6D", image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=160&h=160&fit=crop" },
    { status: "CANCELED", title: "tiny house, tiny farm", code: "XMPQKAFZ6D", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=160&h=160&fit=crop" },
  ];

  const flashDealCards = [
    { location: "Private room in San Francisco", desc: "Private Room & Balcony-Connected...", beds: "1 queen bed", dates: "Oct 23 – 28", price: "$289", total: "$120 total", rating: "4.91", reviews: "(484)", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=600&fit=crop" },
    { location: "Private room in San Francisco", desc: "Private Room & Balcony-Connected...", beds: "1 queen bed", dates: "Oct 23 – 28", price: "$289", total: "$120 total", rating: "4.91", reviews: "(484)", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=600&fit=crop" },
    { location: "Private room in San Francisco", desc: "Private Room & Balcony-Connected...", beds: "1 queen bed", dates: "Oct 23 – 28", price: "$289", total: "$120 total", rating: "4.91", reviews: "(484)", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=600&fit=crop" },
    { location: "Private room in San Francisco", desc: "Private Room & Balcony-Connected...", beds: "1 queen bed", dates: "Oct 23 – 28", price: "$289", total: "$120 total", rating: "4.91", reviews: "(484)", image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600&h=600&fit=crop" },
  ];

  const stayCards = [
    { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=600&fit=crop" },
    { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=600&fit=crop" },
    { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=600&fit=crop" },
    { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&h=600&fit=crop" },
    { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop" },
    { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", image: "https://images.unsplash.com/photo-1522444195799-478538b28823?w=600&h=600&fit=crop" },
    { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&h=600&fit=crop" },
    { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=600&h=600&fit=crop" },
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

  return (
    <div className="page-home">
      {/* ── Header ── */}
      <header className="page-home__header">
        <div className="page-home__header-inner">
          <a href="/" className="page-home__logo" aria-label="Airbnb home">
            <AirbnbLogo />
          </a>
          <div className="page-home__header-right">
            <a href="#" className="page-home__host-link">Become a Host</a>
            <button className="page-home__globe-btn" aria-label="Choose language">
              <GlobeIcon />
            </button>
            <button className="page-home__menu-pill" aria-label="Main menu">
              <MenuIcon />
              <div className="page-home__menu-avatar">
                <ProfileIcon />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero Banner ── */}
      <section className="page-home__hero">
        <div className="page-home__hero-overlay">
          <h1 className="page-home__hero-title">Start Your Trip with Airbnb</h1>

          {/* Service tabs */}
          <div className="page-home__service-tabs">
            {serviceTabs.map((tab, i) => (
              <button
                key={tab.id}
                className="page-home__service-tab-item"
                onClick={() => setActiveServiceTab(i)}
              >
                <div className="page-home__service-tab-card">
                  <div className={`page-home__service-tab-icon-wrap${i === activeServiceTab ? " page-home__service-tab-icon-wrap--active" : ""}`}>
                    <img src={serviceTabIcons[tab.id]} alt="" className="page-home__service-tab-img" />
                  </div>
                </div>
                <span className={`page-home__service-tab-label${i === activeServiceTab ? " page-home__service-tab-label--active" : ""}`}>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="page-home__search-bar">
            <div className="page-home__search-field">
              <span className="page-home__search-label">Where</span>
              <span className="page-home__search-placeholder">Search destinations</span>
            </div>
            <div className="page-home__search-divider" />
            <div className="page-home__search-field">
              <span className="page-home__search-label">Check-in</span>
              <span className="page-home__search-placeholder">Add dates</span>
            </div>
            <div className="page-home__search-divider" />
            <div className="page-home__search-field">
              <span className="page-home__search-label">Check-out</span>
              <span className="page-home__search-placeholder">Add dates</span>
            </div>
            <div className="page-home__search-divider" />
            <div className="page-home__search-field">
              <span className="page-home__search-label">Who</span>
              <span className="page-home__search-placeholder">Add guests</span>
            </div>
            <button className="page-home__search-btn" aria-label="Search">
              <SearchIcon />
            </button>
          </div>
        </div>
      </section>

      {/* ── Your Reservations (horizontal scroll) ── */}
      <section className="page-home__reservations">
        <div className="page-home__reservations-scroll">
          <div className="page-home__reservation-track">
            {reservationCards.map((card, i) => (
              <div key={i} className="page-home__reservation-card-wrapper">
                <div style={{
                  border: "1px solid var(--color-neutral-03)",
                  borderRadius: "var(--radius-lg)",
                  padding: "16px",
                  background: "var(--color-shade-01)",
                }}>
                  <p style={{ fontFamily: "var(--font-type-body-copy-14pt-semibold)", fontSize: "var(--text-type-body-copy-14pt-semibold)", fontWeight: "var(--font-weight-type-body-copy-14pt-semibold)", color: "var(--color-text)", margin: "0 0 12px 0" }}>Your reservation</p>
                  <div style={{ display: "flex", gap: "12px" }}>
                  <img src={card.image} alt="" style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "var(--radius-md)",
                    objectFit: "cover",
                    flexShrink: 0,
                  }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: 0 }}>
                    <span style={{
                      fontFamily: "var(--font-type-body-copy-12pt-semibold)",
                      fontSize: "var(--text-type-body-copy-12pt-semibold)",
                      fontWeight: "var(--font-weight-type-body-copy-12pt-semibold)",
                      color: "#E61E4D",
                    }}>
                      {card.status}
                    </span>
                    <span style={{
                      fontFamily: "var(--font-type-body-copy-14pt-semibold)",
                      fontSize: "var(--text-type-body-copy-14pt-semibold)",
                      fontWeight: "var(--font-weight-type-body-copy-14pt-semibold)",
                      color: "var(--color-text)",
                    }}>
                      {card.title}
                    </span>
                    <span style={{
                      fontFamily: "var(--font-type-body-copy-12pt-regular)",
                      fontSize: "var(--text-type-body-copy-12pt-regular)",
                      color: "var(--color-text-secondary)",
                    }}>
                      Reservation code: {card.code}
                    </span>
                  </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Flash Deals (horizontal scroll) ── */}
      <section className="page-home__flash-deals">
        <div className="page-home__section-inner">
          <div className="page-home__section-header">
            <h2 className="page-home__section-title">Flash Deals on stays in popular destinations</h2>
            <button className="page-home__section-arrow" aria-label="Next">
              <ChevronRight />
            </button>
          </div>
        </div>
        <div className="page-home__flash-deals-scroll">
          <div className="page-home__flash-track">
            {flashDealCards.map((card, i) => (
              <a key={i} href="/listing" className="page-home__flash-card-link">
                <div className="page-home__flash-card-wrapper">
                  <div className="page-home__stay-card">
                    <div className="page-home__stay-card-image">
                      <img src={card.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0 }} />
                      <span style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        background: "var(--color-shade-01)",
                        borderRadius: "var(--radius-sm)",
                        padding: "4px 8px",
                        fontFamily: "var(--font-type-body-copy-12pt-semibold)",
                        fontSize: "var(--text-type-body-copy-12pt-semibold)",
                        fontWeight: "var(--font-weight-type-body-copy-12pt-semibold)",
                        color: "var(--color-text)",
                        zIndex: 2,
                      }}>
                        Superhost
                      </span>
                      <button className="page-home__stay-card-heart" aria-label="Save" onClick={(e) => { e.preventDefault(); toggleFlashFavorite(i); }} style={{ transition: "transform 0.15s ease" }} onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.1)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
                        <HeartIcon filled={flashFavorites.has(i)} />
                      </button>
                      <div className="page-home__stay-card-dots">
                        {[0, 1, 2, 3, 4].map((d) => (
                          <div key={d} className={`page-home__stay-card-dot${d === 0 ? " page-home__stay-card-dot--active" : ""}`} />
                        ))}
                      </div>
                    </div>
                    <div className="page-home__stay-card-content">
                      <div className="page-home__stay-card-header">
                        <div className="page-home__stay-card-info">
                          <p className="page-home__stay-card-title">{card.location}</p>
                          <p className="page-home__stay-card-area">{card.desc}</p>
                          <p className="page-home__stay-card-dates">{card.dates}</p>
                        </div>
                        <div className="page-home__stay-card-rating">
                          <StarIcon />
                          <span>{card.rating}</span>
                          <span style={{ color: "var(--color-text-secondary)" }}>{card.reviews}</span>
                        </div>
                      </div>
                      <p className="page-home__stay-card-price">
                        <strong>{card.price}</strong> night · {card.total}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stay in Seoul (4-col grid) ── */}
      <section className="page-home__stay">
        <div className="page-home__section-inner">
          <div className="page-home__section-header">
            <h2 className="page-home__section-title">Stay in Seoul</h2>
          </div>
          <div className="page-home__stay-filters">
            {stayFilterItems.map((item, i) => (
              <button
                key={item}
                className={`page-home__stay-chip${i === activeStayFilter ? " page-home__stay-chip--active" : ""}`}
                onClick={() => setActiveStayFilter(i)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="page-home__stay-grid">
            {stayCards.map((card, i) => (
              <a key={i} href="/listing" className="page-home__stay-card-link">
                <div className="page-home__stay-card">
                  <div className="page-home__stay-card-image">
                    <img src={card.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0 }} />
                    <button className="page-home__stay-card-heart" aria-label="Save" onClick={(e) => { e.preventDefault(); toggleStayFavorite(i); }} style={{ transition: "transform 0.15s ease" }} onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.1)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
                      <HeartIcon filled={stayFavorites.has(i)} />
                    </button>
                    <div className="page-home__stay-card-dots">
                      {[0, 1, 2, 3, 4].map((d) => (
                        <div key={d} className={`page-home__stay-card-dot${d === 0 ? " page-home__stay-card-dot--active" : ""}`} />
                      ))}
                    </div>
                  </div>
                  <div className="page-home__stay-card-content">
                    <div className="page-home__stay-card-header">
                      <div className="page-home__stay-card-info">
                        <p className="page-home__stay-card-title">{card.location}</p>
                        <p className="page-home__stay-card-area">{card.area}</p>
                        <p className="page-home__stay-card-dates">{card.dates}</p>
                      </div>
                      <div className="page-home__stay-card-rating">
                        <StarIcon />
                        <span>4.91</span>
                      </div>
                    </div>
                    <p className="page-home__stay-card-price">
                      <strong>{card.price}</strong> night
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inspiration ── */}
      <section className="page-home__inspiration">
        <div className="page-home__inspiration-inner">
          <h2 className="page-home__section-title">Inspiration for future getaways</h2>
          <div className="page-home__inspiration-tabs">
            {inspirationTabs.map((tab, i) => (
              <button
                key={tab}
                className={`page-home__inspiration-tab${i === activeInspirationTab ? " page-home__inspiration-tab--active" : ""}`}
                onClick={() => setActiveInspirationTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="page-home__inspiration-grid">
            {inspirationDestinations.map((dest, i) => (
              <a key={i} href="#" className="page-home__inspiration-item">
                <span className="page-home__inspiration-name">{dest.name}</span>
                <span className="page-home__inspiration-type">{dest.type}</span>
              </a>
            ))}
            <button className="page-home__inspiration-show-more">
              Show more
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="page-home__footer">
        <div className="page-home__footer-inner">
          <div className="page-home__footer-columns">
            <div className="page-home__footer-col">
              <h3 className="page-home__footer-col-title">Support</h3>
              <ul className="page-home__footer-links">
                {footerSupport.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
            <div className="page-home__footer-col">
              <h3 className="page-home__footer-col-title">Hosting</h3>
              <ul className="page-home__footer-links">
                {footerHosting.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
            <div className="page-home__footer-col">
              <h3 className="page-home__footer-col-title">Airbnb</h3>
              <ul className="page-home__footer-links">
                {footerAirbnb.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="page-home__footer-bottom">
            <div className="page-home__footer-bottom-left">
              <button className="page-home__footer-lang-btn">
                <GlobeIcon />
                English (US)
              </button>
              <span className="page-home__footer-currency">₩ KRW</span>
              <span className="page-home__footer-dot">·</span>
              <a href="#">Privacy</a>
              <span className="page-home__footer-dot">·</span>
              <a href="#">Terms</a>
              <span className="page-home__footer-dot">·</span>
              <a href="#">Your Privacy Choices</a>
            </div>
            <div className="page-home__footer-bottom-right">
              <a href="#" className="page-home__footer-social" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" className="page-home__footer-social" aria-label="Twitter"><TwitterIcon /></a>
              <a href="#" className="page-home__footer-social" aria-label="Instagram"><InstagramIcon /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
