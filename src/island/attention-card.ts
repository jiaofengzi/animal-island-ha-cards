/**
 * 留意清单卡片：把“需要有人去处理的事”集中列出来，分“马上处理”和“这几天处理”两档。
 * 每件事是一个布尔实体，开着（on）就表示需要留意；数值类的判断（电量 < 50%、滤芯 < 5%）
 * 先在 HA 里用模板二值传感器转换成布尔值。
 *
 *   type: custom:island-attention-card
 *   labels:                         # 推荐：用 HA 标签维护清单，打上标签的实体自动出现
 *     urgent: attention_urgent      # 标签 ID（或名称）；红色，马上处理
 *     soon: attention_soon          # 黄色，这几天处理
 *   entities:                       # 可选：直接列实体，或给标签里的实体改显示名、图标、点击动作
 *     - entity: binary_sensor.front_door
 *       name: 大门开着
 *       level: urgent               # urgent | soon，默认 soon；标签里的实体以标签为准
 *       active_state: "on"          # 哪个状态算“需要留意”，默认 on
 *       icon: mdi:door-open
 *       tap_action: { action: toggle }   # 默认 more-info
 *   title: "{count} 件事需要留意"
 *   subtitle: 处理好后会自动从这里消失
 *   clear_title: 一切正常
 *   clear_subtitle: 没有需要处理的事情
 *
 * 标签方案下，别处要显示件数，用 HA 模板传感器读同样的标签：
 *   {{ (label_entities('attention_urgent') + label_entities('attention_soon')) | select('is_state', 'on') | list | count }}
 */
import { css, html, LitElement, nothing, unsafeCSS } from "lit";
import { TONES } from "./art";
import { ISLAND_FONT_STACK } from "./fonts";
import { registerCustomCard } from "./globals";
import "./state-icon";

export type AttentionLevel = "urgent" | "soon";
const LEVELS: AttentionLevel[] = ["urgent", "soon"];
const LEVEL_TONE: Record<AttentionLevel, string> = { urgent: TONES.red, soon: TONES.yellow };

interface ActionConfig { action: string; [key: string]: unknown }
export interface AttentionEntityConfig {
  entity: string;
  name?: string;
  level?: AttentionLevel;
  active_state?: string;
  icon?: string;
  tap_action?: ActionConfig;
}
export interface AttentionConfig {
  labels?: Partial<Record<AttentionLevel, string>>;
  entities?: (AttentionEntityConfig | string)[];
  title?: string;
  subtitle?: string;
  clear_title?: string;
  clear_subtitle?: string;
}
interface StateObj { entity_id: string; state: string; attributes: Record<string, unknown> & { friendly_name?: string; icon?: string } }
interface RegistryEntry { labels?: string[]; hidden?: boolean }
interface HassLike {
  states: Record<string, StateObj | undefined>;
  entities?: Record<string, RegistryEntry | undefined>;
  themes?: { darkMode?: boolean };
  connection?: { sendMessagePromise<T>(msg: Record<string, unknown>): Promise<T> };
}
export interface AttentionItem { entity: string; name: string; level: AttentionLevel; icon?: string; tap_action?: ActionConfig; stateObj: StateObj }

/**
 * 按配置算出现在需要留意的事：标签里的实体 + 直接列出的实体，去重，只留“开着”的，紧急在前，同档内保持配置顺序。
 * labelIds 把配置里写的标签名换成标签 ID（写的本来就是 ID 时原样返回）。
 */
export function collectAttention(config: AttentionConfig, hass: HassLike, labelIds: (label: string) => string = (l) => l): AttentionItem[] {
  const picked = new Map<string, AttentionEntityConfig & { fromLabel?: boolean }>();
  for (const level of LEVELS) {
    const label = config.labels?.[level];
    if (!label) continue;
    const id = labelIds(label);
    for (const [entity, entry] of Object.entries(hass.entities ?? {})) {
      if (entry?.labels?.includes(id) && !picked.has(entity)) picked.set(entity, { entity, level, fromLabel: true });
    }
  }
  for (const raw of config.entities ?? []) {
    const own = typeof raw === "string" ? { entity: raw } : raw;
    const prev = picked.get(own.entity);
    // 标签决定档位；直接列出的只补充显示名、图标、点击动作和判断状态。
    picked.set(own.entity, prev?.fromLabel ? { ...prev, ...own, level: prev.level } : { ...own, level: own.level ?? "soon" });
  }
  const items: AttentionItem[] = [];
  for (const rule of picked.values()) {
    const stateObj = hass.states[rule.entity];
    if (!stateObj || stateObj.state !== (rule.active_state ?? "on")) continue;
    items.push({
      entity: rule.entity,
      name: rule.name ?? stateObj.attributes.friendly_name ?? rule.entity,
      level: rule.level === "urgent" ? "urgent" : "soon",
      icon: rule.icon,
      tap_action: rule.tap_action,
      stateObj,
    });
  }
  return items.sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));
}

class IslandAttentionCard extends LitElement {
  static properties = { _config: { state: true }, _items: { state: true }, _labelMap: { state: true } };
  declare _config: AttentionConfig;
  declare _items: AttentionItem[];
  /** 标签名 → 标签 ID。读不到标签列表（非管理员）时为空，配置里就得写 ID。 */
  declare _labelMap: Record<string, string>;
  private _hass?: HassLike;
  private _labelsRequested = false;
  private _seen = new Set<string>();
  private _fresh = new Set<string>();

  constructor() {
    super();
    this._config = {};
    this._items = [];
    this._labelMap = {};
  }

  static getStubConfig() {
    return { labels: { urgent: "attention_urgent", soon: "attention_soon" } };
  }

  setConfig(config: AttentionConfig) {
    if (!config || (!config.labels && !config.entities)) throw new Error("island-attention-card 需要 labels 或 entities");
    for (const level of Object.keys(config.labels ?? {})) {
      if (!LEVELS.includes(level as AttentionLevel)) throw new Error(`labels 只认 urgent / soon，不认 ${level}`);
    }
    for (const e of config.entities ?? []) {
      const entity = typeof e === "string" ? e : e?.entity;
      if (!entity || !entity.includes(".")) throw new Error("entities 里每一项都要有 entity");
    }
    this._config = config;
    this._refresh();
  }

  set hass(h: HassLike) {
    this._hass = h;
    this.toggleAttribute("data-dark", Boolean(h?.themes?.darkMode));
    this._loadLabels();
    this._refresh();
  }

  private _loadLabels() {
    const names = Object.values(this._config.labels ?? {});
    if (this._labelsRequested || !names.length || !this._hass?.connection) return;
    this._labelsRequested = true;
    this._hass.connection
      .sendMessagePromise<{ label_id: string; name: string }[]>({ type: "config/label_registry/list" })
      .then((list) => {
        this._labelMap = Object.fromEntries(list.map((l) => [l.name, l.label_id]));
        this._refresh();
      })
      .catch(() => { /* 非管理员读不到标签列表：配置里写标签 ID 即可 */ });
  }

  private _refresh() {
    if (!this._hass) return;
    const next = collectAttention(this._config, this._hass, (l) => this._labelMap[l] ?? l);
    const prev = this._items;
    const same = next.length === prev.length && next.every((it, i) => it.entity === prev[i].entity && it.stateObj === prev[i].stateObj && it.name === prev[i].name);
    if (same) return;
    // 第一次渲染时已有的条目不播出现动画；之后新出现的才播。
    const first = !this.hasUpdated;
    this._fresh = new Set(first ? [] : next.filter((it) => !this._seen.has(it.entity)).map((it) => it.entity));
    this._seen = new Set(next.map((it) => it.entity));
    this._items = next;
  }

  getCardSize() { return 2 + this._items.length; }
  getGridOptions() { return { columns: 12, rows: "auto", min_columns: 6 }; }

  private _tap(item: AttentionItem) {
    this.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: true,
      composed: true,
      detail: { config: { entity: item.entity, tap_action: item.tap_action ?? { action: "more-info" } }, action: "tap" },
    }));
  }

  protected render() {
    const c = this._config;
    const items = this._items;
    const n = items.length;
    const level: AttentionLevel | "clear" = n === 0 ? "clear" : items[0].level;
    const tone = level === "clear" ? TONES.green : LEVEL_TONE[level];
    const title = n === 0 ? (c.clear_title ?? "一切正常") : (c.title ?? "{count} 件事需要留意").split("{count}").join(String(n));
    const subtitle = n === 0 ? (c.clear_subtitle ?? "没有需要处理的事情") : (c.subtitle ?? "处理好后会自动从这里消失");
    return html`
      <ha-card data-level=${level} style="--accent:${tone}">
        <div class="head">
          <island-state-icon class="badge" .icon=${n ? "island:bell" : "island:leaf"} .inactive=${false} style="--icon-color:${tone}"></island-state-icon>
          <div class="title" role="status" aria-live="polite">${title}</div>
          ${subtitle ? html`<div class="subtitle">${subtitle}</div>` : nothing}
        </div>
        ${n
          ? html`<div class="list">
              ${items.map((it) => html`
                <button type="button" class="item ${it.level} ${this._fresh.has(it.entity) ? "fresh" : ""}" style="--tone:${LEVEL_TONE[it.level]}" @click=${() => this._tap(it)}>
                  <island-state-icon .hass=${this._hass} .stateObj=${it.stateObj} .icon=${it.icon} .inactive=${false} style="--icon-color:${LEVEL_TONE[it.level]}"></island-state-icon>
                  <span class="name">${it.name}</span>
                  <span class="tag">${it.level === "urgent" ? "马上" : "这几天"}</span>
                </button>`)}
            </div>`
          : nothing}
      </ha-card>`;
  }

  static styles = css`
    :host {
      display: block;
      --ink: #5b4128; --ink-soft: #8a7356; --paper: #fffaf0; --paper-hi: #ffffff; --edge: #e5d7b5;
    }
    :host([data-dark]) { --ink: #f5eedb; --ink-soft: #c9c0a8; --paper: #2d3a5e; --paper-hi: #34436b; --edge: #18203a; }
    ha-card {
      padding: 16px 12px 12px;
      border: none;
      border-radius: var(--ha-card-border-radius, 28px);
      color: var(--ink);
      font-family: ${unsafeCSS(ISLAND_FONT_STACK)};
      background-color: color-mix(in srgb, var(--accent) 26%, var(--paper));
      background-image: radial-gradient(color-mix(in srgb, var(--accent) 34%, transparent) 1.7px, transparent 2.3px);
      background-size: 18px 18px;
      background-position: 5px 5px;
      box-shadow: 0 5px 0 color-mix(in srgb, var(--accent) 55%, var(--edge)), 0 14px 22px -10px rgba(91, 65, 40, .32);
      transition: background-color .35s cubic-bezier(.4, 0, .2, 1), box-shadow .35s cubic-bezier(.4, 0, .2, 1);
    }
    /* 一切正常：素纸卡，颜色只留在叶子图标上 */
    ha-card[data-level="clear"] { background-color: var(--paper); background-image: none; box-shadow: 0 5px 0 var(--edge), 0 14px 22px -10px rgba(91, 65, 40, .32); }
    :host([data-dark]) ha-card {
      background-color: var(--paper);
      background-image: radial-gradient(color-mix(in srgb, var(--accent) 22%, transparent) 1.7px, transparent 2.3px);
      box-shadow: 0 6px 0 var(--accent), 0 14px 22px -10px rgba(0, 0, 0, .5);
    }
    :host([data-dark]) ha-card[data-level="clear"] { background-image: none; box-shadow: 0 6px 0 var(--edge), 0 14px 22px -10px rgba(0, 0, 0, .5); }
    .head { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; padding: 0 8px 4px; }
    .badge { --island-icon-size: 52px; margin-bottom: 6px; }
    .title { font-size: 16px; font-weight: 900; line-height: 1.3; font-variant-numeric: tabular-nums; }
    .subtitle { font-size: 12px; font-weight: 700; color: var(--ink-soft); line-height: 1.4; }
    .list { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
    .item {
      display: flex; align-items: center; gap: 12px;
      width: 100%; min-height: 56px; box-sizing: border-box;
      padding: 8px 12px 8px 8px;
      border: none; border-radius: 20px;
      background: var(--paper-hi);
      box-shadow: 0 4px 0 color-mix(in srgb, var(--tone) 55%, var(--edge));
      color: var(--ink); font: inherit; text-align: left;
      cursor: pointer; -webkit-tap-highlight-color: transparent;
    }
    .item island-state-icon { --island-icon-size: 40px; transition: transform .14s cubic-bezier(.4, 0, .2, 1); }
    .item:active island-state-icon { transform: scale(.96); }
    .name { flex: 1; min-width: 0; font-size: 15px; font-weight: 800; line-height: 1.35; }
    .tag {
      flex: none; padding: 3px 10px; border-radius: 999px;
      font-size: 12px; font-weight: 800;
      background: color-mix(in srgb, var(--tone) 22%, var(--paper-hi));
      color: color-mix(in srgb, var(--tone) 45%, #4a3520);
    }
    :host([data-dark]) .tag { background: var(--tone); color: #2a2316; }
    .item:focus-visible { outline: 3px solid #ffcc3d; outline-offset: 2px; }
    @media (prefers-reduced-motion: no-preference) {
      .fresh { animation: island-in .35s cubic-bezier(.4, 0, .2, 1); }
    }
    @keyframes island-in { from { opacity: 0; transform: scale(.96); } to { opacity: 1; transform: scale(1); } }
  `;
}

if (!customElements.get("island-attention-card")) customElements.define("island-attention-card", IslandAttentionCard);
registerCustomCard({ type: "island-attention-card", name: "Animal Island 留意清单", description: "把需要处理的事分“马上 / 这几天”两档列出来，可按 HA 标签自动收集。" });
