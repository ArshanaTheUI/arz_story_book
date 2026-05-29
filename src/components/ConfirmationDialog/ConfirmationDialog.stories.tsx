import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { ConfirmationDialog } from './ConfirmationDialog';
import type { ConfirmationDialogProps } from './ConfirmationDialog';

const meta: Meta<typeof ConfirmationDialog> = {
  title: 'Components/ConfirmationDialog',
  component: ConfirmationDialog,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof ConfirmationDialog>;

export const Default: Story = {
  args: { children: 'ConfirmationDialog content' },
};

export const Variants: Story = {
  args: { children: 'ConfirmationDialog variant', className: '' },
};
