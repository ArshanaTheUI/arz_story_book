import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from './Spinner';
import type { SpinnerProps } from './Spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: { children: 'Spinner content' },
};

export const Variants: Story = {
  args: { children: 'Spinner variant', className: '' },
};
