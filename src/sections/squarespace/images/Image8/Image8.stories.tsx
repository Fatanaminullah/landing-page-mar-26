import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage8 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image8",
  component: SectionImage8,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage8>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
