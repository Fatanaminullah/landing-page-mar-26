import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsTestimony2 } from "./Testimony2"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Testimony/2",
  component: AtomsTestimony2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsTestimony2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
