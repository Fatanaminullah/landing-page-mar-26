import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsTestimony1 } from "./Testimony1"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Testimony/1",
  component: AtomsTestimony1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsTestimony1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
