import figma from "@figma/code-connect";
import { Navigation } from "./Navigation";

figma.connect(
  Navigation,
  "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2831",
  {
    props: {
      logoSrc: figma.string("logoSrc"),
      searchLocation: figma.string("searchLocation"),
      searchDates: figma.string("searchDates"),
      searchGuests: figma.string("searchGuests"),
      hostLabel: figma.string("hostLabel"),
    },
    example: ({ logoSrc, searchLocation, searchDates, searchGuests, hostLabel }) => (
      <Navigation
        logoSrc={logoSrc}
        searchLocation={searchLocation}
        searchDates={searchDates}
        searchGuests={searchGuests}
        hostLabel={hostLabel}
      />
    ),
  },
);
