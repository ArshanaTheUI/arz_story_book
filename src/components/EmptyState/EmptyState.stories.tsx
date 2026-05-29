import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState } from './EmptyState';
import type { EmptyStateProps } from './EmptyState';

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: { children: 'EmptyState content' },
};

export const Variants: Story = {
  args: { children: 'EmptyState variant', className: '' },
};
