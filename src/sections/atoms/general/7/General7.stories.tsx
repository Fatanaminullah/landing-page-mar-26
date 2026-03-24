import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral7 } from "./General7"

const meta = {
  title: "Sections/Atoms/General/7",
  component: AtomsGeneral7,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral7>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
