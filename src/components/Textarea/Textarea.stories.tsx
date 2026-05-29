import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from './Textarea';
import type { TextareaProps } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: { children: 'Textarea content' },
};

export const Variants: Story = {
  args: { children: 'Textarea variant', className: '' },
};
