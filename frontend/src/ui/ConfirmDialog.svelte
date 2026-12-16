<script lang="ts">
  import Modal from './Modal.svelte'
  import Button from './Button.svelte'
  import { answer, confirmState } from '../lib/confirm.svelte'

  const pending = $derived(confirmState.pending)

  /** While the dialog is open it owns the keyboard: Escape says no, and no other window or the preview underneath reacts to the keys. */
  function onKey(e: KeyboardEvent) {
    if (!confirmState.pending || e.key === 'Tab') return
    e.stopPropagation()
    if (e.key === 'Escape') { e.preventDefault(); answer(false) }
  }
</script>

<svelte:window onkeydowncapture={onKey} />

{#if pending}
  <Modal label={pending.title ?? 'Confirm'} width="460px" footerJustify="flex-end" onClose={() => answer(false)}>
    {#snippet title()}{pending.title ?? (pending.cancel === '' ? 'Notice' : 'Please confirm')}{/snippet}
    <p class="message" data-ui="confirm-message">{pending.message}</p>
    {#snippet footer()}
      {#if pending.cancel !== ''}<Button variant="secondary" size="sm" data-ui="confirm-cancel" onclick={() => answer(false)}>{pending.cancel ?? 'Cancel'}</Button>{/if}
      <!-- svelte-ignore a11y_autofocus -->
      <Button variant={pending.danger ? 'danger' : 'primary'} size="sm" autofocus data-ui="confirm-ok" onclick={() => answer(true)}>{pending.confirm ?? (pending.cancel === '' ? 'OK' : 'Continue')}</Button>
    {/snippet}
  </Modal>
{/if}

<style>
  .message { margin: 0; font-size: var(--fs-md); line-height: 1.55; color: var(--text-main); white-space: pre-line; overflow-wrap: anywhere; }
</style>
