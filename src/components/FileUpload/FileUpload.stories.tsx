import React from 'react';
import type { Meta, StoryObj } from "@storybook/react";
import { FileUpload } from './FileUpload';
import type { FileUploadProps } from './FileUpload';

const meta: Meta<typeof FileUpload> = {
  title: 'Components/FileUpload',
  component: FileUpload,
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
  args: { children: 'FileUpload content' },
};

export const Variants: Story = {
  args: { children: 'FileUpload variant', className: '' },
};
