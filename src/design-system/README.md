# LMS Design System Package

Reusable, framework-free design system for Next.js LMS projects.

## Install (from published package)

```bash
npm install @your-scope/lms-design-system
```

## Use in Next.js

```jsx
import "@your-scope/lms-design-system/styles.css";
import { ThemeProvider, TemplateShell } from "@your-scope/lms-design-system";

export default function Page() {
  return (
    <ThemeProvider>
      <TemplateShell role="admin" />
    </ThemeProvider>
  );
}
```

## Local pack and test

From project root:

```bash
npm pack ./src/design-system
```

Then install the generated `.tgz` in another project.

## Exported APIs

- Theme: `ThemeProvider`, `useTheme`
- Components: `Button`, `Card`, `Badge`, `Table`, `Modal`, `Alert`, `SweetAlert`, `Pagination`, `Accordion`, `Tooltip`, `SelectDropdown`, `Input`, `TextArea`, `Navbar`, `Sidebar`, `Tabs`
- Templates: `AdminTemplate`, `InstructorTemplate`, `StudentTemplate`, `TemplateShell`

