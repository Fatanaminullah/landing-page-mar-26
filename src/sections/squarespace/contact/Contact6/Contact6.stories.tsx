import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact6 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact6",
  component: SectionContact6,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact6>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
