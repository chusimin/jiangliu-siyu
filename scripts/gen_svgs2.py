# -*- coding: utf-8 -*-
"""扩充共享矢量素材：纹样母题 + 个人中心菜单图标 + 通用 UI 图标。风格沿用 gen_svgs.py。"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'images', 'svg')
os.makedirs(OUT, exist_ok=True)
def wrap(b): return '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">%s</svg>\n' % b
def write(n, b): open(os.path.join(OUT, n + '.svg'), 'w').write(wrap(b))

OCHRE, SHA, SUB, CREAM = '#B5763A', '#B22122', '#8A7355', '#F6EFDF'

# —— 纹样母题 ——
MOTIF = {
 'dragon': '<g fill="none" stroke="{c}" stroke-width="3.4" stroke-linecap="round"><path d="M16 64 Q30 40 50 50 Q72 61 84 38"/><path d="M84 38 q-9 -2 -13 4 M84 38 q2 -9 -4 -13"/><path d="M22 60 l-7 9 M30 54 l-6 9 M40 52 l-5 9 M52 52 l-4 9 M64 54 l-4 9 M74 50 l-4 9"/></g><circle cx="80" cy="40" r="2" fill="{c}"/>',
 'hui':    '<g fill="none" stroke="{c}" stroke-width="3.4" stroke-linejoin="round"><rect x="20" y="20" width="60" height="60" opacity=".3"/><path d="M32 32 h36 v36 h-22 v-20 h12 v10"/></g>',
 'ling':   '<g fill="none" stroke="{c}" stroke-width="3"><path d="M50 12 L82 50 L50 88 L18 50 Z"/><path d="M50 30 L68 50 L50 70 L32 50 Z"/></g><circle cx="50" cy="50" r="5" fill="{c}"/>',
 'fish':   '<g fill="none" stroke="{c}" stroke-width="3.4" stroke-linejoin="round"><path d="M18 50 Q40 26 64 40 Q80 48 84 50 Q80 52 64 60 Q40 74 18 50 Z"/><path d="M84 50 l12 -9 0 18 z"/><path d="M50 38 q5 12 0 24"/></g><circle cx="34" cy="46" r="2.6" fill="{c}"/>',
}
for k, t in MOTIF.items():
    write(k, t.format(c=OCHRE))

# —— 个人中心菜单图标（赭石线性）——
MENU = {
 'm-wallet':   '<g fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"><path d="M18 34 h64 v14 a6 6 0 0 0 0 12 v6 h-64 v-6 a6 6 0 0 0 0 -12 z"/><path d="M46 34 v32" stroke-dasharray="3 5"/></g>',
 'm-booking':  '<g fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"><rect x="20" y="26" width="60" height="56" rx="8"/><path d="M20 42 H80 M34 20 V32 M66 20 V32"/><path d="M40 60 l8 8 14 -16"/></g>',
 'm-medal':    '<g fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"><circle cx="50" cy="40" r="20"/><path d="M40 56 L34 84 L50 74 L66 84 L60 56"/></g><path d="M50 32 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 z" fill="{c}"/>',
 'm-about':    '<g fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"><rect x="24" y="20" width="52" height="60" rx="6"/><path d="M36 36 H64 M36 50 H64 M36 64 H54"/></g>',
 'm-feedback': '<g fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"><path d="M20 30 h60 v36 h-42 l-14 12 z"/><path d="M34 44 H66 M34 54 H56"/></g>',
 'm-service':  '<g fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"><path d="M26 52 v-4 a24 24 0 0 1 48 0 v4"/><rect x="18" y="52" width="14" height="22" rx="6"/><rect x="68" y="52" width="14" height="22" rx="6"/><path d="M76 74 a14 9 0 0 1 -18 7"/></g>',
 'm-setting':  '<g fill="none" stroke="{c}" stroke-width="4"><circle cx="50" cy="50" r="11"/><circle cx="50" cy="50" r="23" stroke-dasharray="6 8"/></g>',
 'm-star':     '<path d="M50 18 l9 22 24 2 -18 16 6 24 -21 -13 -21 13 6 -24 -18 -16 24 -2 z" fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"/>',
}
for k, t in MENU.items():
    write(k, t.format(c=OCHRE))

# —— 通用 UI ——
write('plus',    '<g fill="none" stroke="%s" stroke-width="6" stroke-linecap="round"><circle cx="50" cy="50" r="30"/><path d="M50 38 V62 M38 50 H62"/></g>' % OCHRE)
write('send',    '<path d="M18 50 L82 22 L62 82 L48 56 Z M48 56 L82 22" fill="none" stroke="%s" stroke-width="5" stroke-linejoin="round"/>' % CREAM)
write('refresh', '<g fill="none" stroke="%s" stroke-width="5" stroke-linecap="round"><path d="M76 40 a30 30 0 1 0 5 18"/><path d="M76 22 v20 h-20"/></g>' % SUB)
write('chevron', '<path d="M40 28 L64 50 L40 72" fill="none" stroke="%s" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' % SUB)
write('back',    '<path d="M60 28 L36 50 L60 72" fill="none" stroke="%s" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' % '#6B4A2F')

print('扩充完成，共', len(os.listdir(OUT)), '个 svg')
