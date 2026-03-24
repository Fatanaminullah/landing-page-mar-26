import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsContact1 } from "./Contact1"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Contact/1",
  component: AtomsContact1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsContact1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
