import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails6 } from "./Thumbnails6"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Thumbnails/6",
  component: AtomsThumbnails6,
} satisfies Meta<typeof AtomsThumbnails6>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
