// Run node check-markdown.mjs after editing the kit or its Markdown files.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const kit = read('profile-md/index.html')
const md = read('index.md')
const starter = read('profile-md/starter.md')
for (const page of [read('index.html'), kit]) {
  assert.match(page, /rel="alternate" type="text\/markdown" href="https:\/\/hiddenjobs\.ai\/index\.md"/)
}
assert.match(kit, /href="\.\.\/index\.md" type="text\/markdown"/)
assert.match(kit, /href="\.\/starter\.md"/)
const prompt = kit.match(/<pre id="build-prompt">([\s\S]*?)<\/pre>/)?.[1]
assert.ok(prompt, 'Missing profile prompt')
assert.equal(md.match(/^```text\n([\s\S]*?)\n```$/m)?.[1], prompt, 'Update the Markdown prompt to match the kit')
for (const url of ['https://hiddenjobs.ai/profile-md/starter.md', 'https://benohanlon.md/benohanlon.md', 'https://github.com/benohanlon/profile-md-template']) {
  assert.ok(prompt.includes(url), 'Missing prompt destination ' + url)
}
assert.match(starter, /^# \[Your name\]$/m)
for (const [, id] of (md + '\n' + starter).matchAll(/https:\/\/hiddenjobs\.ai\/profile-md\/#([\w-]+)/g)) {
  assert.ok(kit.includes('id="' + id + '"'), 'Missing kit section ' + id)
}
for (const [, url] of kit.matchAll(/href="(https:\/\/(?:hermesagent\.com|sovereignharness\.io)\/[^"]+)"/g)) {
  assert.ok(md.includes(url), 'Update Markdown link ' + url)
}
