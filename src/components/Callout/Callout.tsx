import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Callout.css";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** Heading text. E.g. "Your reservation" */
  heading?: string;
  /** Thumbnail image URL (gray placeholder if empty) */
  image?: string;
  /** Status label. E.g. "CANCELED" */
  status?: string;
  /** Title text. E.g. "tiny house, tiny farm" */
  title?: string;
  /** Reservation code. E.g. "XMPQKAPZ6D" */
  code?: string;
}

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { heading, image, status, title, code, className, ...rest },
  ref,
) {
  const classes = ["ds-callout", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      <div className="ds-callout__inner">
        {heading && <p className="ds-callout__heading">{heading}</p>}

        <div className="ds-callout__content-row">
          <div className="ds-callout__thumbnail">
            {image ? (
              <img src={image} alt="" className="ds-callout__thumbnail-img" />
            ) : (
              <div className="ds-callout__thumbnail-placeholder" />
            )}
          </div>

          <div className="ds-callout__text-stack">
            {status && <p className="ds-callout__status">{status}</p>}
            <div className="ds-callout__info-group">
              {title && <p className="ds-callout__title">{title}</p>}
              {code && (
                <p className="ds-callout__code">
                  Reservation code: {code}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
