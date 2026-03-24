import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage7 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image7",
  component: SectionImage7,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage7>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
