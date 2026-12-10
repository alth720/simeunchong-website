"""Contact 편지지, Open Graph 이미지, 파비콘을 만드는 스크립트.
사용법: FONT_DIR=<TTF 폴더> python3 scripts/generate-images.py <출력 폴더>
"""
import random, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
# 마루부리 TTF 폴더 (npm install 후 node_modules/@kfonts/maruburi/src). 예: python3 scripts/generate-images.py public
F=os.environ.get('FONT_DIR','node_modules/@kfonts/maruburi/src')+'/'
out=sys.argv[1]
def font(n,s): return ImageFont.truetype(F+n,s)
random.seed(7)
# ---- Letter paper 1200x1500
W,H=1200,1500
bg=Image.new('RGB',(W,H),'#FCFAF8')
paper=Image.new('RGBA',(W,H),(0,0,0,0))
d=ImageDraw.Draw(paper)
px0,py0,px1,py1=110,90,1090,1410
# shadow
sh=Image.new('RGBA',(W,H),(0,0,0,0));sd=ImageDraw.Draw(sh)
sd.rounded_rectangle((px0+14,py0+22,px1+14,py1+22),18,fill=(120,110,150,60))
sh=sh.filter(ImageFilter.GaussianBlur(22))
bg.paste(sh,(0,0),sh)
d.rounded_rectangle((px0,py0,px1,py1),18,fill='#EDE4EF')
# grain
g=Image.new('L',(W,H),0);gp=g.load()
for _ in range(90000):
    x=random.randint(px0,px1-1);y=random.randint(py0,py1-1);gp[x,y]=random.randint(10,28)
g=g.filter(ImageFilter.GaussianBlur(0.6))
white=Image.new('RGBA',(W,H),(255,255,255,255))
paper=Image.composite(Image.alpha_composite(paper,Image.merge('RGBA',(*white.split()[:3],g))),paper,Image.eval(paper.split()[3],lambda a:255 if a else 0))
d=ImageDraw.Draw(paper)
# inner border
d.rounded_rectangle((px0+40,py0+40,px1-40,py1-40),10,outline='#DFD3E3',width=3)
# ruled lines
for y in range(py0+250,py1-120,96):
    d.line((px0+90,y,px1-90,y),fill='#DFD3E3',width=2)
# text
ft=font('MaruBuri-Regular.ttf',62)
lines=['함께 나누고 싶은','이야기를 기다립니다.']
ys=[py0+250+96*3-18,py0+250+96*4-18]
for t,y in zip(lines,ys):
    w=d.textlength(t,font=ft); d.text(((W-w)/2,y),t,font=ft,fill='#3F3842',anchor='ls')
# small flower sprig top-left & heart seal bottom-right
def heart(cx,cy,s,col):
    d.ellipse((cx-s,cy-s*0.8,cx,cy+s*0.2),fill=col);d.ellipse((cx,cy-s*0.8,cx+s,cy+s*0.2),fill=col)
    d.polygon([(cx-s*0.97,cy-0.1*s),(cx+s*0.97,cy-0.1*s),(cx,cy+s*1.05)],fill=col)
d.ellipse((px1-230,py1-250,px1-110,py1-130),fill='#D2B9D3')
d.ellipse((px1-222,py1-242,px1-118,py1-138),outline='#EBDDE2',width=3)
heart(px1-170,py1-195,22,'#F7F1F4')
# little flowers
import math
def flower(cx,cy,r,pc,cc):
    for k in range(5):
        a=math.radians(k*72-90); x=cx+math.cos(a)*r; y=cy+math.sin(a)*r
        d.ellipse((x-r*0.75,y-r*0.75,x+r*0.75,y+r*0.75),fill=pc)
    d.ellipse((cx-r*0.5,cy-r*0.5,cx+r*0.5,cy+r*0.5),fill=cc)
d.line((px0+150,py0+190,px0+120,py0+140),fill='#B9A3BA',width=3)
d.line((px0+150,py0+190,px0+185,py0+150),fill='#B9A3BA',width=3)
flower(px0+120,py0+135,16,'#EBDDE2','#C9AECB')
flower(px0+188,py0+142,12,'#D2B9D3','#F7F1F4')
bg.paste(paper,(0,0),paper)
bg.save(out+'/letter.png')
# ---- OG 1200x630
og=Image.new('RGB',(1200,630),'#FCFAF8');od=ImageDraw.Draw(og)
for y in range(630):
    t=y/630; c=tuple(int(a+(b-a)*t) for a,b in zip((0xE9,0xDF,0xEC),(0xFC,0xFA,0xF8)))
    od.line((0,y,1200,y),fill=c)
fb=font('MaruBuri-Bold.ttf',64); fr=font('MaruBuri-Regular.ttf',34); fe=font('MaruBuri-Regular.ttf',30)
def ctext(t,y,f,col):
    w=od.textlength(t,font=f); od.text(((1200-w)/2,y),t,font=f,fill=col)
ctext('심은총',150,fb,'#3F3842'); ctext('Sim Eunchong',235,fe,'#7E5A7A')
od.line((560,305,640,305),fill='#D2B9D3',width=3)
ctext('“글을 빚는 유희 자체가 내가 글을 쓰는 이유라면,',350,fr,'#3F3842')
ctext('그 글이 누군가에게 닿기를 바라는 마음은',405,fr,'#3F3842')
ctext('내가 글을 세상에 내어놓는 이유가 됩니다.”',460,fr,'#3F3842')
og.save(out+'/og.png',optimize=True)
# ---- favicon 512
fv=Image.new('RGBA',(512,512),(0,0,0,0));fd=ImageDraw.Draw(fv)
fd.rounded_rectangle((0,0,511,511),110,fill='#EDE4EF')
ff=font('MaruBuri-Bold.ttf',330)
fd.text((256,262),'은',font=ff,fill='#3F3842',anchor='mm')
fv.save(out+'/favicon-512.png')
fv.resize((180,180),Image.LANCZOS).save(out+'/apple-touch-icon.png')
fv.resize((48,48),Image.LANCZOS).save(out+'/favicon-48.png')
fv.resize((32,32),Image.LANCZOS).save(out+'/favicon.ico',sizes=[(32,32),(16,16)])
