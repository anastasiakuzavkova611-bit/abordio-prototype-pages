import { h } from './vdom.js'

const asset = name => new URL(`../../assets/notifications-figma/${name}`, import.meta.url).href

// Aura List item 802:98 / 802:107, refreshed from Figma on 2026-12-06.
export function notificationListItem({ state = 'Notification unread', notificationTitle = 'Your table is ready in 30 min', notificationCaption = 'Maison Amber', notificationTime = '', unreadCount } = {}) {
  const unread = state === 'Notification unread'
  const count = unreadCount ?? (unread ? 1 : 0)
  return h('div', { className:'aura-notification-item', 'data-node-id':unread?'802:98':'802:107', style:'box-sizing:border-box;width:343px;height:80px;display:flex;align-items:center;gap:12px;padding:16px 20px 16px 16px;border-radius:var(--aura-radius-16,16px);background:#fff;font-family:PT Root UI,Arial,sans-serif;color:#2f3337' },
    h('div', { className:'list-item-media', 'data-name':'Content', style:'box-sizing:border-box;width:44px;height:44px;flex:none;padding:10px;border-radius:16px;background:#f6f7f8;color:#7d7e7f' },
      h('img', { alt:'', src:asset('clock.svg'), width:24, height:24, style:'display:block;width:24px;height:24px' })),
    h('div', { 'data-name':'Layout', style:'box-sizing:border-box;flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;padding:3px 0;white-space:nowrap' },
      h('p', { className:'list-item-title', style:`margin:0;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:20px;font-weight:500` }, notificationTitle),
      h('p', { className:'list-item-caption', style:'margin:0;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:16px;font-weight:500;color:#7d7e7f' }, notificationCaption)),
    h('div', {className:'notification-meta', 'data-name':'Notification metadata',style:'display:flex;flex-direction:column;align-items:flex-end;align-self:center;height:44px;justify-content:space-between;gap:4px;flex:none;min-width:20px'},
      h('span',{className:'notification-time',style:'font-size:12px;line-height:16px;color:#7d7e7f;font-variant-numeric:tabular-nums'},notificationTime),
      count>0 && h('span',{className:'notification-count',style:'display:grid;place-items:center;min-width:20px;height:20px;box-sizing:border-box;padding:2px 5px;border-radius:10px;background:var(--aura-color-background-accent,#ff6c53);color:white;font-size:12px;line-height:16px;font-weight:700'},String(count))))
}
