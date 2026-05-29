import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Pagination } from './Pagination';
import type { PaginationProps } from './Pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  args: { children: 'Pagination content' },
};

export const Variants: Story = {
  args: { children: 'Pagination variant', className: '' },
};
