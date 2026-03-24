import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout10 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About10",
  component: SectionAbout10,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout10>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
