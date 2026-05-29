import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { FlexLayout } from './FlexLayout';
import type { FlexLayoutProps } from './FlexLayout';

const meta: Meta<typeof FlexLayout> = {
  title: 'Components/FlexLayout',
  component: FlexLayout,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof FlexLayout>;

export const Default: Story = {
  args: { children: 'FlexLayout content' },
};

export const Variants: Story = {
  args: { children: 'FlexLayout variant', className: '' },
};
