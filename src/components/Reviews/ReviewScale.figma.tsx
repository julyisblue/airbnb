import figma from "@figma/code-connect";
import { ReviewScale } from "./ReviewScale";

figma.connect(
  ReviewScale,
  "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2900",
  {
    props: {},
    example: () => <ReviewScale />,
  },
);
