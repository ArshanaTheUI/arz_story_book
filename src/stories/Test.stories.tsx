import type { Meta, StoryObj } from "@storybook/react";

const TestComponent = () => {
  return <div>Hello Storybook Working</div>;
};

const meta: Meta<typeof TestComponent> = {
  title: "Test",
  component: TestComponent,
};

export default meta;

type Story = StoryObj<typeof TestComponent>;

export const Default: Story = {};