import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage4 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image4",
  component: SectionImage4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
