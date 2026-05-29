import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { SelectDropdown } from './SelectDropdown';
import type { SelectDropdownProps } from './SelectDropdown';

const meta: Meta<typeof SelectDropdown> = {
  title: 'Components/SelectDropdown',
  component: SelectDropdown,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof SelectDropdown>;

export const Default: Story = {
  args: { children: 'SelectDropdown content' },
};

export const Variants: Story = {
  args: { children: 'SelectDropdown variant', className: '' },
};
