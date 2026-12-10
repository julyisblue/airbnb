import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Review.css";

export interface ReviewProps extends HTMLAttributes<HTMLDivElement> {
  /** Reviewer name */
  name?: string;
  /** Review date */
  date?: string;
  /** Review body text */
  text?: string;
  /** Avatar image URL (gray circle placeholder if empty) */
  avatarSrc?: string;
}

export const Review = forwardRef<HTMLDivElement, ReviewProps>(function Review(
  {
    name = "Hanna",
    date = "January 2023",
    text = "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
    avatarSrc,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-review", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-review" {...rest}>
      <div className="ds-review__header">
        <div className="ds-review__avatar">
          {avatarSrc ? (
            <img src={avatarSrc} alt={name} className="ds-review__avatar-img" />
          ) : (
            <div className="ds-review__avatar-placeholder" />
          )}
        </div>
        <div className="ds-review__meta">
          <span className="ds-review__name">{name}</span>
          <span className="ds-review__date">{date}</span>
        </div>
      </div>
      <p className="ds-review__text">{text}</p>
    </div>
  );
});
