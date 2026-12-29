import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const source = readFileSync(new URL('curriculum.js', import.meta.url), 'utf8')
const {networkAnswers, tracks, foundation, advanced, resources, games, network, coding, design, buildSteps, weeks, languages} =
  runInNewContext(source + '\n;({networkAnswers, tracks, foundation, advanced, resources, games, network, coding, design, buildSteps, weeks, languages})')

test('All paths have a language, 27 skills and six distinct projects', () => {
  assert.equal(tracks.length, 5)
  const shared = [...foundation, ...advanced].flatMap(group => group[2])
  const names = new Set()
  for (const [role, , , language, , specialization, projects] of tracks) {
    assert.ok(languages[language], role)
    const skills = shared.concat(specialization)
    assert.equal(skills.length, 27)
    for (const [title, ref, prompt] of skills) {
      assert.ok(resources[ref] && prompt.length > 30, title)
    }
    assert.equal(projects.length, 6)
    for (const [title, brief] of projects) {
      assert.ok(!names.has(title) && brief.length > 30, title)
      names.add(title)
    }
  }
})

test('All six weeks have daily exercises and reference links', () => {
  assert.equal(weeks.length, 6)
  for (const block of [coding, design, buildSteps]) assert.equal(block.length, 7)
  assert.equal(network.length, 42)
  assert.equal(networkAnswers.length, network.length)
  assert.ok(networkAnswers.every(answer => answer.length > 60))
  assert.equal(new Set(network.map(n => n[0])).size, 42)
  for (const [title, exercise, check, ref] of network) {
    assert.ok(exercise && check && resources[ref], title)
  }
  for (const [title, , , url] of Object.values(resources)) {
    assert.equal(new URL(url).protocol, 'https:', title)
  }
})

test('Each simulator level has a prompt, command, result and hint', () => {
  assert.equal(games.length, 3)
  for (const [title, , , ref, levels] of games) {
    assert.ok(resources[ref], title)
    assert.equal(levels.length, 6)
    for (const level of levels) {
      assert.equal(level.length, 4)
      assert.ok(level.every(item => item.trim().length))
    }
  }
})
