import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsTestimony3 } from "./Testimony3"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Testimony/3",
  component: AtomsTestimony3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsTestimony3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
