import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./ReviewScale.css";

export interface ReviewScaleItem {
  label: string;
  score: number;
}

export interface ReviewScaleProps extends HTMLAttributes<HTMLDivElement> {
  /** Rating items. Each has a label and score (0–5). */
  items?: ReviewScaleItem[];
}

const defaultItems: ReviewScaleItem[] = [
  { label: "Cleanliness", score: 4.8 },
  { label: "Accuracy", score: 4.8 },
  { label: "Communication", score: 4.8 },
  { label: "Location", score: 4.8 },
  { label: "Check-in", score: 4.8 },
  { label: "Value", score: 4.8 },
];

const BAR_MAX_WIDTH = 104;

export const ReviewScale = forwardRef<HTMLDivElement, ReviewScaleProps>(
  function ReviewScale({ items = defaultItems, className, ...rest }, ref) {
    const classes = ["ds-review-scale", className].filter(Boolean).join(" ");

    return (
      <div ref={ref} className={classes} data-testid="ds-review-scale" {...rest}>
        {items.map((item) => {
          const fillWidth = Math.min(item.score / 5, 1) * BAR_MAX_WIDTH;
          return (
            <div key={item.label} className="ds-review-scale__row">
              <span className="ds-review-scale__label">{item.label}</span>
              <div className="ds-review-scale__bar-group">
                <div className="ds-review-scale__bar">
                  <div
                    className="ds-review-scale__bar-fill"
                    style={{ width: `${fillWidth}px` }}
                  />
                </div>
                <span className="ds-review-scale__score">{item.score.toFixed(1)}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  },
);
