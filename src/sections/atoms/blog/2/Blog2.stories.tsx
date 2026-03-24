import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsBlog2 } from "./Blog2"

const meta = {
  title: "Sections/Atoms/Blog/2",
  component: AtomsBlog2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBlog2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
