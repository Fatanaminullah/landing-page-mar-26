import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage12 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image12",
  component: SectionImage12,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage12>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
