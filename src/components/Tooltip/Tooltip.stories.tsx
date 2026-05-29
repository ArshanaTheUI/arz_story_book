import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from './Tooltip';
import type { TooltipProps } from './Tooltip';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: { children: 'Tooltip content' },
};

export const Variants: Story = {
  args: { children: 'Tooltip variant', className: '' },
};
