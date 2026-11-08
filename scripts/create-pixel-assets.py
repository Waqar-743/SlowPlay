"""Original Framefolio pixel illustrations and a small hand-drawn GIF loop."""
from pathlib import Path
from PIL import Image, ImageDraw
import math

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'apps/framefolio/site/assets/pixel'
OUT.mkdir(parents=True, exist_ok=True)
INK = '#17121f'
LIME = '#c6f432'
CORAL = '#ff6b4a'
PINK = '#ff5498'
SKY = '#58c8ff'
SUN = '#ffd23f'
PALE = '#effbc7'

def svg(w, h, body, title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>'

def save(name, w, h, body, title):
    (OUT / name).write_text(svg(w, h, body, title), encoding='utf-8')

def dot(x=0, y=0, s=1, blink=False):
    rects = [
        (9,0,2,2,INK),(9,0,2,1,CORAL),(9,2,2,2,INK),
        (5,3,10,1,INK),(3,4,14,1,INK),(2,5,16,1,INK),
        (1,6,18,12,INK),(2,18,16,1,INK),(4,19,12,1,INK),
        (5,4,10,1,LIME),(3,5,14,1,LIME),(2,6,16,11,LIME),
        (3,17,14,1,LIME),(5,18,10,1,LIME),
        (3,6,2,3,'#e9ff92'),(5,5,7,1,'#e9ff92'),
        (4,8,12,7,INK),(3,9,14,5,INK),
        (5,9 if not blink else 11,3,3 if not blink else 1,'#ffffff'),
        (12,9 if not blink else 11,3,3 if not blink else 1,'#ffffff'),
        (6,10 if not blink else 11,2,2 if not blink else 1,SKY),
        (13,10 if not blink else 11,2,2 if not blink else 1,SKY),
        (9,13,2,1,LIME),(8,14,4,1,LIME),
        (0,11,2,5,INK),(18,11,2,5,INK),(0,11,1,3,LIME),(19,11,1,3,LIME),
        (4,19,4,3,INK),(12,19,4,3,INK),(3,22,5,2,INK),(12,22,5,2,INK),
        (5,19,2,2,LIME),(13,19,2,2,LIME),
    ]
    return '<g shape-rendering="crispEdges" transform="translate(%s %s) scale(%s)">' % (x,y,s) + ''.join(f'<rect x="{a}" y="{b}" width="{w}" height="{h}" fill="{c}"/>' for a,b,w,h,c in rects) + '</g>'

def sparkle(x,y,s=1,color=LIME):
    return f'<path d="M{x+3*s} {y}h{2*s}v{3*s}h{3*s}v{2*s}h{-3*s}v{3*s}h{-2*s}v{-3*s}h{-3*s}v{-2*s}h{3*s}Z" fill="{color}" shape-rendering="crispEdges"/>'

def ship(x=0,y=0,s=1):
    return f'<g transform="translate({x} {y}) scale({s})" shape-rendering="crispEdges"><path d="M6 0h8v2h2v2h2v4h2v4H0V8h2V4h2V2h2Z" fill="{INK}"/><path d="M6 2h8v2h2v4H4V4h2Z" fill="{SKY}"/><path d="M6 4h2v2H6Z" fill="white"/><path d="M2 8h16v2H2Z" fill="{LIME}"/><path d="M4 12h2v2H4zm10 0h2v2h-2Z" fill="{INK}"/><path d="M8 14h4v2H8Z" fill="{CORAL}"/></g>'

def blob(x,y,s=1):
    return f'<g transform="translate({x} {y}) scale({s})" shape-rendering="crispEdges"><path d="M5 0h6v1h2v2h1v2h1v8h-2v2H3v-2H1V5h1V3h1V1h2Z" fill="{INK}"/><path d="M5 1h6v1h2v3h1v7h-2v2H4v-2H2V5h1V2h2Z" fill="{CORAL}"/><path d="M4 4h2v3H4Zm6 0h2v3h-2Z" fill="{INK}"/><path d="M7 8h2v1H7Z" fill="{INK}"/><path d="M4 10h2v1H4Zm7 0h1v1h-1Z" fill="#ffad94"/></g>'

save('dot.svg',160,192,dot(s=8),'Dot, a lime pixel robot with bright eyes')
save('dot-still.svg',320,240,f'<ellipse cx="160" cy="216" rx="59" ry="8" fill="{INK}" opacity=".13"/>'+dot(100,60,6),'Dot the pixel robot standing still')
save('blob.svg',160,160,blob(5,5,10),'A small coral pixel companion')
save('spaceship.svg',160,144,ship(s=8),'A sky-blue pixel spaceship with a lime rim')
save('spark.svg',64,64,sparkle(0,0,8),'A lime pixel sparkle')
save('cursor.svg',96,112,f'<g shape-rendering="crispEdges"><path d="M8 0h8v8h8v8h8v8h8v8h8v8h8v8h8v8h8v8h8v8H56v8h8v16H48V80H32v16H16V8H8Z" fill="{INK}"/><path d="M24 24h8v8h8v8h8v8h8v8h8v8H48v8H32v8h-8Z" fill="white"/></g>','A chunky pixel cursor')
save('planet.svg',200,168,f'<g shape-rendering="crispEdges"><path d="M60 8h64v8h16v8h16v16h8v64h-8v16h-16v16h-16v8H60v-8H44v-16H28v-16H20V40h8V24h16V16h16Z" fill="{INK}"/><path d="M60 16h64v8h16v16h16v64h-16v16h-16v16H60v-16H44v-16H28V40h16V24h16Z" fill="{SKY}"/><path d="M60 24h32v8H60Zm-16 8h16v8H44Zm-8 16h8v24h-8Z" fill="#b8ecff"/><path d="M100 96h40v8h-16v16h-24Z" fill="#2198d4"/><path d="M0 104h16v-8h24v-8h32v-8h40v-8h32v-8h24v-8h16v8h-16v16h-24v8h-32v8H72v8H40v8H16v8H0Z" fill="{INK}"/><path d="M8 104h24v-8h40v-8h40v-8h32v-8h24v-8h8v8h-16v8h-16v8h-32v8H72v8H40v8H16v8H8Z" fill="{CORAL}"/></g>','A pixel planet with a coral ring')

# A distinctive, self-contained homepage illustration, separate from template content.
world = f'''<defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="{INK}" opacity=".14"/></pattern></defs>
<path d="M32 36h836v528H32Z" fill="url(#dots)"/>
<ellipse cx="457" cy="535" rx="295" ry="29" fill="{INK}" opacity=".06"/>
<path d="M192 144h560v322H192Z" fill="{LIME}"/>
<path d="M156 100h572v340H156Z" fill="white" stroke="{INK}" stroke-width="4"/>
<path d="M156 100h572v46H156Z" fill="{INK}"/>
<rect x="176" y="118" width="10" height="10" fill="{CORAL}"/><rect x="195" y="118" width="10" height="10" fill="{SUN}"/><rect x="214" y="118" width="10" height="10" fill="{LIME}"/>
<text x="258" y="128" fill="#f3eee3" font-family="monospace" font-size="12" letter-spacing="2">DOT / MOTION STUDIO</text>
<path d="M678 119h20v10h-20Z" fill="#6c6477"/>
<path d="M180 168h524v246H180Z" fill="#f4f2ea"/>
<path d="M180 168h524v246H180Z" fill="url(#dots)"/>
<path d="M214 354h198v16H214Z" fill="{INK}"/><path d="M214 354h198v7H214Z" fill="{CORAL}"/>
<path d="M494 314h156v16H494Z" fill="{INK}"/><path d="M494 314h156v7H494Z" fill="{SKY}"/>
<path d="M350 387h154v14H350Z" fill="{INK}"/><path d="M350 387h154v6H350Z" fill="{LIME}"/>
<path d="M230 208h56v8h-56Zm0 16h94v8h-94Z" fill="{INK}" opacity=".13"/>
<path d="M614 370h64v8h-64Zm-20 16h84v8h-84Z" fill="{INK}" opacity=".13"/>
<path d="M416 205h52v8h24v8h16v16h8v16h8v20h-8v16h-12" fill="none" stroke="{INK}" stroke-width="3" stroke-dasharray="6 6"/>
<path d="m492 282 14 8 8-14" fill="none" stroke="{INK}" stroke-width="3"/>
'''+blob(540,244,4)+ship(650,50,6)+sparkle(110,190,3,LIME)+sparkle(764,330,4,CORAL)+sparkle(460,40,2,PINK)+sparkle(670,474,2,SKY)+f'''
<g transform="translate(86 400)"><path d="M8 8h172v76H8Z" fill="{INK}"/><rect width="172" height="76" rx="9" fill="{PINK}" stroke="{INK}" stroke-width="3"/><text x="20" y="30" fill="{INK}" font-family="monospace" font-weight="bold" font-size="13">100% PLAYFUL</text><path d="M20 44h95v7H20Z" fill="{INK}" opacity=".28"/><path d="M130 20h18v18h-18Z" fill="white"/><path d="M136 26h6v6h-6Z" fill="{INK}"/></g>
<g transform="translate(590 416)"><path d="M6 6h204v66H6Z" fill="{INK}"/><rect width="204" height="66" rx="9" fill="{LIME}" stroke="{INK}" stroke-width="3"/><path d="m22 23 12 10-12 10m34-20L44 33l12 10" fill="none" stroke="{INK}" stroke-width="4"/><text x="76" y="38" fill="{INK}" font-family="monospace" font-size="13" font-weight="bold">MADE TO MOVE</text></g>
<g transform="translate(748 194) scale(.72)" shape-rendering="crispEdges"><path d="M8 0h8v8h8v8h8v8h8v8h8v8h8v8h8v8h8v8h8v8H56v8h8v16H48V80H32v16H16V8H8Z" fill="{INK}"/><path d="M24 24h8v8h8v8h8v8h8v8h8v8H48v8H32v8h-8Z" fill="white"/></g>
'''
save('hero-world.svg',900,600,world,'An original pixel motion studio with floating platforms, a coral companion and playful browser graphics')

icons = {
    'arrow': 'M9 2h13v13h-4V9h-2v2h-2v2h-2v2h-2v2H8v2H6v2H2v-4h2v-2h2v-2h2v-2h2V9h2V7h2V6H9Z',
    'cursor': 'M2 0h3v3h3v3h3v3h3v3h3v3h3v3h-6v2h2v4h-4v-4H9v4H5V3H2Z',
    'play': 'M5 2h3v2h3v2h3v2h3v3h-3v2h-3v2H8v2H5Z',
    'pause': 'M4 2h5v16H4Zm9 0h5v16h-5Z',
    'restart': 'M6 0h10v2h4v4h2v10h-2v4h-4v2H6v-2H2v-4h4v2h10v-2h2V6h-2V4H6v4h4v4H0V2h4v4h2Z',
    'expand': 'M0 0h9v3H3v6H0Zm13 0h9v9h-3V3h-6ZM0 13h3v6h6v3H0Zm19 0h3v9h-9v-3h6Z',
    'desktop': 'M0 1h22v16h-9v3h5v2H4v-2h5v-3H0Zm3 3v10h16V4Z',
    'mobile': 'M5 0h12v22H5Zm3 3v14h6V3Zm2 16v1h2v-1Z',
    'moon': 'M9 0h8v3h-5v3H9v10h3v3h7v3H6v-3H3v-3H0V6h3V3h6Z',
    'sun': 'M9 0h4v4H9Zm0 18h4v4H9ZM0 9h4v4H0Zm18 0h4v4h-4ZM6 6h10v10H6ZM2 2h3v3H2Zm15 0h3v3h-3ZM2 17h3v3H2Zm15 0h3v3h-3Z',
    'grid': 'M0 0h9v9H0Zm13 0h9v9h-9ZM0 13h9v9H0Zm13 0h9v9h-9Z',
    'github': 'M5 1h3v2h6V1h3v2h3v3h2v10h-2v3h-4v3h-4v-5H9v5H5v-3H2v-3H0v-3h3v3h2v-3H3V6h2Z',
    'code': 'M6 2h3v4H6v3H3v4h3v3h3v4H6v-3H3v-3H0V8h3V5h3Zm10 0h-3v4h3v3h3v4h-3v3h-3v4h3v-3h3v-3h3V8h-3V5h-3Z',
    'heart': 'M3 1h6v3h4V1h6v3h3v8h-3v3h-3v3h-3v3H9v-3H6v-3H3v-3H0V4h3Z',
    'spark': 'M9 0h4v7h2V5h3v3h-3v2h7v4h-7v2h3v3h-3v-2h-2v7H9v-7H7v2H4v-3h3v-2H0v-4h7V8H4V5h3v2h2Z',
}
(OUT / 'icons.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg"><defs>'+''.join(f'<symbol id="{name}" viewBox="0 0 24 24"><path d="{path}" fill="currentColor" fill-rule="evenodd" shape-rendering="crispEdges"/></symbol>' for name,path in icons.items())+'</defs></svg>', encoding='utf-8')

# GIF drawn on a tiny raster canvas and enlarged with nearest-neighbour sampling.
def draw_dot(draw, x, y, s, blink=False, squash=1):
    # Render SVG geometry in Pillow, preserving the exact pixel character.
    import re
    for a,b,w,h,c in re.findall(r'<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="([#\w]+)"', dot(blink=blink)):
        a,b,w,h = map(float,(a,b,w,h))
        y0 = y + b*s*squash
        draw.rectangle((round(x+a*s),round(y0),round(x+(a+w)*s)-1,round(y0+h*s*squash)-1),fill=c)

frames=[]
for i in range(24):
    im=Image.new('RGB',(320,240),'white')
    d=ImageDraw.Draw(im)
    phase=i/24
    lift=max(0, math.sin(phase*math.tau))*34
    land=(20<=i<=22)
    squash=.86 if land else 1
    shadow_w=56-lift*.45
    d.ellipse((160-shadow_w,211-lift*.02,160+shadow_w,225-lift*.02),fill='#e5e4e1')
    y=66-lift+(24*6*(1-squash))
    draw_dot(d,100,y,6,blink=i in (2,3,17),squash=squash)
    if 6<=i<=12:
        for px,py,c in [(72,100,LIME),(236,84,CORAL),(246,144,SKY)]:
            offset=(i-6)*2
            d.rectangle((px,py-offset,px+5,py-offset+5),fill=c)
    frames.append(im.quantize(colors=32))
frames[0].save(OUT/'dot-hop.gif',save_all=True,append_images=frames[1:],duration=[65]*24,loop=0,disposal=2,optimize=False)
frames[0].convert('RGB').save(OUT/'dot-hop-preview.png')
print(f'Created {len(list(OUT.iterdir()))} original pixel assets in {OUT}')
