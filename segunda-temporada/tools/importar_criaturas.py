"""Importa sprites de criaturas dibujados a mano (frente y espalda), aunque vengan
ampliados, en JPG o con fondo negro. Detecta el tamaño real del píxel, reduce la
imagen, quita el fondo conectado a los bordes, limpia el ruido del JPG y agrega
un contorno oscuro. Resultado: assets/criaturas/<id>_frente.png / <id>_espalda.png
y js/criaturas_usuario.js con las imágenes embebidas.
Uso: python3 tools/importar_criaturas.py   (archivos en assets/criaturas/originales/<id>_frente.* y <id>_espalda.*)"""
import base64, io, json, os, re
import numpy as np
from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.join(RAIZ, 'assets', 'criaturas', 'originales')
SAL = os.path.join(RAIZ, 'assets', 'criaturas')

def tam_pixel(a):
    d = (np.abs(np.diff(a, axis=1)).sum(2) > 60).sum(0)
    idx = np.where(d > d.max() * 0.25)[0]
    g = np.diff(idx); g = g[g > 2]
    if not len(g): return 1
    base = np.bincount(g).argmax()
    return float(base)

# criaturas donde el fondo gris quedó encerrado dentro del dibujo (entre pico y patas, etc.)
# y hay que quitarlo también; no se usa en todas porque a veces el dibujo tiene ese mismo gris
QUITAR_FONDO_ENCERRADO = {'tunkinti', 'tunkintih'}

def procesar(ruta, encerrado=False):
    im = Image.open(ruta).convert('RGBA')
    alfa = np.asarray(im)[:, :, 3].astype(int)
    transp = (alfa < 128).mean() > 0.2  # el dibujo ya trae fondo transparente: se usa tal cual
    a = np.asarray(im.convert('RGB')).astype(int)
    h, w, _ = a.shape
    px = tam_pixel(a)
    n = max(16, round(w / px))           # lado de la grilla real (por ejemplo 96)
    step = w / n
    out = np.zeros((n, n, 4), dtype=np.uint8)
    for y in range(n):
        for x in range(n):
            x0, x1 = int(x * step + step * 0.25), int(x * step + step * 0.75) + 1
            y0, y1 = int(y * step + step * 0.25), int(y * step + step * 0.75) + 1
            blk = a[y0:y1, x0:x1].reshape(-1, 3)
            out[y, x, :3] = np.median(blk, axis=0)
            out[y, x, 3] = 255 if not transp or np.median(alfa[y0:y1, x0:x1]) > 128 else 0
    # fondo: lo oscuro conectado a los bordes se vuelve transparente
    # color de fondo = el que más se repite en el borde (negro, gris, etc.)
    bordes = np.concatenate([out[0, :, :3], out[-1, :, :3], out[:, 0, :3], out[:, -1, :3]]).astype(int)
    fondo = np.median(bordes, axis=0)
    negro = out[:, :, :3].max(2) < 40  # los huecos encerrados solo se quitan si son negros
    osc = (negro | (np.abs(out[:, :, :3].astype(int) - fondo).sum(2) < 60)) & (not transp)
    if transp: negro = np.zeros_like(negro)
    # con fondo claro, el contorno oscuro (engrosado 1 píxel) hace de muro para que el
    # borrado no se meta por huecos del contorno a partes del mismo color que el fondo
    muro = np.zeros((n, n), bool)
    if fondo.sum() > 90 and not transp:
        lin = out[:, :, :3].max(2) < 70
        muro = lin.copy()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)): muro |= np.roll(lin, (dy, dx), (0, 1))
        muro &= ~lin
    vis = np.zeros((n, n), bool); pila = [(0, i) for i in range(n)] + [(n - 1, i) for i in range(n)] + [(i, 0) for i in range(n)] + [(i, n - 1) for i in range(n)]
    while pila:
        y, x = pila.pop()
        if not (0 <= y < n and 0 <= x < n) or vis[y, x] or not osc[y, x] or muro[y, x]: continue
        vis[y, x] = True; out[y, x, 3] = 0
        pila += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    for y, x in zip(*np.where(muro & osc & ~negro)):  # el muro que quedó por fuera también es fondo
        if any(0 <= y + dy < n and 0 <= x + dx < n and vis[y + dy, x + dx] for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            out[y, x, 3] = 0
    if encerrado and not transp:
        gris = (np.abs(out[:, :, :3].astype(int) - fondo).sum(2) < 60) & ~negro
        for y in range(n):
            for x in range(n):
                if not gris[y, x] or vis[y, x]: continue
                comp, pila = [], [(y, x)]; vis[y, x] = True
                while pila:
                    cy, cx = pila.pop(); comp.append((cy, cx))
                    for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                        if 0 <= ny < n and 0 <= nx < n and gris[ny, nx] and not vis[ny, nx]:
                            vis[ny, nx] = True; pila.append((ny, nx))
                if len(comp) >= 4:
                    for cy, cx in comp: out[cy, cx, 3] = 0
    if encerrado and not transp:  # halo grisáceo pegado al borde (mezcla de fondo y dibujo): dos pasadas
        for _ in range(2):
            vacio = out[:, :, 3] == 0
            junto = np.zeros_like(vacio)
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)): junto |= np.roll(vacio, (dy, dx), (0, 1))
            rgb = out[:, :, :3].astype(int)
            grisaceo = (rgb.max(2) - rgb.min(2) < 40) & (rgb.max(2) > 60)
            out[junto & grisaceo & ~vacio, 3] = 0
    # huecos de fondo encerrados (entre alas y cuerpo): manchas oscuras grandes, no las líneas finas
    for y in range(n):
        for x in range(n):
            if not negro[y, x] or vis[y, x]: continue
            comp, pila = [], [(y, x)]; vis[y, x] = True
            while pila:
                cy, cx = pila.pop(); comp.append((cy, cx))
                for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                    if 0 <= ny < n and 0 <= nx < n and negro[ny, nx] and not vis[ny, nx]:
                        vis[ny, nx] = True; pila.append((ny, nx))
            ancho = max(c[1] for c in comp) - min(c[1] for c in comp) + 1
            alto = max(c[0] for c in comp) - min(c[0] for c in comp) + 1
            if len(comp) >= 12 and min(ancho, alto) >= 3:
                for cy, cx in comp: out[cy, cx, 3] = 0
    # limpieza de colores del JPG: cada canal a múltiplos de 8
    out[:, :, :3] = (out[:, :, :3] // 8) * 8
    # quita motitas sueltas (ruido del fondo): islas de menos de 6 píxeles, o pequeñas pegadas al borde
    vis2 = np.zeros((n, n), bool)
    for y in (range(n) if fondo.sum() > 90 else []):  # solo con fondo claro (gris, etc.)
        for x in range(n):
            if out[y, x, 3] == 0 or vis2[y, x]: continue
            comp, pila = [], [(y, x)]; vis2[y, x] = True
            while pila:
                cy, cx = pila.pop(); comp.append((cy, cx))
                for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                    if 0 <= ny < n and 0 <= nx < n and out[ny, nx, 3] and not vis2[ny, nx]:
                        vis2[ny, nx] = True; pila.append((ny, nx))
            orilla = any(min(cy, cx, n - 1 - cy, n - 1 - cx) < 4 for cy, cx in comp)
            if len(comp) < 6 or (orilla and len(comp) < 60) or (fondo.sum() > 500 and len(comp) < 40):
                for cy, cx in comp: out[cy, cx, 3] = 0
    # contorno oscuro alrededor de la silueta
    al = out[:, :, 3] > 0
    borde = np.zeros_like(al)
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        borde |= np.roll(al, (dy, dx), (0, 1))
    borde &= ~al
    out[borde] = [16, 16, 24, 255]
    # recorta a un cuadrado con los pies abajo
    ys, xs = np.where(out[:, :, 3] > 0)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    lado = max(y1 - y0, x1 - x0)
    lienzo = np.zeros((lado, lado, 4), dtype=np.uint8)
    ox = (lado - (x1 - x0)) // 2
    lienzo[lado - (y1 - y0):, ox:ox + (x1 - x0)] = out[y0:y1, x0:x1]
    return Image.fromarray(lienzo, 'RGBA'), px, n

datos = {}
for nombre in sorted(os.listdir(ORIG)):
    m = re.match(r'(.+)_(frente|espalda)\.(png|jpe?g|webp)$', nombre, re.I)
    if not m: continue
    cid, lado = m.group(1), m.group(2)
    img, px, n = procesar(os.path.join(ORIG, nombre), cid in QUITAR_FONDO_ENCERRADO)
    img.save(os.path.join(SAL, f'{cid}_{lado}.png'))
    buf = io.BytesIO(); img.save(buf, 'PNG')
    datos.setdefault(cid, {})[lado] = 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()
    print(f'{cid} {lado}: píxel x{px:.2f}, grilla {n}, resultado {img.size}')
with open(os.path.join(RAIZ, 'js', 'criaturas_usuario.js'), 'w') as f:
    f.write("'use strict';\n// Criaturas dibujadas a mano (generado por tools/importar_criaturas.py; no editar).\n")
    f.write('const CRIATURAS_USUARIO = ' + json.dumps(datos, indent=1) + ';\n')
