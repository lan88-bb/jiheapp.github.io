针对作品集场景重新调整了五个Prompt，HR端保持奶油色系但降低了brat绿的饱和度，换成更沉稳的橄榄绿作为点亮色，整体更商务。

Prompt 1 — HR端翻卡页面
Design a recruiter-side candidate swipe card screen for a 
dating-app-style recruitment app called SwipeJob. 
This is for a portfolio prototype built in Figma Make.

Visual tone: professional but modern. Slightly more business-like 
than the candidate side. 
Color palette:
- Background: #F6F3EE (warm cream, same as candidate side)
- Card background: #FFFFFF
- Primary accent: #7A9A00 (muted olive green, replaces the loud 
  #D2FF00 on HR side — more composed, still in the same green family)
- Secondary accent: #EEF4CC (pale lime, for subtle tag fills)
- Text primary: #1A1A1A
- Text muted: #888780
- Border: #E0DDD6

Top bar (padding 16px, height 52px):
- Left: app wordmark "SwipeJob" 16px medium #1A1A1A, 
  below it a small tag "招聘方视角" 10px #888780
- Right: search icon (20px #888780) + 
  filter funnel icon (20px #888780) with active dot indicator 
  (#7A9A00, 6px) when filters applied

Mode pills row (below top bar, horizontally scrollable, 
same layout as candidate side):
Three pills: "智能推荐" (active: #1A1A1A bg + white text) · 
"按岗位找" · "附近人才"
Active pill: black bg. Inactive: white bg + #E0DDD6 border.

Candidate card (text-only, no photo, white bg, rx=20, 
0.5px #E0DDD6 border):

Card top section (subtle cream band #F6F3EE, height 56px, 
gives visual breathing room instead of a photo):
  - Left: candidate status pill "积极求职中" — 
    small green dot + 11px text, 
    white bg + #E0DDD6 border, rx=99
  - Right: AI match badge "#7A9A00 bg, white text, 
    11px bold" — e.g. "92% 匹配"

Card body (padding 16px):
  Line 1: target role "产品经理 / 增长方向" 18px bold #1A1A1A, 
    right side salary "25K–35K" 16px bold #1A1A1A
  Line 2 (mt 6px): "字节跳动 · 高级运营" 13px #555 + 
    "· 2年" 13px #888780
  Line 3 (mt 4px): "复旦大学 · 本科 · 新闻传播" 12px #888780
  Line 4 (mt 10px): skill tags row — max 5 pills, 
    bg #EEF4CC, text #3A4A00, 10px medium, rx=6, 
    e.g. "用户增长" "数据分析" "A/B测试"
  Line 5 (mt 8px): one-line personal statement, 
    12px italic #888780, truncated with ellipsis, 
    light cream bg #F9F7F2, padding 8px, rx=8

Card bottom action row (mt 12px, border-top 0.5px #F0EDE6):
  Two buttons, full width split 40/60:
  Left "跳过" — white bg, #E0DDD6 border, 
    #1A1A1A text, X icon, rx=12
  Right "感兴趣" — #7A9A00 bg, white text bold, 
    check icon, rx=12

Card stack: 3 cards with perspective depth —
  Card 1 (top): full opacity, no transform
  Card 2: scale(0.96) translateY(10px) opacity 0.7
  Card 3: scale(0.92) translateY(20px) opacity 0.4

Swipe hint text below deck (centered, 11px #888780):
"左划跳过 · 右划感兴趣 · 上划收藏至人才库"

Bottom navigation (5 tabs, same structure as candidate side 
but with different labels):
"发现" (sparkles icon) · "人才库" (bookmark) · 
"意向清单" (arrow-left-right) · "消息" (message) · "我" (user)
Active tab: #1A1A1A text + #7A9A00 2px underline dot

Prompt 2 — 身份切换（Onboarding + 应用内）
Design an identity selection flow for SwipeJob app, 
optimized for Figma Make interactive prototype.

Screen 1 — First launch identity selection:
Full screen, bg #F6F3EE.
Top 40%: large headline "你是来做什么的？" 
  24px medium #1A1A1A, centered, mt 80px.
Subtitle below: "同一账号随时可切换" 13px #888780.

Two large selection cards (mx 24px, mt 40px, gap 16px):
Card A — 求职者:
  bg #FFFFFF, border 1.5px #E0DDD6, rx=20, 
  padding 24px, full width.
  Top: icon placeholder (person outline, 40px, 
    bg #D2FF00 circle, black icon — brat green 
    for candidate side identity).
  Title: "我在找工作" 17px bold #1A1A1A, mt 12px
  Subtitle: "发现适合我的机会，像刷动态一样找工作" 
    13px #888780, mt 6px, line-height 1.5
  Bottom-right: arrow-right icon #1A1A1A

Card B — 招聘方:
  bg #FFFFFF, border 1.5px #E0DDD6, rx=20, 
  padding 24px, full width.
  Top: icon placeholder (building outline, 40px, 
    bg #EEF4CC circle, #3A4A00 icon — olive tone 
    for HR side identity).
  Title: "我在招人" 17px bold #1A1A1A, mt 12px
  Subtitle: "快速发现匹配的候选人，告别简历堆" 
    13px #888780, mt 6px, line-height 1.5
  Bottom-right: arrow-right icon #1A1A1A

Figma Make interaction:
  Tapping Card A → navigate to candidate Feed screen
  Tapping Card B → navigate to HR candidate swipe screen
  Both cards have hover state: border-color #1A1A1A, 
    subtle scale(1.01) transform

Screen 2 — In-app switcher (inside 我 / Profile tab):
Position: top of Profile page, below page title "我".
Component: segmented toggle pill, width 160px, height 34px, 
  bg #F0EDE6, rx=17, padding 3px.
  Left segment "求职者" — when active: white bg, 
    #1A1A1A bold 12px, shadow-sm
  Right segment "招聘方" — when active: #EEF4CC bg, 
    #3A4A00 bold 12px, shadow-sm
  Inactive segment: transparent, #888780 12px

Figma Make interaction:
  Tapping inactive segment → show confirmation overlay modal:
    Overlay: black 60% opacity covering full screen
    Modal card: white bg, rx=20, mx=32px, padding 24px, centered
    Title: "切换至招聘方视角" 16px bold, mt 0
    Body: "求职相关数据将暂时隐藏，切换回来时恢复" 
      13px #888780, mt 8px, line-height 1.5
    Two buttons (mt 20px, gap 10px):
      "确认切换" — #7A9A00 bg, white bold, 
        full width, height 48px, rx=12
      "取消" — white bg, #E0DDD6 border, 
        #1A1A1A, full width, height 48px, rx=12
  Confirming → navigate to HR screen
  Cancelling → dismiss modal, stay on current screen

Prompt 3 — 聊天页面
Design a chat conversation screen for SwipeJob. 
Optimized for Figma Make prototype with tap interactions.

Background: #F6F3EE

Header bar (white bg, border-bottom 0.5px #E8E4DC, height 56px):
  Left: chevron-left icon 24px #1A1A1A (tap → go back, 
    Figma Make: navigate back)
  Center: company name "米哈游 · 招聘组" 14px bold #1A1A1A, 
    below it green dot 6px + "当前在线" 11px #888780
  Right: "面试安排中" pill — bg #FFF3CD, 
    text #A07000 10px bold, rx=6, padding 4px 8px

Quick action bar (white bg, border-bottom 0.5px #E8E4DC, 
  height 48px, horizontal scroll, padding 0 16px, gap 8px):
Five chips in a row (each: white bg, border 1px #E0DDD6, 
  rx=99px, height 30px, padding 0 12px, 
  12px medium, icon 14px left):
  1. "安排面试" — bg #D2FF00, text #1A1A1A bold, 
     calendar icon (PRIMARY — stands out)
  2. "交换电话" — phone icon, #1A1A1A text
  3. "加微信" — message-circle icon, #1A1A1A text  
  4. "发送简历" — file icon, #1A1A1A text
  5. "不感兴趣" — x-circle icon, #DC2626 text, 
     bg #FEF2F2, border #FECACA

Figma Make interactions for chips:
  "安排面试" tap → open bottom sheet overlay 
    (simple date + time picker mock, 
    confirm button #D2FF00, height 300px)
  "不感兴趣" tap → show confirmation alert 
    "确定结束此次沟通？" with confirm/cancel

Message area (flex-1, padding 16px, gap 16px, 
  scrollable, bg #F6F3EE):
  System message (centered): 
    "已开启安全加密通道" 10px #888780, 
    bg #EDEBE6, rx=99, px=12, py=4

  HR bubble (left-aligned):
    Avatar: 36px square rx=10, bg #1A1A1A, 
      white "HR" text 11px, shrink-0
    Bubble: white bg, #1A1A1A 12px, 
      rx=16 rx-bl=4, max-width 75%, 
      padding 12px, border 0.5px #E8E4DC
    Timestamp: 10px #888780 below bubble

  Candidate bubble (right-aligned):
    Bubble: #1A1A1A bg, white 12px, 
      rx=16 rx-br=4, max-width 75%, padding 12px
    Timestamp: 10px #888780 below bubble, right-aligned

Input bar (white bg, border-top 0.5px #E8E4DC, 
  padding 10px 16px, height 64px):
  Left: "+" icon button 36px, bg #F0EDE6, 
    rx=18, #1A1A1A icon 20px
    Figma Make: tap → show attachment menu overlay 
      (slides up, height 120px, white bg, rx-t=20, 
      two large icon buttons: 
      "图片" image-icon + "语音" mic-icon, 
      each 48px circle bg #F0EDE6, centered with label below)
  Center: text input, bg #EDEBE6, rx=20, 
    height 40px, 13px placeholder #888780 "发送你的答复..."
  Right: send button 40px circle bg #D2FF00, 
    black send icon 18px
    Figma Make: tap → show a new received message 
      animation (auto-reply after 1s delay)

Prompt 4 — 通勤面板收起态
Redesign the Nearby commute filter for SwipeJob Feed screen. 
The panel should be collapsed by default for an immersive 
swipe experience. Build with Figma Make toggle interaction.

COLLAPSED STATE (default):
A single pill button, full width minus 32px margin, 
height 36px, bg white, border 1px #E0DDD6, rx=99.
Content (left to right, padding 0 16px, gap 8px, 
  all vertically centered):
  - map-pin icon 14px #888780
  - location label "漕河泾" 13px medium #1A1A1A
  - thin vertical divider 1px #E0DDD6, height 14px
  - subway icon 14px #888780
  - commute time "45分钟" 13px medium #1A1A1A
  - flex spacer
  - chevron-down icon 14px #888780 (right edge)
Gap below pill to card deck: 10px only.
Card deck fills remaining vertical space maximally.

EXPANDED STATE (tap pill to open):
Figma Make: tapping pill → switch to expanded variant frame.
Expanded panel: white bg, rx=16, border 1px #E0DDD6, 
  padding 14px 16px, mb 10px.
  Row 1: full address row 
    "漕河泾开发区（点击更改）" 13px #1A1A1A, 
    map-pin icon left, chevron-right icon right
  Row 2 (mt 12px): label "交通方式" 11px #888780 mb 8px.
    Five icon+label buttons in a row, equal width:
    Each: rx=10, height 52px, centered column layout.
    Active (地铁): bg #1A1A1A, white icon 20px, 
      white label 10px below
    Inactive: bg #F6F3EE, gray icon, gray label
    Options: 地铁(subway) 公交(bus) 步行(footprints) 
      骑行(bike) 驾车(car)
  Row 3 (mt 12px): 
    flex row "最大通勤时间" 12px #888780 + 
    "45 分钟" 12px bold #1A1A1A right-aligned
  Row 4 (mt 6px): range slider, 
    track bg #E0DDD6, filled track #1A1A1A, 
    thumb: 18px circle #1A1A1A

Figma Make: tapping pill again (chevron rotates 180°) 
  → collapse back to pill state.
Chevron rotation: 0° collapsed → 180° expanded, 
  ease transition.

Prompt 5 — 搜索与高级筛选栏
Design the top filter navigation bar for SwipeJob Feed screen 
with search left, mode pills center, filter funnel right. 
Built for Figma Make with interactive overlay states.

TOP BAR LAYOUT (height 44px, padding 0 16px):
Left zone (32px): 
  Magnifier icon 20px #888780, tap target 44x44px.
  Figma Make: tap → animate search expansion:
    Search bar slides in from left over the mode pills.
    White input field, full width minus 48px right, 
    height 36px, rx=18, bg #EDEBE6, 
    placeholder "搜索岗位、公司..." 13px #888780.
    Right of input: X icon 18px #888780 to dismiss.
    Below input: recent search chips row 
      (3 example chips: "产品经理" "字节跳动" "远程工作")

Center zone (flex-1, overflow-x scroll, no scrollbar): 
  Three mode pills with 8px gap:
  Pill style: height 32px, rx=16, px=14, 12px medium.
  Active: bg #1A1A1A, white text, icon 14px white
  Inactive: bg #FFFFFF, #888780 text, icon 14px #888780, 
    border 1px #E0DDD6
  Pills: 
    "通勤" (map-pin icon) · 
    "行业" (briefcase icon) · 
    "AI 匹配" (sparkles icon)

Right zone (32px):
  Filter funnel icon 20px #888780, tap target 44x44px.
  Active filter dot: 8px circle #D2FF00 at top-right 
    of icon when any filter is active.
  Figma Make: tap → slide up Advanced Filter bottom sheet:

ADVANCED FILTER BOTTOM SHEET:
  Overlay: black 40% opacity behind sheet (tap to dismiss).
  Sheet: white bg, rx-t=24, height 72% of screen.
  Handle: 40px × 4px, bg #D3D1C7, rx=2, 
    centered mt=12px mb=20px.
  Header row (px=20): 
    "高级筛选" 17px bold #1A1A1A + 
    "重置" 14px #7A9A00 right-aligned
  
  Sections (px=20, gap between sections=24px):
  Each section: label 11px bold #888780 uppercase 
    letter-spacing 0.05em, mb=10px. 
  Options: pill buttons in flex-wrap row, gap=8px.
    Default pill: bg #F0EDE6, #888780 12px, rx=8, 
      padding 8px 14px.
    Selected pill: bg #1A1A1A, white 12px bold.

  Section 1 "学历要求": 
    全部 · 大专 · 本科 · 硕士 · 博士
  Section 2 "经验要求": 
    全部 · 在校生 · 应届 · 1–3年 · 3–5年 · 5年以上
  Section 3 "薪资范围":
    Label + selected range value "15K — 40K" right.
    Dual-handle slider: track #E0DDD6, 
      filled range #1A1A1A, 
      handles 20px circle #1A1A1A.
  Section 4 "公司规模": 
    全部 · 20人以下 · 20–99人 · 100–499人 · 500人以上
  Section 5 "融资阶段": 
    全部 · 未融资 · 天使轮 · A–C轮 · 已上市

  Bottom (position sticky, bg white, 
    pt=12px pb=24px px=20px, border-top 0.5px #E8E4DC):
    Full-width confirm button: 
      height 52px, rx=14, bg #D2FF00, 
      text #1A1A1A bold 15px centered.
      Left side inside button: 
        "已选 3 项" 12px #3A4A00 (updates dynamically).
      Right side: "确认筛选" 15px bold #1A1A1A.
    Figma Make: tap confirm → dismiss sheet, 
      update active dot on funnel icon.