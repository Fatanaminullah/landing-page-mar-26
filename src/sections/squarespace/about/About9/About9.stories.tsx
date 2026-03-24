import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout9 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About9",
  component: SectionAbout9,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout9>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
