import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsBlog7 } from "./Blog7"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Blog/7",
  component: AtomsBlog7,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBlog7>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
