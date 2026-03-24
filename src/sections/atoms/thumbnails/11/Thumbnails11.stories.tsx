import { Meta, StoryObj } from "@storybook/nextjs";
import { AtomsThumbnails11 } from "./Thumbnails11";
import { data } from "./data";

const meta = {
  title: "Sections/Atoms/Thumbnails/11",
  component: AtomsThumbnails11,
} satisfies Meta<typeof AtomsThumbnails11>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  }
}