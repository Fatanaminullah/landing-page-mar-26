import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact7 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact7",
  component: SectionContact7,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact7>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
