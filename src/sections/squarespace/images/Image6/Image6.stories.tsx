import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage6 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image6",
  component: SectionImage6,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage6>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
