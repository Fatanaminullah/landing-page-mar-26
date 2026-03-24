import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsNewsletter3 } from "./Newsletter3"

const meta = {
  title: "Sections/Atoms/Newsletter/3",
  component: AtomsNewsletter3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsNewsletter3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
