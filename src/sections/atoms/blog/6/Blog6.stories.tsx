import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsBlog6 } from "./Blog6"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Blog/6",
  component: AtomsBlog6,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBlog6>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
