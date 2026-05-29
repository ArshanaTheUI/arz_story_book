import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from './Divider';
import type { DividerProps } from './Divider';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Divider>;

export const Default: Story = {
  args: { children: 'Divider content' },
};

export const Variants: Story = {
  args: { children: 'Divider variant', className: '' },
};
