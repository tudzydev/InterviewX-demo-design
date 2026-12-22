// Render every screen without a browser to catch broken component dependencies.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const esbuild = require('esbuild')
const screens = fs.readdirSync('src/pages').filter(file => file.endsWith('.jsx'))
const imports = screens.map((file, index) => `import Page${index} from './src/pages/${file}'`).join('\n')
const code = `
import React from 'react'
import { renderToString } from 'react-dom/server'
import { InterviewContext } from './src/context/InterviewContext'
import { messages, content } from './src/content'
import Header from './src/components/AppHeader'
import Dialog from './src/components/ConfirmDialog'
${imports}
const noop = () => {}
const pages = [${screens.map((file,index)=>`['${file.replace('Page.jsx','')}', Page${index}]`).join(',')}]
const results = []
for (const locale of ['th', 'en']) for (const light of [false, true]) {
  for (const [page, Screen] of pages) {
    const record = {c:0, date:'2026-12-22', a:['First answer','Second answer'], i:0, questionLocales:['en','th']}
    const t = (key, params={}) => String(messages[locale][key]).replace(/\\{(\\w+)\\}/g, (_, k) => params[k] ?? '')
    const value = {
      db:{name:'Jamie Davis', locale, light}, name:'Jamie Davis', locale, light, page,
      d:record, records:[record], idx:0, cat:0, saved:true, search:'', filter:'',
      copy:content[locale], input:{current:null}, job:{key:'analyzing'},
      dialog:{title:'leaveTitle',body:'leaveHelp',label:'saveExit',action:noop},
      session:['Session','Review','Busy'].includes(page), t,
      question:(c,i,l=locale)=>i?content[l].questions[1][c]:content[l].questions[0],
      date:value=>value,
      ...Object.fromEntries(['navigate','select','setIndex','ask','setSearch','setFilter','setName','update','draft','theme','close','leave','start','wait','edit','next','answer','fill'].map(key=>[key,noop])),
    }
    for (const mode of ['normal','empty','filtered']) {
      if (mode !== 'normal' && page !== 'History') continue
      const state = {...value, ...(mode==='empty'?{records:[],d:null}:{}), ...(mode==='filtered'?{search:'no-matching-category'}:{})}
      const html = renderToString(<InterviewContext.Provider value={state}><Header/><Screen/><Dialog/></InterviewContext.Provider>)
      results.push({ page, locale, light, mode, html })
    }
  }
}
export default results
`
const { outputFiles } = esbuild.buildSync({
  stdin: { contents:code, resolveDir:process.cwd(), loader:'jsx' },
  bundle:true, write:false, platform:'node', format:'cjs',
  external:['react','react-dom/server'],
  define:{'process.env.NODE_ENV':'"production"'},
})
const Module = require('node:module')
const compiled = new Module(__filename)
compiled.filename = __filename
compiled.paths = module.paths
const originalError = console.error
try {
  // Canvas and dialog layout effects intentionally run only in the browser.
  console.error = (...args) => {
    if (!String(args[0]).includes('useLayoutEffect does nothing on the server')) originalError(...args)
  }
  compiled._compile(outputFiles[0].text, __filename)
} finally { console.error = originalError }
for (const result of compiled.exports.default) {
  assert.ok(result.html.includes('<header>'), `${result.page}: missing header`)
  assert.ok(!result.html.includes('>undefined<'), `${result.page}: missing translated label`)
  if (result.mode !== 'normal') assert.ok(result.html.includes('empty-state'))
}
console.log(`Passed ${compiled.exports.default.length} screen renders across both languages and themes, including empty and filtered history.`)
