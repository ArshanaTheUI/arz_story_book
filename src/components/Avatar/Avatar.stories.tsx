import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: {
    children: 'Avatar content',
    className: "",
    style: {}
  },
};

export const Variants: Story = {
  args: { children: 'Avatar variant', className: '' },
};
