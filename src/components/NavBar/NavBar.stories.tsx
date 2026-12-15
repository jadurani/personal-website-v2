import { navLinks } from "@lib/nav-links";
import type { Meta, StoryObj } from "@storybook/nextjs";
import { NavBar } from "./NavBar";

const links = navLinks({ hasWriting: true });

const meta = {
  title: "Nav/NavBar",
  component: NavBar,
  args: { links },
  argTypes: {
    activeRoute: {
      options: links.map((l) => l.path),
      control: { type: "radio" },
    },
  },
} satisfies Meta<typeof NavBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    activeRoute: "/",
  },
};
