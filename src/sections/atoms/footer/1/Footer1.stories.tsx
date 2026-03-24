import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsFooter1 } from "./Footer1"

const meta = {
  title: "Sections/Atoms/Footer/1",
  component: AtomsFooter1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsFooter1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
