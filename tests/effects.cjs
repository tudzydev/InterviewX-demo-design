const assert = require('node:assert/strict')
const esbuild = require('esbuild')

async function test() {
  const { outputFiles } = await esbuild.build({
    stdin: {
      contents: `import { App } from './src/App'; App()`,
      resolveDir: process.cwd(),
    },
    bundle: true, write: false, platform: 'node', format: 'cjs',
    define: {'process.env.NODE_ENV': '"production"'},
    plugins: [{
      name: 'capture-hooks',
      setup(build) {
        build.onResolve({filter: /^react$/}, () => ({path:'react', namespace:'hooks'}))
        build.onLoad({filter: /.*/, namespace:'hooks'}, () => ({
          resolveDir: process.cwd(),
          contents: `
            import React from ${JSON.stringify(require.resolve('react').replace(/\\/g, '/'))}
            export default React
            export const forwardRef = React.forwardRef
            export const createElement = React.createElement
            export const createContext = () => ({})
            export const useContext = () => null
            export const useState = value => [typeof value === 'function' ? value() : value, () => {}]
            export const useRef = () => ({current:null})
            export const useLayoutEffect = effect => globalThis.capturedEffects.push(effect)
            export const useEffect = () => {}
          `,
        }))
      },
    }],
  })
  const vm = require('node:vm')
  let scrollCalls = 0
  const sandbox = {
    capturedEffects: [],
    localStorage: {getItem:()=>null, setItem:()=>{}},
    document: {documentElement:{}, body:{classList:{toggle:()=>{}}}},
    // A browser may return a Promise from scrollTo. It must never become cleanup.
    window: {scrollTo:()=>{scrollCalls++; return Promise.resolve()}},
    module: {exports:{}}, exports: {}, require,
  }
  vm.runInNewContext(outputFiles[0].text, sandbox)
  assert.equal(sandbox.capturedEffects.length, 3)
  for (const effect of sandbox.capturedEffects) {
    const cleanup = effect()
    assert.ok(cleanup === undefined || typeof cleanup === 'function', 'Invalid layout effect cleanup')
  }
  assert.equal(scrollCalls, 1)
  console.log('Passed App layout effect cleanup checks, including Promise-returning scrollTo.')
}
test().catch(error=>{console.error(error);process.exitCode=1})
