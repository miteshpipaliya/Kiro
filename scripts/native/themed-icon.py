from pathlib import Path
import xml.etree.ElementTree as ET
from PIL import Image
root=Path(__file__).resolve().parents[2]
res=root/'android/app/src/main/res'
# Keep the original monochrome source and use density-independent native resource.
dest=res/'drawable-nodpi'
dest.mkdir(exist_ok=True)
Image.open(root/'resources/icon-monochrome.png').resize((432,432),Image.Resampling.LANCZOS).save(dest/'kiro_monochrome.png')
ns='http://schemas.android.com/apk/res/android'
ET.register_namespace('android',ns)
icons=list(res.glob('mipmap-anydpi-v26/ic_launcher*.xml'))
assert icons,'Adaptive icons missing'
for path in icons:
    tree=ET.parse(path)
    node=tree.getroot()
    for old in node.findall('monochrome'): node.remove(old)
    ET.SubElement(node,'monochrome',{f'{{{ns}}}drawable':'@drawable/kiro_monochrome'})
    tree.write(path,encoding='utf-8',xml_declaration=True)
print('Themed icon added to',len(icons),'adaptive icon definitions')
