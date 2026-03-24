import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails9 } from "./Thumbnails9"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Thumbnails/9",
  component: AtomsThumbnails9,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsThumbnails9>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
