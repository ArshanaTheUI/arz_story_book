import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import type { CardProps } from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  argTypes: {
    children: { control: "text" },
    className: { control: "text" },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    children: "Card content",
  },
};

export const Variants: Story = {
  args: {
    children: "Card variant",
    className: "",
  },
};