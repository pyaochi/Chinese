from PIL import Image, ImageDraw, ImageFilter
from paths import IMAGES
import numpy as np, random as r, math as m
r.seed(71)
np.random.seed(71)
R=r.uniform
def noise(w,h):
 return np.array(Image.fromarray(np.random.randn(h,w).astype('f')).resize((W,H),Image.Resampling.BICUBIC))
def start(w,h):
 global W,H,Y,X,a
 W,H=w,h
 Y,X=np.ogrid[:H,:W]
 a=np.zeros((h,w))
def hill(points,strength,fade,trees=0):
 global a
 ridge=np.interp(X[0]/W,np.linspace(0,1,len(points)),points)*H
 for n in [16,34,76,145,300,600,1200]:
  ridge+=np.interp(X[0]/W,np.linspace(0,1,n),np.random.randn(n))*H*.39/n**.81
 dy=(Y-ridge)/H
 mask=np.clip(1-dy/fade+noise(18,10)*.12,0,1)*(dy>=0)
 t=1+noise(50,9)*.11+noise(150,23)*.08+noise(460,64)*.06+noise(W,H)*.052
 a=a*(1-mask)+strength*mask*t
 if trees:
  im=Image.new('L',(W,H)); d=ImageDraw.Draw(im)
  for _ in range(W//2):
   x=r.randrange(W);y=ridge[x]+R(0,trees*2)
   h=trees*R(.15,1.45); c=int(min(250,strength*R(180,337)))
   d.line((x,y,x,y-h),c)
   for i in range(13):
    j=R(0,1);z=y-h+h*j
    d.line((x,z,x+R(-1,1)*j**.6*h*.26,z+h*R(0,.19)),c,int(h/19)+1)
  a=np.maximum(a,np.array(im.filter(ImageFilter.GaussianBlur(.72)))/255)
def finish(bg,ink):
 return Image.fromarray(np.clip(np.array(bg)+a[...,None]*(np.array(ink)-bg),0,255).astype('uint8'))
def save(im,name):
 im=Image.fromarray(np.clip(np.array(im)+np.random.randn(H,W,1)*4.6,0,255).astype('uint8'))
 im.save(IMAGES/(name+'.webp'),quality=91)
def birds(d,x,y,s):
 for dx,dy,k in [(0,0,1),(44,-36,.78),(82,-12,.52),(-38,29,.53),(106,-57,.38)]:
  u=x+dx*s;v=y+dy*s;q=k*s
  d.polygon([(u+i*q,v+j*q) for i,j in [(-19,-9),(-7,-6),(0,-1),(10,-10),(20,-11),(11,-8),(0,5),(-8,-3)]],(49,56,52))
def blossom(d,x,y,size,angle,depth):
 col=r.choice(['#433933','#514138','#322f2a'])
 for i in range(6):
  angle+=R(-.48,.48)
  xx=x+size*m.cos(angle);yy=y+size*m.sin(angle)
  d.line((x,y,xx,yy),col,max(1,int(size*(.1+depth*.12)*(1-i*.11))))
  if depth and i%2==1: blossom(d,xx,yy,size*R(.36,.68),angle+(-1 if i==3 else 1)*R(.46,1.12),depth-1)
  if depth<2 and r.random()<.55:
   b=R(3,11);cx=xx+R(-11,11);cy=yy+R(-9,9)
   for j in range(5):
    u=cx+b*m.cos(j*1.257);v=cy+b*m.sin(j*1.257)
    d.ellipse((u-b*.78,v-b*.8,u+b*.78,v+b*.8),r.choice(['#aa2f24','#dd5641','#cc4632','#ed8270','#e8967f']))
   d.ellipse((cx-2,cy-2,cx+2,cy+2),'#f5c376')
  x,y=xx,yy
start(2880,960)
hill([.61,.54,.63,.72,.68,.59,.53,.44,.55,.44,.33,.41,.55,.44,.36,.24,.35],.18,.38)
hill([.58,.7,.84,.82,.72,.74,.56,.66,.54,.5,.48,.58,.55,.39,.54,.48,.34],.31,.31,9)
hill([.77,.83,.93,.95,.89,.75,.72,.64,.73,.69,.72,.6,.7,.61,.65,.56,.48],.45,.24,16)
hill([.78,.88,.96,1,1,1,1,1,1,1,.93,.84,.79,.82,.76,.7,.6],.7,.35,31)
hill([.9,1.1,1.1,1.1,1.1,1.1,1.1,1.1,1.1,1.1,1.1,1,.97,.92,.86,.81,.71],.98,.54,49)
a*=np.clip(abs(X/W-.24)*3.1-.18,0,1)
a+=np.clip((Y/H-.8)*.6,0,.11)*(1+noise(26,480)*.38)
im=finish([249,246,237],[32,65,62])
d=ImageDraw.Draw(im)
birds(d,1300,440,1.18)
blossom(d,2900,35,66,2.87,3)
for i in range(115):
 x=R(900,1700); y=R(800,959)
 d.line((x,y,x+R(3,87),y),r.choice(['#faf7ef','#d8d8cc']),r.randint(1,3))
d.polygon([(1310,850),(1350,856),(1438,854),(1460,848),(1440,864),(1337,865)],'#393c36')
d.pieslice((1370,826,1429,879),180,360,'#65564a')
d.ellipse((1341,812,1351,822),'#383934')
d.polygon([(1332,814),(1346,806),(1359,814),(1349,813),(1356,835),(1350,837),(1355,858),(1348,857),(1344,838),(1340,856),(1336,856),(1341,820)],'#353833')
d.line((1310,884,1362,817),'#373733',2)
save(im,'valley')
start(600,360)
hill([.56,.48,.55,.39,.46,.16,.27,.42,.38,.61,.48],.29,.55)
hill([.36,.51,.48,.68,.55,.45,.6,.54,.52,.4,.23],.63,.53,10)
hill([.53,.6,.72,.77,.85,.76,.72,.74,.62,.57,.45],.93,.48,24)
im=finish([255,253,246],[29,63,57])
birds(ImageDraw.Draw(im),200,115,.82)
save(im,'peaks')
start(600,450)
im=finish([255,253,246],[0,0,0])
blossom(ImageDraw.Draw(im),650,436,62,-2.06,3)
save(im,'plum')
