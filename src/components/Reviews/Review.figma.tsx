import figma from "@figma/code-connect";
import { Review } from "./Review";

figma.connect(
  Review,
  "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2899",
  {
    props: {
      name: figma.string("name"),
      date: figma.string("date"),
      text: figma.string("text"),
      avatarSrc: figma.string("avatarSrc"),
    },
    example: ({ name, date, text, avatarSrc }) => (
      <Review name={name} date={date} text={text} avatarSrc={avatarSrc} />
    ),
  },
);
