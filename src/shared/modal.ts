import { $, icon } from './ui'
import '../proofs/reference.css'

export const dialog = $('#dialog') as HTMLDialogElement
export function modal(mode: string, title: string, content: string) {
  dialog.className = mode + '-modal'
  dialog.innerHTML = `<div class="dialog-top"><h2 id="modal-heading">${title}</h2><button autofocus aria-label="Close dialog" id="close">${icon('X', 20)}</button></div><div class="dialog-content">${content}</div>`
  dialog.showModal()
  $('#close').onclick = () => dialog.close()
}
