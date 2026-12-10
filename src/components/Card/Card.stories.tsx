import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A card displays stay listing information. Default: stay card. Discount: Superhost badge, strikethrough pricing. Reservation: booking summary with date picker, fee breakdown, and total.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "discount", "reservation", "sleep"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "default",
    location: "Groveland, California",
    area: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    priceUnit: "night",
    rating: 4.91,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const Discount: Story = {
  args: {
    variant: "discount",
    title: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected to Kitchen-Living Room",
    bedInfo: "1 queen bed",
    dates: "Oct 23 - 28",
    originalPrice: "$289",
    price: "$289",
    priceUnit: "night",
    totalPrice: "$120 total",
    rating: 4.91,
    reviews: 484,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const Sleep: Story = {
  args: {
    variant: "sleep",
    title: "Bedroom 2",
    bedInfo: "2 single beds",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const Reservation: Story = {
  args: {
    variant: "reservation",
    originalPrice: "$500",
    price: "$440",
    priceUnit: "night",
    rating: 4.99,
    reviews: 337,
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    totalLabel: "Total before taxes",
    totalAmount: "$2,400",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};
