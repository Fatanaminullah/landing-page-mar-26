import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage3 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image3",
  component: SectionImage3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
