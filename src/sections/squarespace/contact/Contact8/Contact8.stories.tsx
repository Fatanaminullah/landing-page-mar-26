import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact8 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact8",
  component: SectionContact8,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact8>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
