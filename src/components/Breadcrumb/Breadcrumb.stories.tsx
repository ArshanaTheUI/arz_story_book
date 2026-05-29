import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumb } from './Breadcrumb';
import type { BreadcrumbProps } from './Breadcrumb';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {
  args: { children: 'Breadcrumb content' },
};

export const Variants: Story = {
  args: { children: 'Breadcrumb variant', className: '' },
};
