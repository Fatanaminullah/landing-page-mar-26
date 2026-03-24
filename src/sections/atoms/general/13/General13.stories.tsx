import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral13 } from "./General13"

const meta = {
  title: "Sections/Atoms/General/13",
  component: AtomsGeneral13,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral13>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
