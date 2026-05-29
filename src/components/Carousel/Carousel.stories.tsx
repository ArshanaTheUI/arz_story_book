import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { Carousel } from './Carousel';
import type { CarouselProps } from './Carousel';

const meta: Meta<typeof Carousel> = {
  title: 'Components/Carousel',
  component: Carousel,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof Carousel>;

export const Default: Story = {
  args: { children: 'Carousel content' },
};

export const Variants: Story = {
  args: { children: 'Carousel variant', className: '' },
};
