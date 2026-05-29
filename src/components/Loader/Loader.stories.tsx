import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Loader } from './Loader';
import type { LoaderProps } from './Loader';

const meta: Meta<typeof Loader> = {
  title: 'Components/Loader',
  component: Loader,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Loader>;

export const Default: Story = {
  args: { children: 'Loader content' },
};

export const Variants: Story = {
  args: { children: 'Loader variant', className: '' },
};
