import type { Config } from "tailwindcss";

const withMT = require("@material-tailwind/react/utils/withMT");

const config: Config = withMT({
  theme: {
    extend: {
      colors: {
        
      },
    },
  },
});

export default config;
