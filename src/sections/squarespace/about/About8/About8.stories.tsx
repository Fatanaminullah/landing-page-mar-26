import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout8 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About8",
  component: SectionAbout8,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout8>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
