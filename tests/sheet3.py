import sys
from PIL import Image
tag=sys.argv[1]; n=int(sys.argv[2]); sc=float(sys.argv[3]); out=sys.argv[4]
ims=[Image.open('cam-%s-%d-%d.png'%(tag,n,j)).convert('RGB') for j in range(8)]
w,h=ims[0].size; W,H=int(w*sc),int(h*sc)
m=Image.new('RGB',(W*4,H*2),'white')
for j,im in enumerate(ims): m.paste(im.resize((W,H),Image.LANCZOS),((j%4)*W,(j//4)*H))
m.save(out,quality=85)
