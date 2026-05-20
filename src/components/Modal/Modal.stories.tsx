import type { Meta, StoryObj } from "@storybook/react";
import { Modal } from "./Modal";
import { useState } from "react";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal,
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button onClick={() => setOpen(true)}>
          Open Modal
        </button>

        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Example Modal"
        >
          <p>This is modal content.</p>
        </Modal>
      </>
    );
  },
};