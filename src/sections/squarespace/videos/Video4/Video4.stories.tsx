import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionVideo4 } from ".."

const meta = {
  title: "Sections/Squarespace/Videos/Video4",
  component: SectionVideo4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionVideo4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
