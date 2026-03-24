import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsNewsletter2 } from "./Newsletter2"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Newsletter/2",
  component: AtomsNewsletter2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsNewsletter2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
