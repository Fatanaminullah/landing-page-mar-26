import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact2 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact2",
  component: SectionContact2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
