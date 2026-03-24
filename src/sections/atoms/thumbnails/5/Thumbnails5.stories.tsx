import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails5 } from "./Thumbnails5"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Thumbnails/5",
  component: AtomsThumbnails5,
} satisfies Meta<typeof AtomsThumbnails5>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
