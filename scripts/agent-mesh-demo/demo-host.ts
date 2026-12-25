import { create } from '@bufbuild/protobuf'
import { timestampFromMs } from '@bufbuild/protobuf/wkt'
import { createRouterTransport } from '@connectrpc/connect'
import { MeshService, RunOverviewSchema, type SubscribeEventsResponse, SubscribeEventsResponseSchema } from './gen/agentmesh/v1/mesh_pb'
import { ActorClass } from './gen/agentmesh/v1/actor_pb'
import { TranscriptEntrySchema, TranscriptKind as K, type TranscriptEntry } from './gen/agentmesh/v1/chat_pb'
import { AgentPhase, AgentRole, AgentSchema, AgentStage, AgentState, AgentStep, MessageSchema, MessageType, RunSchema, RunStatus, type Agent, type Message } from './gen/agentmesh/v1/types_pb'

/** The site's own example (agent-mesh's site/src/facts.ts): the project is made up, the models are what it would pick. */
const RUN = 'run', REPO = '/home/you/courtside-web', T0 = Date.now() - 6 * 60_000
const at = (min = 0) => timestampFromMs(T0 + min * 60_000)
const now = () => timestampFromMs(Date.now())

type Said = [kind: K, text: string, tool?: string]
const U = K.USER, A = K.ASSISTANT, C = K.TOOL_CALL
const agents: Record<string, Agent> = {}
const chats: Record<string, TranscriptEntry[]> = {}
const doing: Record<string, { stage: AgentStage; now: string; pr?: { number: number; state: string; checks: string }; reviewed?: boolean; report?: string }> = {}
let seq = 1

const sinks = new Set<(f: SubscribeEventsResponse) => void>()
const send = (frame: SubscribeEventsResponse) => sinks.forEach((f) => f(frame))
type Payload = NonNullable<NonNullable<Parameters<typeof create<typeof SubscribeEventsResponseSchema>>[1]>['frame']>
const event = (agentId: string, payload: object) =>
  send(create(SubscribeEventsResponseSchema, { frame: { case: 'event', value: { seq: BigInt(++seq), generation: 'g', time: now(), runId: RUN, agentId, payload } } as unknown as Payload }))

function agent(id: string, title: string, o: { role?: AgentRole; parent?: string; kind: string; model: string; effort?: string; state?: AgentState; phase?: AgentPhase; min?: number; stage?: AgentStage; now?: string }, said: Said[]) {
  agents[id] = create(AgentSchema, {
    id, runId: RUN, name: id, title, role: o.role ?? AgentRole.WORKER, parentId: o.parent ?? (o.role === AgentRole.ROOT ? '' : 'lead'), kind: o.kind, model: o.model, effort: o.effort ?? 'high',
    repo: REPO, branch: `mesh/${id}`, sessionId: `s-${id}`, state: o.state ?? AgentState.WORKING, phase: o.phase ?? AgentPhase.EXECUTING, createdAt: at(o.min ?? 0), lastActivity: now(), hadTurn: true, terminalId: `term-${id}`,
  })
  doing[id] = { stage: o.stage ?? AgentStage.BUILDING, now: o.now ?? '' }
  chats[id] = []
  said.forEach(([kind, text, tool], i) => add(id, kind, text, tool, (o.min ?? 0) + i * 0.3))
}
function add(id: string, kind: K, text: string, tool?: string, min?: number) {
  const n = chats[id]!.length
  chats[id]!.push(create(TranscriptEntrySchema, { id: `${id}-${n}`, time: min === undefined ? now() : at(min), kind, text: kind === C ? '' : text, tool: tool ?? '', toolInput: kind === C ? JSON.stringify(tool === 'Bash' ? { command: text } : { file_path: text }) : '', toolUseId: `t-${id}-${n}`, offset: BigInt(n) }))
}
function say(id: string, ...said: Said[]) {
  said.forEach((s) => add(id, ...s))
  state(id, agents[id]!.state)
}
function state(id: string, to: AgentState) {
  const from = agents[id]!.state
  agents[id] = { ...agents[id]!, state: to, lastActivity: now() }
  event(id, { case: 'agentStateChanged', value: { from, to, detail: '', needsInput: 0 } })
}
function step(id: string, to: AgentStep, stage: AgentStage, what = '') {
  agents[id] = { ...agents[id]!, step: to }
  doing[id] = { ...doing[id]!, stage, now: what }
  event(id, { case: 'agentStepChanged', value: { to } })
}
function build(id: string, what: string) {
  const from = agents[id]!.phase
  agents[id] = { ...agents[id]!, phase: AgentPhase.EXECUTING }
  doing[id] = { ...doing[id]!, stage: AgentStage.BUILDING, now: what }
  event(id, { case: 'agentPhaseChanged', value: { from, to: AgentPhase.EXECUTING, why: '' } })
}
function headline(text: string) {
  run.headline = text
  event('', { case: 'runHeadlineChanged', value: { headline: text, previous: '' } })
}
function spawn(id: string, ...rest: Parameters<typeof agent> extends [string, ...infer R] ? R : never) {
  agent(id, ...rest)
  event(id, { case: 'agentSpawned', value: { agent: agents[id] } })
}
const reports: Message[] = []
/** The report an agent sends its parent: it is what makes the app call it finished. */
function finish(id: string, report: string) {
  const m = create(MessageSchema, { id: `m-${id}`, runId: RUN, from: { class: agents[id]!.role === AgentRole.REVIEWER ? ActorClass.REVIEWER : ActorClass.WORKER, id, name: agents[id]!.title, runId: RUN }, toId: agents[id]!.parentId, toName: agents[agents[id]!.parentId]!.title, type: MessageType.DONE, body: report, createdAt: now(), deliveredAt: now(), readAt: now() })
  reports.push(m)
  event(id, { case: 'messageSent', value: { message: m } })
  doing[id] = { ...doing[id]!, stage: AgentStage.DONE, report, now: '' }
  step(id, AgentStep.DONE, AgentStage.DONE)
  state(id, AgentState.IDLE)
}

const run = create(RunSchema, { id: RUN, title: 'Fix double charges', status: RunStatus.OPEN, createdAt: at(), headline: 'Four tasks, four agents at work', headlineAt: now() })

agent('lead', 'Fix double charges', { role: AgentRole.ROOT, kind: 'claude', model: 'claude-opus-5-6', effort: 'medium' }, [
  [U, 'Some members get charged twice when their connection drops while booking. Find out why and fix it. The calendar is also hard to use on a phone, and people should be able to cancel from their email.'],
  [A, "I'll split this into four tasks.\n\nThe double charge goes first: it's about money, so it gets a plan before any code and two reviewers after it. The bigger buttons are easy, so they go to a model on your own machine."],
  [C, 'mesh spawn --name charge --tier hard --plan-first', 'Bash'],
  [C, 'mesh spawn --name retry --tier medium', 'Bash'],
  [C, 'mesh spawn --name calendar --tier easy', 'Bash'],
  [C, 'mesh spawn --name cancel --tier medium', 'Bash'],
  [A, 'All four are running, each in its own copy of the repo.'],
])
agent('charge', 'Double charge', { kind: 'agy', model: 'gemini-4-neon', phase: AgentPhase.PLANNING, stage: AgentStage.PLANNING, min: 2, now: 'Reading how a booking is paid' }, [
  [U, 'Find out why some members are charged twice, and plan the fix before you change anything.'],
  [C, 'src/payments/charge.ts', 'Read'],
  [C, 'src/booking/submit.ts', 'Read'],
])
agent('retry', 'Booking retry', { kind: 'opencode', model: 'muse-ember-1.1', min: 2.4, now: 'Sending the payment key with each try' }, [
  [U, 'When the connection drops, the booking page must try again with the same payment key.'],
  [C, 'src/booking/submit.ts', 'Read'],
  [A, 'The page makes a new request each time, and the server can\'t tell it is the same booking.'],
])
agent('calendar', 'Bigger buttons', { kind: 'opencode', model: 'qwen4-35b-a3b', min: 2.8, now: 'Making each day 44 pixels tall' }, [
  [U, 'Make the calendar easy to tap on a phone.'],
  [C, 'src/calendar/day.tsx', 'Edit'],
])
agent('cancel', 'Cancel link', { kind: 'opencode', model: 'muse-ember-1.1', min: 3, now: 'Writing the link into the email' }, [
  [U, 'Let people cancel a booking from their confirmation email.'],
  [C, 'src/mail/confirmation.tsx', 'Edit'],
])

const reviewer = (id: string, title: string, parent: string, kind: string, model: string, ask: string, files: string[]) =>
  spawn(id, title, { role: AgentRole.REVIEWER, parent, kind, model, min: (Date.now() - T0) / 60_000, stage: AgentStage.REVIEW, now: 'Reading the change' }, [[U, ask], ...files.map((f): Said => [C, f, 'Read'])])

/** What happens while someone watches, in seconds. It ends with everything merged and one report. */
const story: [number, () => void][] = [
  [4, () => { say('charge', [A, 'Found it. When the connection drops, the page sends the booking again, and each request makes its own payment.\n\n1. Take one payment key with each booking.\n2. Answer a repeated key with the first result, not with a new payment.\n3. List the members who were charged twice. Refunds stay with you.']) }],
  [7, () => { say('lead', [A, "I read the plan for the double charge. That's the cause and the right fix. Approved."]); build('charge', 'Answering a repeated key once'); headline('The cause is found, and the fix is being built') }],
  [11, () => { doing.calendar!.pr = { number: 216, state: 'open', checks: 'passing' }; step('calendar', AgentStep.CHECKS, AgentStage.CHECKS, 'Checks running'); say('calendar', [A, 'Every day in the calendar is now at least 44 pixels tall. Pull request #216 is open.']) }],
  [14, () => { doing.cancel!.pr = { number: 215, state: 'open', checks: 'passing' }; step('cancel', AgentStep.REVIEW, AgentStage.REVIEW, 'Security review'); reviewer('security', 'Security review', 'cancel', 'claude', 'claude-sonnet-5-6', 'This link works without a login. Review pull request #215 for security.', ['src/mail/confirmation.tsx', 'src/booking/cancel.ts']) }],
  [18, () => { doing.calendar!.pr!.state = 'merged'; finish('calendar', 'Pull request #216 is merged.') }],
  [21, () => { doing.charge!.pr = { number: 214, state: 'open', checks: 'passing' }; step('charge', AgentStep.REVIEW, AgentStage.REVIEW, 'First review'); reviewer('first', 'First review', 'charge', 'opencode', 'muse-ember-1.1', 'Review pull request #214. It is about money.', ['src/payments/charge.ts', 'src/payments/keys.ts']); headline('Two changes are in review') }],
  [26, () => { finish('security', 'The link could be guessed. It needs a signed token that ends after the booking.'); say('cancel', [A, 'The reviewer is right. I signed the link, and it stops working once the booking is over.']) }],
  [30, () => { finish('first', 'No problem found in the payment itself.'); reviewer('second', 'Second review', 'charge', 'claude', 'claude-sonnet-5-6', 'You are the second reader of #214. Look for what the first one missed.', ['src/payments/keys.ts', 'src/booking/submit.ts']) }],
  [34, () => { doing.retry!.pr = { number: 217, state: 'merged', checks: 'passing' }; finish('retry', 'The page sends the same key with each try. Pull request #217 is merged.') }],
  [38, () => { finish('second', 'If you close the tab, the payment key is lost, and booking again charges twice.'); say('charge', [A, 'Good catch. The key is now kept with the booking, so closing the tab no longer matters.']); step('charge', AgentStep.CHECKS, AgentStage.CHECKS, 'Checks running'); headline('The second reviewer caught a real bug') }],
  [42, () => { doing.cancel!.pr!.state = 'merged'; finish('cancel', 'Pull request #215 is merged.') }],
  [46, () => { doing.charge!.pr!.state = 'merged'; finish('charge', 'Pull request #214 is merged.') }],
  [49, () => { say('lead', [A, 'All four are merged.\n\nA booking that is sent twice is now paid once. The second reviewer saw that closing the tab lost the payment key. That is fixed too.\n\n**For you:** the members already charged twice are listed in #214. The refunds are yours to make.']); headline('All four are merged'); state('lead', AgentState.IDLE) }],
]
let begun = false
/** The story starts when the page that holds the app says someone can see it. */
export function begin() {
  if (begun) return
  begun = true
  const last = matchMedia('(prefers-reduced-motion: reduce)').matches
  for (const [s, act] of story) setTimeout(act, last ? 0 : s * 1000)
}
if (window.parent === window) begin()
else {
  addEventListener('message', (e) => e.source === window.parent && e.data?.type === 'agent-mesh:play' && begin())
  window.parent.postMessage({ type: 'agent-mesh:ready' }, '*')
}

const overview = () => {
  const row = (a: Agent) => {
    const d = doing[a.id]!
    return { agentId: a.id, name: a.name, role: a.role, kind: a.kind, state: a.state, about: a.title, title: a.title, now: d.now, stage: d.stage, stageDetail: d.now, reviewed: d.stage === AgentStage.CHECKS || d.stage === AgentStage.DONE, report: d.report ?? '', lastActivity: a.lastActivity, pullRequests: d.pr ? [{ agentId: a.id, number: d.pr.number, state: d.pr.state, checks: d.pr.checks, url: '' }] : [] }
  }
  const all = Object.values(agents).filter((a) => a.role === AgentRole.WORKER)
  return create(RunOverviewSchema, { runId: RUN, title: run.title, status: run.status, seq: BigInt(seq), headline: run.headline, headlineAt: now(), working: all.filter((a) => a.state === AgentState.WORKING).map(row), doneReports: all.filter((a) => a.state !== AgentState.WORKING).map(row), donePrs: all.filter((a) => doing[a.id]!.pr?.state === 'merged').map((a) => ({ agentName: a.name, about: a.title, pullRequest: row(a).pullRequests[0] })) })
}

/** Stands in for `transport.ts`: the same client, answered in the page. What a demo has no answer for is refused, as an older host would. */
export const hostTransport = () =>
  createRouterTransport(({ service }) => {
    service(MeshService, {
      hello: () => ({ daemonId: 'demo', instanceId: 'demo', startedAt: at(), protocolVersion: 1, version: '1', capabilities: [], actor: { class: ActorClass.DEVICE, id: 'you', name: 'You' }, serverTime: now(), clis: ['claude', 'agy', 'opencode'] }),
      async *subscribeEvents(_req, ctx) {
        const queue: SubscribeEventsResponse[] = [create(SubscribeEventsResponseSchema, { frame: { case: 'snapshot', value: { cursor: { generation: 'g', seq: BigInt(seq) }, runs: [run], agents: Object.values(agents) } } })]
        let wake = () => {}
        const sink = (f: SubscribeEventsResponse) => { queue.push(f); wake() }
        sinks.add(sink)
        ctx.signal.addEventListener('abort', () => { sinks.delete(sink); wake() })
        while (!ctx.signal.aborted) {
          while (queue.length) yield queue.shift()!
          await new Promise<void>((r) => (wake = r))
        }
      },
      listAgents: () => ({ agents: Object.values(agents) }),
      getAgent: (r) => ({ agent: agents[r.agent] }),
      listRuns: () => ({ runs: [run] }),
      listWaiting: () => ({}), listAgentWaits: () => ({}), listPermissions: () => ({}), listPullRequests: () => ({ agents: Object.values(agents).filter((a) => doing[a.id]!.pr).map((a) => ({ agentId: a.id, agentName: a.title, pullRequests: [{ agentId: a.id, ...doing[a.id]!.pr! }] })) }), listSettings: () => ({}), listProfiles: () => ({}), listAccounts: () => ({}),
      listShells: () => ({}), listMessages: () => ({ messages: reports }), listPrompts: () => ({}), listAgentCommands: () => ({}), listRewinds: () => ({}), listBacklog: () => ({}), listHeldTasks: () => ({}), getUsage: () => ({}), getCost: () => ({}),
      listProjects: () => ({ projects: [{ path: REPO, name: 'courtside-web', defaultBranch: 'main' }] }),
      getRunOverview: () => ({ overview: overview() }),
      getAgentChanges: () => ({ available: true }), getAgentProgress: () => ({}), getPromptSuggestion: () => ({}), markRead: () => ({}), listModelChoices: () => ({}), listHosts: () => ({}), listDevices: () => ({}), listProjectStarts: () => ({}), listRecordings: () => ({}),
      readTranscript(r) {
        const all = chats[r.agent] ?? []
        const from = r.offset < 0n || r.backward ? 0 : Number(r.offset)
        const entries = r.backward && r.offset >= 0n ? [] : all.slice(from)
        return { supported: true, sessionId: `s-${r.agent}`, entries, startOffset: BigInt(from), endOffset: BigInt(all.length), atStart: from === 0 }
      },
      promptAgent(r) {
        setTimeout(() => say(r.agent, [U, r.text]), 200)
        setTimeout(() => say(r.agent, [A, 'This is the real app on a saved example, so no agent reads this. On your own computer, I would start on it now.']), 1400)
        return {}
      },
    })
  })
