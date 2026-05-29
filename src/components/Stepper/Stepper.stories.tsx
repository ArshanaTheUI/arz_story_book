import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Stepper } from './Stepper';
import type { StepperProps } from './Stepper';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Stepper>;

export const Default: Story = {
  args: { children: 'Stepper content' },
};

export const Variants: Story = {
  args: { children: 'Stepper variant', className: '' },
};
