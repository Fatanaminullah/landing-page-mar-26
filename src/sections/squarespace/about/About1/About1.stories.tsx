import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout1 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About1",
  component: SectionAbout1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
