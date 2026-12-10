import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Card.css";

export type CardVariant = "default" | "discount" | "reservation" | "sleep";

export interface FeeItem {
  label: string;
  amount: string;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Card layout variant */
  variant?: CardVariant;
  /** Image URL (gray placeholder if empty) */
  image?: string;
  /** Location text for default variant (bold) */
  location?: string;
  /** Title text for discount variant (bold) */
  title?: string;
  /** Area/subtitle text (gray). Truncated in discount variant. */
  area?: string;
  /** Alias for area in discount variant */
  subtitle?: string;
  /** Bed info text (discount variant). E.g. "1 queen bed" */
  bedInfo?: string;
  /** Date range text (gray) */
  dates?: string;
  /** Price display (e.g. "$289") */
  price?: string;
  /** Price unit (e.g. "night") */
  priceUnit?: string;
  /** Original price with strikethrough */
  originalPrice?: string;
  /** Total price text (discount variant). E.g. "$120 total" */
  totalPrice?: string;
  /** Star rating (e.g. 4.91) */
  rating?: number;
  /** Number of reviews */
  reviews?: number;
  /** Check-in date (reservation variant). E.g. "2/6/2023" */
  checkIn?: string;
  /** Check-out date (reservation variant). E.g. "2/11/2023" */
  checkOut?: string;
  /** Guest info (reservation variant). E.g. "1 guest" */
  guests?: string;
  /** Fee breakdown rows (reservation variant) */
  fees?: FeeItem[];
  /** Total row label (reservation variant) */
  totalLabel?: string;
  /** Total row amount (reservation variant). E.g. "$2,400" */
  totalAmount?: string;
  /** Optional callback for Reserve button (reservation variant) */
  onReserve?: () => void;
}

const HeartIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
      fill="rgb(34 34 34 / 0.3)"
      stroke="var(--color-shade-01)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const StarIcon = () => (
  <svg
    width="14"
    height="13"
    viewBox="0 0 13.9913 13.3556"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="ds-card__star"
  >
    <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" />
  </svg>
);

const CarouselDots = () => (
  <svg
    width="49"
    height="6"
    viewBox="0 0 49 6"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="ds-card__dots"
  >
    <circle cx="3" cy="3" r="3" fill="white" />
    <circle cx="14" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="25" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="36" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="47" cy="3" r="2" fill="#DDDDDD" />
  </svg>
);

const defaultFees: FeeItem[] = [
  { label: "500 x 5 nights", amount: "$2,500" },
  { label: "Long stay discount", amount: "-$300" },
  { label: "Cleaning fee", amount: "$200" },
  { label: "Service fee", amount: "$0" },
];

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = "default",
    image,
    location,
    title,
    area,
    subtitle,
    bedInfo,
    dates,
    price,
    priceUnit = "night",
    originalPrice,
    totalPrice,
    rating,
    reviews,
    checkIn,
    checkOut,
    guests,
    fees,
    totalLabel = "Total before taxes",
    totalAmount,
    onReserve,
    className,
    ...rest
  },
  ref,
) {
  const isDiscount = variant === "discount";
  const isReservation = variant === "reservation";
  const isSleep = variant === "sleep";
  const classes = [
    "ds-card",
    isDiscount && "ds-card--discount",
    isReservation && "ds-card--reservation",
    isSleep && "ds-card--sleep",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const displayTitle = isDiscount ? title : location;
  const displaySubtitle = isDiscount ? subtitle : area;

  if (isSleep) {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image-wrapper">
          {image ? (
            <img
              src={image}
              alt={title || "Card image"}
              className="ds-card__image"
            />
          ) : (
            <div className="ds-card__image-placeholder" />
          )}
        </div>
        <div className="ds-card__sleep-content">
          {title && <p className="ds-card__sleep-title">{title}</p>}
          {bedInfo && <p className="ds-card__sleep-beds">{bedInfo}</p>}
        </div>
      </div>
    );
  }

  if (isReservation) {
    const feeRows = fees ?? defaultFees;
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        {/* Header: pricing + rating */}
        <div className="ds-card__res-header">
          <div className="ds-card__res-price-group">
            {originalPrice && (
              <span className="ds-card__res-original-price">{originalPrice}</span>
            )}
            <div className="ds-card__res-discounted">
              {price && (
                <span className="ds-card__res-price">{price}</span>
              )}
              <span className="ds-card__res-night">{priceUnit}</span>
            </div>
          </div>
          {rating !== undefined && (
            <div className="ds-card__res-rating-row">
              <div className="ds-card__res-star-rating">
                <StarIcon />
                <span className="ds-card__res-rating-value">
                  {rating.toFixed(2)}
                </span>
              </div>
              <span className="ds-card__res-dot">·</span>
              {reviews !== undefined && (
                <span className="ds-card__res-reviews">
                  {reviews} reviews
                </span>
              )}
            </div>
          )}
        </div>

        {/* Date & Guest picker */}
        <div className="ds-card__res-picker">
          <div className="ds-card__res-picker-row">
            <div className="ds-card__res-picker-cell">
              <span className="ds-card__res-picker-label">CHECK-IN</span>
              <span className="ds-card__res-picker-value">{checkIn}</span>
            </div>
            <div className="ds-card__res-picker-divider-v" />
            <div className="ds-card__res-picker-cell">
              <span className="ds-card__res-picker-label">CHECKOUT</span>
              <span className="ds-card__res-picker-value">{checkOut}</span>
            </div>
          </div>
          <div className="ds-card__res-picker-divider-h" />
          <div className="ds-card__res-picker-row">
            <div className="ds-card__res-picker-cell">
              <span className="ds-card__res-picker-label">GUESTS</span>
              <span className="ds-card__res-picker-value">{guests}</span>
            </div>
          </div>
        </div>

        {/* Reserve button */}
        <button
          className="ds-card__res-reserve-btn"
          onClick={onReserve}
          disabled={!onReserve}
        >
          Reserve
        </button>

        {/* Note */}
        <p className="ds-card__res-note">You won't be charged yet</p>

        {/* Fee breakdown */}
        <div className="ds-card__res-fees">
          {feeRows.map((fee) => (
            <div key={fee.label} className="ds-card__res-fee-row">
              <span className="ds-card__res-fee-label">{fee.label}</span>
              <span
                className={
                  fee.amount.startsWith("-")
                    ? "ds-card__res-fee-amount ds-card__res-fee-amount--discount"
                    : "ds-card__res-fee-amount"
                }
              >
                {fee.amount}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="ds-card__res-divider" />

        {/* Total */}
        <div className="ds-card__res-total-row">
          <span className="ds-card__res-total-label">{totalLabel}</span>
          <span className="ds-card__res-total-amount">{totalAmount}</span>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {/* Image area */}
      <div className="ds-card__image-wrapper">
        {image ? (
          <img
            src={image}
            alt={displayTitle || "Card image"}
            className="ds-card__image"
          />
        ) : (
          <div className="ds-card__image-placeholder" />
        )}

        {/* Superhost badge (discount only) */}
        {isDiscount && (
          <div className="ds-card__badge">
            <span className="ds-card__badge-text">Superhost</span>
          </div>
        )}

        {/* Heart icon */}
        <div className="ds-card__heart-button">
          <HeartIcon />
        </div>

        {/* Carousel dots */}
        <div className="ds-card__dots-wrapper">
          <CarouselDots />
        </div>
      </div>

      {/* Content area */}
      <div className="ds-card__content">
        {/* Row 1: Title/Location + Rating */}
        <div className="ds-card__header-row">
          <div className="ds-card__info">
            {displayTitle && (
              <p className="ds-card__title">{displayTitle}</p>
            )}
            {displaySubtitle && (
              <p className={isDiscount ? "ds-card__subtitle" : "ds-card__area"}>
                {displaySubtitle}
              </p>
            )}
            {isDiscount && bedInfo && (
              <p className="ds-card__bed-info">{bedInfo}</p>
            )}
            {!isDiscount && dates && (
              <p className="ds-card__dates">{dates}</p>
            )}
          </div>
          {rating !== undefined && (
            <div className="ds-card__rating">
              <StarIcon />
              <span className="ds-card__rating-value">
                {rating.toFixed(2)}
              </span>
              {isDiscount && reviews !== undefined && (
                <span className="ds-card__reviews">({reviews})</span>
              )}
            </div>
          )}
        </div>

        {/* Dates row (discount only, after bed info) */}
        {isDiscount && dates && (
          <p className="ds-card__dates">{dates}</p>
        )}

        {/* Pricing */}
        {isDiscount ? (
          <div className="ds-card__pricing">
            {originalPrice && (
              <span className="ds-card__original-price">{originalPrice}</span>
            )}
            {price && (
              <span className="ds-card__price">
                <strong>{price}</strong>
                {priceUnit && <span> {priceUnit}</span>}
              </span>
            )}
            {totalPrice && (
              <>
                <span className="ds-card__separator">·</span>
                <span className="ds-card__total-price">{totalPrice}</span>
              </>
            )}
          </div>
        ) : (
          price && (
            <div className="ds-card__price-section">
              <span className="ds-card__price">
                <strong>{price}</strong>
                {priceUnit && <span> {priceUnit}</span>}
              </span>
            </div>
          )
        )}
      </div>
    </div>
  );
});
