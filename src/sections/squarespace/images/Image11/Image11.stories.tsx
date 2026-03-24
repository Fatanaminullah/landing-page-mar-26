import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage11 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image11",
  component: SectionImage11,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage11>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
