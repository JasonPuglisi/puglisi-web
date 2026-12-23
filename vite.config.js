import { defineConfig } from 'vite';

export default defineConfig({
  root: 'source',
  publicDir: '../public',
  appType: 'mpa',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rolldownOptions: {
      input: ['source/index.html', 'source/glass.html'],
    },
  },
  plugins: [{
    name: 'legacy-stylesheet',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      // Cached HTML still points at this URL. New pages use Vite's hashed CSS.
      const styles = Object.values(bundle).filter(file => file.fileName.endsWith('.css'));
      if (styles.length !== 1) this.error('Expected a single shared stylesheet');
      this.emitFile({ type: 'asset', fileName: 'assets/stylesheets/default.css', source: styles[0].source });
    },
  }],
});
