import { Button } from "../components/Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Action",
  },
};

export default meta;

export const Primary = {};

export const Outline = {
  args: {
    variant: "outline",
    children: "Outline Action",
  },
};

export const Ghost = {
  args: {
    variant: "ghost",
    children: "Ghost Action",
  },
};

