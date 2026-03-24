import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionContact3 } from ".."

const meta = {
  title: "Sections/Squarespace/Contact/Contact3",
  component: SectionContact3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionContact3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
