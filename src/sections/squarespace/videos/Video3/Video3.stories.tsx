import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionVideo3 } from ".."

const meta = {
  title: "Sections/Squarespace/Videos/Video3",
  component: SectionVideo3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionVideo3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
