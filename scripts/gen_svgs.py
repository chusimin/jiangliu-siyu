# -*- coding: utf-8 -*-
"""生成苗绣矢量图标库到 images/svg/。颜色直接烘焙进文件，供小程序 <image src> 使用。"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'images', 'svg')
os.makedirs(OUT, exist_ok=True)

def wrap(body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" '
            'viewBox="0 0 100 100">%s</svg>\n' % body)

# —— 首页/通用图标（主色 {c} 占位）——
HOME = {
 'lib': '<g fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"><path d="M50 32 Q34 22 20 28 V74 Q34 68 50 76 Q66 68 80 74 V28 Q66 22 50 32 Z"/><path d="M50 32 V76"/></g><g fill="{c}"><ellipse cx="50" cy="50" rx="2.4" ry="11"/><path d="M48 44 Q36 36 33 47 Q33 56 47 52Z"/><path d="M52 44 Q64 36 67 47 Q67 56 53 52Z"/></g>',
 'heart': '<path d="M50 80 C18 56 16 34 31 27 C42 21 50 31 50 40 C50 31 58 21 69 27 C84 34 82 56 50 80Z" fill="none" stroke="{c}" stroke-width="4"/><path d="M40 50 q10 -10 20 0" fill="none" stroke="#B22122" stroke-width="2.6" stroke-dasharray="3 3"/><line x1="64" y1="22" x2="78" y2="8" stroke="#9A5F2C" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="8" r="2.4" fill="#9A5F2C"/>',
 'ar': '<rect x="30" y="14" width="40" height="72" rx="9" fill="none" stroke="{c}" stroke-width="5"/><path d="M44 74 h12" stroke="{c}" stroke-width="4" stroke-linecap="round"/><path d="M50 32 l3.4 9 9 3.4 -9 3.4 -3.4 9 -3.4 -9 -9 -3.4 9 -3.4Z" fill="{c}"/><circle cx="63" cy="28" r="2.6" fill="{c}"/>',
 'box': '<g fill="none" stroke="{c}" stroke-width="4.4" stroke-linejoin="round"><path d="M24 46 H76 V78 H24Z"/><path d="M24 46 L33 30 H67 L76 46"/><path d="M50 30 V78"/></g><path d="M38 60 l6 -7 6 7" fill="none" stroke="#B22122" stroke-width="3" stroke-linejoin="round"/>',
 'comm': '<g fill="none" stroke="{c}" stroke-width="4.4" stroke-linecap="round"><circle cx="50" cy="34" r="11"/><path d="M33 74 a17 15 0 0 1 34 0"/><circle cx="22" cy="46" r="8" opacity=".85"/><path d="M10 76 a13 11 0 0 1 22 -2" opacity=".85"/><circle cx="78" cy="46" r="8" opacity=".85"/><path d="M68 74 a13 11 0 0 1 22 2" opacity=".85"/></g>',
 'eye': '<path d="M12 50 Q50 20 88 50 Q50 80 12 50Z" fill="none" stroke="{c}" stroke-width="4.4"/><circle cx="50" cy="50" r="14" fill="none" stroke="{c}" stroke-width="3.4"/><circle cx="50" cy="50" r="4.6" fill="#B22122"/><g stroke="#B22122" stroke-width="1.8" stroke-linecap="round"><path d="M50 36V30 M50 70v6 M64 50h6 M30 50h6"/></g>',
 'create': '<g fill="none" stroke="{c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 78 L30 56 L62 24 a8 8 0 0 1 12 12 L42 68 Z"/><path d="M56 30 L68 42"/><path d="M22 78 L34 66"/></g>',
 'fly': '<g fill="{c}"><ellipse cx="50" cy="50" rx="3.4" ry="20"/><circle cx="50" cy="29" r="4.6"/><path d="M47 42 Q18 24 13 44 Q11 62 44 56 Z"/><path d="M53 42 Q82 24 87 44 Q89 62 56 56 Z"/><path d="M47 56 Q22 56 24 76 Q30 90 46 70 Z"/><path d="M53 56 Q78 56 76 76 Q70 90 54 70 Z"/></g><path d="M48 26 q-9 -13 -16 -8 M52 26 q9 -13 16 -8" fill="none" stroke="{c}" stroke-width="1.4"/>',
 'search': '<g fill="none" stroke="{c}" stroke-width="9" stroke-linecap="round"><circle cx="44" cy="44" r="26"/><path d="M64 64 L82 82"/></g>',
 'scanframe': '<g fill="none" stroke="{c}" stroke-width="6" stroke-linecap="round"><path d="M20 36 V26 a6 6 0 0 1 6 -6 H36 M64 20 H74 a6 6 0 0 1 6 6 V36 M80 64 V74 a6 6 0 0 1 -6 6 H64 M36 80 H26 a6 6 0 0 1 -6 -6 V64"/></g><path d="M26 50 H74" stroke="{c}" stroke-width="4" stroke-linecap="round"/>',
}

# —— 太阳纹 / 团花（含 <use>）——
def sun(c):
    rays = ''.join('<use href="#r" transform="rotate(%d 50 50)"/>' % a for a in (45,90,135,180,225,270,315))
    return ('<defs><path id="r" d="M50 41 L46 24 L50 14 L54 24 Z"/></defs>'
            '<g fill="none" stroke="%s" stroke-width="1.4"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="24"/><circle cx="50" cy="50" r="31" stroke-width="1" stroke-dasharray="2 4"/></g>'
            '<g fill="%s"><circle cx="50" cy="50" r="9"/><path d="M50 41 L46 24 L50 14 L54 24 Z"/>%s</g>') % (c, c, rays)
def tuan(c):
    pets = ''.join('<use href="#p" transform="rotate(%d 50 50)"/>' % a for a in (60,120,180,240,300))
    return ('<defs><path id="p" d="M50 43 Q42 26 50 12 Q58 26 50 43Z"/></defs>'
            '<g fill="%s"><circle cx="50" cy="50" r="7"/><path d="M50 43 Q42 26 50 12 Q58 26 50 43Z"/>%s</g>'
            '<circle cx="50" cy="50" r="40" fill="none" stroke="%s" stroke-width="1.2" stroke-dasharray="2 4"/>') % (c, pets, c)

# —— TabBar 图标 ——
TAB = {
 'tab-home': '<ellipse cx="50" cy="30" rx="22" ry="7" fill="none" stroke="{c}" stroke-width="4"/><path d="M28 30 L34 74 a16 6 0 0 0 32 0 L72 30" fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"/><path d="M34 48 H66 M33 60 H67" stroke="{c}" stroke-width="2.6"/><path d="M26 34 l-7 8 M74 34 l7 8" stroke="{c}" stroke-width="3.4" stroke-linecap="round"/>',
 'tab-shop': '<path d="M28 42 H72 L67 80 H33Z" fill="none" stroke="{c}" stroke-width="4.4" stroke-linejoin="round"/><path d="M40 42 V34 a10 10 0 0 1 20 0 V42" fill="none" stroke="{c}" stroke-width="4.4"/><path d="M50 54 l7 7 -7 7 -7 -7Z" fill="{c}"/>',
 'tab-mine': '<g fill="none" stroke="{c}" stroke-width="5" stroke-linecap="round"><circle cx="50" cy="36" r="16"/><path d="M22 82 a28 24 0 0 1 56 0"/></g>',
}

# —— 青蓝苗银配色 ——
OCHRE, CREAM, SHA, SUB, ON = '#3E6BA8', '#EFF4FC', '#B22122', '#6E7891', '#3E6BA8'

def write(name, body):
    open(os.path.join(OUT, name + '.svg'), 'w').write(wrap(body))

# 首页图标（azure 主色；fly 保留朱砂；search/scanframe 用靛蓝）
colors = {'ar': CREAM, 'create': CREAM, 'fly': SHA, 'search': '#1F3D72', 'scanframe': '#1F3D72'}
for k, tpl in HOME.items():
    write(k, tpl.format(c=colors.get(k, OCHRE)))
# 太阳/团花（azure + 银两版）
write('sun', sun(OCHRE)); write('sun-gold', sun('#9FB2D4'))
write('tuan', tuan(OCHRE))
# Tab 图标：常态(sub) + 选中(on)
for k, tpl in TAB.items():
    write(k, tpl.format(c=SUB)); write(k + '-on', tpl.format(c=ON))
# 纹样库 tab 用团花
write('tab-pattern', tuan(SUB)); write('tab-pattern-on', tuan(ON))

print('生成完成：', sorted(os.listdir(OUT)))
