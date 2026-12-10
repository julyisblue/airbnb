import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Navigation } from "./Navigation";
import airbnbLogo from "../../../my-assets/icons/Airbnb-Logo.svg";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Navigation bar. Main: full-width bar with logo, search, and profile. Stays: compact pill search bar. Expanded Stays: wide search bar with labeled fields.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["main", "stays", "expanded-stays"],
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    variant: "main",
    logoSrc: airbnbLogo,
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2831&m=dev",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
  },
};

export const Stays: Story = {
  args: {
    variant: "stays",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2832&m=dev",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
  },
};

export const ExpandedStays: Story = {
  args: {
    variant: "expanded-stays",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2833&m=dev",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
  },
};
