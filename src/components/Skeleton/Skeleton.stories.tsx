import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from './Skeleton';
import type { SkeletonProps } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  args: { children: 'Skeleton content' },
};

export const Variants: Story = {
  args: { children: 'Skeleton variant', className: '' },
};
