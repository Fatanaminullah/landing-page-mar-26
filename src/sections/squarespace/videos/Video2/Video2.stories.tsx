import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionVideo2 } from ".."

const meta = {
  title: "Sections/Squarespace/Videos/Video2",
  component: SectionVideo2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionVideo2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
