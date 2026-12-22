const fs = require('node:fs')
const esbuild = require('esbuild')
const postcss = require('postcss')
const tailwind = require('tailwindcss')
const autoprefixer = require('autoprefixer')
const path = require('node:path')

async function build() {
  fs.mkdirSync('dist', { recursive: true })
  const html = fs.readFileSync('index.html', 'utf8')
  const licenses = fs.readFileSync('src/licenses.html', 'utf8')
  fs.writeFileSync('dist/index.html', html.replace('<!-- font-licenses -->', licenses))
  const options = {
    entryPoints: { app: 'src/main.jsx' },
    bundle: true,
    outdir: 'dist/assets',
    minify: !process.argv.includes('--serve'),
    sourcemap: process.argv.includes('--serve'),
    define: { 'process.env.NODE_ENV': JSON.stringify(process.argv.includes('--serve') ? 'development' : 'production') },
    logLevel: 'info',
    plugins: [{
      name: 'tailwind-css',
      setup(build) {
        build.onLoad({ filter: /styles\.css$/ }, async args => {
          const result = await postcss([tailwind('./tailwind.config.cjs'), autoprefixer()])
            .process(fs.readFileSync(args.path, 'utf8'), { from: args.path })
          function sources(directory) {
            return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
              const file = path.join(directory, entry.name)
              return entry.isDirectory() ? sources(file) : [file]
            })
          }
          return {
            contents: result.css, loader: 'css', resolveDir: path.dirname(args.path),
            watchFiles: [path.resolve('tailwind.config.cjs'), path.resolve('index.html'), ...sources(path.resolve('src'))],
            watchDirs: [path.resolve('src/components'), path.resolve('src/pages')],
          }
        })
      },
    }],
  }
  if (process.argv.includes('--serve')) {
    const context = await esbuild.context(options)
    await context.watch()
    await context.serve({ servedir: 'dist', host: '127.0.0.1', port: 5173 })
  } else {
    await esbuild.build(options)
  }
}
build().catch(error => { console.error(error); process.exit(1) })
