import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from './Tabs';
import type { TabsProps } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  args: { children: 'Tabs content' },
};

export const Variants: Story = {
  args: { children: 'Tabs variant', className: '' },
};
