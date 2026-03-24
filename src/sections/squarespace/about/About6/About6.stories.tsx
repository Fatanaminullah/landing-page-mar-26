import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout6 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About6",
  component: SectionAbout6,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout6>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
