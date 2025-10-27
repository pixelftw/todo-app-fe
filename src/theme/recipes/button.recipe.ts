import { defineRecipe } from "@chakra-ui/react";
import { buttonRecipe as chakraButtonRecipe } from "@chakra-ui/react/theme";

export const buttonRecipe = defineRecipe({
  base: {
    cursor: "pointer",
  },
  defaultVariants: {
    size: "md",
  },
  variants: {
    variant: {
      primary: { bg: "primary", color: "white" },
      outline: {
        borderWidth: "1px",
        borderColor: "primary",
        color: "primary",
      },
      danger: {
        bg: "red.600",
        color: "white",
      },
      info: {
        bg: "blue.600",
        color: "white",
      },
    },
    size: {
      ...chakraButtonRecipe.variants?.size,
    },
  },
});
