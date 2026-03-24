import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact9 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact9",
  component: SectionContact9,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact9>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
