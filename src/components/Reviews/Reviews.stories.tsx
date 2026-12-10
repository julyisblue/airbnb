import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Review } from "./Review";
import { ReviewScale } from "./ReviewScale";

const meta = {
  title: "Components/Reviews",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta;

export default meta;

export const ReviewDefault: StoryObj<typeof Review> = {
  render: () => (
    <Review
      name="Hanna"
      date="January 2023"
      text="We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."
    />
  ),
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2899&m=dev",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-review")).toBeInTheDocument();
  },
};

export const ReviewWithAvatar: StoryObj<typeof Review> = {
  render: () => (
    <Review
      name="Sarah"
      date="March 2024"
      text="Amazing place with stunning views. The host was incredibly responsive and helpful."
      avatarSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23F6475F'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='16'%3ES%3C/text%3E%3C/svg%3E"
    />
  ),
};

export const ReviewScaleDefault: StoryObj<typeof ReviewScale> = {
  render: () => <ReviewScale />,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2900&m=dev",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-review-scale")).toBeInTheDocument();
  },
};

export const ReviewScaleCustom: StoryObj<typeof ReviewScale> = {
  render: () => (
    <ReviewScale
      items={[
        { label: "Cleanliness", score: 5.0 },
        { label: "Accuracy", score: 4.2 },
        { label: "Communication", score: 3.8 },
        { label: "Location", score: 4.9 },
        { label: "Check-in", score: 4.5 },
        { label: "Value", score: 3.0 },
      ]}
    />
  ),
};
