import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from './Badge';
import type { BadgeProps } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { children: 'Badge content' },
};

export const Variants: Story = {
  args: { children: 'Badge variant', className: '' },
};
