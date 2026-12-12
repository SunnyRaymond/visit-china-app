# Elsewhere · 中国旅行口袋图鉴
[可编辑 Figma](https://www.figma.com/design/DSf2YwORDF36ekvx0I7Ccz?node-id=2-4507) · [演示](https://www.figma.com/proto/DSf2YwORDF36ekvx0I7Ccz/Elsewhere?node-id=2-4507) 

下载后直接打开 index.html。Atlas.pdf 为离线网页排版导出，使用系统字体。source.docx 是原稿，cities.json 按中文名、英文名、六组双语词条、英文介绍排列。前三组为美食，后三组为景点。

## 评审路径
从首页桂林进入漓江，展示中文目的地卡。回到城市页打开示例行程，选择桂林米粉展示点餐卡。Cities 可切换全部城市，Phrases 提供问路、付款和饮食表达。My day 在通用页默认北京，在城市内跟随当前城市。示例行程不含实时交通、预订或开放时间，发布前需核实当地入境和参观条件，尤其是拉萨。插图为风格化风景，不提供定位依据。

## 视觉与实现
390 × 844，左右留白 20，主按钮 350 × 54。纸白 #FAF7EF，墨绿 #143E39，朱红 #B94128，浅绿 #E8EDE4。DM Serif Display 标题，Inter 正文，Noto Sans SC 中文。矢量风景由 design.js 的 scene 绘制。开发时宜将列表行触控区域扩大至至少 44pt 并允许滚动。
运行 python build.py 重建独立网页和 Figma Plugin API 脚本 plugin.txt。figma.js 与 web.js 分别实现两种绘制方式。python test.py 使用 Playwright 和 /usr/bin/chromium 检查目标链接、横向溢出并生成 PDF 及封面。
