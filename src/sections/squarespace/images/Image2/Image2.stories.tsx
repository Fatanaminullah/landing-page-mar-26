import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage2 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image2",
  component: SectionImage2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
