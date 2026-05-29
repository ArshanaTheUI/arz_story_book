import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { RadioButton } from './RadioButton';
import type { RadioButtonProps } from './RadioButton';

const meta: Meta<typeof RadioButton> = {
  title: 'Components/RadioButton',
  component: RadioButton,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof RadioButton>;

export const Default: Story = {
  args: { children: 'RadioButton content' },
};

export const Variants: Story = {
  args: { children: 'RadioButton variant', className: '' },
};
