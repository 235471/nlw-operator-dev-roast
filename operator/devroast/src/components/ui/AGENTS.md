# UI Component Standards

When creating new UI components using `tailwind-variants`, follow these standards:

1. **Use `cn` for Merging**: Use the `cn` utility exported by `tailwind-variants` to merge classes. This automatically handles `tailwind-merge` for conflict resolution between variant classes and custom `className` passed to the component.

   ```tsx
   import { cn, tv } from 'tailwind-variants';

   // GOOD
   <button className={cn(buttonVariants({ variant, size, className }))} />
   ```

2. **Global Styles (Theming)**: Use `src/app/globals.css` with Tailwind's `@theme` directive to define reusable design tokens (colors, fonts, etc.). 

   ```css
   @theme {
     --color-primary: #10B981;
     --font-mono: "Courier New", Courier, monospace;
   }
   ```

3. **Global CSS**: Use `src/app/globals.css` for base styles and global resets. Do not define global resets inside individual component files.

4. **Component Styles**: Use `tailwind-variants` for component-specific styles and variants to maintain encapsulation. Leverage the theme tokens defined in `globals.css` whenever possible.

5. **File Structure**: Keep component files in `src/components/ui/`.
6. **Typing**: Use `VariantProps` from `tailwind-variants` to extend your component props.
