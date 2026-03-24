import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails1 } from "./Thumbnails1"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Thumbnails/1",
  component: AtomsThumbnails1,
} satisfies Meta<typeof AtomsThumbnails1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
