import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { ToggleSwitch } from './ToggleSwitch';
import type { ToggleSwitchProps } from './ToggleSwitch';

const meta: Meta<typeof ToggleSwitch> = {
  title: 'Components/ToggleSwitch',
  component: ToggleSwitch,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof ToggleSwitch>;

export const Default: Story = {
  args: { children: 'ToggleSwitch content' },
};

export const Variants: Story = {
  args: { children: 'ToggleSwitch variant', className: '' },
};
