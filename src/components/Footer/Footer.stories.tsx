import { navLinks } from "@lib/nav-links";
import type { Meta, StoryObj } from "@storybook/nextjs";
import Footer from "./Footer";

const meta = {
  title: "Nav/Footer",
  component: Footer,
  args: { links: navLinks({ hasWriting: true }) },
} satisfies Meta<typeof Footer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
