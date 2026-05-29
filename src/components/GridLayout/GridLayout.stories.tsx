import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { GridLayout } from './GridLayout';
import type { GridLayoutProps } from './GridLayout';

const meta: Meta<typeof GridLayout> = {
  title: 'Components/GridLayout',
  component: GridLayout,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof GridLayout>;

export const Default: Story = {
  args: { children: 'GridLayout content' },
};

export const Variants: Story = {
  args: { children: 'GridLayout variant', className: '' },
};
