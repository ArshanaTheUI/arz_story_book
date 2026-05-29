import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from './Toast';
import type { ToastProps } from './Toast';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Toast>;

export const Default: Story = {
  args: { children: 'Toast content' },
};

export const Variants: Story = {
  args: { children: 'Toast variant', className: '' },
};
