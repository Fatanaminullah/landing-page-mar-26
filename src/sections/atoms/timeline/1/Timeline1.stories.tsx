import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsTimeline1 } from "./Timeline1"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Timeline/1",
  component: AtomsTimeline1,
} satisfies Meta<typeof AtomsTimeline1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
