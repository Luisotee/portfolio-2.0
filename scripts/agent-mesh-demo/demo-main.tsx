// The real web app on a made-up run, with the host answered in the page: nothing is sent anywhere.
// Built by the portfolio's scripts/agent-mesh-demo; not part of agent-mesh.
import './index.css'
import { boot } from './boot'
import { loadLanguage } from './lang'
import type { PlatformApi } from '../shared/api'

// The app scrolls its own lists and takes the focus as it opens. In a frame of the same site, that would move the page around it too.
const focus = HTMLElement.prototype.focus
HTMLElement.prototype.focus = function () { focus.call(this, { preventScroll: true }) }
Element.prototype.scrollIntoView = function () {
  for (let box = this.parentElement; box; box = box.parentElement) {
    if (box.scrollHeight <= box.clientHeight || !/auto|scroll/.test(getComputedStyle(box).overflowY)) continue
    const [me, it] = [this.getBoundingClientRect(), box.getBoundingClientRect()]
    if (me.top < it.top) box.scrollTop -= it.top - me.top
    else if (me.bottom > it.bottom) box.scrollTop += me.bottom - it.bottom
    return
  }
}

const nothing = () => () => {}
window.platform = {
  hosts: { list: async () => [{ id: 'demo', name: 'demo', kind: 'tcp', target: 'demo' }], add: async () => ({ id: 'demo', name: 'demo', kind: 'tcp', target: 'demo' }), remove: async () => {} },
  request: nothing,
  openSocket: () => ({ send: () => {}, close: () => {} }),
  takeLink: () => undefined,
  openExternal: () => {},
  find: { start: () => {}, stop: () => {}, onResult: nothing },
  shell: { notify: () => {}, setWaiting: () => {}, onNotificationClick: nothing },
} as unknown as PlatformApi
void loadLanguage().then(() => boot(document.getElementById('root')!, window.platform!))
