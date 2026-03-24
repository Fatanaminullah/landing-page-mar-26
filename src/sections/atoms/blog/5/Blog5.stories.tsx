import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsBlog5 } from "./Blog5"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Blog/5",
  component: AtomsBlog5,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBlog5>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
