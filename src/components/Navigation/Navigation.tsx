import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Navigation.css";

export type NavigationVariant = "main" | "stays" | "expanded-stays";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  /** Navigation variant */
  variant?: NavigationVariant;
  /** Logo image URL */
  logoSrc?: string;
  /** Left search field text (main/stays) */
  searchLocation?: string;
  /** Middle search field text (main/stays) */
  searchDates?: string;
  /** Right search field text (main/stays) */
  searchGuests?: string;
  /** Host link text (main) */
  hostLabel?: string;
  /** Where label (expanded-stays) */
  whereLabel?: string;
  /** Where sublabel (expanded-stays) */
  whereSublabel?: string;
  /** Check-in label (expanded-stays) */
  checkInLabel?: string;
  /** Check-in sublabel (expanded-stays) */
  checkInSublabel?: string;
  /** Check-out label (expanded-stays) */
  checkOutLabel?: string;
  /** Check-out sublabel (expanded-stays) */
  checkOutSublabel?: string;
  /** Who label (expanded-stays) */
  whoLabel?: string;
  /** Who sublabel (expanded-stays) */
  whoSublabel?: string;
}

const SearchIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="var(--color-primary)" />
    <circle cx="15" cy="15" r="4" strokeWidth="2" stroke="var(--color-shade-01)" />
    <line x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" strokeWidth="2" stroke="var(--color-shade-01)" />
  </svg>
);

const SearchIconLarge = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="24" fill="var(--color-primary)" />
    <circle cx="22.5" cy="22.5" r="5.986" strokeWidth="2.972" stroke="var(--color-shade-01)" />
    <line x1="31.949" y1="32.551" x2="25.585" y2="26.187" strokeWidth="2.972" stroke="var(--color-shade-01)" />
  </svg>
);

export const Navigation = forwardRef<HTMLElement, NavigationProps>(
  function Navigation(
    {
      variant = "main",
      logoSrc,
      searchLocation = "Anywhere",
      searchDates = "Any week",
      searchGuests = "Add guests",
      hostLabel = "Become a Host",
      whereLabel = "Where",
      whereSublabel = "Search destinations",
      checkInLabel = "Check-in",
      checkInSublabel = "Add dates",
      checkOutLabel = "Check-out",
      checkOutSublabel = "Add dates",
      whoLabel = "Who",
      whoSublabel = "Add guests",
      className,
      ...rest
    },
    ref,
  ) {
    const isStays = variant === "stays";
    const isExpanded = variant === "expanded-stays";
    const classes = [
      "ds-navigation",
      isStays && "ds-navigation--stays",
      isExpanded && "ds-navigation--expanded-stays",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const searchFields = (
      <div className="ds-navigation__search-fields">
        <span className="ds-navigation__search-field ds-navigation__search-field--bold">
          {searchLocation}
        </span>
        <div className="ds-navigation__search-separator" />
        <span className="ds-navigation__search-field ds-navigation__search-field--bold">
          {searchDates}
        </span>
        <div className="ds-navigation__search-separator" />
        <span className="ds-navigation__search-field ds-navigation__search-field--regular">
          {searchGuests}
        </span>
      </div>
    );

    const searchBtn = (
      <div className="ds-navigation__search-btn" role="img" aria-label="Search">
        <SearchIcon />
      </div>
    );

    if (isExpanded) {
      return (
        <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
          {/* Where */}
          <div className="ds-navigation__exp-field ds-navigation__exp-field--first ds-navigation__exp-field--wide">
            <span className="ds-navigation__exp-label">{whereLabel}</span>
            <span className="ds-navigation__exp-sublabel">{whereSublabel}</span>
          </div>
          <div className="ds-navigation__exp-separator" />

          {/* Check-in */}
          <div className="ds-navigation__exp-field">
            <span className="ds-navigation__exp-label">{checkInLabel}</span>
            <span className="ds-navigation__exp-sublabel">{checkInSublabel}</span>
          </div>
          <div className="ds-navigation__exp-separator" />

          {/* Check-out */}
          <div className="ds-navigation__exp-field">
            <span className="ds-navigation__exp-label">{checkOutLabel}</span>
            <span className="ds-navigation__exp-sublabel">{checkOutSublabel}</span>
          </div>
          <div className="ds-navigation__exp-separator" />

          {/* Who */}
          <div className="ds-navigation__exp-field ds-navigation__exp-field--wide">
            <span className="ds-navigation__exp-label">{whoLabel}</span>
            <span className="ds-navigation__exp-sublabel">{whoSublabel}</span>
          </div>

          {/* Search button */}
          <div className="ds-navigation__search-btn ds-navigation__search-btn--large" role="img" aria-label="Search">
            <SearchIconLarge />
          </div>
        </nav>
      );
    }

    if (isStays) {
      return (
        <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
          {searchFields}
          {searchBtn}
        </nav>
      );
    }

    return (
      <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
        {/* Logo */}
        <div className="ds-navigation__logo">
          {logoSrc ? (
            <img src={logoSrc} alt="Airbnb" className="ds-navigation__logo-img" />
          ) : (
            <div className="ds-navigation__logo-placeholder">Airbnb</div>
          )}
        </div>

        {/* Search bar */}
        <div className="ds-navigation__search">
          {searchFields}
          {searchBtn}
        </div>

        {/* Right section */}
        <div className="ds-navigation__right">
          <span className="ds-navigation__host-label">{hostLabel}</span>

          {/* Globe icon */}
          <div className="ds-navigation__globe">
            <svg width="16" height="16" viewBox="0 0 17.5 17.5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="8.75" cy="8.75" r="8" strokeWidth="1.5" stroke="var(--color-text)" />
              <ellipse cx="3.75" cy="8.75" rx="3" ry="8" strokeWidth="1.5" stroke="var(--color-text)" transform="translate(5 0)" />
              <line x1="0" y1="8.75" x2="17.5" y2="8.75" strokeWidth="1.5" stroke="var(--color-text)" />
            </svg>
          </div>

          {/* Profile menu button */}
          <div className="ds-navigation__profile-btn">
            <svg className="ds-navigation__hamburger" width="14" height="10" viewBox="0 0 14 9.5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line y1="0.75" x2="14" y2="0.75" strokeWidth="1.5" stroke="var(--color-text)" />
              <line y1="4.75" x2="14" y2="4.75" strokeWidth="1.5" stroke="var(--color-text)" />
              <line y1="8.75" x2="14" y2="8.75" strokeWidth="1.5" stroke="var(--color-text)" />
            </svg>
            <div className="ds-navigation__profile-icon">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 1.6481e-10C16.9698 -9.23343e-06 18.9204 0.38797 20.7402 1.14179C22.5601 1.8956 24.2137 3.00049 25.6066 4.39337C26.9995 5.78624 28.1044 7.43983 28.8582 9.25972C29.612 11.0796 30 13.0301 30 15C30 23.2843 23.2843 30 15 30C6.71576 30 0 23.2843 0 15C0 6.71576 6.71576 1.6481e-10 15 1.6481e-10ZM16.5 16.5H13.5C9.78645 16.5 6.59827 18.7491 5.22316 21.9596C7.39891 25.0106 10.9671 27 15 27C19.0328 27 22.601 25.0106 24.7769 21.9594C23.4018 18.7491 20.2136 16.5 16.5 16.5ZM15 4.5C12.5147 4.5 10.5 6.51474 10.5 9C10.5 11.4853 12.5147 13.5 15 13.5C17.4852 13.5 19.5 11.4853 19.5 9C19.5 6.51474 17.4853 4.5 15 4.5Z" fillRule="evenodd" clipRule="evenodd" fill="var(--color-text-secondary)" />
              </svg>
            </div>
          </div>
        </div>
      </nav>
    );
  },
);
