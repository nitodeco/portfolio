import { defineConfig } from 'oxfmt';

export default defineConfig({
  printWidth: 120,
  singleQuote: true,
  jsxSingleQuote: true,
  sortImports: true,
  sortPackageJson: false,
  overrides: [
    { files: ['**/*.css'], options: { singleQuote: false } },
    { files: ['package.json', 'components.json', 'tsconfig.json'], options: { tabWidth: 4 } },
  ],
  ignorePatterns: ['.claude/', 'dist/', 'public/', 'src/components/ui/', 'src/messages/*.d.json.ts'],
});
