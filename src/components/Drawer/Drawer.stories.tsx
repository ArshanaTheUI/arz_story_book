import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Drawer } from './Drawer';
import type { DrawerProps } from './Drawer';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Drawer>;

export const Default: Story = {
  args: { children: 'Drawer content' },
};

export const Variants: Story = {
  args: { children: 'Drawer variant', className: '' },
};
