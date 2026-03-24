import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsBanners4 } from "./Banners4"

const meta = {
  title: "Sections/Atoms/Banners/4",
  component: AtomsBanners4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBanners4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
