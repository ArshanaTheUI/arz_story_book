import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBar } from './ProgressBar';
import type { ProgressBarProps } from './ProgressBar';

const meta: Meta<typeof ProgressBar> = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {
  args: { children: 'ProgressBar content' },
};

export const Variants: Story = {
  args: { children: 'ProgressBar variant', className: '' },
};
