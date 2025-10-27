import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "./Button";
import { Box, type BoxProps } from "@chakra-ui/react";

const VARIANTS = ["primary", "outline", "danger", "info"] as const;
const SIZES = ["xs", "sm", "md", "lg"] as const;
const ROUNDED = ["none", "sm", "md", "lg", "xl", "full"] as const;

const containerStyle: BoxProps["style"] = {
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
};

function dummyClick() {
  alert("Clicked Me");
}

const meta: Meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "outline", "danger"],
    },
    size: {
      control: { type: "select" },
      options: ["xs", "sm", "md", "lg"],
    },
    rounded: {
      control: { type: "select" },
      options: ["none", "sm", "md", "lg", "xl", "full"],
    },
  },
  args: {
    variant: "primary",
    size: "md",
    title: "Button",
    rounded: "xl",
    onClick: dummyClick,
  },
} satisfies Meta<typeof Button>;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: (args) => (
    <Box style={containerStyle}>
      {VARIANTS.map((variant) => (
        <Button
          rounded="xl"
          key={variant}
          textTransform="capitalize"
          {...args}
          variant={variant}
          title={variant}
        >
          {variant}
        </Button>
      ))}
    </Box>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Box style={containerStyle}>
      {SIZES.map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </Box>
  ),
};

export const Roundness: Story = {
  render: (args) => (
    <Box style={containerStyle}>
      {ROUNDED.map((rounded) => (
        <Button key={rounded} {...args} rounded={rounded}>
          {rounded}
        </Button>
      ))}
    </Box>
  ),
};

export default meta;
