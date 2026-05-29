import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from './DataTable';
import type { DataTableProps } from './DataTable';

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof DataTable>;

export const Default: Story = {
  args: { children: 'DataTable content' },
};

export const Variants: Story = {
  args: { children: 'DataTable variant', className: '' },
};
