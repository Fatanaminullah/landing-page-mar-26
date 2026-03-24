import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout2 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About2",
  component: SectionAbout2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
