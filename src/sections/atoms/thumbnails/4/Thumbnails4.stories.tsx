import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails4 } from "./Thumbnails4"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Thumbnails/4",
  component: AtomsThumbnails4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsThumbnails4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
