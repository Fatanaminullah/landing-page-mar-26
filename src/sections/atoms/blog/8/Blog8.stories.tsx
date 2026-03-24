import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsBlog8 } from "./Blog8"

const meta = {
  title: "Sections/Atoms/Blog/8",
  component: AtomsBlog8,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBlog8>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
