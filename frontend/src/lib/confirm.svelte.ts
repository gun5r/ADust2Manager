/**
 * The app's own confirmation and notice dialogs, in place of the browser's `confirm()` / `alert()` (which look foreign, cannot follow the
 * theme and block the whole page). `await ask(...)` resolves true on the confirm button and false on cancel, Escape or a click outside;
 * `await notify(...)` shows a message with a single button. One dialog at a time: asking again answers the one on screen with "no".
 * It is drawn by ui/ConfirmDialog.svelte, mounted once in App.svelte.
 */
export interface AskOptions {
  title?: string
  /** Text of the confirm button. */
  confirm?: string
  /** Text of the cancel button; '' hides it (a notice). */
  cancel?: string
  /** The confirm button is red: the action destroys something. */
  danger?: boolean
}

export interface PendingAsk extends AskOptions {
  message: string
  resolve: (ok: boolean) => void
}

export const confirmState = $state<{ pending: PendingAsk | null }>({ pending: null })

export function ask(message: string, options: AskOptions = {}): Promise<boolean> {
  return new Promise((resolve) => {
    confirmState.pending?.resolve(false)
    confirmState.pending = { message, ...options, resolve }
  })
}

export async function notify(message: string, options: AskOptions = {}): Promise<void> {
  await ask(message, { confirm: 'OK', ...options, cancel: '' })
}

export function answer(ok: boolean): void {
  const pending = confirmState.pending
  confirmState.pending = null
  pending?.resolve(ok)
}
