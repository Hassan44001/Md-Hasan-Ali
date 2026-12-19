import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distAssetsDir = path.join(rootDir, 'dist', 'assets');
const outDir = path.join(rootDir, 'standalone');

if (!fs.existsSync(distAssetsDir)) {
  console.error('dist/assets not found. Run "npm run build" first.');
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

// 1. Copy compiled Tailwind CSS from Vite dist/assets into standalone/portfolio.css
const cssFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.css'));
if (cssFiles.length === 0) {
  console.error('No compiled CSS file found in dist/assets.');
  process.exit(1);
}
const combinedCss = cssFiles
  .map((file) => fs.readFileSync(path.join(distAssetsDir, file), 'utf8'))
  .join('\n');
fs.writeFileSync(path.join(outDir, 'portfolio.css'), combinedCss, 'utf8');

// 2. Build a classic IIFE bundle so index.html works over file:// and raw GitHub Pages without CORS/module errors
const relativeAssetsPlugin = {
  name: 'relative-assets',
  setup(build) {
    build.onLoad({ filter: /\.(jpg|jpeg|png|webp|gif|svg)$/i }, (args) => {
      const rel = path.relative(rootDir, args.path).split(path.sep).join('/');
      return {
        contents: `export default ${JSON.stringify('./' + rel)};`,
        loader: 'js',
      };
    });
    build.onLoad({ filter: /\.css$/i }, () => {
      // CSS is loaded via standalone/portfolio.css
      return { contents: '', loader: 'js' };
    });
  },
};

await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  outfile: path.join(outDir, 'portfolio.js'),
  plugins: [relativeAssetsPlugin],
});

console.log('Generated standalone/portfolio.css and standalone/portfolio.js');
