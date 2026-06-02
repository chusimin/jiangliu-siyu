# -*- coding: utf-8 -*-
"""抠图：去除 IP 形象白底 -> 透明 PNG。
策略：从四边做 BFS 洪水填充，只穿过"接近纯白"的连通区域 -> 判定为背景。
这样能保留人物内部的白色元素（银冠、珍珠、白边），不会被一刀切掉。
"""
from PIL import Image, ImageFilter
import numpy as np
from collections import deque
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def flood_bg(arr, tol=42):
    """返回与边界连通的近白背景 mask。arr: HxWx4 uint8"""
    h, w = arr.shape[:2]
    rgb = arr[:, :, :3].astype(np.int32)
    dist = np.sqrt(((255 - rgb) ** 2).sum(axis=2))   # 到纯白的欧氏距离
    white = dist < tol
    visited = np.zeros((h, w), bool)
    dq = deque()
    # 四边种子
    for x in range(w):
        for y in (0, h - 1):
            if white[y, x] and not visited[y, x]:
                visited[y, x] = True; dq.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if white[y, x] and not visited[y, x]:
                visited[y, x] = True; dq.append((y, x))
    wv = white  # local ref
    vv = visited
    while dq:
        y, x = dq.popleft()
        if y > 0 and wv[y-1, x] and not vv[y-1, x]:
            vv[y-1, x] = True; dq.append((y-1, x))
        if y < h-1 and wv[y+1, x] and not vv[y+1, x]:
            vv[y+1, x] = True; dq.append((y+1, x))
        if x > 0 and wv[y, x-1] and not vv[y, x-1]:
            vv[y, x-1] = True; dq.append((y, x-1))
        if x < w-1 and wv[y, x+1] and not vv[y, x+1]:
            vv[y, x+1] = True; dq.append((y, x+1))
    return visited

def dilate(mask, it=1):
    m = mask.copy()
    for _ in range(it):
        d = m.copy()
        d[1:, :]  |= m[:-1, :]
        d[:-1, :] |= m[1:, :]
        d[:, 1:]  |= m[:, :-1]
        d[:, :-1] |= m[:, 1:]
        m = d
    return m

def cutout(img, tol=42, halo=1):
    arr = np.array(img.convert('RGBA'))
    bg = flood_bg(arr, tol)
    bg = dilate(bg, halo)              # 多吃 1px，消除白边光晕
    arr[bg, 3] = 0
    out = Image.fromarray(arr)
    a = out.split()[3].filter(ImageFilter.GaussianBlur(0.8))  # 边缘羽化
    out.putalpha(a)
    bbox = out.getbbox()               # 裁到内容边界
    if bbox:
        out = out.crop(bbox)
    return out

def find_middle_band(img, tol=42, min_frac=0.012):
    """三联图：按列的内容占比找到中间那个人物的横向范围。"""
    arr = np.array(img.convert('RGB')).astype(np.int32)
    dist = np.sqrt(((255 - arr) ** 2).sum(axis=2))
    content = (dist >= tol)                       # 非白 = 内容
    col = content.mean(axis=0)                     # 每列内容占比
    on = col > min_frac
    # 连通段
    bands, s = [], None
    for x, v in enumerate(on):
        if v and s is None:
            s = x
        elif not v and s is not None:
            bands.append((s, x - 1)); s = None
    if s is not None:
        bands.append((s, len(on) - 1))
    bands = [b for b in bands if b[1] - b[0] > img.width * 0.05]
    bands.sort(key=lambda b: b[0])
    print('  检测到人物条带:', bands)
    mid = bands[len(bands) // 2]
    pad = int(img.width * 0.01)
    return (max(0, mid[0] - pad), 0, min(img.width, mid[1] + pad), img.height)

# ---- 女孩 ----
girl = Image.open(os.path.join(ROOT, 'images/ip/ip-miao-girl.jpg'))
g = cutout(girl, tol=44)
g.save(os.path.join(ROOT, 'images/ip/ip-girl-full.png'))
print('女孩 ->', g.size, 'images/ip/ip-girl-full.png')

# ---- 男孩（三联图取正面/中间）----
boy_src = Image.open(os.path.join(ROOT, '微信图片_20260419231704_432_1093.jpg'))
box = find_middle_band(boy_src)
print('  中间裁剪框:', box)
boy_mid = boy_src.crop(box)
b = cutout(boy_mid, tol=44)
b.save(os.path.join(ROOT, 'images/ip/ip-boy-full.png'))
print('男孩 ->', b.size, 'images/ip/ip-boy-full.png')
