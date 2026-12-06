import sys
from PIL import Image
pre=sys.argv[1]; n=int(sys.argv[2]); cols=int(sys.argv[3]); sc=float(sys.argv[4]); out=sys.argv[5]
ims=[Image.open('%s%d.png'%(pre,i)).convert('RGB') for i in range(n)]
w,h=ims[0].size; W,H=int(w*sc),int(h*sc); rows=(n+cols-1)//cols
m=Image.new('RGB',(W*cols,H*rows),'white')
for j,im in enumerate(ims): m.paste(im.resize((W,H),Image.LANCZOS),((j%cols)*W,(j//cols)*H))
m.save(out,quality=85)
