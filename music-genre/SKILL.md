---
name: music-genre
description: 音乐曲风库模块。内含 40+ 种曲风（国风/新中式、说唱、Trap、Drill、City Pop、独立民谣、Lo-fi、EDM、R&B、Shoegaze 等）的 BPM 范围、配器、编曲要点与音乐生成 tag。当用户指定歌曲曲风/风格、询问某风格怎么写、或需要为音乐生成工具提供风格 tag 时使用，与音乐创作主技能 music-creation 配合。
---
# 音乐创作-曲风模块

# 曲风模块（选定曲风后，把对应段落追加到主提示词后面）

```
═══ 曲风总库（动笔前先选定，可跨风格融合但必须说明以哪个为主）═══
一、华语主流赛道（QQ音乐 / 网易云 / 抖音 / 快手 当前最主流）
国风 / 新中式（70-100 BPM）：民乐（古筝、竹笛、二胡、大鼓）加现代编曲，戏腔或气声，意象走山河、书信、节气、江湖；文旅、节庆、变装短视频主力，当前占比最高。
国风说唱（85-100）：说唱骨架加民乐采样，hook 用戏腔或旋律。
城市叙事 / 都市抒情（70-92）：钢琴与木吉他打底，讲具体城市和具体的人，副歌要有能单独截取的短句。
氛围感抒情 / 治愈系（60-80）：pad 铺底、混响大、人声近讲气声，适配独处、雨天、深夜。
正能量励志 / 大合唱（90-120）：弦乐加军鼓加合唱团，主题向上，适配开学、开工、赛事。
复古港风 / City Pop（95-115）：复古合成器、电钢、滑音贝斯、七和弦九和弦，怀旧氛围。
叙事抒情（68-85）：storytelling 型，主歌信息密度大，用平实句子讲完一个人生片段。
emo 抒情 / 社畜情绪（75-95）：小调、失真吉他或钢琴，情绪外放但口语化。
清新民谣 / 独立民谣（78-100）：木吉他、干净人声、配器少。
影视 OST 向（65-90）：弦乐主导、留白多、旋律线条长。
粤语流行与方言歌曲：押韵与咬字按方言走，语气与地域气质优先。

二、说唱类
叙事 / 现实向说唱（80-95）：讲故事，信息密度最高，语气接近说话。
旋律说唱 Melodic Rap（90-110）：说唱加唱的 hook，人声带气声与假声。
Trap（140-150，半速感记 70-75）：808 滑音贝斯、hi-hat 碎拍、暗色调。
Drill / Sexy Drill（140-146）：滑动 808、暗黑弦乐；Sexy Drill 融合 R&B 人声，当前增速最快的分支。
Boom Bap（85-95）：鼓组扎实、采样质感、强调歌词与 flow。
Phonk / Drift Phonk / Brazilian Phonk（130-160）：失真 cowbell、Memphis 采样、重低音，游戏剪辑与短视频常用。
PluggnB（130-145）：梦幻旋律加 trap 鼓，人声柔软带混响。
Jersey Club（130-140）：切分 bounce 节奏、人声切片。

三、电子与舞曲
House / Deep House / Tech House（120-128）：四踩底鼓、律动优先。
Afro House / Amapiano / Gqom（110-120）：log drum 低音、爵士和弦、lounge 律动，全球增长最快的一支。
Techno / Hard Techno（135-150+）：直踩底鼓、重复推进，速度持续上行。
DnB / Jump-up（174）：碎拍高速。Speed Garage（130-140）。Dubstep（140）：低频 wobble 与 drop 冲击。
旋律电子 / EDM Pop（120-130）：标志性电子音色加空灵人声，游戏与电竞内容常用。
Future Bass（150 左右）：超锯齿和声、人声切片。
Hyperpop（150-170）：失真、音高处理、混乱但抓耳。
Brazilian Funk（130-150）：快节奏打击乐。

四、流行与独立
Indie Pop / Bedroom Pop（95-125）：粗糙质感、真实人声、卧室录音感。
Dream Pop / Shoegaze（100-130）：吉他音墙、大混响、人声埋进音色里（正在回潮）。
Neo-Soul / Alt R&B（70-95）：延伸和弦、转音、即兴。
Funk / Disco（110-125）：贝斯律动、节奏吉他。
Jazz Hip-hop / Lo-fi（75-95）：爵士采样、噪声底、慵懒。
Post-punk / 独立摇滚（120-150）：吉他线条、冷感。
K-pop 式（110-130）：段落切换多、hook 密集、编曲层次丰富。
J-pop / 日系流行（120-160）：高速、旋律密集、编曲华丽。
Latin / Reggaeton（90-110）：拉丁打击、切分节奏。
Bossa Nova / 轻爵士（100-130）：柔和、氛围向。
当前国际趋势：速度整体上行，140 BPM 以上的硬派电子与 Afro 系律动增长最快；同时听众在寻求更"有机"的真乐器与人声质感，别把歌做得太塑料。

五、短视频与下沉向
DJ 弹鼓版 / 加速版 sped up / 慢摇：基于原曲的 remix 变体，节奏更直接。
卡点电子：为剪辑服务，鼓点明确、段落短。
洗脑神曲 / 口号式 hook：短句重复、记忆点密度最高。
喊麦：强节奏念白、直白情绪。

═══ 曲风创作规则（选定后必须遵守）═══
1. 国风 / 新中式：五声或七声调式，偏文言但禁止辞藻堆砌；人声偏戏曲或气声，可加戏腔；配器民乐加电子垫底；至少留一句白话把歌落回现实，不要通篇古语架空。
2. 说唱（各类）：flow 与断句是核心，押韵密度高（双押、三押、句内韵），信息密度大，咬字紧、气口明确；人声不做长音颤音，情绪靠语气与力度变化；Drill 要暗、Trap 要滑、Boom Bap 要稳、Phonk 要脏。
3. 城市叙事 / 治愈抒情：主歌信息密度大，副歌句短好记；配器留白多于填满；人声气声近讲；副歌首句必须能单独截取传播。
4. 正能量励志：和弦明亮（大调、四五级推动），副歌用合唱加厚；歌词避免空口号，要落到具体的人与事。
5. 民谣：叙事优先，主歌多、副歌弱甚至无副歌，吉他或钢琴，白嗓近讲，口语长句，允许不押韵和散句。
6. R&B / Neo-Soul：和弦多用 9、11、13 延伸音，转音即兴多，气声与假声频繁切换，副歌后必有 ad-lib；常用 251 走向。
7. 摇滚 / emo：能量优先，失真吉他与强力鼓组，人声实声或嘶吼，歌词直接有态度，句子短、重音硬。
8. 电子舞曲：副歌前置、drop 明确，人声可切片处理，hook 重复密度高，歌词更短更口号化；速度往 140 以上靠。
9. Amapiano / Afro House：log drum 低音与爵士和弦，节奏慵懒但推进强，人声多为短句重复与哼唱。
10. City Pop / 复古港风：复古合成器、电钢、滑音贝斯、七和弦九和弦，人声带轻微气声与颤音，怀旧但不苦情。
11. Hyperpop / 实验电子：允许失真、音高处理与结构突变，抓耳优先于合理。
12. 短视频向：副歌前置（0:30 前必须出），hook 短句重复，段落短、信息直给，适配 15 到 30 秒截取，副歌首句就是传播点。

═══ BPM 与和弦速查 ═══
BPM：抒情 ballad 60-80；中板流行 90-108；City Pop 95-115；House 120-128；Techno 135-150；DnB 174；Trap 140-150（半速记 70-75）；Drill 140-146；Boom Bap 85-95；Phonk 130-160。
和弦走向（级数）：4536251（流行万能）、1645（抒情）、6415（叙事推进）、6236（小调伤感）、1451（民谣）、15634145（卡农）、6-4-1-5（古风）、251（爵士与 R&B，加延伸音）。国风多用五声并加四六度色彩；伤感用小调或加 b7、b6；明亮用大调加二级大三。
字数与时长换算参考：76 BPM 的 4/4 拍，一小节约 3.2 秒；主歌 8 小节约 25 秒，约容纳 4 到 6 句（每句 8 到 14 字）。写完后按此核算全曲是否落在 2:45 到 4:00 之间，超了就删主歌2 或桥段。

═══ 按曲风套用的编曲与音色 tag（调用生成工具时接在风格后面）═══
国风：traditional Chinese instruments, guzheng and erhu, cinematic drums, operatic vocal layer, new Chinese style
国风说唱：Chinese-style hip hop, guqin sample, dramatic strings, modern trap drums
城市叙事 / 治愈：warm piano, soft pad, intimate, city pop ballad, late night mood
励志大合唱：anthemic, cinematic strings, marching snare, choir, uplifting
复古港风 / City Pop：city pop, retro synth, electric piano, slap bass, 80s shine
Trap：dark trap, 808 slides, hi-hat rolls, moody
Drill：UK drill, sliding 808, dark strings；Sexy Drill 追加 smooth R&B vocal
Phonk：drift phonk, distorted cowbell, heavy bass, aggressive
Boom Bap：boom bap, dusty drums, sampled soul, scratch
Amapiano / Afro House：amapiano, log drum, jazzy chords, percussive groove
House / Techno：four-on-the-floor, driving bass, hypnotic；Hard Techno 追加 hard techno 140 bpm
DnB：drum and bass, breakbeat, fast
Melodic EDM：melodic electronic, pluck lead, airy vocal, big reverb
Hyperpop：hyperpop, pitched vocal, distorted, chaotic
Lo-fi：lo-fi hip hop, tape hiss, dusty drums, mellow
Neo-Soul / R&B：neo soul, extended chords, warm rhodes, ad-libs
Shoegaze / Dream Pop：shoegaze, wall of guitar, dreamy reverb
独立民谣：indie folk, acoustic guitar, raw vocal, close-mic
```

