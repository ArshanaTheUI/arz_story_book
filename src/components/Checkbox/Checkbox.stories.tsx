import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from './Checkbox';
import type { CheckboxProps } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: { children: 'Checkbox content' },
};

export const Variants: Story = {
  args: { children: 'Checkbox variant', className: '' },
};
