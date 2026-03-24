import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout5 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About5",
  component: SectionAbout5,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout5>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
