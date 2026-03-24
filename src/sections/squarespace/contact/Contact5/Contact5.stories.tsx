import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact5 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact5",
  component: SectionContact5,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact5>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
