import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsBlog1 } from "./Blog1"

const meta = {
  title: "Sections/Atoms/Blog/1",
  component: AtomsBlog1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBlog1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
