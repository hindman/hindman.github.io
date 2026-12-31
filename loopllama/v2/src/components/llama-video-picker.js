// llama-video-picker.js -- modal to pick a known video, with name filter.
//
// Props:
//   videos:         Array of Video objects
//   currentVideoId: string | null  -- highlights the active video
//   stashes:        Object (keyed by video id)
//   mode:           'switch' | 'delete' | 'restore'  (default: 'switch')
//
// Events fired (composed, bubbling):
//   ll-pick-video    { videoId: string }  -- mode='switch': user selected a video
//   ll-delete-video  { id: string }       -- mode='delete': user selected a video to delete
//   ll-restore-video { id: string }       -- mode='restore': user selected a video to unstash
//
// API:
//   show(mode?) / hide()

import { LitElement, html, css } from 'lit';
import { FilterPickerMixin } from './filter-picker-mixin.js';
import { matchesAllWords, normalizeSpace } from '../format.js';
import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/input/input.js';
import '@shoelace-style/shoelace/dist/components/tooltip/tooltip.js';
import './llama-modal.js';

class LlamaVideoPicker extends FilterPickerMixin(LitElement) {
  static styles = css`
    :host {
      --width: 52rem;
    }
    .filter-wrap {
      margin-bottom: 0.75rem;
    }
    .count {
      font-size: var(--ll-text-xs, 0.75rem);
      color: var(--ll-text-dim, #aaa);
      text-align: right;
      margin: -0.5rem 0 0.4rem;
    }
    .video-list {
      max-height: 520px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    .video-row {
      cursor: pointer;
      padding: 0.4rem 0.6rem;
      border-radius: var(--ll-radius, 3px);
      border: 1px solid var(--ll-border, #444);
    }
    .video-row:hover {
      background: var(--ll-surface-raised, #2a2a2a);
      border-color: var(--ll-accent, #7ec8e3);
    }
    .video-row.selected {
      background: var(--ll-surface-raised, #2a2a2a);
      border-color: var(--ll-accent, #7ec8e3);
      outline: none;
    }
    .video-row.mode-delete:hover,
    .video-row.mode-delete.selected {
      border-color: var(--sl-color-danger-600, #c0392b);
    }
    .video-row.mode-restore:hover,
    .video-row.mode-restore.selected {
      border-color: var(--sl-color-danger-600, #c0392b);
    }
    .video-primary {
      font-size: var(--ll-text-base, 1.05rem);
    }
    .video-sub {
      font-size: var(--ll-text-sm, 0.85rem);
      color: var(--ll-text-dim, #aaa);
      margin-top: 0.1rem;
    }
    .video-suffix {
      color: var(--ll-accent-warm, #e3a857);
    }
    .empty {
      color: var(--ll-text-muted, #666);
      font-size: var(--ll-text-sm, 0.85rem);
      padding: 0.5rem;
    }
    .restore-info {
      margin: -1.25rem 0 1rem;
    }
    .help-icon {
      font-size: var(--ll-text-xs, 0.75rem);
      color: var(--ll-text-dim, #aaa);
      cursor: default;
    }
  `;

  static properties = {
    videos:         { type: Array },
    currentVideoId: { type: String },
    mode:           { type: String },
    stashes:        { type: Object },
    _sortMode:      { state: true },
  };

  constructor() {
    super();
    this.videos         = [];
    this.currentVideoId = null;
    this.mode           = 'switch';
    this.stashes        = {};
    this._sortMode      = 'recent';
  }

  get _listClass() { return 'video-list'; }
  get _rowClass()  { return 'video-row'; }

  show(mode = 'switch', sortMode = 'recent') {
    this._sortMode = sortMode;
    super.show(mode);
  }

  _onInitialFocus() {
    this.renderRoot.querySelector('.video-list')?.scrollTo(0, 0);
    super._onInitialFocus();
  }

  _select(video) {
    if (this.mode === 'delete') {
      this.dispatchEvent(new CustomEvent('ll-delete-video', {
        detail: { id: video.id },
        bubbles: true,
        composed: true,
      }));
    } else if (this.mode === 'restore') {
      this.dispatchEvent(new CustomEvent('ll-restore-video', {
        detail: { id: video.id },
        bubbles: true,
        composed: true,
      }));
    } else {
      this.dispatchEvent(new CustomEvent('ll-pick-video', {
        detail: { videoId: video.id },
        bubbles: true,
        composed: true,
      }));
    }
    this.hide();
  }

  // Sort order (alpha): current video first, then named videos alphabetically,
  // then unnamed videos in original arrival order.
  _sortedAlpha() {
    const currentId = this.currentVideoId;
    return [...this.videos].sort((a, b) => {
      if (a.id === currentId) return -1;
      if (b.id === currentId) return 1;
      const aName = a.name;
      const bName = b.name;
      if (aName && !bName) return -1;
      if (!aName && bName) return 1;
      if (aName && bName) return aName.toLowerCase().localeCompare(bName.toLowerCase());
      return 0; // both unnamed: preserve arrival order (stable sort)
    });
  }

  // Sort order (recent): current video first, then by last_opened descending,
  // then never-opened videos in alpha order at the bottom.
  _sortedRecent() {
    const currentId = this.currentVideoId;
    return [...this.videos].sort((a, b) => {
      if (a.id === currentId) return -1;
      if (b.id === currentId) return 1;
      const aT = a.last_opened ?? 0;
      const bT = b.last_opened ?? 0;
      if (aT !== bT) return bT - aT;
      // Tie (both never opened): fall back to alpha by name.
      return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
    });
  }

  _sorted() {
    return this._sortMode === 'alpha' ? this._sortedAlpha() : this._sortedRecent();
  }

  // In restore mode: build list from stash values, sorted alpha by name then id.
  _stashEntries() {
    return Object.values(this.stashes).sort((a, b) => {
      const aKey = a.name.toLowerCase();
      const bKey = b.name.toLowerCase();
      return aKey.localeCompare(bKey);
    });
  }

  // Videos in the current mode's list, before filtering.
  _base() {
    return this.mode === 'restore' ? this._stashEntries() : this._sorted();
  }

  // A video matches if every word of the filter appears in its name (any
  // order), or if the whole filter appears in its ID. Words are not matched
  // against IDs individually: short words like "6" would hit random IDs.
  _filtered() {
    const q = normalizeSpace(this._filter).toLowerCase();
    return this._base().filter(v =>
      matchesAllWords(v.name, q) || v.id.toLowerCase().includes(q)
    );
  }

  // Count line: "108 videos", or "9 of 108" while filtering.
  _countLabel(shown, total) {
    if (!this._filter.trim()) return `${total} video${total === 1 ? '' : 's'}`;
    return `${shown} of ${total}`;
  }

  // Preferred display label: name or em-dash if unnamed.
  _primaryLabel(v) {
    return v.name;
  }

  // Secondary label: always the video ID.
  _subLabel(v) {
    return v.id;
  }

  render() {
    const filtered   = this._filtered();
    const isDelete   = this.mode === 'delete';
    const isRestore  = this.mode === 'restore';
    const title = isDelete ? 'Delete video' : isRestore ? 'Unstash video' : 'Open video';
    const libraryIds = isRestore ? new Set(this.videos.map(v => v.id)) : null;
    return html`
      <llama-modal label=${title} @ll-modal-initial-focus=${this._onInitialFocus}>
        ${isRestore ? html`
          <div class="restore-info">
            <sl-tooltip content="Restores a video to a saved copy from before the last deletion, replacement, or unstash. Videos marked [not in library] were deleted and will be re-added.">
              <span class="help-icon">ⓘ</span>
            </sl-tooltip>
          </div>` : ''}
        <div class="filter-wrap">
          <sl-input autocomplete="off"
            placeholder="Filter by name or ID"
            .value=${this._filter}
            @sl-input=${this._onFilterInput}
            @keydown=${this._onFilterKeyDown}
            autocomplete="off"
            clearable
          ></sl-input>
        </div>
        <div class="count">${this._countLabel(filtered.length, this._base().length)}</div>
        <div class="video-list">
          ${filtered.length
            ? filtered.map((v, i) => {
                const notInLib = isRestore && !libraryIds.has(v.id);
                return html`
                <div
                  class="video-row
                    ${isDelete ? 'mode-delete' : isRestore ? 'mode-restore' : ''}
                    ${i === this._selIdx ? 'selected' : ''}"
                  @click=${() => this._select(v)}
                >
                  <div class="video-primary">${this._primaryLabel(v)}</div>
                  <div class="video-sub">${v.id}${v.id === this.currentVideoId
                    ? html`<span class="video-suffix"> [current]</span>`
                    : ''}${notInLib
                    ? html`<span class="video-suffix"> [not in library]</span>`
                    : ''}</div>
                </div>`;
              })
            : html`<div class="empty">No videos match.</div>`}
        </div>
      </llama-modal>
    `;
  }
}

customElements.define('llama-video-picker', LlamaVideoPicker);
