import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsThumbnails8 } from "./Thumbnails8"

const meta = {
  title: "Sections/Atoms/Thumbnails/8",
  component: AtomsThumbnails8,
} satisfies Meta<typeof AtomsThumbnails8>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
