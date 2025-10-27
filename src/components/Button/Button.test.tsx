import "@testing-library/jest-dom/vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Button from "./Button";
import theme from "../../theme";
import { ChakraProvider } from "@chakra-ui/react";
import type { ReactNode } from "react";

const renderWithChakra = (ui: ReactNode) => {
  return render(<ChakraProvider value={theme}>{ui}</ChakraProvider>);
};

describe("Button Component", () => {
  it("renders with text", () => {
    renderWithChakra(<Button>Click Me</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("handles click event", () => {
    const onClick = vi.fn();
    renderWithChakra(<Button onClick={onClick}>Press</Button>);
    fireEvent.click(screen.getByText("Press"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
