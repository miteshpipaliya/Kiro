from PIL import Image
from pathlib import Path
import xml.etree.ElementTree as ET
root=Path(__file__).resolve().parents[2]
out=root/'resources'
out.mkdir(exist_ok=True)
logo=Image.open(root/'branding/logo-master-4096.png').convert('RGBA')
logo=logo.crop(logo.getbbox())
BG=(11,11,14,255)
def centered(size,width,background=(0,0,0,0)):
    im=Image.new('RGBA',(size,size),background)
    scaled=logo.copy()
    scaled.thumbnail((width,width),Image.Resampling.LANCZOS)
    im.alpha_composite(scaled,((size-scaled.width)//2,(size-scaled.height)//2))
    return im
centered(1024,850).save(out/'icon-only.png')
fg=centered(1024,620)
fg.save(out/'icon-foreground.png')
Image.new('RGBA',(1024,1024),BG).save(out/'icon-background.png')
centered(2732,560,BG).convert('RGB').save(out/'splash.png')
mono=Image.new('RGBA',fg.size,(255,255,255,0))
mono.putalpha(fg.getchannel('A'))
mono.save(out/'icon-monochrome.png')
# 620px diameter inside 1024px foreground is within adaptive icon safe circle
assert fg.getbbox()[0]>=202 and fg.getbbox()[2]<=822
print('Kiro icon assets generated from original 4096px logo')
