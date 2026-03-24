import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionAbout4 } from ".."

const meta = {
  title: "Sections/Squarespace/About/About4",
  component: SectionAbout4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionAbout4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
