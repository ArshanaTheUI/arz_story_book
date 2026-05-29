import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Container } from './Container';
import type { ContainerProps } from './Container';

const meta: Meta<typeof Container> = {
  title: 'Components/Container',
  component: Container,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Container>;

export const Default: Story = {
  args: { children: 'Container content' },
};

export const Variants: Story = {
  args: { children: 'Container variant', className: '' },
};
