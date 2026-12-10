import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(
  Card,
  "https://www.figma.com/design/bmLerbo2pPxtdk6faNS0MK/testing-Airbnb-UI-Kit--Community---Copy-?node-id=238-2550",
  {
    props: {
      variant: figma.enum("variant", {
        default: "default",
        discount: "discount",
        reservation: "reservation",
        sleep: "sleep",
      }),
      image: figma.string("image"),
      location: figma.string("location"),
      title: figma.string("title"),
      area: figma.string("area"),
      subtitle: figma.string("subtitle"),
      bedInfo: figma.string("bedInfo"),
      dates: figma.string("dates"),
      price: figma.string("price"),
      priceUnit: figma.string("priceUnit"),
      originalPrice: figma.string("originalPrice"),
      totalPrice: figma.string("totalPrice"),
      rating: figma.string("rating"),
      reviews: figma.string("reviews"),
      checkIn: figma.string("checkIn"),
      checkOut: figma.string("checkOut"),
      guests: figma.string("guests"),
      totalLabel: figma.string("totalLabel"),
      totalAmount: figma.string("totalAmount"),
    },
    example: (props) => (
      <Card
        {...props}
        rating={props.rating ? Number(props.rating) : undefined}
        reviews={props.reviews ? Number(props.reviews) : undefined}
      />
    ),
  },
);
