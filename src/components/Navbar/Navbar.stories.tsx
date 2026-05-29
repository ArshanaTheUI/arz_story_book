import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Navbar } from './Navbar';
import type { NavbarProps } from './Navbar';

const meta: Meta<typeof Navbar> = {
  title: 'Components/Navbar',
  component: Navbar,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Navbar>;

export const Default: Story = {
  args: { children: 'Navbar content' },
};

export const Variants: Story = {
  args: { children: 'Navbar variant', className: '' },
};
