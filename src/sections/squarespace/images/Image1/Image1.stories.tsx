import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage1 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image1",
  component: SectionImage1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
