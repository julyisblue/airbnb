import figma from "@figma/code-connect";
import { Callout } from "./Callout";

figma.connect(
  Callout,
  "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=238-3071",
  {
    props: {
      heading: figma.string("heading"),
      image: figma.string("image"),
      status: figma.string("status"),
      title: figma.string("title"),
      code: figma.string("code"),
    },
    example: ({ heading, image, status, title, code }) => (
      <Callout heading={heading} image={image} status={status} title={title} code={code} />
    ),
  },
);
