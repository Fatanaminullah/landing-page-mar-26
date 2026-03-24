import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionVideo1 } from ".."

const meta = {
  title: "Sections/Squarespace/Videos/Video1",
  component: SectionVideo1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionVideo1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
