# Gera os 16 fundos do Gerar minha thumbnail. Rode na raiz do projeto: python3 scripts/miniaturas/gerar-fundos.py (precisa de Pillow e numpy)
import numpy as np, math, random
from PIL import Image, ImageDraw, ImageFilter
W,H=1280,720
def hexc(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def grad(c1,c2,angle=35):
    a=math.radians(angle); y,x=np.mgrid[0:H,0:W]
    t=(x*math.cos(a)+y*math.sin(a)); t=(t-t.min())/(t.max()-t.min())
    c1=np.array(hexc(c1)); c2=np.array(hexc(c2))
    return Image.fromarray((c1[None,None,:]*(1-t[...,None])+c2[None,None,:]*t[...,None]).astype('uint8'))
def radial(c_in,c_out,cx=.5,cy=.5,r=.75):
    y,x=np.mgrid[0:H,0:W]; d=np.sqrt(((x/W-cx)*W)**2+((y/H-cy)*H)**2)/(r*W); t=np.clip(d,0,1)
    a=np.array(hexc(c_in)); b=np.array(hexc(c_out))
    return Image.fromarray((a[None,None,:]*(1-t[...,None])+b[None,None,:]*t[...,None]).astype('uint8'))
def save(im,n): im.convert('RGB').save(f'public/miniaturas/fundos/fundo-{n:02d}.jpg',quality=82,optimize=True,progressive=True)
def rays(c1,c2,n,cx=.5,cy=.5,alpha=40,seed=0):
    im=radial(c1,c2,cx,cy,.9).convert('RGBA'); ov=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(ov)
    ox,oy=W*cx,H*cy; R=2000
    for i in range(n):
        a0=2*math.pi*i/n; a1=a0+math.pi/n
        d.polygon([(ox,oy),(ox+R*math.cos(a0),oy+R*math.sin(a0)),(ox+R*math.cos(a1),oy+R*math.sin(a1))],fill=(255,255,255,alpha))
    return Image.alpha_composite(im,ov)
def dots(base,color,step=28,rmax=11):
    im=base.convert('RGBA'); ov=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(ov)
    for yy in range(0,H+step,step):
        for xx in range(0,W+step,step):
            t=max(0,1-math.hypot(xx-W*.75,yy-H*.3)/900); r=rmax*t
            if r>0.8: d.ellipse([xx-r,yy-r,xx+r,yy+r],fill=color+(150,))
    return Image.alpha_composite(im,ov)
def stripes(c1,c2,w=70,angle=-30,alpha=28):
    im=grad(c1,c2,60).convert('RGBA'); ov=Image.new('RGBA',(W*2,H*2)); d=ImageDraw.Draw(ov)
    for x in range(-W,W*2,w*2): d.rectangle([x,0,x+w,H*2],fill=(255,255,255,alpha))
    ov=ov.rotate(angle,resample=Image.BICUBIC).crop((W//2,H//2,W//2+W,H//2+H)); return Image.alpha_composite(im,ov)
def grid(c1,c2,line=(255,255,255),step=64,alpha=34):
    im=grad(c1,c2,90).convert('RGBA'); ov=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(ov)
    for x in range(0,W,step): d.line([(x,0),(x,H)],fill=line+(alpha,),width=2)
    for y in range(0,H,step): d.line([(0,y),(W,y)],fill=line+(alpha,),width=2)
    return Image.alpha_composite(im,ov)
def blobs(bg,cols,seed=1,blur=90):
    random.seed(seed); im=Image.new('RGB',(W,H),hexc(bg)); d=ImageDraw.Draw(im)
    for c in cols:
        r=random.randint(180,300); x=random.randint(0,W); y=random.randint(0,H); d.ellipse([x-r,y-r,x+r,y+r],fill=hexc(c))
    return im.filter(ImageFilter.GaussianBlur(blur))
def waves(c1,c2,c3):
    im=grad(c1,c2,90).convert('RGBA'); ov=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(ov)
    for k,(amp,off,al) in enumerate([(60,430,90),(50,500,130),(40,570,190)]):
        pts=[(x,off+amp*math.sin(x/170+k*1.4)) for x in range(0,W+8,8)]+[(W,H),(0,H)]
        d.polygon(pts,fill=hexc(c3)+(al,))
    return Image.alpha_composite(im,ov)
def confetti(base,seed=3,n=120):
    random.seed(seed); im=base.convert('RGBA'); ov=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(ov)
    cols=[(255,212,0),(255,255,255),(255,90,95),(120,220,255)]
    for _ in range(n):
        x=random.randint(0,W); y=random.randint(0,H); s=random.randint(10,26); c=random.choice(cols)+(200,)
        if random.random()<.5: d.rectangle([x,y,x+s,y+s//2],fill=c)
        else: d.ellipse([x,y,x+s//1.6,y+s//1.6],fill=c)
    return Image.alpha_composite(im,ov.filter(ImageFilter.GaussianBlur(.6)))
def spot(c_in,c_out,cx):
    return radial(c_in,c_out,cx,.45,.7)
def tri(base,seed=7):
    random.seed(seed); im=base.convert('RGBA'); ov=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(ov)
    for _ in range(14):
        x=random.randint(-100,W); y=random.randint(-100,H); s=random.randint(160,380)
        d.polygon([(x,y),(x+s,y+random.randint(-60,60)),(x+s//2,y+s)],fill=(255,255,255,random.randint(14,34)))
    return Image.alpha_composite(im,ov)
items=[
 rays('#FFD400','#FF8A00',20),
 rays('#3D3DF0','#12122B',24,.7,.5,36),
 dots(grad('#E5322D','#7A0F0C',40),(255,255,255)),
 stripes('#3D3DF0','#9C9CFF'),
 grid('#0E0E2A','#2B2BD0'),
 blobs('#12122B',['#3D3DF0','#9C3DF0','#F03D8E','#3DC8F0']),
 waves('#FFB800','#FF5A5F','#FFFFFF'),
 confetti(grad('#3D3DF0','#9C3DF0',30)),
 spot('#FFFFFF','#8A8AA8',.7),
 tri(grad('#0B8F6B','#06382E',40)),
 blobs('#FFF4D6',['#FFD400','#FF8A00','#FFB3A7','#9C9CFF'],5,100),
 stripes('#12122B','#3A3A6E',50,35,22),
 radial('#5A5AFF','#0A0A2A',.3,.5,.9),
 dots(grad('#FFD400','#FFB800',40),(18,18,43),30,12),
 waves('#0A0A2A','#2B2BD0','#9C9CFF'),
 rays('#E5322D','#3A0A08',16,.35,.5,30),
]
for i,im in enumerate(items,1): save(im,i)
