import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails3 } from "./Thumbnails3"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Thumbnails/3",
  component: AtomsThumbnails3,
} satisfies Meta<typeof AtomsThumbnails3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
