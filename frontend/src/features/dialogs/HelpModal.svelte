<script lang="ts">
  import type { AppState } from '../../state/app.svelte'
  import Modal from '../../ui/Modal.svelte'
  import Icon from '../../ui/Icon.svelte'
  import '../../styles/tools.css'
  import settingsBtnShot from '../../assets/help/settings-button.png'
  import initialSetupShot from '../../assets/help/initial-setup-tab.png'

  let { app, onClose }: { app: AppState; onClose: () => void } = $props()

  const sections = [
    { group: 'Getting Started', id: 'setup', name: 'Initial Setup', icon: 'rocket', blurb: 'Get characters, portraits and optional simulator data' },
    { group: 'Getting Started', id: 'install', name: 'Installing a Mod', icon: 'download', blurb: 'Where mod files go and how to install them' },
    { group: 'Getting Started', id: 'phone', name: 'Phone Setup', icon: 'smartphone', blurb: 'USB debugging and adb connection' },
    { group: 'Using Mods', id: 'queue', name: 'Queue & Conflicts', icon: 'list-checks', blurb: 'Preparing, transferring, conflicts and shared bundles' },
    { group: 'Using Mods', id: 'packs', name: 'Multi-Mod Packs', icon: 'layers', blurb: 'Choosing outfits inside purple Multi packs' },
    { group: 'Using Mods', id: 'preview', name: 'Previews & Fixes', icon: 'eye', blurb: 'Live preview shortcuts and fixing common badges' },
  ] as const

  type SectionId = (typeof sections)[number]['id']
  let selected = $state<SectionId>('setup')
  const current = $derived(sections.find((s) => s.id === selected))

  function openTool(tab: string) {
    onClose()
    app.toolsTab = tab
    app.toolsOpen = true
  }
</script>

<Modal label="Guide & Help" width="1060px" height="740px" {onClose}>
  {#snippet title()}Guide <span class="slash">/</span> <span class="crumb">{current?.name ?? ''}</span>{/snippet}
  <div class="layout">
    <nav class="list" aria-label="Guide sections">
      {#each sections as s, i (s.id)}
        {#if s.group && s.group !== sections[i - 1]?.group}<span class="group">{s.group}</span>{/if}
        <button class="item" class:active={selected === s.id} title={s.blurb} onclick={() => (selected = s.id)}>
          <Icon name={s.icon} size={16} /><strong>{s.name}</strong>
        </button>
      {/each}
    </nav>

    <section class="panel">
      {#if selected === 'setup'}
        <div class="s-panel">
          <div class="s-page">
            <p class="s-lead">No game data is included with the program, so run Initial Setup once.</p>

            <section class="s-section">
              <h3 class="s-title">Step 1 — Open Settings</h3>
              <div class="s-card">
                <div class="s-row stack">
                  <div class="s-text">
                    <strong>Click Settings in the top-right bar</strong>
                    <span>It opens Preferences, Initial Setup, and maintenance tools.</span>
                  </div>
                  <figure class="guide-shot">
                    <img src={settingsBtnShot} alt="Top bar with an arrow pointing to the Settings button" />
                  </figure>
                </div>
              </div>
            </section>

            <section class="s-section">
              <h3 class="s-title">Step 2 — Run Initial Setup</h3>
              <div class="s-card">
                <div class="s-row stack">
                  <div class="s-text">
                    <strong>Choose Initial Setup on the left, then click Start setup</strong>
                    <span>Leave <em>"Also set up the dating simulator"</em> off unless you want interactive touch scenes (requires a phone or APK and takes 5–15 min).</span>
                  </div>
                  <figure class="guide-shot">
                    <img src={initialSetupShot} alt="Settings dialog with an arrow pointing to the Initial Setup tab" />
                  </figure>
                </div>
              </div>
            </section>
          </div>
          <footer class="s-bar">
            <button class="tool-btn primary" onclick={() => openTool('setup')}>Open Initial Setup</button>
          </footer>
        </div>

      {:else if selected === 'install'}
        <div class="s-page">
          <p class="s-lead">Add your unzipped mod folders, scan them in, then prepare and transfer them to your phone.</p>

          <section class="s-section">
            <h3 class="s-title">Step 1 — Put your mod in the Mods folder</h3>
            <div class="s-card">
              <div class="s-row stack">
                <div class="s-text">
                  <strong>Place each mod in its own folder inside Mods/</strong>
                  <span><code>Mods/</code> is created automatically next to the program on first start (you can add more folders with <strong>+ New Folder</strong>).</span>
                </div>
                <div class="tree" aria-label="Example mod folder structure">
                  <div class="tree-row"><span class="tree-name"><Icon name="folder-open" size={14} color="var(--primary)" /> <strong>ADust2Manager/</strong></span><span class="tree-note">Program folder</span></div>
                  <div class="tree-row indent-1"><span class="tree-name"><Icon name="folder-open" size={14} color="var(--warn-text)" /> <strong>Mods/</strong></span><span class="tree-note">Created next to the program</span></div>
                  <div class="tree-row indent-2"><span class="tree-name"><Icon name="folder" size={14} color="var(--ok-text)" /> <strong>My Character Mod/</strong></span><span class="tree-note">One folder per mod, unzipped</span></div>
                  <div class="tree-row indent-3"><span class="tree-name"><Icon name="image" size={14} color="var(--text-muted)" /> <code>char000101.png</code></span><span class="tree-note">Texture image(s)</span></div>
                  <div class="tree-row indent-3"><span class="tree-name"><Icon name="file-text" size={14} color="var(--text-muted)" /> <code>char000101.atlas</code></span><span class="tree-note">Atlas map</span></div>
                  <div class="tree-row indent-3"><span class="tree-name"><Icon name="bone" size={14} color="var(--text-muted)" /> <code>char000101.skel</code></span><span class="tree-note">Skeleton (.skel or .json)</span></div>
                </div>
                <p class="tip-line">Extract <code>.zip</code> / <code>.rar</code> archives first — the <code>.png</code>, <code>.atlas</code>, and <code>.skel</code> files should sit directly inside the mod's folder.</p>
              </div>
            </div>
          </section>

          <section class="s-section">
            <h3 class="s-title">Step 2 &amp; 3 — Scan, Prepare &amp; Install</h3>
            <div class="s-card">
              <div class="s-row">
                <span class="step-num">2</span>
                <div class="s-text" style="flex:1">
                  <strong>Make it appear</strong>
                  <span>Click <strong>Scan Mods</strong> on the tab bar to detect new or updated folders.</span>
                </div>
              </div>
              <div class="s-row border-top">
                <span class="step-num">3</span>
                <div class="s-text" style="flex:1">
                  <strong>Prepare &amp; Install</strong>
                  <span>Click a mod (or select several) → click <strong>Prepare for Install</strong> → open <strong>Queue</strong> → connect your phone and click <strong>Transfer files to phone</strong>.</span>
                </div>
              </div>
            </div>
          </section>
        </div>

      {:else if selected === 'phone'}
        <div class="s-panel">
          <div class="s-page">
            <p class="s-lead">Connect your Android phone over USB so the manager can send repacked mods directly to the game.</p>

            <section class="s-section">
              <h3 class="s-title">USB Debugging Setup</h3>
              <div class="s-card">
                <div class="s-row">
                  <span class="step-num">1</span>
                  <div class="s-text" style="flex:1"><strong>Enable Developer options</strong><span>On Android, open Settings → About phone → tap <strong>Build number</strong> 7 times.</span></div>
                </div>
                <div class="s-row border-top">
                  <span class="step-num">2</span>
                  <div class="s-text" style="flex:1"><strong>Turn on USB debugging</strong><span>Open Developer options and enable <strong>USB debugging</strong>.</span></div>
                </div>
                <div class="s-row border-top">
                  <span class="step-num">3</span>
                  <div class="s-text" style="flex:1"><strong>Connect &amp; trust your PC</strong><span>Plug in your phone in <strong>File Transfer</strong> mode and tap <strong>Allow</strong> on the USB debugging prompt.</span></div>
                </div>
                <div class="s-row border-top">
                  <span class="step-num">4</span>
                  <div class="s-text" style="flex:1"><strong>Check the top bar</strong><span>Wait for the phone status dot in the top bar to turn green.</span></div>
                </div>
              </div>
            </section>

            <section class="s-section">
              <h3 class="s-title">If connection or transfer fails</h3>
              <div class="s-card">
                <div class="s-row">
                  <div class="s-text">
                    <strong>Missing adb or permission errors</strong>
                    <span>Open <strong>Settings &gt; Troubleshooting</strong> to download <code>adb</code> automatically or run <strong>Check permissions</strong>.</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <footer class="s-bar">
            <button class="tool-btn primary" onclick={() => openTool('troubleshooting')}>Open Troubleshooting</button>
          </footer>
        </div>

      {:else if selected === 'queue'}
        <div class="s-page">
          <p class="s-lead">Understanding how preparing, conflicts, and shared game bundles work in the Queue.</p>

          <section class="s-section">
            <h3 class="s-title">Key Concepts</h3>
            <div class="s-card">
              <div class="s-row">
                <div class="s-text">
                  <strong>Prepare vs Transfer</strong>
                  <span>Preparing downloads originals and repacks on your PC (no phone needed). Transfer sends finished files to the phone.</span>
                </div>
              </div>
              <div class="s-row border-top">
                <div class="s-text">
                  <strong>Conflicts</strong>
                  <span>Two mods that replace the same character or costume cannot both be installed — pick the winner in the Conflict Resolver.</span>
                </div>
              </div>
              <div class="s-row border-top">
                <div class="s-text">
                  <strong>Shared Bundles</strong>
                  <span>Some mods (like dating scenes) live in the same game file. Choose <strong>Add All Shared Installed Mods</strong> when prompted so previously installed ones aren't overwritten.</span>
                </div>
              </div>
            </div>
          </section>
        </div>

      {:else if selected === 'packs'}
        <div class="s-page">
          <p class="s-lead">Some mods package multiple outfits, versions, or characters into a single folder.</p>

          <section class="s-section">
            <h3 class="s-title">Purple Multi Tiles</h3>
            <div class="s-card">
              <div class="s-row">
                <div class="s-text">
                  <strong><span class="multi-pill">Multi</span> Packs bundle multiple variants together</strong>
                  <span>Click a purple <strong>Multi</strong> tile to open its selector, choose the variants you want, then click <strong>Prepare Selected Variants</strong>.</span>
                </div>
              </div>
            </div>
          </section>
        </div>

      {:else if selected === 'preview'}
        <div class="s-page">
          <p class="s-lead">Preview animated Spine mods on your PC and fix common warnings before installing.</p>

          <section class="s-section">
            <h3 class="s-title">Preview &amp; Touch Mode</h3>
            <div class="s-card">
              <div class="s-row">
                <div class="s-text">
                  <strong>Live Preview</strong>
                  <span>Double-click any mod to preview it animated. Shortcuts: <kbd>W</kbd>/<kbd>S</kbd> next mod, <kbd>Q</kbd>/<kbd>E</kbd> next character, <kbd>F</kbd> or <kbd>Space</kbd> select, <kbd>?</kbd> all shortcuts.</span>
                </div>
              </div>
              <div class="s-row border-top">
                <div class="s-text">
                  <strong>Interactive Mode</strong>
                  <span>Touch scenes require Simulator Data (<strong>Settings &gt; Simulator Data</strong>, using your phone or the game's APK).</span>
                </div>
              </div>
            </div>
          </section>

          <section class="s-section">
            <h3 class="s-title">Common Badges &amp; Fixes</h3>
            <div class="s-card">
              <div class="s-row">
                <div class="s-text">
                  <strong>Spine 4.2</strong>
                  <span>Older 4.1 mods convert automatically when prepared, or batch-convert via <strong>Settings &gt; Spine 4.2 Update</strong>.</span>
                </div>
              </div>
              <div class="s-row border-top">
                <div class="s-text">
                  <strong>No skeleton</strong>
                  <span>Add the missing skeleton with <strong>Skeleton Fix</strong> in the preview footer or <strong>Settings &gt; Mass Skeleton Fix</strong>.</span>
                </div>
              </div>
              <div class="s-row border-top">
                <div class="s-text">
                  <strong>Damaged file</strong>
                  <span>Incomplete download — re-download the mod archive and extract it again.</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      {/if}
    </section>
  </div>
</Modal>

<style>
  .slash { margin: 0 0.35rem; color: var(--text-dim); font-weight: 400; }
  .crumb { font-weight: 700; }
  .layout { position: relative; display: grid; grid-template-columns: 240px 1fr; gap: 1.1rem; height: 100%; min-height: 0; }
  .layout::before { content: ''; position: absolute; left: 240px; top: 8%; bottom: 8%; width: 1px; margin-left: calc(0.55rem - 1px); background: var(--border-subtle); pointer-events: none; }
  .list { position: relative; display: flex; flex-direction: column; gap: 3px; overflow: hidden; padding: 0.15rem 0.9rem 0.15rem 0; }
  .group { margin: 0.85rem 0 0.2rem 0.9rem; font-size: var(--fs-sm); font-weight: 600; color: var(--text-dim); }
  .item { display: flex; align-items: center; gap: 0.7rem; text-align: left; padding: 0.72rem 0.9rem; border-radius: var(--radius-md); border: 0; background: transparent; color: var(--text-muted); cursor: pointer; }
  .item:hover { background: var(--tint-2); color: var(--text-main); }
  .item strong { color: inherit; font-size: var(--fs-lg); font-weight: 600; white-space: nowrap; }
  .item.active { background: var(--tint-3); color: var(--text-main); }
  .panel { display: flex; flex-direction: column; gap: 0.8rem; min-width: 0; min-height: 0; }

  .border-top { border-top: 1px solid var(--border-subtle); }
  .guide-shot { margin: 0.2rem 0 0; }
  .guide-shot img { width: 100%; height: auto; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); display: block; background: var(--surface-1); }

  .step-num { flex: none; width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; font-size: var(--fs-sm); font-weight: 700; color: var(--primary); background: var(--selected-bg); border: 1px solid color-mix(in srgb, var(--primary) 35%, transparent); }

  .tree { display: flex; flex-direction: column; border: 1px solid var(--border-subtle); border-radius: var(--radius-md); background: var(--surface-1); overflow: hidden; }
  .tree-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.48rem 0.85rem; font-size: var(--fs-sm); color: var(--text-main); }
  .tree-row + .tree-row { border-top: 1px solid var(--border-subtle); }
  .tree-row.indent-1 .tree-name { padding-left: 1.15rem; }
  .tree-row.indent-2 .tree-name { padding-left: 2.3rem; }
  .tree-row.indent-3 .tree-name { padding-left: 3.45rem; }
  .tree-name { display: flex; align-items: center; gap: 0.45rem; min-width: 0; }
  .tree-note { color: var(--text-dim); font-size: var(--fs-xs); white-space: nowrap; }
  .tip-line { font-size: var(--fs-sm); color: var(--text-muted); line-height: 1.45; }

  code { font-family: var(--font-mono); font-size: var(--fs-xs); padding: 0.1rem 0.35rem; border-radius: 4px; background: var(--tint-2); color: var(--text-main); }
  kbd { display: inline-block; min-width: 20px; padding: 1px 6px; text-align: center; font-family: var(--font-mono); font-size: var(--fs-xs); font-weight: 700; color: var(--text-main); background: var(--tint-2); border: 1px solid var(--border-subtle); border-radius: 4px; }
  .multi-pill { display: inline-block; margin-right: 0.3rem; padding: 1px 6px; border-radius: 4px; font-size: var(--fs-xs); font-weight: 700; color: var(--cat-multi); background: color-mix(in srgb, var(--cat-multi) 16%, transparent); border: 1px solid color-mix(in srgb, var(--cat-multi) 40%, transparent); vertical-align: 1px; }

  @media (max-height: 780px) { .list { gap: 2px; } .item { padding: 0.54rem 0.9rem; } .group { margin: 0.55rem 0 0.15rem 0.9rem; } }
  @media (max-height: 640px) { .item { padding: 0.36rem 0.85rem; } .group { margin: 0.35rem 0 0.1rem 0.85rem; } }
</style>
