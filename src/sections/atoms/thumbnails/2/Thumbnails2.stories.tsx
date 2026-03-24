import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails2 } from "./Thumbnails2"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Thumbnails/2",
  component: AtomsThumbnails2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsThumbnails2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
