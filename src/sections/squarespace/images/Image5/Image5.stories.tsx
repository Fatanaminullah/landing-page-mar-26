import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage5 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image5",
  component: SectionImage5,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage5>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
