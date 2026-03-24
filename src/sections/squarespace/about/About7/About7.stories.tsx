import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout7 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About7",
  component: SectionAbout7,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout7>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
