import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionImage10 } from ".."

const meta = {
  title: "Sections/Squarespace/Image/Image10",
  component: SectionImage10,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionImage10>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
