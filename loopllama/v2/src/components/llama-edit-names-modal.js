// llama-edit-names-modal.js -- modal to edit many video names at once.
//
// Events fired (composed, bubbling):
//   ll-update-video-names  { changes: [{ id, name }] }
//     -- only edited names; names are already whitespace-normalized
//
// API:
//   show(videos) / hide()  -- videos: Array of Video objects
//
// Behavior:
//   - Rows are sorted alphabetically so a series lines up together.
//   - The filter matches the original names (not the edits in progress), so
//     a row never disappears while it is being edited. Edits survive filter
//     changes; Save applies all of them, visible or not.
//   - Esc or Cancel with unsaved edits arms a discard: a second Esc or a
//     click on Discard closes without saving.
//
// Keys:
//   Filter box:  Enter / Down  -- first visible row
//   Row inputs:  Up / Down     -- previous / next row (Up from the top
//                                 row returns to the filter)
//   Anywhere:    Cmd/Ctrl+Enter -- save

import { LitElement, html, css } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { matchesAllWords, normalizeSpace } from '../format.js';
import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/input/input.js';
import './llama-modal.js';

class LlamaEditNamesModal extends LitElement {
  static styles = css`
    .filter-wrap {
      margin-bottom: 0.75rem;
    }
    .count {
      font-size: var(--ll-text-xs, 0.75rem);
      color: var(--ll-text-dim, #aaa);
      text-align: right;
      margin: -0.5rem 0 0.4rem;
    }
    .name-list {
      max-height: 520px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding: 2px;
    }
    .name-row {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.15rem 0.3rem;
      border-left: 3px solid transparent;
    }
    .name-row.changed {
      border-left-color: var(--ll-accent-warm, #e3a857);
    }
    .name-row sl-input {
      flex: 1;
    }
    .video-id {
      font-family: monospace;
      font-size: var(--ll-text-sm, 0.85rem);
      color: var(--ll-text-muted, #666);
      width: 8.5rem;
      flex-shrink: 0;
    }
    .empty {
      color: var(--ll-text-muted, #666);
      font-size: var(--ll-text-sm, 0.85rem);
      padding: 0.5rem;
    }
    .error {
      color: var(--sl-color-danger-600, #c0392b);
      font-size: var(--ll-text-sm, 0.85rem);
      margin-top: 0.5rem;
      min-height: 1.2em;
    }
  `;

  static properties = {
    _rows:           { state: true },
    _filter:         { state: true },
    _error:          { state: true },
    _discardArmed:   { state: true },
  };

  constructor() {
    super();
    this._rows         = [];   // [{ id, original, value }], alpha by original
    this._filter       = '';
    this._error        = '';
    this._discardArmed = false;
  }

  show(videos) {
    this._rows = videos
      .map(v => ({ id: v.id, original: v.name ?? '', value: v.name ?? '' }))
      .sort((a, b) => a.original.toLowerCase().localeCompare(b.original.toLowerCase()));
    this._filter       = '';
    this._error        = '';
    this._discardArmed = false;
    this.renderRoot.querySelector('llama-modal')?.show();
  }

  hide() {
    this.renderRoot.querySelector('llama-modal')?.hide();
  }

  // --- Derived state ---

  _isChanged(row) {
    return row.value !== row.original;
  }

  _changedRows() {
    return this._rows.filter(r => this._isChanged(r));
  }

  // Same matching as the video picker: every filter word in the (original)
  // name, or the whole filter in the ID.
  _visibleRows() {
    const q = normalizeSpace(this._filter).toLowerCase();
    return this._rows.filter(r =>
      matchesAllWords(r.original, q) || r.id.toLowerCase().includes(q)
    );
  }

  _countLabel(shown, total) {
    if (!this._filter.trim()) return `${total} video${total === 1 ? '' : 's'}`;
    return `${shown} of ${total}`;
  }

  // --- Focus helpers ---

  _rowInputs() {
    return [...this.renderRoot.querySelectorAll('.name-row sl-input')];
  }

  _focusFilter() {
    this.renderRoot.querySelector('.filter-wrap sl-input')?.focus();
  }

  _focusRow(idx) {
    this._rowInputs()[idx]?.focus();
  }

  _onInitialFocus() {
    this._focusFilter();
  }

  // --- Event handlers ---

  _onFilterInput(e) {
    this._filter = e.target.value;
  }

  _onFilterKeyDown(e) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) return; // handled by _onKeyDown
    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault();
      this._focusRow(0);
    }
  }

  _onRowInput(row, e) {
    row.value = e.target.value;
    this._rows = [...this._rows];
    this._error = '';
    this._discardArmed = false;
  }

  _onRowKeyDown(idx, e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this._focusRow(idx + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (idx === 0) this._focusFilter();
      else this._focusRow(idx - 1);
    }
  }

  // Cmd/Ctrl+Enter saves from anywhere in the modal.
  // Esc with unsaved edits is handled here rather than via sl-request-close:
  // in browsers with CloseWatcher, Shoelace's watcher is spent once a close
  // request is cancelled, so a second Esc would never reach the dialog.
  // Cancelling the keydown keeps the watcher (or Shoelace's document
  // listener) from seeing this Esc at all.
  _onKeyDown(e) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      this._save();
    } else if (e.key === 'Escape' && this._changedRows().length) {
      e.preventDefault();
      e.stopPropagation();
      if (this._discardArmed) this.hide();
      else this._armDiscard();
    }
  }

  // Overlay click or the dialog's close button (and Esc, as a fallback).
  // With unsaved edits, the first request arms the discard; the second one is
  // allowed through.
  _onRequestClose(e) {
    if (!this._changedRows().length || this._discardArmed) return;
    e.preventDefault();
    this._armDiscard();
  }

  _onCancel() {
    if (this._changedRows().length && !this._discardArmed) {
      this._armDiscard();
      return;
    }
    this.hide();
  }

  _armDiscard() {
    const n = this._changedRows().length;
    this._discardArmed = true;
    this._error = `${n} unsaved change${n === 1 ? '' : 's'}. Press Esc or Discard again to discard.`;
  }

  _save() {
    const changed = this._changedRows();
    if (!changed.length) return;
    const changes = changed.map(r => ({ id: r.id, name: normalizeSpace(r.value) }));
    if (changes.some(c => !c.name)) {
      this._error = 'Names cannot be empty.';
      return;
    }
    this.dispatchEvent(new CustomEvent('ll-update-video-names', {
      detail:   { changes },
      bubbles:  true,
      composed: true,
    }));
    this.hide();
  }

  // --- Render ---

  render() {
    const visible = this._visibleRows();
    const nChanged = this._changedRows().length;
    return html`
      <llama-modal
        label="Edit video names"
        width="56rem"
        @ll-modal-initial-focus=${this._onInitialFocus}
        @sl-request-close=${this._onRequestClose}
        @keydown=${this._onKeyDown}
      >
        <div class="filter-wrap">
          <sl-input
            autocomplete="off"
            placeholder="Filter by name or ID"
            .value=${this._filter}
            @sl-input=${this._onFilterInput}
            @keydown=${this._onFilterKeyDown}
            clearable
          ></sl-input>
        </div>
        <div class="count">${this._countLabel(visible.length, this._rows.length)}</div>
        <div class="name-list">
          ${visible.length
            ? repeat(visible, r => r.id, (r, i) => html`
                <div class="name-row ${this._isChanged(r) ? 'changed' : ''}">
                  <sl-input
                    size="small"
                    autocomplete="off"
                    .value=${r.value}
                    @sl-input=${e => this._onRowInput(r, e)}
                    @keydown=${e => this._onRowKeyDown(i, e)}
                  ></sl-input>
                  <span class="video-id">${r.id}</span>
                </div>`)
            : html`<div class="empty">No videos match.</div>`}
        </div>
        <div class="error">${this._error}</div>
        <div slot="footer">
          <sl-button @click=${this._onCancel}>${this._discardArmed ? 'Discard' : 'Cancel'}</sl-button>
          <sl-button variant="primary" ?disabled=${!nChanged} @click=${this._save}>
            ${nChanged ? `Save ${nChanged} change${nChanged === 1 ? '' : 's'}` : 'Save'}
          </sl-button>
        </div>
      </llama-modal>
    `;
  }
}

customElements.define('llama-edit-names-modal', LlamaEditNamesModal);
