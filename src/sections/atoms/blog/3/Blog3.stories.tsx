import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsBlog3 } from "./Blog3"

const meta = {
  title: "Sections/Atoms/Blog/3",
  component: AtomsBlog3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBlog3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
