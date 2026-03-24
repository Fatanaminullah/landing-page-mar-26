import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails10 } from "./Thumbnails10"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Thumbnails/10",
  component: AtomsThumbnails10,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsThumbnails10>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
