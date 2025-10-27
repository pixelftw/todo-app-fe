import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";
import { buttonRecipe } from "./recipes/button.recipe";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        primary: { value: "#37353E" },
        secondary: { value: "#FAEAB1" },
      },
    },
    recipes: {
      button: buttonRecipe,
    },
  },
});

export default createSystem(defaultConfig, config);
