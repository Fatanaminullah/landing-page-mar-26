import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact4 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact4",
  component: SectionContact4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
