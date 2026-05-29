import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Sidebar } from './Sidebar';
import type { SidebarProps } from './Sidebar';

const meta: Meta<typeof Sidebar> = {
  title: 'Components/Sidebar',
  component: Sidebar,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  args: { children: 'Sidebar content' },
};

export const Variants: Story = {
  args: { children: 'Sidebar variant', className: '' },
};
