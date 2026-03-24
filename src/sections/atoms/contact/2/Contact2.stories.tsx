import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsContact2 } from "./Contact2"

const meta = {
  title: "Sections/Atoms/Contact/2",
  component: AtomsContact2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsContact2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
