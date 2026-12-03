<script lang="ts">
  import ToolBar from './ToolBar.svelte'
  import { onMount } from 'svelte'
  import { api, type DatingSceneRow } from '../../lib/api'
  import { tabRoot } from '../../lib/filters'
  import type { AppState } from '../../state/app.svelte'
  import type { ToolRun } from '../../lib/toolRun.svelte'

  let { app, tool }: { app: AppState; tool: ToolRun } = $props()

  let scenes = $state<DatingSceneRow[]>([])
  let pick = $state('')
  // svelte-ignore state_referenced_locally
  let root = $state(app.library.activeTab ? tabRoot(app.library.activeTab) : '')

  onMount(async () => {
    try {
      scenes = (await api.datingScenes()).scenes
      pick = scenes.at(-1)?.scene ?? ''
    } catch (e) {
      tool.message = { kind: 'error', text: String(e) }
      return
    }
    check()
  })

  const label = (s: DatingSceneRow) => `Scene ${s.number}${s.character ? ` · ${s.character} - ${s.costume}` : ''}${s.new ? ' (new in the game)' : ''}`

  /** Asks the game's catalog which scenes exist now; the list keeps what it had when the catalog cannot be read. */
  const check = () => tool.run("Checking the game for new dating scenes…", async () => {
    const r = await api.checkDatingScenes()
    scenes = r.scenes
    if (!scenes.some((s) => s.scene === pick)) pick = scenes.at(-1)?.scene ?? ''
    if (!r.new.length) return `No new scenes: the game has the same ${r.scenes.length} you already know.`
    pick = `illust_dating${r.new.at(-1)}`
    return `New in the game: scene${r.new.length === 1 ? '' : 's'} ${r.new.join(', ')}. You can download ${r.new.length === 1 ? 'it' : 'them'} here; the touch rules and sounds come with Simulator Data, after the game has updated on your phone.`
  })

  const download = () => tool.run("Taking the scene out of the game's files…", async () => {
    app.log(`Taking ${pick} out of the game's files...`)
    const r = await api.downloadDatingScene(pick, root)
    await app.rescanRoot(root)
    return `Saved ${r.folders.length} folder${r.folders.length === 1 ? '' : 's'} in that tab. They are in the mod list now.`
  })
</script>

<div class="s-panel" data-ui="dating-scenes-tool"><div class="s-page">
  <p class="s-lead">Writes a dating scene from the game's files as a mod folder in a folder tab, to preview it when no mod exists. Opening this window checks the game for new scenes.</p>
  <section class="s-section">
    <h3 class="s-title">Scene</h3>
    <div class="s-card">
      <label class="s-row"><span class="s-text"><strong>Scene</strong></span>
        <select class="tool-field" bind:value={pick} disabled={tool.busy}>{#each scenes as s (s.scene)}<option value={s.scene}>{label(s)}</option>{/each}</select></label>
      <label class="s-row"><span class="s-text"><strong>Folder tab</strong></span>
        <select class="tool-field" bind:value={root} disabled={tool.busy}>{#each app.library.tabs as t (t.id)}<option value={tabRoot(t)}>{t.name}</option>{/each}</select></label>
    </div>
  </section>
</div>
<ToolBar {app} {tool}>
  <button class="tool-btn" disabled={tool.busy} onclick={check}>Check for new scenes</button>
  <button class="tool-btn primary" disabled={tool.busy || !pick || !root} onclick={download}>Download scene</button>
</ToolBar>
</div>
