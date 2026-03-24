import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsTestimony4 } from "./Testimony4"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Testimony/4",
  component: AtomsTestimony4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsTestimony4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
