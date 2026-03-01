import "../src/app/globals.css";
import { ThemeProvider } from "../src/design-system";

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <ThemeProvider>
        <div className="ds-app-shell">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};

export default preview;

