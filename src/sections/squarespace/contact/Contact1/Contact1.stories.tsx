import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact1 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact1",
  component: SectionContact1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
