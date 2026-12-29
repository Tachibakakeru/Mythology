# 世界神話節點專屬插畫重製紀錄

使用內建 image_gen，透明底，5 × 5 圖組。第一組依日本節點構圖描述繪製。其餘以 japan/amaterasu.png 與 japan/susanoo.png 作為畫風參考。人物與故事畫面均為原創詮釋。表格按列、欄排列，點圖檔可查看。以 tools/unpack-portraits.cjs 拆分透明圓章，輸出 256 px 原圖及 128 px 卡片縮圖。


本批次替換 4,148 個節點。第 166 組最後兩格僅用來補齊版面，未匯入。既有日本、妖怪、希臘與美索不達米亞共 787 張原圖沿用。與新圖合計 4,935 個節點。

### 桌機遠景圖

以 `tools/build-portrait-overviews.cjs` 依頁面合併縮圖。先在主程式登錄圖片，再執行 `npm exec --yes --package=sharp@0.34.5 -- node tools/build-portrait-overviews.cjs` 重建。程式接受頁面代號作為參數，可指定要更新的頁面。妖怪圖鑑採用獨立卡片。其餘 35 頁各用一張總覽，每列 16 格，依節點識別碼排列，與 `index.html` 中的 `overviewCells` 一致。

[angels](../assets/portraits/overview/angels.webp) · [arthurian](../assets/portraits/overview/arthurian.webp) · [aztec](../assets/portraits/overview/aztec.webp) · [beowulf](../assets/portraits/overview/beowulf.webp) · [buddhism](../assets/portraits/overview/buddhism.webp) · [celtic](../assets/portraits/overview/celtic.webp) · [china](../assets/portraits/overview/china.webp) · [cid](../assets/portraits/overview/cid.webp) · [cthulhu](../assets/portraits/overview/cthulhu.webp) · [dede](../assets/portraits/overview/dede.webp) · [demons](../assets/portraits/overview/demons.webp) · [egypt](../assets/portraits/overview/egypt.webp) · [fianna](../assets/portraits/overview/fianna.webp) · [gesar](../assets/portraits/overview/gesar.webp) · [greek](../assets/portraits/overview/greek.webp) · [hangtuah](../assets/portraits/overview/hangtuah.webp) · [india](../assets/portraits/overview/india.webp) · [japan](../assets/portraits/overview/japan.webp) · [kalevala](../assets/portraits/overview/kalevala.webp) · [mabinogion](../assets/portraits/overview/mabinogion.webp) · [manas](../assets/portraits/overview/manas.webp) · [maya](../assets/portraits/overview/maya.webp) · [mesopotamia](../assets/portraits/overview/mesopotamia.webp) · [mwindo](../assets/portraits/overview/mwindo.webp) · [nibelungen](../assets/portraits/overview/nibelungen.webp) · [norse](../assets/portraits/overview/norse.webp) · [panji](../assets/portraits/overview/panji.webp) · [persia](../assets/portraits/overview/persia.webp) · [robinhood](../assets/portraits/overview/robinhood.webp) · [roland](../assets/portraits/overview/roland.webp) · [rostam](../assets/portraits/overview/rostam.webp) · [tell](../assets/portraits/overview/tell.webp) · [ulster](../assets/portraits/overview/ulster.webp) · [yang](../assets/portraits/overview/yang.webp) · [yoshitsune](../assets/portraits/overview/yoshitsune.webp)

## 第 1 組

原始圖組 `exec-613ce48f-228b-4bb4-8db6-7cf67b91ce08.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|庫丘林與阿爾斯特英雄|[PNG](../assets/portraits/ulster/ulster_root.png)|[WebP](../assets/portraits/thumbs/ulster/ulster_root.webp)|
|1×2|塞坦塔成為庫林之犬|[PNG](../assets/portraits/ulster/ul_youth.png)|[WebP](../assets/portraits/thumbs/ulster/ul_youth.webp)|
|1×3|庫丘林|[PNG](../assets/portraits/ulster/ul_cu.png)|[WebP](../assets/portraits/thumbs/ulster/ul_cu.webp)|
|1×4|康霍巴爾|[PNG](../assets/portraits/ulster/ul_conchobar.png)|[WebP](../assets/portraits/thumbs/ulster/ul_conchobar.webp)|
|1×5|卡斯巴|[PNG](../assets/portraits/ulster/ul_cathbad.png)|[WebP](../assets/portraits/thumbs/ulster/ul_cathbad.webp)|
|2×1|庫林|[PNG](../assets/portraits/ulster/ul_culann.png)|[WebP](../assets/portraits/thumbs/ulster/ul_culann.webp)|
|2×2|盧訶|[PNG](../assets/portraits/ulster/ul_lugh.png)|[WebP](../assets/portraits/thumbs/ulster/ul_lugh.webp)|
|2×3|黛克泰爾|[PNG](../assets/portraits/ulster/ul_dechtire.png)|[WebP](../assets/portraits/thumbs/ulster/ul_dechtire.webp)|
|2×4|遠方修業與親子悲劇|[PNG](../assets/portraits/ulster/ul_training.png)|[WebP](../assets/portraits/thumbs/ulster/ul_training.webp)|
|2×5|艾梅爾|[PNG](../assets/portraits/ulster/ul_emer.png)|[WebP](../assets/portraits/thumbs/ulster/ul_emer.webp)|
|3×1|斯卡塔赫|[PNG](../assets/portraits/ulster/ul_scathach.png)|[WebP](../assets/portraits/thumbs/ulster/ul_scathach.webp)|
|3×2|艾菲|[PNG](../assets/portraits/ulster/ul_aife.png)|[WebP](../assets/portraits/thumbs/ulster/ul_aife.webp)|
|3×3|康拉|[PNG](../assets/portraits/ulster/ul_connla.png)|[WebP](../assets/portraits/thumbs/ulster/ul_connla.webp)|
|3×4|禁制與英雄的兩難|[PNG](../assets/portraits/ulster/ul_geis.png)|[WebP](../assets/portraits/thumbs/ulster/ul_geis.webp)|
|3×5|枕邊爭論引出的戰爭|[PNG](../assets/portraits/ulster/ul_raid.png)|[WebP](../assets/portraits/thumbs/ulster/ul_raid.webp)|
|4×1|梅芙|[PNG](../assets/portraits/ulster/ul_medb.png)|[WebP](../assets/portraits/thumbs/ulster/ul_medb.webp)|
|4×2|艾利爾|[PNG](../assets/portraits/ulster/ul_ailill.png)|[WebP](../assets/portraits/thumbs/ulster/ul_ailill.webp)|
|4×3|弗格斯・麥克羅伊|[PNG](../assets/portraits/ulster/ul_fergus.png)|[WebP](../assets/portraits/thumbs/ulster/ul_fergus.webp)|
|4×4|費德爾姆|[PNG](../assets/portraits/ulster/ul_fedelma.png)|[WebP](../assets/portraits/thumbs/ulster/ul_fedelma.webp)|
|4×5|芬達拜爾|[PNG](../assets/portraits/ulster/ul_findabair.png)|[WebP](../assets/portraits/thumbs/ulster/ul_findabair.webp)|
|5×1|阿爾斯特人的衰弱|[PNG](../assets/portraits/ulster/ul_curse.png)|[WebP](../assets/portraits/thumbs/ulster/ul_curse.webp)|
|5×2|同門之戰與後來的末戰|[PNG](../assets/portraits/ulster/ul_ford.png)|[WebP](../assets/portraits/thumbs/ulster/ul_ford.webp)|
|5×3|費迪亞德|[PNG](../assets/portraits/ulster/ul_ferdiad.png)|[WebP](../assets/portraits/thumbs/ulster/ul_ferdiad.webp)|
|5×4|拉伊格|[PNG](../assets/portraits/ulster/ul_laeg.png)|[WebP](../assets/portraits/thumbs/ulster/ul_laeg.webp)|
|5×5|康納爾・凱爾納赫|[PNG](../assets/portraits/ulster/ul_conall.png)|[WebP](../assets/portraits/thumbs/ulster/ul_conall.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 18.3% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. Ancient Irish clothing (brooches and checked wool, Celtic knots), green hills, fire and sky, bright rim light and sparkling particles. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: Open illuminated Celtic book with harp; wooden hurling stick and leather ball in front of fierce wolfhound; Cú Chulainn, dashing young muscular warrior with spiky raven hair and crimson cloak, striking blue eyes and spear; Conchobar veteran red-bearded king with gold crown; white bearded Druid with mistletoe staff.
Row 2: burly blacksmith with hammer, soot-black hair and sparks; Lugh luminous golden-haired sun god with spear; Deichtine dark-haired mother in royal deep blue mantle; island training fortress across waves at twilight; Emer confident brown-haired beauty with silver clasp and emerald veil.
Row 3: Scathach formidable adult purple-black-haired spear instructor, dark bronze breastplate and violet mountain; Aife fiery copper-haired warrior woman braided, bronze shield; Connla youthful black-haired warrior with golden arm band and boat; locked golden knotted cords around a sword symbolizing oath; red tapestry and two small ornate gold cattle figurines under moonlight.
Row 4: Queen Medb fierce scarlet curls and high gold diadem; Ailill black-bearded king blue cloak with white horn crown; Fergus grey-haired brawny warrior with a huge sword and green mantle; Fedelm female seer with flaxen hair, crimson spindle and prophetic red glowing mists; Findabair young princess in lavender with golden braids.
Row 5: fallen shield and withered grasses beneath a storm cloud; crossed spears above a ford; Ferdiad very strong dark tan muscular young warrior with tawny hair and scale armor; Laeg red-haired charioteer holding reins with white horse in background; Conall heroic long blond curls and bright blue painted round shield.
```

</details>

## 第 2 組

原始圖組 `exec-45a1e233-37a0-47e5-84a2-b2bd86d6bbcd.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|盧蓋德・庫羅伊之子|[PNG](../assets/portraits/ulster/ul_lugaid.png)|[WebP](../assets/portraits/thumbs/ulster/ul_lugaid.webp)|
|1×2|自縛石柱的最後站立|[PNG](../assets/portraits/ulster/ul_last_stand.png)|[WebP](../assets/portraits/thumbs/ulster/ul_last_stand.webp)|
|1×3|流亡者歸來與王權背信|[PNG](../assets/portraits/ulster/ul_deirdre_story.png)|[WebP](../assets/portraits/thumbs/ulster/ul_deirdre_story.webp)|
|1×4|黛德麗|[PNG](../assets/portraits/ulster/ul_deirdre.png)|[WebP](../assets/portraits/thumbs/ulster/ul_deirdre.webp)|
|1×5|奈西|[PNG](../assets/portraits/ulster/ul_naoise.png)|[WebP](../assets/portraits/thumbs/ulster/ul_naoise.webp)|
|2×1|艾恩勒|[PNG](../assets/portraits/ulster/ul_ainle.png)|[WebP](../assets/portraits/thumbs/ulster/ul_ainle.webp)|
|2×2|阿爾丹|[PNG](../assets/portraits/ulster/ul_ardan.png)|[WebP](../assets/portraits/thumbs/ulster/ul_ardan.webp)|
|2×3|列瓦爾卡姆|[PNG](../assets/portraits/ulster/ul_leabharcham.png)|[WebP](../assets/portraits/thumbs/ulster/ul_leabharcham.webp)|
|2×4|武器與非人者|[PNG](../assets/portraits/ulster/ul_objects.png)|[WebP](../assets/portraits/thumbs/ulster/ul_objects.webp)|
|2×5|加耶伯格|[PNG](../assets/portraits/ulster/ul_gae_bulg.png)|[WebP](../assets/portraits/thumbs/ulster/ul_gae_bulg.webp)|
|3×1|瑪夏之灰|[PNG](../assets/portraits/ulster/ul_liath.png)|[WebP](../assets/portraits/thumbs/ulster/ul_liath.webp)|
|3×2|賽恩格倫之黑|[PNG](../assets/portraits/ulster/ul_dub.png)|[WebP](../assets/portraits/thumbs/ulster/ul_dub.webp)|
|3×3|庫利棕牛|[PNG](../assets/portraits/ulster/ul_donn.png)|[WebP](../assets/portraits/thumbs/ulster/ul_donn.webp)|
|3×4|白角牛|[PNG](../assets/portraits/ulster/ul_finnbull.png)|[WebP](../assets/portraits/thumbs/ulster/ul_finnbull.webp)|
|3×5|芬恩與芬尼亞勇士團|[PNG](../assets/portraits/fianna/fianna_root.png)|[WebP](../assets/portraits/thumbs/fianna/fianna_root.webp)|
|4×1|失父少年取得知識|[PNG](../assets/portraits/fianna/fn_youth.png)|[WebP](../assets/portraits/thumbs/fianna/fn_youth.webp)|
|4×2|波德瑪爾|[PNG](../assets/portraits/fianna/fn_bodhmall.png)|[WebP](../assets/portraits/thumbs/fianna/fn_bodhmall.webp)|
|4×3|庫瓦爾|[PNG](../assets/portraits/fianna/fn_cumhal.png)|[WebP](../assets/portraits/thumbs/fianna/fn_cumhal.webp)|
|4×4|繆爾妮|[PNG](../assets/portraits/fianna/fn_muirne.png)|[WebP](../assets/portraits/thumbs/fianna/fn_muirne.webp)|
|4×5|芬恩・麥克庫爾|[PNG](../assets/portraits/fianna/fn_fionn.png)|[WebP](../assets/portraits/thumbs/fianna/fn_fionn.webp)|
|5×1|菲涅加斯|[PNG](../assets/portraits/fianna/fn_finegas.png)|[WebP](../assets/portraits/thumbs/fianna/fn_finegas.webp)|
|5×2|狩獵所遇的變形家族|[PNG](../assets/portraits/fianna/fn_family.png)|[WebP](../assets/portraits/thumbs/fianna/fn_family.webp)|
|5×3|薩芙|[PNG](../assets/portraits/fianna/fn_sadhbh.png)|[WebP](../assets/portraits/thumbs/fianna/fn_sadhbh.webp)|
|5×4|歐辛|[PNG](../assets/portraits/fianna/fn_oisin.png)|[WebP](../assets/portraits/thumbs/fianna/fn_oisin.webp)|
|5×5|烏爾妮|[PNG](../assets/portraits/fianna/fn_uirne.png)|[WebP](../assets/portraits/thumbs/fianna/fn_uirne.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. Ancient Irish clothing (brooches and checked wool, Celtic knots), green hills, fire and sky, bright rim light and sparkling particles. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: Lugaid fierce short dark-haired young man with a bronze spear and russet cloak; a tall solitary bound standing stone with raven perched, stormy sunset; homebound sailing ship beneath a red fort on a cliff; Deirdre solitary golden-haired adult woman with dark emerald hood looking sad by bare tree; Naoise handsome black-haired warrior with pale face and wine-red scarf.
Row 2: Ainle smiling adult black-haired youth wielding bronze javelin in amber light; Ardan dark curly-haired male archer in green hood; Leabharcham grey-haired elderly woman wise messenger in purple wraps; enchanted collection of warhorn, silver sword and horsehair plume; Gae Bolg ornate vicious barbed spearhead in foaming blue river.
Row 3: Liath Macha majestic ghost grey horse rearing; Dub Sainglend magnificent jet black chariot horse with flying mane; Donn huge fierce chestnut brown bull with dark horns; Finnbennach white-horned bull with brilliant ivory horns and pale coat; ornate golden stag and Celtic harp over an open ancient book.
Row 4: fully clothed fair-haired youth learning from ancient salmon in a pool; Bodmall mature silver-braided druidess lifting an oak twig; Cumhall adult military leader with bronze torque, auburn curls and moustache; Muirne young blonde mother wrapped in white linen and emerald shawl; Fionn handsome pale white-blond long-haired leader, golden brooch, green woodland cloak.
Row 5: Finegas elderly kindly white-bearded poet beside fishing rod; stag family with fawn in forest glade; Sadhbh gentle female with flowing cinnamon curls and doe spirit behind; Oisin youthful bard with flaxen hair and little harp; Uirne mysterious dark haired adult woman in azure veil with the ghostly silhouette of a wolfhound.
```

</details>

## 第 3 組

原始圖組 `exec-323ab096-4e8a-4ef7-a450-9fa7e8468cd5.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|布蘭|[PNG](../assets/portraits/fianna/fn_bran.png)|[WebP](../assets/portraits/thumbs/fianna/fn_bran.webp)|
|1×2|斯科朗|[PNG](../assets/portraits/fianna/fn_sceolan.png)|[WebP](../assets/portraits/thumbs/fianna/fn_sceolan.webp)|
|1×3|芬尼亞的行動與內部裂縫|[PNG](../assets/portraits/fianna/fn_band.png)|[WebP](../assets/portraits/thumbs/fianna/fn_band.webp)|
|1×4|戈爾・麥克莫爾納|[PNG](../assets/portraits/fianna/fn_goll.png)|[WebP](../assets/portraits/thumbs/fianna/fn_goll.webp)|
|1×5|凱爾特|[PNG](../assets/portraits/fianna/fn_caoilte.png)|[WebP](../assets/portraits/thumbs/fianna/fn_caoilte.webp)|
|2×1|康南・麥克莫爾納|[PNG](../assets/portraits/fianna/fn_conan.png)|[WebP](../assets/portraits/thumbs/fianna/fn_conan.webp)|
|2×2|奧斯卡|[PNG](../assets/portraits/fianna/fn_oscar.png)|[WebP](../assets/portraits/thumbs/fianna/fn_oscar.webp)|
|2×3|花楸木屋的陷阱|[PNG](../assets/portraits/fianna/fn_rowan_house.png)|[WebP](../assets/portraits/thumbs/fianna/fn_rowan_house.webp)|
|2×4|訂婚宴變成私奔|[PNG](../assets/portraits/fianna/fn_flight.png)|[WebP](../assets/portraits/thumbs/fianna/fn_flight.webp)|
|2×5|迪爾姆德・奧迪那|[PNG](../assets/portraits/fianna/fn_diarmuid.png)|[WebP](../assets/portraits/thumbs/fianna/fn_diarmuid.webp)|
|3×1|葛蘭妮|[PNG](../assets/portraits/fianna/fn_grainne.png)|[WebP](../assets/portraits/thumbs/fianna/fn_grainne.webp)|
|3×2|安格斯|[PNG](../assets/portraits/fianna/fn_aengus.png)|[WebP](../assets/portraits/thumbs/fianna/fn_aengus.webp)|
|3×3|舍爾萬|[PNG](../assets/portraits/fianna/fn_sherbhan.png)|[WebP](../assets/portraits/thumbs/fianna/fn_sherbhan.webp)|
|3×4|本布爾本野豬之獵|[PNG](../assets/portraits/fianna/fn_benbulben.png)|[WebP](../assets/portraits/thumbs/fianna/fn_benbulben.webp)|
|3×5|勇士團衰敗與詩人的倖存|[PNG](../assets/portraits/fianna/fn_end.png)|[WebP](../assets/portraits/thumbs/fianna/fn_end.webp)|
|4×1|凱爾布雷|[PNG](../assets/portraits/fianna/fn_cairbre.png)|[WebP](../assets/portraits/thumbs/fianna/fn_cairbre.webp)|
|4×2|加夫拉之戰|[PNG](../assets/portraits/fianna/fn_gabhra.png)|[WebP](../assets/portraits/thumbs/fianna/fn_gabhra.webp)|
|4×3|妮芙|[PNG](../assets/portraits/fianna/fn_niamh.png)|[WebP](../assets/portraits/thumbs/fianna/fn_niamh.webp)|
|4×4|青春之地|[PNG](../assets/portraits/fianna/fn_tir.png)|[WebP](../assets/portraits/thumbs/fianna/fn_tir.webp)|
|4×5|帕特里克（故事人物）|[PNG](../assets/portraits/fianna/fn_patrick.png)|[WebP](../assets/portraits/thumbs/fianna/fn_patrick.webp)|
|5×1|知識、神犬與狩獵的物件|[PNG](../assets/portraits/fianna/fn_objects.png)|[WebP](../assets/portraits/thumbs/fianna/fn_objects.webp)|
|5×2|知識鮭魚|[PNG](../assets/portraits/fianna/fn_salmon.png)|[WebP](../assets/portraits/thumbs/fianna/fn_salmon.webp)|
|5×3|知識拇指|[PNG](../assets/portraits/fianna/fn_thumb.png)|[WebP](../assets/portraits/thumbs/fianna/fn_thumb.webp)|
|5×4|守護樹上的花楸果|[PNG](../assets/portraits/fianna/fn_berries.png)|[WebP](../assets/portraits/thumbs/fianna/fn_berries.webp)|
|5×5|掌中救命水|[PNG](../assets/portraits/fianna/fn_water.png)|[WebP](../assets/portraits/thumbs/fianna/fn_water.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. Ancient Irish clothing (brooches and checked wool, Celtic knots), green hills, fire and sky, bright rim light and sparkling particles. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: Bran champion shaggy Irish wolfhound white chest red ears black body; Sceolang sleek wolfhound with silver grey coat and gold eyes; broken Celtic green shield pierced by spear; Goll strong bald bearded warrior one eye with eyepatch and fur mantle; Cailte athletic male runner with windswept red short hair, light green cape.
Row 2: Conan heavyset bald middle-aged warrior, thick dark beard and cheeky grin; Oscar youthful mighty champion with gold curls, golden scale armor; sinister small sealed hut of scarlet rowan wood; two abandoned wedding goblets on a banquet table in moonlight; Diarmuid handsome dark-haired male warrior with tiny beauty mark by eye wielding two spears.
Row 3: Grainne spirited adult princess with intricate red hair braids in embroidered red dress; Aengus radiant flaxen-haired youth in pale blue silk with white birds; Searbhan one eyed greenish giant clutching huge club; bristly black wild boar with massive white tusks in front of a flat table mountain; lone abandoned broken harp on misty battlefield.
Row 4: Cairbre stern weathered iron grey bearded king in red and gold; battle with torn red and green standards across open plain; Niamh ethereal adult maiden gold hair bright white gown with white horse; island of eternal youth luminous turrets and golden autumn trees; Patrick elderly bishop with simple wooden crozier, white beard in long green vestments.
Row 5: still life hunting horn quiver oak leaves and stag antlers; leaping silver salmon with golden gills in turquoise pool; golden sparks rising from a human thumb on a partially closed fist symbol of knowledge; cluster of scarlet rowan berries serrated green leaves; two human hands cupped together with luminous flowing healing water.
```

</details>


## 第 4 組

原始圖組 `exec-50f5a79d-c99d-4c8c-8eb8-1a293eca9ec7.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|達奴|[PNG](../assets/portraits/celtic/danu.png)|[WebP](../assets/portraits/thumbs/celtic/danu.webp)|
|1×2|提安卡特|[PNG](../assets/portraits/celtic/tuireann.png)|[WebP](../assets/portraits/thumbs/celtic/tuireann.webp)|
|1×3|基恩|[PNG](../assets/portraits/celtic/cian.png)|[WebP](../assets/portraits/thumbs/celtic/cian.webp)|
|1×4|伊瑟斯|[PNG](../assets/portraits/celtic/ethniu.png)|[WebP](../assets/portraits/thumbs/celtic/ethniu.webp)|
|1×5|黛克泰爾|[PNG](../assets/portraits/celtic/deichtine.png)|[WebP](../assets/portraits/thumbs/celtic/deichtine.webp)|
|2×1|達格達|[PNG](../assets/portraits/celtic/dagda.png)|[WebP](../assets/portraits/thumbs/celtic/dagda.webp)|
|2×2|埃柳|[PNG](../assets/portraits/celtic/eriu.png)|[WebP](../assets/portraits/thumbs/celtic/eriu.webp)|
|2×3|班芭|[PNG](../assets/portraits/celtic/banba.png)|[WebP](../assets/portraits/thumbs/celtic/banba.webp)|
|2×4|佛德拉|[PNG](../assets/portraits/celtic/fodla.png)|[WebP](../assets/portraits/thumbs/celtic/fodla.webp)|
|2×5|努阿達|[PNG](../assets/portraits/celtic/nuada.png)|[WebP](../assets/portraits/thumbs/celtic/nuada.webp)|
|3×1|盧訶（魯格）|[PNG](../assets/portraits/celtic/lugh.png)|[WebP](../assets/portraits/thumbs/celtic/lugh.webp)|
|3×2|布麗姬|[PNG](../assets/portraits/celtic/brigid.png)|[WebP](../assets/portraits/thumbs/celtic/brigid.webp)|
|3×3|奧格瑪|[PNG](../assets/portraits/celtic/ogma.png)|[WebP](../assets/portraits/thumbs/celtic/ogma.webp)|
|3×4|摩莉甘|[PNG](../assets/portraits/celtic/morrigan.png)|[WebP](../assets/portraits/thumbs/celtic/morrigan.webp)|
|3×5|巴伊夫|[PNG](../assets/portraits/celtic/badb.png)|[WebP](../assets/portraits/thumbs/celtic/badb.webp)|
|4×1|瑪卡|[PNG](../assets/portraits/celtic/macha.png)|[WebP](../assets/portraits/thumbs/celtic/macha.webp)|
|4×2|涅梅茵|[PNG](../assets/portraits/celtic/nemain.png)|[WebP](../assets/portraits/thumbs/celtic/nemain.webp)|
|4×3|戈布紐|[PNG](../assets/portraits/celtic/goibniu.png)|[WebP](../assets/portraits/thumbs/celtic/goibniu.webp)|
|4×4|克雷德涅|[PNG](../assets/portraits/celtic/credne.png)|[WebP](../assets/portraits/thumbs/celtic/credne.webp)|
|4×5|路赫塔|[PNG](../assets/portraits/celtic/luchta.png)|[WebP](../assets/portraits/thumbs/celtic/luchta.webp)|
|5×1|狄安克特|[PNG](../assets/portraits/celtic/dian_cecht.png)|[WebP](../assets/portraits/thumbs/celtic/dian_cecht.webp)|
|5×2|米亞赫|[PNG](../assets/portraits/celtic/miach.png)|[WebP](../assets/portraits/thumbs/celtic/miach.webp)|
|5×3|艾爾米德|[PNG](../assets/portraits/celtic/airmid.png)|[WebP](../assets/portraits/thumbs/celtic/airmid.webp)|
|5×4|恩古斯|[PNG](../assets/portraits/celtic/aengus.png)|[WebP](../assets/portraits/thumbs/celtic/aengus.webp)|
|5×5|馬南南|[PNG](../assets/portraits/celtic/manannan.png)|[WebP](../assets/portraits/thumbs/celtic/manannan.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. celtic: Ancient Celtic Ireland, gold torcs, bold checked cloaks and Celtic spirals, emerald hills, ruby accents. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 達奴 (Danu, 圖阿哈德達南的母神・原初大地女神); 提安卡特 (Tuireann, 基恩之父); 基恩 (Cian, 工藝與醫療之神・盧訶之父); 伊瑟斯 (Ethniu, 巴羅之女・盧訶之母); 黛克泰爾 (Deichtine, 阿爾斯特公主・庫丘林之母)
Row 2: 達格達 (An Dagda, 圖阿哈德達南之父・善良與豐饒之神); 埃柳 (Ériu, 愛爾蘭島的化身女神); 班芭 (Banba, 愛爾蘭島的化身女神); 佛德拉 (Fódla, 愛爾蘭島的化身女神); 努阿達 (Nuada Airgetlám, 圖阿哈德達南初代之王)
Row 3: 盧訶（魯格） (Lugh Lámfada, 萬能全才的戰神與光明之神); 布麗姬 (Brigid, 詩歌、工藝與醫療的三重女神); 奧格瑪 (Ogma, 雄辯與力量之神・歐甘文發明者); 摩莉甘 (An Mhórrígan, 戰爭、命運與死亡的女神); 巴伊夫 (Badb, 戰場烏鴉・死亡先兆女神)
Row 4: 瑪卡 (Macha, 土地、主權與詛咒女神); 涅梅茵 (Nemain, 恐慌與戰場狂亂女神); 戈布紐 (Goibniu, 神匠・三工神之首); 克雷德涅 (Credne, 金工與銅器鑄造之神); 路赫塔 (Luchta, 木工與雕造之神)
Row 5: 狄安克特 (Dian Cécht, 醫神・掌健康之井); 米亞赫 (Míach, 青出於藍的年輕醫神); 艾爾米德 (Airmed, 草藥與治療女神); 恩古斯 (Aengus Óg, 愛情與青春之神); 馬南南 (Manannán mac Lir, 海洋之神・蒂爾納諾之主)
```

</details>

## 第 5 組

原始圖組 `exec-004c8f12-076a-461e-9e97-043a2725f2d9.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|博安|[PNG](../assets/portraits/celtic/boann.png)|[WebP](../assets/portraits/thumbs/celtic/boann.webp)|
|1×2|凱利亞赫|[PNG](../assets/portraits/celtic/cailleach.png)|[WebP](../assets/portraits/thumbs/celtic/cailleach.webp)|
|1×3|巴羅|[PNG](../assets/portraits/celtic/balor.png)|[WebP](../assets/portraits/thumbs/celtic/balor.webp)|
|1×4|布雷斯|[PNG](../assets/portraits/celtic/bres.png)|[WebP](../assets/portraits/thumbs/celtic/bres.webp)|
|1×5|埃拉塔|[PNG](../assets/portraits/celtic/elatha.png)|[WebP](../assets/portraits/thumbs/celtic/elatha.webp)|
|2×1|泰特拉|[PNG](../assets/portraits/celtic/tethra.png)|[WebP](../assets/portraits/thumbs/celtic/tethra.webp)|
|2×2|凱莎爾|[PNG](../assets/portraits/celtic/cessair.png)|[WebP](../assets/portraits/thumbs/celtic/cessair.webp)|
|2×3|帕索隆|[PNG](../assets/portraits/celtic/partholon.png)|[WebP](../assets/portraits/thumbs/celtic/partholon.webp)|
|2×4|涅梅德|[PNG](../assets/portraits/celtic/nemed.png)|[WebP](../assets/portraits/thumbs/celtic/nemed.webp)|
|2×5|弗爾勃格族|[PNG](../assets/portraits/celtic/fir_bolg.png)|[WebP](../assets/portraits/thumbs/celtic/fir_bolg.webp)|
|3×1|米利都人（蓋爾人）|[PNG](../assets/portraits/celtic/milesians.png)|[WebP](../assets/portraits/thumbs/celtic/milesians.webp)|
|3×2|阿梅爾金|[PNG](../assets/portraits/celtic/amergin.png)|[WebP](../assets/portraits/thumbs/celtic/amergin.webp)|
|3×3|伊斯|[PNG](../assets/portraits/celtic/ith.png)|[WebP](../assets/portraits/thumbs/celtic/ith.webp)|
|3×4|多恩|[PNG](../assets/portraits/celtic/donn_ancestor.png)|[WebP](../assets/portraits/thumbs/celtic/donn_ancestor.webp)|
|3×5|第一次莫伊圖拉戰役|[PNG](../assets/portraits/celtic/mag_tuired_first.png)|[WebP](../assets/portraits/thumbs/celtic/mag_tuired_first.webp)|
|4×1|第二次莫伊圖拉戰役|[PNG](../assets/portraits/celtic/mag_tuired_second.png)|[WebP](../assets/portraits/thumbs/celtic/mag_tuired_second.webp)|
|4×2|圖阿哈德達南四聖物|[PNG](../assets/portraits/celtic/four_treasures_note.png)|[WebP](../assets/portraits/thumbs/celtic/four_treasures_note.webp)|
|4×3|法爾之石|[PNG](../assets/portraits/celtic/lia_fail.png)|[WebP](../assets/portraits/thumbs/celtic/lia_fail.webp)|
|4×4|努阿達之劍|[PNG](../assets/portraits/celtic/sword_nuada.png)|[WebP](../assets/portraits/thumbs/celtic/sword_nuada.webp)|
|4×5|盧訶之槍（伽耶阿薩爾）|[PNG](../assets/portraits/celtic/spear_lugh.png)|[WebP](../assets/portraits/thumbs/celtic/spear_lugh.webp)|
|5×1|達格達之釜|[PNG](../assets/portraits/celtic/cauldron_dagda.png)|[WebP](../assets/portraits/thumbs/celtic/cauldron_dagda.webp)|
|5×2|康拿哈爾|[PNG](../assets/portraits/celtic/conchobar.png)|[WebP](../assets/portraits/thumbs/celtic/conchobar.webp)|
|5×3|弗格斯|[PNG](../assets/portraits/celtic/fergus.png)|[WebP](../assets/portraits/thumbs/celtic/fergus.webp)|
|5×4|梅芙|[PNG](../assets/portraits/celtic/medb.png)|[WebP](../assets/portraits/thumbs/celtic/medb.webp)|
|5×5|艾利爾|[PNG](../assets/portraits/celtic/ailill.png)|[WebP](../assets/portraits/thumbs/celtic/ailill.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. celtic: Ancient Celtic Ireland, gold torcs, bold checked cloaks and Celtic spirals, emerald hills, ruby accents. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 博安 (Boann, 波因河的化身女神); 凱利亞赫 (An Chailleach, 冬季與地形創造之老嫗女神); 巴羅 (Balor of the Evil Eye, 弗摩爾族之王・邪眼巨魔); 布雷斯 (Bres, 半血王子・失德之王); 埃拉塔 (Elatha, 弗摩爾王族)
Row 2: 泰特拉 (Tethra, 弗摩爾王族・海底樂土之主); 凱莎爾 (Cessair, 首批登陸愛爾蘭的人類領袖); 帕索隆 (Partholón, 第二波移民領袖); 涅梅德 (Nemed, 第三波移民領袖); 弗爾勃格族 (Fir Bolg, 涅梅德後裔・愛爾蘭早期族群)
Row 3: 米利都人（蓋爾人） (Milesians, 米利都之子・蓋爾人的神話祖先); 阿梅爾金 (Amergin Glúingel, 米利都人的詩人與德魯伊); 伊斯 (Íth, 米利都人的先遣探路者); 多恩 (Donn, 死者祖靈之神); 第一次莫伊圖拉戰役 (Cath Maige Tuired I, 圖阿哈德達南對弗爾勃格族的戰役)
Row 4: 第二次莫伊圖拉戰役 (Cath Maige Tuired II, 圖阿哈德達南對弗摩爾族的戰役); 圖阿哈德達南四聖物 (Cethair Prímṡeóit, 圖阿哈德達南自北方帶回的四件至寶); 法爾之石 (Lia Fáil, 塔拉丘上的加冕聖石); 努阿達之劍 (Claíomh Solais, 出鞘必勝的聖劍); 盧訶之槍（伽耶阿薩爾） (Sleá Bua, 百發百中的魔法投槍)
Row 5: 達格達之釜 (Coire Ansic, 豐饒神釜・永不枯竭); 康拿哈爾 (Conchobar mac Nessa, 阿爾斯特王國之王); 弗格斯 (Fergus mac Róich, 前任阿爾斯特王・叛逃大將); 梅芙 (Medb, 康諾特省的女王); 艾利爾 (Ailill mac Máta, 康諾特女王梅芙之夫)
```

</details>

## 第 6 組

原始圖組 `exec-2e8af699-056e-45ff-a619-fd6f7f816869.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|庫丘林|[PNG](../assets/portraits/celtic/cu_chulainn.png)|[WebP](../assets/portraits/thumbs/celtic/cu_chulainn.webp)|
|1×2|艾梅爾|[PNG](../assets/portraits/celtic/emer.png)|[WebP](../assets/portraits/thumbs/celtic/emer.webp)|
|1×3|斯卡塔赫|[PNG](../assets/portraits/celtic/scathach.png)|[WebP](../assets/portraits/thumbs/celtic/scathach.webp)|
|1×4|菲迪亞|[PNG](../assets/portraits/celtic/ferdiad.png)|[WebP](../assets/portraits/thumbs/celtic/ferdiad.webp)|
|1×5|康納爾·凱爾納赫|[PNG](../assets/portraits/celtic/conall_cernach.png)|[WebP](../assets/portraits/thumbs/celtic/conall_cernach.webp)|
|2×1|黛爾德拉|[PNG](../assets/portraits/celtic/deirdre.png)|[WebP](../assets/portraits/thumbs/celtic/deirdre.webp)|
|2×2|納歐斯|[PNG](../assets/portraits/celtic/naoise.png)|[WebP](../assets/portraits/thumbs/celtic/naoise.webp)|
|2×3|烏斯尼之子|[PNG](../assets/portraits/celtic/sons_of_uisneach.png)|[WebP](../assets/portraits/thumbs/celtic/sons_of_uisneach.webp)|
|2×4|奪牛長征記|[PNG](../assets/portraits/celtic/tain_epic.png)|[WebP](../assets/portraits/thumbs/celtic/tain_epic.webp)|
|2×5|唐恩庫林亞（褐牛）|[PNG](../assets/portraits/celtic/donn_cuailnge.png)|[WebP](../assets/portraits/thumbs/celtic/donn_cuailnge.webp)|
|3×1|芬本納赫（白角牛）|[PNG](../assets/portraits/celtic/finnbennach.png)|[WebP](../assets/portraits/thumbs/celtic/finnbennach.webp)|
|3×2|加耶伯格（蓋博爾格）|[PNG](../assets/portraits/celtic/gae_bulg.png)|[WebP](../assets/portraits/thumbs/celtic/gae_bulg.webp)|
|3×3|克魯亞辛之劍|[PNG](../assets/portraits/celtic/cu_sword.png)|[WebP](../assets/portraits/thumbs/celtic/cu_sword.webp)|
|3×4|哀鳴之盾|[PNG](../assets/portraits/celtic/cu_shield.png)|[WebP](../assets/portraits/thumbs/celtic/cu_shield.webp)|
|3×5|灰馬（利亞斯麥卡）|[PNG](../assets/portraits/celtic/liath_macha.png)|[WebP](../assets/portraits/thumbs/celtic/liath_macha.webp)|
|4×1|芬恩·麥克庫爾|[PNG](../assets/portraits/celtic/fionn.png)|[WebP](../assets/portraits/thumbs/celtic/fionn.webp)|
|4×2|芬尼亞戰士團|[PNG](../assets/portraits/celtic/fianna_note.png)|[WebP](../assets/portraits/thumbs/celtic/fianna_note.webp)|
|4×3|奧伊辛|[PNG](../assets/portraits/celtic/oisin.png)|[WebP](../assets/portraits/thumbs/celtic/oisin.webp)|
|4×4|奧斯卡|[PNG](../assets/portraits/celtic/oscar.png)|[WebP](../assets/portraits/thumbs/celtic/oscar.webp)|
|4×5|迪爾姆德|[PNG](../assets/portraits/celtic/diarmuid.png)|[WebP](../assets/portraits/thumbs/celtic/diarmuid.webp)|
|5×1|葛蘭妮|[PNG](../assets/portraits/celtic/grainne.png)|[WebP](../assets/portraits/thumbs/celtic/grainne.webp)|
|5×2|莎伊夫|[PNG](../assets/portraits/celtic/sadhbh.png)|[WebP](../assets/portraits/thumbs/celtic/sadhbh.webp)|
|5×3|知識鮭魚|[PNG](../assets/portraits/celtic/salmon_knowledge.png)|[WebP](../assets/portraits/thumbs/celtic/salmon_knowledge.webp)|
|5×4|蒂爾納諾|[PNG](../assets/portraits/celtic/tir_na_nog.png)|[WebP](../assets/portraits/thumbs/celtic/tir_na_nog.webp)|
|5×5|布魯納波涅|[PNG](../assets/portraits/celtic/bru_na_boinne.png)|[WebP](../assets/portraits/thumbs/celtic/bru_na_boinne.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. celtic: Ancient Celtic Ireland, gold torcs, bold checked cloaks and Celtic spirals, emerald hills, ruby accents. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 庫丘林 (Cú Chulainn, 阿爾斯特傳說第一勇士); 艾梅爾 (Emer, 庫丘林之妻・六德之女); 斯卡塔赫 (Scáthach, 蘇格蘭的傳奇女戰士與武術導師); 菲迪亞 (Ferdiad, 庫丘林的結義兄弟與宿敵); 康納爾·凱爾納赫 (Conall Cernach, 紅枝騎士團第二勇士)
Row 2: 黛爾德拉 (Deirdre of the Sorrows, 命運最悲慘的女子); 納歐斯 (Naoise, 烏斯尼長子・黛爾德拉之真愛); 烏斯尼之子 (Clann Uisnigh, 納歐斯與二弟的合稱); 奪牛長征記 (Táin Bó Cúailnge, 愛爾蘭最重要的英雄史詩); 唐恩庫林亞（褐牛） (Donn Cúailnge, 阿爾斯特的神牛)
Row 3: 芬本納赫（白角牛） (Finnbennach, 康諾特的神牛); 加耶伯格（蓋博爾格） (Gáe Bulg, 庫丘林的傳奇神槍); 克魯亞辛之劍 (Cruaidín Catutchenn, 庫丘林隨身佩帶的寶劍); 哀鳴之盾 (Dubhán, 庫丘林遇險自鳴的戰盾); 灰馬（利亞斯麥卡） (Liath Macha, 庫丘林的戰車神駒)
Row 4: 芬恩·麥克庫爾 (Fionn mac Cumhaill, 芬尼亞戰士團的首領); 芬尼亞戰士團 (Na Fianna, 芬恩統領的傳奇戰士兄弟會); 奧伊辛 (Oisín, 芬恩之子・芬尼亞團最傑出的詩人); 奧斯卡 (Oscar, 奧伊辛之子・剛烈的少壯戰士); 迪爾姆德 (Diarmuid Ua Duibhne, 芬尼亞團中最英俊的勇士)
Row 5: 葛蘭妮 (Gráinne, 愛爾蘭高王之女); 莎伊夫 (Sadhbh, 芬恩之妻・化為鹿身的女子); 知識鮭魚 (An Bradán Feasa, 食盡榛果而擁有天下知識的鮭魚); 蒂爾納諾 (Tír na nÓg, 凱爾特神話中的常青異界樂土); 布魯納波涅 (Brú na Bóinne, 波因河畔的巨石通道墓遺址群)
```

</details>


## 第 7 組

原始圖組 `exec-d2c21109-1a88-4139-a306-97d313db78c5.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|科爾努諾斯|[PNG](../assets/portraits/celtic/cernunnos.png)|[WebP](../assets/portraits/thumbs/celtic/cernunnos.webp)|
|1×2|埃波娜|[PNG](../assets/portraits/celtic/epona.png)|[WebP](../assets/portraits/thumbs/celtic/epona.webp)|
|1×3|塔拉尼斯|[PNG](../assets/portraits/celtic/taranis.png)|[WebP](../assets/portraits/thumbs/celtic/taranis.webp)|
|1×4|埃蘇斯|[PNG](../assets/portraits/celtic/esus.png)|[WebP](../assets/portraits/thumbs/celtic/esus.webp)|
|1×5|圖塔提斯|[PNG](../assets/portraits/celtic/teutates.png)|[WebP](../assets/portraits/thumbs/celtic/teutates.webp)|
|2×1|亞瑟傳說的文本傳統|[PNG](../assets/portraits/arthurian/tradition_note.png)|[WebP](../assets/portraits/thumbs/arthurian/tradition_note.webp)|
|2×2|君士坦丁三世|[PNG](../assets/portraits/arthurian/constantine.png)|[WebP](../assets/portraits/thumbs/arthurian/constantine.webp)|
|2×3|奧雷利烏斯・安布羅修斯|[PNG](../assets/portraits/arthurian/aurelius.png)|[WebP](../assets/portraits/thumbs/arthurian/aurelius.webp)|
|2×4|烏瑟・潘德拉剛|[PNG](../assets/portraits/arthurian/uther.png)|[WebP](../assets/portraits/thumbs/arthurian/uther.webp)|
|2×5|伊格萊恩|[PNG](../assets/portraits/arthurian/igraine.png)|[WebP](../assets/portraits/thumbs/arthurian/igraine.webp)|
|3×1|戈洛伊斯|[PNG](../assets/portraits/arthurian/gorlois.png)|[WebP](../assets/portraits/thumbs/arthurian/gorlois.webp)|
|3×2|梅林|[PNG](../assets/portraits/arthurian/merlin.png)|[WebP](../assets/portraits/thumbs/arthurian/merlin.webp)|
|3×3|亞瑟王|[PNG](../assets/portraits/arthurian/arthur.png)|[WebP](../assets/portraits/thumbs/arthurian/arthur.webp)|
|3×4|艾克托爵士|[PNG](../assets/portraits/arthurian/ector.png)|[WebP](../assets/portraits/thumbs/arthurian/ector.webp)|
|3×5|凱爵士|[PNG](../assets/portraits/arthurian/kay.png)|[WebP](../assets/portraits/thumbs/arthurian/kay.webp)|
|4×1|石中劍|[PNG](../assets/portraits/arthurian/sword_stone.png)|[WebP](../assets/portraits/thumbs/arthurian/sword_stone.webp)|
|4×2|湖中夫人|[PNG](../assets/portraits/arthurian/lady_lake.png)|[WebP](../assets/portraits/thumbs/arthurian/lady_lake.webp)|
|4×3|尼繆／薇薇安|[PNG](../assets/portraits/arthurian/nimue.png)|[WebP](../assets/portraits/thumbs/arthurian/nimue.webp)|
|4×4|摩根・勒・菲|[PNG](../assets/portraits/arthurian/morgan.png)|[WebP](../assets/portraits/thumbs/arthurian/morgan.webp)|
|4×5|莫高斯|[PNG](../assets/portraits/arthurian/morgause.png)|[WebP](../assets/portraits/thumbs/arthurian/morgause.webp)|
|5×1|洛特王|[PNG](../assets/portraits/arthurian/lot.png)|[WebP](../assets/portraits/thumbs/arthurian/lot.webp)|
|5×2|莫德雷德|[PNG](../assets/portraits/arthurian/mordred.png)|[WebP](../assets/portraits/thumbs/arthurian/mordred.webp)|
|5×3|卡美洛|[PNG](../assets/portraits/arthurian/camelot.png)|[WebP](../assets/portraits/thumbs/arthurian/camelot.webp)|
|5×4|圓桌|[PNG](../assets/portraits/arthurian/round_table.png)|[WebP](../assets/portraits/thumbs/arthurian/round_table.webp)|
|5×5|桂妮薇兒王后|[PNG](../assets/portraits/arthurian/guinevere.png)|[WebP](../assets/portraits/thumbs/arthurian/guinevere.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. celtic: Ancient Celtic Ireland, gold torcs, bold checked cloaks and Celtic spirals, emerald hills, ruby accents. arthurian: Arthurian Camelot heraldry, medieval embroidered surcoats ornate plate armor, royal blue and crimson, enchanted forest, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 科爾努諾斯 (Cernunnos, 頭生鹿角的自然與豐饒之神); 埃波娜 (Epona, 高盧的馬匹與豐饒女神); 塔拉尼斯 (Taranis, 高盧的雷神); 埃蘇斯 (Esus, 高盧的森林與伐木之神); 圖塔提斯 (Toutatis, 高盧的部族守護神)
Row 2: 亞瑟傳說的文本傳統 (Geoffrey・Chrétien・Vulgate・Malory, 跨越數世紀的傳說群); 君士坦丁三世 (Constantine of Britain, 烏瑟・潘德拉剛之父・不列顛高王); 奧雷利烏斯・安布羅修斯 (Aurelius Ambrosius, 烏瑟之兄・復國王); 烏瑟・潘德拉剛 (Uther Pendragon, 亞瑟之父・龍首王); 伊格萊恩 (Igraine, 康沃爾公爵夫人・亞瑟之母)
Row 3: 戈洛伊斯 (Gorlois of Cornwall, 康沃爾公爵・伊格萊恩前夫); 梅林 (Merlin, 預言者・宮廷魔法師・亞瑟的導師); 亞瑟王 (King Arthur, 卡美洛之王・圓桌騎士的領袖); 艾克托爵士 (Sir Ector, 亞瑟的養父・凱的父親); 凱爵士 (Sir Kay, 亞瑟的義兄・宮廷總管)
Row 4: 石中劍 (Sword in the Stone, 揭示合法王權的試煉); 湖中夫人 (Lady of the Lake, 湖畔仙女・蘭斯洛特的養母); 尼繆／薇薇安 (Nimue, 梅林的學生・囚禁者); 摩根・勒・菲 (Morgan le Fay, 亞瑟同母姊妹・魔法師・阿瓦隆之女王); 莫高斯 (Morgause, 亞瑟同母姊妹・奧克尼王后)
Row 5: 洛特王 (King Lot of Orkney, 奧克尼之王・高文諸兄弟之父); 莫德雷德 (Mordred, 亞瑟的私生子・篡位者・王國毀滅者); 卡美洛 (Camelot, 亞瑟的理想宮廷與王都); 圓桌 (Round Table, 無首席的騎士共同體); 桂妮薇兒王后 (Guinevere, 亞瑟王后・卡美洛的女主人)
```

</details>

## 第 8 組

原始圖組 `exec-1d79ca26-8165-4660-8372-e8eea088a557.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|蘭斯洛特爵士|[PNG](../assets/portraits/arthurian/lancelot.png)|[WebP](../assets/portraits/thumbs/arthurian/lancelot.webp)|
|1×2|科本尼克的伊蓮|[PNG](../assets/portraits/arthurian/elaine_corbenic.png)|[WebP](../assets/portraits/thumbs/arthurian/elaine_corbenic.webp)|
|1×3|加拉哈德爵士|[PNG](../assets/portraits/arthurian/galahad.png)|[WebP](../assets/portraits/thumbs/arthurian/galahad.webp)|
|1×4|高文爵士|[PNG](../assets/portraits/arthurian/gawain.png)|[WebP](../assets/portraits/thumbs/arthurian/gawain.webp)|
|1×5|加雷斯爵士|[PNG](../assets/portraits/arthurian/gareth.png)|[WebP](../assets/portraits/thumbs/arthurian/gareth.webp)|
|2×1|阿格拉瓦因爵士|[PNG](../assets/portraits/arthurian/agravain.png)|[WebP](../assets/portraits/thumbs/arthurian/agravain.webp)|
|2×2|伊凡爵士|[PNG](../assets/portraits/arthurian/yvain.png)|[WebP](../assets/portraits/thumbs/arthurian/yvain.webp)|
|2×3|貝德維爾爵士|[PNG](../assets/portraits/arthurian/bedivere.png)|[WebP](../assets/portraits/thumbs/arthurian/bedivere.webp)|
|2×4|約瑟夫・亞利馬太|[PNG](../assets/portraits/arthurian/joseph_note.png)|[WebP](../assets/portraits/thumbs/arthurian/joseph_note.webp)|
|2×5|聖杯|[PNG](../assets/portraits/arthurian/holy_grail.png)|[WebP](../assets/portraits/thumbs/arthurian/holy_grail.webp)|
|3×1|危險席|[PNG](../assets/portraits/arthurian/siege_perilous.png)|[WebP](../assets/portraits/thumbs/arthurian/siege_perilous.webp)|
|3×2|帕西法爾爵士|[PNG](../assets/portraits/arthurian/perceval.png)|[WebP](../assets/portraits/thumbs/arthurian/perceval.webp)|
|3×3|鮑斯爵士|[PNG](../assets/portraits/arthurian/bors.png)|[WebP](../assets/portraits/thumbs/arthurian/bors.webp)|
|3×4|佩勒斯王／漁王|[PNG](../assets/portraits/arthurian/pelles.png)|[WebP](../assets/portraits/thumbs/arthurian/pelles.webp)|
|3×5|悲痛一擊|[PNG](../assets/portraits/arthurian/dolorous_stroke.png)|[WebP](../assets/portraits/thumbs/arthurian/dolorous_stroke.webp)|
|4×1|科本尼克城堡|[PNG](../assets/portraits/arthurian/corbenic.png)|[WebP](../assets/portraits/thumbs/arthurian/corbenic.webp)|
|4×2|聖杯探索|[PNG](../assets/portraits/arthurian/quest_grail.png)|[WebP](../assets/portraits/thumbs/arthurian/quest_grail.webp)|
|4×3|崔斯坦爵士|[PNG](../assets/portraits/arthurian/tristan.png)|[WebP](../assets/portraits/thumbs/arthurian/tristan.webp)|
|4×4|伊索德王后|[PNG](../assets/portraits/arthurian/isolde.png)|[WebP](../assets/portraits/thumbs/arthurian/isolde.webp)|
|4×5|尋獸|[PNG](../assets/portraits/arthurian/questing_beast.png)|[WebP](../assets/portraits/thumbs/arthurian/questing_beast.webp)|
|5×1|佩利諾王|[PNG](../assets/portraits/arthurian/pellinore.png)|[WebP](../assets/portraits/thumbs/arthurian/pellinore.webp)|
|5×2|王者之劍・艾克斯卡利伯|[PNG](../assets/portraits/arthurian/excalibur.png)|[WebP](../assets/portraits/thumbs/arthurian/excalibur.webp)|
|5×3|不流血之劍鞘|[PNG](../assets/portraits/arthurian/scabbard.png)|[WebP](../assets/portraits/thumbs/arthurian/scabbard.webp)|
|5×4|阿瓦隆|[PNG](../assets/portraits/arthurian/avalon.png)|[WebP](../assets/portraits/thumbs/arthurian/avalon.webp)|
|5×5|卡姆蘭之戰|[PNG](../assets/portraits/arthurian/camlann.png)|[WebP](../assets/portraits/thumbs/arthurian/camlann.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. arthurian: Arthurian Camelot heraldry, medieval embroidered surcoats ornate plate armor, royal blue and crimson, enchanted forest, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 蘭斯洛特爵士 (Lancelot du Lac, 湖上蘭斯洛特・圓桌第一勇士); 科本尼克的伊蓮 (Elaine of Corbenic, 聖杯王之女・加拉哈德之母); 加拉哈德爵士 (Sir Galahad, 無瑕騎士・聖杯使命的完成者); 高文爵士 (Sir Gawain, 亞瑟外甥・奧克尼騎士之首); 加雷斯爵士 (Sir Gareth, 高文之弟・『美掌』騎士)
Row 2: 阿格拉瓦因爵士 (Sir Agravain, 高文之弟・揭露私情者); 伊凡爵士 (Sir Yvain, 獅子騎士・圓桌名將); 貝德維爾爵士 (Sir Bedivere, 最後的忠臣・歸還聖劍者); 約瑟夫・亞利馬太 (Joseph of Arimathea, 聖杯傳統的先行者); 聖杯 (Holy Grail, 基督受難遺物・終極靈性試煉)
Row 3: 危險席 (Siege Perilous, 只屬於聖杯騎士的空席); 帕西法爾爵士 (Perceval, 純真騎士・聖杯見證者); 鮑斯爵士 (Sir Bors, 蘭斯洛特親族・唯一歸來的聖杯見證者); 佩勒斯王／漁王 (King Pelles, 聖杯守護者・受傷的王); 悲痛一擊 (Dolorous Stroke, 使聖杯國度受創的禁忌一擊)
Row 4: 科本尼克城堡 (Corbenic, 聖杯城堡・漁王的宮廷); 聖杯探索 (Quest for the Holy Grail, 圓桌騎士的終極試煉); 崔斯坦爵士 (Sir Tristan, 康沃爾騎士・豎琴手・蘭斯洛特的對手); 伊索德王后 (Iseult, 愛爾蘭公主・崔斯坦的戀人); 尋獸 (Questing Beast, 有蛇首、豹身、鹿臀的預兆神獸)
Row 5: 佩利諾王 (King Pellinore, 追獵尋獸的遊俠王); 王者之劍・艾克斯卡利伯 (Excalibur, 湖中夫人所贈的王權聖劍); 不流血之劍鞘 (Scabbard of Excalibur, 比王者之劍更珍貴的護符); 阿瓦隆 (Avalon, 仙境之島・亞瑟最後去處); 卡姆蘭之戰 (Battle of Camlann, 亞瑟與莫德雷德同歸於盡的末戰)
```

</details>

## 第 9 組

原始圖組 `exec-64308b1b-67f6-4d7d-8b6d-7255b03e4888.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|努恩|[PNG](../assets/portraits/egypt/nun.png)|[WebP](../assets/portraits/thumbs/egypt/nun.webp)|
|1×2|娜烏涅特|[PNG](../assets/portraits/egypt/naunet.png)|[WebP](../assets/portraits/thumbs/egypt/naunet.webp)|
|1×3|胡赫|[PNG](../assets/portraits/egypt/heh.png)|[WebP](../assets/portraits/thumbs/egypt/heh.webp)|
|1×4|豪赫特|[PNG](../assets/portraits/egypt/hauhet.png)|[WebP](../assets/portraits/thumbs/egypt/hauhet.webp)|
|1×5|凱克|[PNG](../assets/portraits/egypt/kek.png)|[WebP](../assets/portraits/thumbs/egypt/kek.webp)|
|2×1|凱烏凱特|[PNG](../assets/portraits/egypt/kauket.png)|[WebP](../assets/portraits/thumbs/egypt/kauket.webp)|
|2×2|阿蒙涅特|[PNG](../assets/portraits/egypt/amaunet.png)|[WebP](../assets/portraits/thumbs/egypt/amaunet.webp)|
|2×3|拉|[PNG](../assets/portraits/egypt/ra.png)|[WebP](../assets/portraits/thumbs/egypt/ra.webp)|
|2×4|凱布利|[PNG](../assets/portraits/egypt/khepri.png)|[WebP](../assets/portraits/thumbs/egypt/khepri.webp)|
|2×5|阿頓|[PNG](../assets/portraits/egypt/aten.png)|[WebP](../assets/portraits/thumbs/egypt/aten.webp)|
|3×1|貝努鳥|[PNG](../assets/portraits/egypt/bennu.png)|[WebP](../assets/portraits/thumbs/egypt/bennu.webp)|
|3×2|阿佩普|[PNG](../assets/portraits/egypt/apep.png)|[WebP](../assets/portraits/thumbs/egypt/apep.webp)|
|3×3|阿圖姆|[PNG](../assets/portraits/egypt/atum.png)|[WebP](../assets/portraits/thumbs/egypt/atum.webp)|
|3×4|舒|[PNG](../assets/portraits/egypt/shu.png)|[WebP](../assets/portraits/thumbs/egypt/shu.webp)|
|3×5|泰芙努特|[PNG](../assets/portraits/egypt/tefnut.png)|[WebP](../assets/portraits/thumbs/egypt/tefnut.webp)|
|4×1|蓋布|[PNG](../assets/portraits/egypt/geb.png)|[WebP](../assets/portraits/thumbs/egypt/geb.webp)|
|4×2|努特|[PNG](../assets/portraits/egypt/nut.png)|[WebP](../assets/portraits/thumbs/egypt/nut.webp)|
|4×3|歐西里斯|[PNG](../assets/portraits/egypt/osiris.png)|[WebP](../assets/portraits/thumbs/egypt/osiris.webp)|
|4×4|伊西斯|[PNG](../assets/portraits/egypt/isis.png)|[WebP](../assets/portraits/thumbs/egypt/isis.webp)|
|4×5|賽特|[PNG](../assets/portraits/egypt/set.png)|[WebP](../assets/portraits/thumbs/egypt/set.webp)|
|5×1|奈芙蒂斯|[PNG](../assets/portraits/egypt/nephthys.png)|[WebP](../assets/portraits/thumbs/egypt/nephthys.webp)|
|5×2|大荷魯斯|[PNG](../assets/portraits/egypt/horus_elder.png)|[WebP](../assets/portraits/thumbs/egypt/horus_elder.webp)|
|5×3|荷魯斯|[PNG](../assets/portraits/egypt/horus.png)|[WebP](../assets/portraits/thumbs/egypt/horus.webp)|
|5×4|阿努比斯|[PNG](../assets/portraits/egypt/anubis.png)|[WebP](../assets/portraits/thumbs/egypt/anubis.webp)|
|5×5|哈托爾|[PNG](../assets/portraits/egypt/hathor.png)|[WebP](../assets/portraits/thumbs/egypt/hathor.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. egypt: Ancient Egyptian features, brown skin, gold and turquoise jewelry, lapis and ochre, period accurate headdresses and traditional animal heads where appropriate. Distinct deity attributes. NO hieroglyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 努恩 (Nnw（Nun）, 原初之水・萬物之源); 娜烏涅特 (Nnwt（Naunet）, 原初之水的女性對偶); 胡赫 (Ḥḥw（Heh）, 無限與永恆); 豪赫特 (Ḥḥwt（Hauhet）, 無限的女性對偶); 凱克 (Kkw（Kek）, 原初的黑暗)
Row 2: 凱烏凱特 (Kkwt（Kauket）, 黑暗的女性對偶); 阿蒙涅特 (Imnt（Amaunet）, 隱藏之力的女性對偶); 拉 (Rꜥ（Ra）, 太陽神・眾神之王); 凱布利 (Ḫprj（Khepri）, 朝陽・聖甲蟲之神); 阿頓 (Jtn（Aten）, 日輪本身)
Row 3: 貝努鳥 (Bnw（Bennu）, 靈鳥・不死鳥原型); 阿佩普 (ꜥꜣpp（Apep）, 混沌巨蛇・拉的宿敵); 阿圖姆 (Jtmw（Atum）, 自生的創世神・夕陽); 舒 (Šw（Shu）, 空氣與光之神); 泰芙努特 (Tfnt（Tefnut）, 濕氣與雨露女神)
Row 4: 蓋布 (Gbb（Geb）, 大地之神); 努特 (Nwt（Nut）, 天空女神); 歐西里斯 (Wsjr（Osiris）, 冥界之王・復活與農業之神); 伊西斯 (ꜣst（Isis）, 魔法與母性女神・王座); 賽特 (Stẖ（Set）, 混沌・風暴・沙漠之神)
Row 5: 奈芙蒂斯 (Nbt-ḥwt（Nephthys）, 哀悼與守護亡者的女神); 大荷魯斯 (Ḥrw-wr（Haroeris）, 天空之神・年長的荷魯斯); 荷魯斯 (Ḥrw（Horus）, 王權之神・法老的化身); 阿努比斯 (Jnpw（Anubis）, 防腐與亡者引路之神); 哈托爾 (Ḥwt-ḥrw（Hathor）, 愛、音樂、歡愉與天空母牛女神)
```

</details>


## 第 10 組

原始圖組 `exec-07bd4bf6-638d-495a-9d93-fd5a3475beec.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|伊希|[PNG](../assets/portraits/egypt/ihy.png)|[WebP](../assets/portraits/thumbs/egypt/ihy.webp)|
|1×2|荷魯斯四子|[PNG](../assets/portraits/egypt/four_sons.png)|[WebP](../assets/portraits/thumbs/egypt/four_sons.webp)|
|1×3|托特|[PNG](../assets/portraits/egypt/thoth.png)|[WebP](../assets/portraits/thumbs/egypt/thoth.webp)|
|1×4|瑪亞特|[PNG](../assets/portraits/egypt/maat.png)|[WebP](../assets/portraits/thumbs/egypt/maat.webp)|
|1×5|塞莎特|[PNG](../assets/portraits/egypt/seshat.png)|[WebP](../assets/portraits/thumbs/egypt/seshat.webp)|
|2×1|卜塔|[PNG](../assets/portraits/egypt/ptah.png)|[WebP](../assets/portraits/thumbs/egypt/ptah.webp)|
|2×2|塞赫麥特|[PNG](../assets/portraits/egypt/sekhmet.png)|[WebP](../assets/portraits/thumbs/egypt/sekhmet.webp)|
|2×3|奈斐爾圖姆|[PNG](../assets/portraits/egypt/nefertum.png)|[WebP](../assets/portraits/thumbs/egypt/nefertum.webp)|
|2×4|印和闐|[PNG](../assets/portraits/egypt/imhotep.png)|[WebP](../assets/portraits/thumbs/egypt/imhotep.webp)|
|2×5|巴斯特|[PNG](../assets/portraits/egypt/bastet.png)|[WebP](../assets/portraits/thumbs/egypt/bastet.webp)|
|3×1|阿蒙|[PNG](../assets/portraits/egypt/amun.png)|[WebP](../assets/portraits/thumbs/egypt/amun.webp)|
|3×2|穆特|[PNG](../assets/portraits/egypt/mut.png)|[WebP](../assets/portraits/thumbs/egypt/mut.webp)|
|3×3|孔蘇|[PNG](../assets/portraits/egypt/khonsu.png)|[WebP](../assets/portraits/thumbs/egypt/khonsu.webp)|
|3×4|蒙圖|[PNG](../assets/portraits/egypt/montu.png)|[WebP](../assets/portraits/thumbs/egypt/montu.webp)|
|3×5|克努姆|[PNG](../assets/portraits/egypt/khnum.png)|[WebP](../assets/portraits/thumbs/egypt/khnum.webp)|
|4×1|薩蒂斯|[PNG](../assets/portraits/egypt/satis.png)|[WebP](../assets/portraits/thumbs/egypt/satis.webp)|
|4×2|阿努凱特|[PNG](../assets/portraits/egypt/anuket.png)|[WebP](../assets/portraits/thumbs/egypt/anuket.webp)|
|4×3|奈斯|[PNG](../assets/portraits/egypt/neith.png)|[WebP](../assets/portraits/thumbs/egypt/neith.webp)|
|4×4|赫凱特|[PNG](../assets/portraits/egypt/heket.png)|[WebP](../assets/portraits/thumbs/egypt/heket.webp)|
|4×5|塞爾凱特|[PNG](../assets/portraits/egypt/serqet.png)|[WebP](../assets/portraits/thumbs/egypt/serqet.webp)|
|5×1|塔沃里特|[PNG](../assets/portraits/egypt/taweret.png)|[WebP](../assets/portraits/thumbs/egypt/taweret.webp)|
|5×2|貝斯|[PNG](../assets/portraits/egypt/bes.png)|[WebP](../assets/portraits/thumbs/egypt/bes.webp)|
|5×3|敏|[PNG](../assets/portraits/egypt/min.png)|[WebP](../assets/portraits/thumbs/egypt/min.webp)|
|5×4|索貝克|[PNG](../assets/portraits/egypt/sobek.png)|[WebP](../assets/portraits/thumbs/egypt/sobek.webp)|
|5×5|瓦吉特|[PNG](../assets/portraits/egypt/wadjet.png)|[WebP](../assets/portraits/thumbs/egypt/wadjet.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. egypt: Ancient Egyptian features, brown skin, gold and turquoise jewelry, lapis and ochre, period accurate headdresses and traditional animal heads where appropriate. Distinct deity attributes. NO hieroglyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 伊希 (Jḥy（Ihy）, 音樂與歡愉之童神); 荷魯斯四子 (Four Sons of Horus, 守護內臟的四神); 托特 (Ḏḥwtj（Thoth）, 智慧、書寫與月亮之神); 瑪亞特 (Mꜣꜥt（Ma'at）, 真理、正義與宇宙秩序女神); 塞莎特 (Sšꜣt（Seshat）, 書寫、測量與記錄女神)
Row 2: 卜塔 (Ptḥ（Ptah）, 造物神・工匠與建築之守護); 塞赫麥特 (Sḫmt（Sekhmet）, 戰爭與瘟疫的獅女神); 奈斐爾圖姆 (Nfr-tm（Nefertum）, 蓮花與芬芳之神); 印和闐 (Jj-m-ḥtp（Imhotep）, 被神化的賢者・醫藥之神); 巴斯特 (Bꜣstt（Bastet）, 貓女神・家庭與歡愉的守護)
Row 3: 阿蒙 (Jmn（Amun）, 隱藏者・眾神之王・阿蒙-拉); 穆特 (Mwt（Mut）, 母神・阿蒙之后); 孔蘇 (Ḫnsw（Khonsu）, 月亮之神・旅人的守護); 蒙圖 (Mnṯw（Montu）, 戰爭與勇武之鷹神); 克努姆 (H̱nmw（Khnum）, 陶匠造物神・尼羅河源)
Row 4: 薩蒂斯 (Sṯt（Satis）, 尼羅河氾濫女神); 阿努凱特 (ꜥnqt（Anuket）, 尼羅河與瞪羚女神); 奈斯 (Nt（Neith）, 戰爭、狩獵與編織的創世女神); 赫凱特 (Ḥqt（Heket）, 青蛙女神・生育與接生); 塞爾凱特 (Srqt（Serqet）, 蠍子女神・解毒與守護)
Row 5: 塔沃里特 (Tꜣ-wrt（Taweret）, 河馬女神・孕產守護); 貝斯 (Bs（Bes）, 家庭、孕產與歡樂的守護矮神); 敏 (Mnw（Min）, 生殖、豐饒與旅隊之神); 索貝克 (Sbk（Sobek）, 鱷魚神・尼羅河之力與軍威); 瓦吉特 (Wꜣḏyt（Wadjet）, 眼鏡蛇女神・下埃及守護)
```

</details>

## 第 11 組

原始圖組 `exec-3fe964f3-3f46-4825-9390-b1e7442034d0.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|奈赫貝特|[PNG](../assets/portraits/egypt/nekhbet.png)|[WebP](../assets/portraits/thumbs/egypt/nekhbet.webp)|
|1×2|韋普瓦韋特|[PNG](../assets/portraits/egypt/wepwawet.png)|[WebP](../assets/portraits/thumbs/egypt/wepwawet.webp)|
|1×3|瑞內努忒特|[PNG](../assets/portraits/egypt/renenutet.png)|[WebP](../assets/portraits/thumbs/egypt/renenutet.webp)|
|1×4|赫卡|[PNG](../assets/portraits/egypt/heka.png)|[WebP](../assets/portraits/thumbs/egypt/heka.webp)|
|1×5|沙伊|[PNG](../assets/portraits/egypt/shai.png)|[WebP](../assets/portraits/thumbs/egypt/shai.webp)|
|2×1|梅斯赫奈特|[PNG](../assets/portraits/egypt/meskhenet.png)|[WebP](../assets/portraits/thumbs/egypt/meskhenet.webp)|
|2×2|阿米特|[PNG](../assets/portraits/egypt/ammit.png)|[WebP](../assets/portraits/thumbs/egypt/ammit.webp)|
|2×3|杜阿特（冥界）|[PNG](../assets/portraits/egypt/duat_note.png)|[WebP](../assets/portraits/thumbs/egypt/duat_note.webp)|
|2×4|蘆葦之野|[PNG](../assets/portraits/egypt/aaru_note.png)|[WebP](../assets/portraits/thumbs/egypt/aaru_note.webp)|
|2×5|斯芬克斯|[PNG](../assets/portraits/egypt/sphinx.png)|[WebP](../assets/portraits/thumbs/egypt/sphinx.webp)|
|3×1|阿匹斯|[PNG](../assets/portraits/egypt/apis.png)|[WebP](../assets/portraits/thumbs/egypt/apis.webp)|
|3×2|烏拉埃烏斯（聖蛇）|[PNG](../assets/portraits/egypt/uraeus_note.png)|[WebP](../assets/portraits/thumbs/egypt/uraeus_note.webp)|
|3×3|安卡|[PNG](../assets/portraits/egypt/ankh.png)|[WebP](../assets/portraits/thumbs/egypt/ankh.webp)|
|3×4|瓦斯權杖|[PNG](../assets/portraits/egypt/was.png)|[WebP](../assets/portraits/thumbs/egypt/was.webp)|
|3×5|荷魯斯之眼|[PNG](../assets/portraits/egypt/eye_horus.png)|[WebP](../assets/portraits/thumbs/egypt/eye_horus.webp)|
|4×1|拉之眼|[PNG](../assets/portraits/egypt/eye_ra.png)|[WebP](../assets/portraits/thumbs/egypt/eye_ra.webp)|
|4×2|傑德柱|[PNG](../assets/portraits/egypt/djed.png)|[WebP](../assets/portraits/thumbs/egypt/djed.webp)|
|4×3|奔奔石|[PNG](../assets/portraits/egypt/benben.png)|[WebP](../assets/portraits/thumbs/egypt/benben.webp)|
|4×4|亡靈書|[PNG](../assets/portraits/egypt/book_dead.png)|[WebP](../assets/portraits/thumbs/egypt/book_dead.webp)|
|4×5|太陽船|[PNG](../assets/portraits/egypt/solar_barque.png)|[WebP](../assets/portraits/thumbs/egypt/solar_barque.webp)|
|5×1|梵（Brahman）|[PNG](../assets/portraits/india/brahman.png)|[WebP](../assets/portraits/thumbs/india/brahman.webp)|
|5×2|梵天|[PNG](../assets/portraits/india/brahma.png)|[WebP](../assets/portraits/thumbs/india/brahma.webp)|
|5×3|毘濕奴|[PNG](../assets/portraits/india/vishnu.png)|[WebP](../assets/portraits/thumbs/india/vishnu.webp)|
|5×4|濕婆|[PNG](../assets/portraits/india/shiva.png)|[WebP](../assets/portraits/thumbs/india/shiva.webp)|
|5×5|辯才天女|[PNG](../assets/portraits/india/saraswati.png)|[WebP](../assets/portraits/thumbs/india/saraswati.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. egypt: Ancient Egyptian features, brown skin, gold and turquoise jewelry, lapis and ochre, period accurate headdresses and traditional animal heads where appropriate. Distinct deity attributes. NO hieroglyphs. india: classical Hindu Indian art attributes, rich sari and dhoti, traditional Indian jewelry, brown skin and sacred colors, lotus and flames. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 奈赫貝特 (Nḫbt（Nekhbet）, 禿鷲女神・上埃及守護); 韋普瓦韋特 (Wp-wꜣwt（Wepwawet）, 開路者・戰爭與冥界的豺狼神); 瑞內努忒特 (Rnnwtt（Renenutet）, 眼鏡蛇豐收女神); 赫卡 (Ḥkꜣ（Heka）, 魔法本身之神); 沙伊 (Šꜣj（Shai）, 命運與定數之神)
Row 2: 梅斯赫奈特 (Msḫnt（Meskhenet）, 分娩與產磚女神); 阿米特 (ꜥm-mwt（Ammit）, 吞噬者・亡者的第二次死亡); 杜阿特（冥界） (Dwꜣt（Duat）, 太陽夜航與亡者的國度); 蘆葦之野 (Sḫt-jꜣrw（Aaru）, 通過審判者的樂園); 斯芬克斯 (Šps-ꜥnḫ（Shesep-ankh）, 獅身人面的守護聖獸)
Row 3: 阿匹斯 (Ḥꜣpj（Apis）, 卜塔的顯靈神牛); 烏拉埃烏斯（聖蛇） (Jꜥrt（Uraeus）, 法老額前的噴火眼鏡蛇); 安卡 (ꜥnḫ（Ankh）, 生命之符); 瓦斯權杖 (Wꜣs（Was）, 力量與統治之杖); 荷魯斯之眼 (Wḏꜣt（Wedjat）, 康復與守護的護符)
Row 4: 拉之眼 (Jrt-Rꜥ（Eye of Ra）, 太陽的烈焰化身); 傑德柱 (Ḏd（Djed）, 歐西里斯的脊柱・穩固); 奔奔石 (Bnbn（Benben）, 原初之丘的聖石); 亡靈書 (Book of the Dead, 來世的通關咒語集); 太陽船 (Mꜥnḏt / Msktt, 拉晝夜航行的座船)
Row 5: 梵（Brahman） (Brahman, 終極實在・非人格絕對者); 梵天 (Brahmā, 創造神・三相神); 毘濕奴 (Viṣṇu, 維護神・三相神); 濕婆 (Śiva, 轉化與毀滅神・三相神); 辯才天女 (Sarasvatī, 知識・言語・藝術女神)
```

</details>

## 第 12 組

原始圖組 `exec-a0006cb9-2678-4810-be4b-43d435685ac4.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|吉祥天女|[PNG](../assets/portraits/india/lakshmi.png)|[WebP](../assets/portraits/thumbs/india/lakshmi.webp)|
|1×2|雪山神女・帕爾瓦蒂|[PNG](../assets/portraits/india/parvati.png)|[WebP](../assets/portraits/thumbs/india/parvati.webp)|
|1×3|達剎|[PNG](../assets/portraits/india/daksha.png)|[WebP](../assets/portraits/thumbs/india/daksha.webp)|
|1×4|薩蒂|[PNG](../assets/portraits/india/sati.png)|[WebP](../assets/portraits/thumbs/india/sati.webp)|
|1×5|象頭神・伽內什|[PNG](../assets/portraits/india/ganesha.png)|[WebP](../assets/portraits/thumbs/india/ganesha.webp)|
|2×1|戰神室建陀|[PNG](../assets/portraits/india/kartikeya.png)|[WebP](../assets/portraits/thumbs/india/kartikeya.webp)|
|2×2|難近母・杜爾迦|[PNG](../assets/portraits/india/durga.png)|[WebP](../assets/portraits/thumbs/india/durga.webp)|
|2×3|迦梨|[PNG](../assets/portraits/india/kali.png)|[WebP](../assets/portraits/thumbs/india/kali.webp)|
|2×4|因陀羅|[PNG](../assets/portraits/india/indra.png)|[WebP](../assets/portraits/thumbs/india/indra.webp)|
|2×5|阿耆尼|[PNG](../assets/portraits/india/agni.png)|[WebP](../assets/portraits/thumbs/india/agni.webp)|
|3×1|蘇利耶|[PNG](../assets/portraits/india/surya.png)|[WebP](../assets/portraits/thumbs/india/surya.webp)|
|3×2|閻摩|[PNG](../assets/portraits/india/yama.png)|[WebP](../assets/portraits/thumbs/india/yama.webp)|
|3×3|十種化身|[PNG](../assets/portraits/india/dashavatara_note.png)|[WebP](../assets/portraits/thumbs/india/dashavatara_note.webp)|
|3×4|羅摩|[PNG](../assets/portraits/india/rama.png)|[WebP](../assets/portraits/thumbs/india/rama.webp)|
|3×5|悉多|[PNG](../assets/portraits/india/sita.png)|[WebP](../assets/portraits/thumbs/india/sita.webp)|
|4×1|拉克什曼那|[PNG](../assets/portraits/india/lakshmana.png)|[WebP](../assets/portraits/thumbs/india/lakshmana.webp)|
|4×2|哈奴曼|[PNG](../assets/portraits/india/hanuman.png)|[WebP](../assets/portraits/thumbs/india/hanuman.webp)|
|4×3|羅波那|[PNG](../assets/portraits/india/ravana.png)|[WebP](../assets/portraits/thumbs/india/ravana.webp)|
|4×4|黑天|[PNG](../assets/portraits/india/krishna.png)|[WebP](../assets/portraits/thumbs/india/krishna.webp)|
|4×5|阿周那|[PNG](../assets/portraits/india/arjuna.png)|[WebP](../assets/portraits/thumbs/india/arjuna.webp)|
|5×1|潘達瓦五兄弟|[PNG](../assets/portraits/india/pandava_note.png)|[WebP](../assets/portraits/thumbs/india/pandava_note.webp)|
|5×2|黑公主・德羅帕蒂|[PNG](../assets/portraits/india/draupadi.png)|[WebP](../assets/portraits/thumbs/india/draupadi.webp)|
|5×3|難敵|[PNG](../assets/portraits/india/duryodhana.png)|[WebP](../assets/portraits/thumbs/india/duryodhana.webp)|
|5×4|俱盧之戰|[PNG](../assets/portraits/india/kurukshetra.png)|[WebP](../assets/portraits/thumbs/india/kurukshetra.webp)|
|5×5|魚化身|[PNG](../assets/portraits/india/matsya.png)|[WebP](../assets/portraits/thumbs/india/matsya.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. india: classical Hindu Indian art attributes, rich sari and dhoti, traditional Indian jewelry, brown skin and sacred colors, lotus and flames. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 吉祥天女 (Lakṣmī, 財富・繁榮・毘濕奴的神力); 雪山神女・帕爾瓦蒂 (Pārvatī, 濕婆之妻・母神); 達剎 (Dakṣa, 生主・祭祀衝突的核心人物); 薩蒂 (Satī, 濕婆前妻・帕爾瓦蒂之前身); 象頭神・伽內什 (Gaṇeśa, 障礙之主・智慧神)
Row 2: 戰神室建陀 (Kārttikeya／Skanda, 戰神・六面神); 難近母・杜爾迦 (Durgā, 戰勝摩希沙的女神); 迦梨 (Kālī, 時間・毀滅與解放女神); 因陀羅 (Indra, 天帝・雷霆與雨神); 阿耆尼 (Agni, 火神・祭祀使者)
Row 3: 蘇利耶 (Sūrya, 太陽神); 閻摩 (Yama, 死者之王・法之審判者); 十種化身 (Daśāvatāra, 毘濕奴化身的常見名單); 羅摩 (Rāma, 毘濕奴化身・阿逾陀王子); 悉多 (Sītā, 羅摩之妻・大地之女)
Row 4: 拉克什曼那 (Lakṣmaṇa, 羅摩之弟・忠誠的同伴); 哈奴曼 (Hanumān, 猴神・羅摩的奉獻者); 羅波那 (Rāvaṇa, 蘭卡阿修羅王); 黑天 (Kṛṣṇa, 毘濕奴化身・牧童與導師); 阿周那 (Arjuna, 潘達瓦弓手・薄伽梵歌聽者)
Row 5: 潘達瓦五兄弟 (Pāṇḍava, 正統繼承者的兄弟群); 黑公主・德羅帕蒂 (Draupadī, 潘達瓦共同王后); 難敵 (Duryodhana, 考拉瓦長子・俱盧戰爭對手); 俱盧之戰 (Kurukṣetra War, 摩訶婆羅多的決戰); 魚化身 (Matsya, 毘濕奴化身・洪水救援)
```

</details>


## 第 13 組

原始圖組 `exec-442ce570-79b0-4277-951e-2b9e9454bf57.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|龜化身|[PNG](../assets/portraits/india/kurma.png)|[WebP](../assets/portraits/thumbs/india/kurma.webp)|
|1×2|野豬化身|[PNG](../assets/portraits/india/varaha.png)|[WebP](../assets/portraits/thumbs/india/varaha.webp)|
|1×3|人獅化身|[PNG](../assets/portraits/india/narasimha.png)|[WebP](../assets/portraits/thumbs/india/narasimha.webp)|
|1×4|侏儒化身|[PNG](../assets/portraits/india/vamana.png)|[WebP](../assets/portraits/thumbs/india/vamana.webp)|
|1×5|持斧羅摩|[PNG](../assets/portraits/india/parashurama.png)|[WebP](../assets/portraits/thumbs/india/parashurama.webp)|
|2×1|巴拉羅摩|[PNG](../assets/portraits/india/balarama.png)|[WebP](../assets/portraits/thumbs/india/balarama.webp)|
|2×2|佛陀化身（部分傳統）|[PNG](../assets/portraits/india/buddha_avatar.png)|[WebP](../assets/portraits/thumbs/india/buddha_avatar.webp)|
|2×3|迦爾基|[PNG](../assets/portraits/india/kalki.png)|[WebP](../assets/portraits/thumbs/india/kalki.webp)|
|2×4|十車王|[PNG](../assets/portraits/india/dasharatha.png)|[WebP](../assets/portraits/thumbs/india/dasharatha.webp)|
|2×5|憍薩羅耶|[PNG](../assets/portraits/india/kaushalya.png)|[WebP](../assets/portraits/thumbs/india/kaushalya.webp)|
|3×1|凱凱伊|[PNG](../assets/portraits/india/kaikeyi.png)|[WebP](../assets/portraits/thumbs/india/kaikeyi.webp)|
|3×2|蘇彌陀羅|[PNG](../assets/portraits/india/sumitra.png)|[WebP](../assets/portraits/thumbs/india/sumitra.webp)|
|3×3|婆羅多|[PNG](../assets/portraits/india/bharata.png)|[WebP](../assets/portraits/thumbs/india/bharata.webp)|
|3×4|設多盧婆那|[PNG](../assets/portraits/india/shatrughna.png)|[WebP](../assets/portraits/thumbs/india/shatrughna.webp)|
|3×5|蘇格利婆|[PNG](../assets/portraits/india/sugriva.png)|[WebP](../assets/portraits/thumbs/india/sugriva.webp)|
|4×1|伐利|[PNG](../assets/portraits/india/vali.png)|[WebP](../assets/portraits/thumbs/india/vali.webp)|
|4×2|毘毗沙那|[PNG](../assets/portraits/india/vibhishana.png)|[WebP](../assets/portraits/thumbs/india/vibhishana.webp)|
|4×3|貢巴卡爾納|[PNG](../assets/portraits/india/kumbhakarna.png)|[WebP](../assets/portraits/thumbs/india/kumbhakarna.webp)|
|4×4|闍多尤|[PNG](../assets/portraits/india/jatayu.png)|[WebP](../assets/portraits/thumbs/india/jatayu.webp)|
|4×5|般度|[PNG](../assets/portraits/india/pandu.png)|[WebP](../assets/portraits/thumbs/india/pandu.webp)|
|5×1|昆蒂|[PNG](../assets/portraits/india/kunti.png)|[WebP](../assets/portraits/thumbs/india/kunti.webp)|
|5×2|堅戰|[PNG](../assets/portraits/india/yudhishthira.png)|[WebP](../assets/portraits/thumbs/india/yudhishthira.webp)|
|5×3|怖軍|[PNG](../assets/portraits/india/bhima.png)|[WebP](../assets/portraits/thumbs/india/bhima.webp)|
|5×4|無種|[PNG](../assets/portraits/india/nakula.png)|[WebP](../assets/portraits/thumbs/india/nakula.webp)|
|5×5|偕天|[PNG](../assets/portraits/india/sahadeva.png)|[WebP](../assets/portraits/thumbs/india/sahadeva.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. india: classical Hindu Indian art attributes, rich sari and dhoti, traditional Indian jewelry, brown skin and sacred colors, lotus and flames. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 龜化身 (Kūrma, 毘濕奴化身・攪乳海的支撐); 野豬化身 (Varāha, 毘濕奴化身・救起大地); 人獅化身 (Narasiṃha, 毘濕奴化身・守護普羅拉達); 侏儒化身 (Vāmana／Trivikrama, 毘濕奴化身・三步遍宇宙); 持斧羅摩 (Paraśurāma, 毘濕奴化身・婆羅門戰士)
Row 2: 巴拉羅摩 (Balarāma, 黑天之兄・犁的英雄); 佛陀化身（部分傳統） (Buddha, 十化身名單的異說); 迦爾基 (Kalki, 未來化身・末世更新); 十車王 (Daśaratha, 阿逾陀國王・羅摩之父); 憍薩羅耶 (Kauśalyā, 羅摩之母)
Row 3: 凱凱伊 (Kaikeyī, 婆羅多之母・流放承諾的提出者); 蘇彌陀羅 (Sumitrā, 拉克什曼那與設多盧婆那之母); 婆羅多 (Bharata, 羅摩之弟・阿逾陀攝政者); 設多盧婆那 (Śatrughna, 羅摩之弟・婆羅多的同伴); 蘇格利婆 (Sugrīva, 猴族王・羅摩盟友)
Row 4: 伐利 (Vāli, 猴族強者・蘇格利婆之兄); 毘毗沙那 (Vibhīṣaṇa, 羅波那之弟・投向羅摩); 貢巴卡爾納 (Kumbhakarṇa, 羅波那之弟・沉睡巨人); 闍多尤 (Jaṭāyu, 鷲王・悉多的救援者); 般度 (Pāṇḍu, 潘達瓦之父)
Row 5: 昆蒂 (Kuntī, 潘達瓦之母・迦爾納之生母); 堅戰 (Yudhiṣṭhira, 潘達瓦長兄・達摩之子); 怖軍 (Bhīma, 潘達瓦次兄・巨力戰士); 無種 (Nakula, 潘達瓦孿生弟・馬術名家); 偕天 (Sahadeva, 潘達瓦孿生弟・洞察者)
```

</details>

## 第 14 組

原始圖組 `exec-2a3c9984-7873-4256-8a2c-5173cc26cd1e.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|持國|[PNG](../assets/portraits/india/dhritarashtra.png)|[WebP](../assets/portraits/thumbs/india/dhritarashtra.webp)|
|1×2|健陀羅國公主|[PNG](../assets/portraits/india/gandhari.png)|[WebP](../assets/portraits/thumbs/india/gandhari.webp)|
|1×3|迦爾納|[PNG](../assets/portraits/india/karna.png)|[WebP](../assets/portraits/thumbs/india/karna.webp)|
|1×4|毗濕摩|[PNG](../assets/portraits/india/bhishma.png)|[WebP](../assets/portraits/thumbs/india/bhishma.webp)|
|1×5|德羅納|[PNG](../assets/portraits/india/drona.png)|[WebP](../assets/portraits/thumbs/india/drona.webp)|
|2×1|蘇芭德拉|[PNG](../assets/portraits/india/subhadra.png)|[WebP](../assets/portraits/thumbs/india/subhadra.webp)|
|2×2|阿毗曼紐|[PNG](../assets/portraits/india/abhimanyu.png)|[WebP](../assets/portraits/thumbs/india/abhimanyu.webp)|
|2×3|薄伽梵歌|[PNG](../assets/portraits/india/bhagavad_gita.png)|[WebP](../assets/portraits/thumbs/india/bhagavad_gita.webp)|
|2×4|迦葉波|[PNG](../assets/portraits/india/kashyapa.png)|[WebP](../assets/portraits/thumbs/india/kashyapa.webp)|
|2×5|毗那多|[PNG](../assets/portraits/india/vinata.png)|[WebP](../assets/portraits/thumbs/india/vinata.webp)|
|3×1|迦德魯|[PNG](../assets/portraits/india/kadru.png)|[WebP](../assets/portraits/thumbs/india/kadru.webp)|
|3×2|迦樓羅|[PNG](../assets/portraits/india/garuda.png)|[WebP](../assets/portraits/thumbs/india/garuda.webp)|
|3×3|那伽族|[PNG](../assets/portraits/india/naga_note.png)|[WebP](../assets/portraits/thumbs/india/naga_note.webp)|
|3×4|阿難陀／舍沙|[PNG](../assets/portraits/india/ananta.png)|[WebP](../assets/portraits/thumbs/india/ananta.webp)|
|3×5|婆蘇吉|[PNG](../assets/portraits/india/vasuki.png)|[WebP](../assets/portraits/thumbs/india/vasuki.webp)|
|4×1|摩訶缽特摩|[PNG](../assets/portraits/india/mahapadma.png)|[WebP](../assets/portraits/thumbs/india/mahapadma.webp)|
|4×2|德叉迦|[PNG](../assets/portraits/india/takshaka.png)|[WebP](../assets/portraits/thumbs/india/takshaka.webp)|
|4×3|南迪|[PNG](../assets/portraits/india/nandi.png)|[WebP](../assets/portraits/thumbs/india/nandi.webp)|
|4×4|愛羅婆多|[PNG](../assets/portraits/india/airavata.png)|[WebP](../assets/portraits/thumbs/india/airavata.webp)|
|4×5|甘露|[PNG](../assets/portraits/india/amrita.png)|[WebP](../assets/portraits/thumbs/india/amrita.webp)|
|5×1|蘇達爾沙那輪|[PNG](../assets/portraits/india/sudarshana.png)|[WebP](../assets/portraits/thumbs/india/sudarshana.webp)|
|5×2|三叉戟|[PNG](../assets/portraits/india/trishula.png)|[WebP](../assets/portraits/thumbs/india/trishula.webp)|
|5×3|甘狄拔弓|[PNG](../assets/portraits/india/gandiva.png)|[WebP](../assets/portraits/thumbs/india/gandiva.webp)|
|5×4|梵天武器|[PNG](../assets/portraits/india/brahmastra.png)|[WebP](../assets/portraits/thumbs/india/brahmastra.webp)|
|5×5|生還草|[PNG](../assets/portraits/india/sanjivani.png)|[WebP](../assets/portraits/thumbs/india/sanjivani.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. india: classical Hindu Indian art attributes, rich sari and dhoti, traditional Indian jewelry, brown skin and sacred colors, lotus and flames. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 持國 (Dhṛtarāṣṭra, 盲王・考拉瓦之父); 健陀羅國公主 (Gāndhārī, 考拉瓦之母); 迦爾納 (Karṇa, 太陽神之子・難敵摯友); 毗濕摩 (Bhīṣma, 俱盧長者・誓言的守護者); 德羅納 (Droṇa, 兩軍的武藝老師)
Row 2: 蘇芭德拉 (Subhadrā, 黑天之妹・阿周那之妻); 阿毗曼紐 (Abhimanyu, 阿周那之子・輪陣犧牲者); 薄伽梵歌 (Bhagavad Gītā, 黑天與阿周那的戰前對話); 迦葉波 (Kaśyapa, 生主・眾多族類之父); 毗那多 (Vinatā, 迦樓羅與阿魯那之母)
Row 3: 迦德魯 (Kadrū, 那伽之母・毗那多之姊妹); 迦樓羅 (Garuḍa, 神鳥王・毘濕奴坐騎); 那伽族 (Nāga, 蛇神族・水域與地下世界); 阿難陀／舍沙 (Ananta／Śeṣa, 無盡蛇王・毘濕奴臥榻); 婆蘇吉 (Vāsuki, 蛇王・攪乳海之繩)
Row 4: 摩訶缽特摩 (Mahāpadma, 八大那伽之一・大蓮花蛇神); 德叉迦 (Takṣaka, 蛇王・蛇祭故事的核心); 南迪 (Nandin, 濕婆的神牛・門衛); 愛羅婆多 (Airāvata, 因陀羅的白象坐騎); 甘露 (Amṛta, 不死甘露・攪乳海的目標)
Row 5: 蘇達爾沙那輪 (Sudarśana Cakra, 毘濕奴的神聖輪刃); 三叉戟 (Triśūla, 濕婆的三叉武器); 甘狄拔弓 (Gāṇḍīva, 阿周那的神弓); 梵天武器 (Brahmāstra, 史詩中的毀滅性神兵); 生還草 (Sañjīvanī, 羅摩衍那的療傷靈藥)
```

</details>


## 第 15 組

原始圖組 `exec-1798c5f2-e1a8-4dc7-86b4-954ec557aebe.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|吠陀|[PNG](../assets/portraits/india/vedas_note.png)|[WebP](../assets/portraits/thumbs/india/vedas_note.webp)|
|1×2|奧義書|[PNG](../assets/portraits/india/upanishads_note.png)|[WebP](../assets/portraits/thumbs/india/upanishads_note.webp)|
|1×3|往世書|[PNG](../assets/portraits/india/puranas_note.png)|[WebP](../assets/portraits/thumbs/india/puranas_note.webp)|
|1×4|《羅摩衍那》|[PNG](../assets/portraits/india/ramayana_note.png)|[WebP](../assets/portraits/thumbs/india/ramayana_note.webp)|
|1×5|《摩訶婆羅多》|[PNG](../assets/portraits/india/mahabharata_note.png)|[WebP](../assets/portraits/thumbs/india/mahabharata_note.webp)|
|2×1|摩希沙阿修羅|[PNG](../assets/portraits/india/mahishasura.png)|[WebP](../assets/portraits/thumbs/india/mahishasura.webp)|
|2×2|多羅迦阿修羅|[PNG](../assets/portraits/india/tarakasura.png)|[WebP](../assets/portraits/thumbs/india/tarakasura.webp)|
|2×3|帕利克希特|[PNG](../assets/portraits/india/parikshit.png)|[WebP](../assets/portraits/thumbs/india/parikshit.webp)|
|2×4|闍那梅迦耶|[PNG](../assets/portraits/india/janamejaya.png)|[WebP](../assets/portraits/thumbs/india/janamejaya.webp)|
|2×5|阿斯提卡|[PNG](../assets/portraits/india/astika.png)|[WebP](../assets/portraits/thumbs/india/astika.webp)|
|3×1|攪乳海|[PNG](../assets/portraits/india/samudra_manthana.png)|[WebP](../assets/portraits/thumbs/india/samudra_manthana.webp)|
|3×2|摩希尼|[PNG](../assets/portraits/india/mohini.png)|[WebP](../assets/portraits/thumbs/india/mohini.webp)|
|3×3|曼陀羅山|[PNG](../assets/portraits/india/mandara.png)|[WebP](../assets/portraits/thumbs/india/mandara.webp)|
|3×4|阿魯那|[PNG](../assets/portraits/india/aruna.png)|[WebP](../assets/portraits/thumbs/india/aruna.webp)|
|3×5|那伽蛇祭|[PNG](../assets/portraits/india/sarpa_yajna.png)|[WebP](../assets/portraits/thumbs/india/sarpa_yajna.webp)|
|4×1|金倫加鴻溝|[PNG](../assets/portraits/norse/ginnungagap.png)|[WebP](../assets/portraits/thumbs/norse/ginnungagap.webp)|
|4×2|尼福爾海姆|[PNG](../assets/portraits/norse/niflheim.png)|[WebP](../assets/portraits/thumbs/norse/niflheim.webp)|
|4×3|穆斯貝爾海姆|[PNG](../assets/portraits/norse/muspelheim.png)|[WebP](../assets/portraits/thumbs/norse/muspelheim.webp)|
|4×4|赫瓦格密爾泉|[PNG](../assets/portraits/norse/hvergelmir.png)|[WebP](../assets/portraits/thumbs/norse/hvergelmir.webp)|
|4×5|尤彌爾|[PNG](../assets/portraits/norse/ymir.png)|[WebP](../assets/portraits/thumbs/norse/ymir.webp)|
|5×1|歐德姆布拉|[PNG](../assets/portraits/norse/audhumla.png)|[WebP](../assets/portraits/thumbs/norse/audhumla.webp)|
|5×2|蘇爾特爾|[PNG](../assets/portraits/norse/surtr.png)|[WebP](../assets/portraits/thumbs/norse/surtr.webp)|
|5×3|尤彌爾腋下所生的一男一女|[PNG](../assets/portraits/norse/ymir_armpit_note.png)|[WebP](../assets/portraits/thumbs/norse/ymir_armpit_note.webp)|
|5×4|瑟洛特格爾密爾|[PNG](../assets/portraits/norse/thrudgelmir.png)|[WebP](../assets/portraits/thumbs/norse/thrudgelmir.webp)|
|5×5|布利|[PNG](../assets/portraits/norse/buri.png)|[WebP](../assets/portraits/thumbs/norse/buri.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. india: classical Hindu Indian art attributes, rich sari and dhoti, traditional Indian jewelry, brown skin and sacred colors, lotus and flames. norse: Viking age Norse costumes, knotwork, fur cloaks, braided hair, Nordic skies, ice, fire, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 吠陀 (Veda, 祭頌、祭儀與知識傳統); 奧義書 (Upaniṣad, 探問梵、我與解脫的文獻群); 往世書 (Purāṇa, 神祇、宇宙論與地方傳統文獻群); 《羅摩衍那》 (Rāmāyaṇa, 梵語史詩・羅摩故事的核心文本); 《摩訶婆羅多》 (Mahābhārata, 梵語史詩・俱盧王族的大敘事)
Row 2: 摩希沙阿修羅 (Mahiṣāsura, 水牛阿修羅・杜爾迦的對手); 多羅迦阿修羅 (Tārakāsura, 阿修羅・室建陀的對手); 帕利克希特 (Parīkṣit, 阿毗曼紐之子・德叉迦所殺之王); 闍那梅迦耶 (Janamejaya, 帕利克希特之子・蛇祭主持者); 阿斯提卡 (Āstika, 制止蛇祭的少年聖者)
Row 3: 攪乳海 (Samudra Manthana, 眾神與阿修羅攪海求甘露); 摩希尼 (Mohinī, 毘濕奴的魅惑女形); 曼陀羅山 (Mandara Mountain, 攪乳海的攪杵); 阿魯那 (Aruṇa, 迦樓羅之兄・太陽神戰車御者); 那伽蛇祭 (Sarpa Yajña, 闍那梅迦耶的復仇祭祀)
Row 4: 金倫加鴻溝 (Ginnungagap, 太初的虛空); 尼福爾海姆 (Niflheimr, 霧與冰雪之國・九界之一); 穆斯貝爾海姆 (Múspellsheimr, 烈焰之國・九界之一); 赫瓦格密爾泉 (Hvergelmir, 眾水之源); 尤彌爾 (Ymir, 第一位霜巨人・世界的材料)
Row 5: 歐德姆布拉 (Auðhumla, 舐冰造神的原初母牛); 蘇爾特爾 (Surtr, 持烈焰之劍的火焰巨人之王); 尤彌爾腋下所生的一男一女 (Ymis handar börn, 霜巨人一族的起源); 瑟洛特格爾密爾 (Þrúðgelmir, 尤彌爾雙腿所生的六頭怪物); 布利 (Búri, 諸神之祖・自冰中誕生)
```

</details>

## 第 16 組

原始圖組 `exec-1e934299-3244-4af6-b85f-86f7ba9669d8.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|密米爾|[PNG](../assets/portraits/norse/mimir.png)|[WebP](../assets/portraits/thumbs/norse/mimir.webp)|
|1×2|貝爾格爾密爾|[PNG](../assets/portraits/norse/bergelmir.png)|[WebP](../assets/portraits/thumbs/norse/bergelmir.webp)|
|1×3|貝斯特拉|[PNG](../assets/portraits/norse/bestla.png)|[WebP](../assets/portraits/thumbs/norse/bestla.webp)|
|1×4|博爾|[PNG](../assets/portraits/norse/bor.png)|[WebP](../assets/portraits/thumbs/norse/bor.webp)|
|1×5|蒙迪爾法利|[PNG](../assets/portraits/norse/mundilfari.png)|[WebP](../assets/portraits/thumbs/norse/mundilfari.webp)|
|2×1|納爾弗|[PNG](../assets/portraits/norse/norfi.png)|[WebP](../assets/portraits/thumbs/norse/norfi.webp)|
|2×2|蘇爾|[PNG](../assets/portraits/norse/sol.png)|[WebP](../assets/portraits/thumbs/norse/sol.webp)|
|2×3|曼尼|[PNG](../assets/portraits/norse/mani.png)|[WebP](../assets/portraits/thumbs/norse/mani.webp)|
|2×4|納格爾法利|[PNG](../assets/portraits/norse/naglfari.png)|[WebP](../assets/portraits/thumbs/norse/naglfari.webp)|
|2×5|諾特|[PNG](../assets/portraits/norse/nott.png)|[WebP](../assets/portraits/thumbs/norse/nott.webp)|
|3×1|安那爾|[PNG](../assets/portraits/norse/annar.png)|[WebP](../assets/portraits/thumbs/norse/annar.webp)|
|3×2|得林|[PNG](../assets/portraits/norse/dellingr.png)|[WebP](../assets/portraits/thumbs/norse/dellingr.webp)|
|3×3|奧德（諾特之子）|[PNG](../assets/portraits/norse/audr.png)|[WebP](../assets/portraits/thumbs/norse/audr.webp)|
|3×4|赫利姆法克西|[PNG](../assets/portraits/norse/hrimfaxi.png)|[WebP](../assets/portraits/thumbs/norse/hrimfaxi.webp)|
|3×5|嬌德|[PNG](../assets/portraits/norse/jord.png)|[WebP](../assets/portraits/thumbs/norse/jord.webp)|
|4×1|達古|[PNG](../assets/portraits/norse/dagr.png)|[WebP](../assets/portraits/thumbs/norse/dagr.webp)|
|4×2|斯基法克西|[PNG](../assets/portraits/norse/skinfaxi.png)|[WebP](../assets/portraits/thumbs/norse/skinfaxi.webp)|
|4×3|世界樹尤克特拉希爾|[PNG](../assets/portraits/norse/yggdrasil.png)|[WebP](../assets/portraits/thumbs/norse/yggdrasil.webp)|
|4×4|阿斯嘉特|[PNG](../assets/portraits/norse/asgard.png)|[WebP](../assets/portraits/thumbs/norse/asgard.webp)|
|4×5|華納海姆|[PNG](../assets/portraits/norse/vanaheim.png)|[WebP](../assets/portraits/thumbs/norse/vanaheim.webp)|
|5×1|亞爾夫海姆|[PNG](../assets/portraits/norse/alfheim.png)|[WebP](../assets/portraits/thumbs/norse/alfheim.webp)|
|5×2|米德加爾特|[PNG](../assets/portraits/norse/midgard.png)|[WebP](../assets/portraits/thumbs/norse/midgard.webp)|
|5×3|約頓海姆|[PNG](../assets/portraits/norse/jotunheim.png)|[WebP](../assets/portraits/thumbs/norse/jotunheim.webp)|
|5×4|斯瓦塔爾法海姆|[PNG](../assets/portraits/norse/svartalfheim.png)|[WebP](../assets/portraits/thumbs/norse/svartalfheim.webp)|
|5×5|尼德威阿爾|[PNG](../assets/portraits/norse/nidavellir.png)|[WebP](../assets/portraits/thumbs/norse/nidavellir.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. norse: Viking age Norse costumes, knotwork, fur cloaks, braided hair, Nordic skies, ice, fire, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 密米爾 (Mímir, 智慧之井的守護者); 貝爾格爾密爾 (Bergelmir, 躲過血洪的霜巨人); 貝斯特拉 (Bestla, 奧丁之母・巨人之女); 博爾 (Borr, 奧丁之父); 蒙迪爾法利 (Mundilfari, 日月之父)
Row 2: 納爾弗 (Nörfi, 諾特之父・約頓的巨人); 蘇爾 (Sól, 太陽女神); 曼尼 (Máni, 月亮之神); 納格爾法利 (Naglfari, 諾特的第一任丈夫); 諾特 (Nótt, 黑夜女神)
Row 3: 安那爾 (Annar, 諾特的第二任丈夫); 得林 (Dellingr, 黎明之神); 奧德（諾特之子） (Auðr, 諾特與納格爾法利之子); 赫利姆法克西 (Hrímfaxi, 諾特的黑馬・霜之鬃); 嬌德 (Jörð, 大地女神・索爾之母)
Row 4: 達古 (Dagr, 白晝之神); 斯基法克西 (Skinfaxi, 達古的白馬・閃耀之鬃); 世界樹尤克特拉希爾 (Yggdrasill, 貫穿九界的巨梣樹); 阿斯嘉特 (Ásgarðr, 阿薩神族的居所・九界之一); 華納海姆 (Vanaheimr, 華納神族的居所・九界之一)
Row 5: 亞爾夫海姆 (Álfheimr, 光精靈的居所・九界之一); 米德加爾特 (Miðgarðr, 人類的居所・九界之一); 約頓海姆 (Jötunheimr, 巨人族的居所・九界之一); 斯瓦塔爾法海姆 (Svartálfaheimr, 黑暗精靈的居所・九界之一); 尼德威阿爾 (Niðavellir, 侏儒之國・九界之一)
```

</details>

## 第 17 組

原始圖組 `exec-1f4aeaa0-87e7-40e6-9b53-b40cb2b82dac.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|赫爾海姆|[PNG](../assets/portraits/norse/helheim.png)|[WebP](../assets/portraits/thumbs/norse/helheim.webp)|
|1×2|比伏羅斯特|[PNG](../assets/portraits/norse/bifrost.png)|[WebP](../assets/portraits/thumbs/norse/bifrost.webp)|
|1×3|光精靈與黑暗精靈|[PNG](../assets/portraits/norse/ljosalfar_note.png)|[WebP](../assets/portraits/thumbs/norse/ljosalfar_note.webp)|
|1×4|阿斯克與恩布拉|[PNG](../assets/portraits/norse/askr_embla_note.png)|[WebP](../assets/portraits/thumbs/norse/askr_embla_note.webp)|
|1×5|約頓（巨人族）|[PNG](../assets/portraits/norse/jotnar_note.png)|[WebP](../assets/portraits/thumbs/norse/jotnar_note.webp)|
|2×1|矮人（侏儒）|[PNG](../assets/portraits/norse/dvergar_note.png)|[WebP](../assets/portraits/thumbs/norse/dvergar_note.webp)|
|2×2|諾恩三女神|[PNG](../assets/portraits/norse/norns_note.png)|[WebP](../assets/portraits/thumbs/norse/norns_note.webp)|
|2×3|尼德霍格|[PNG](../assets/portraits/norse/nidhogg.png)|[WebP](../assets/portraits/thumbs/norse/nidhogg.webp)|
|2×4|拉塔托斯克|[PNG](../assets/portraits/norse/ratatoskr.png)|[WebP](../assets/portraits/thumbs/norse/ratatoskr.webp)|
|2×5|維德佛爾尼爾|[PNG](../assets/portraits/norse/vedrfolnir.png)|[WebP](../assets/portraits/thumbs/norse/vedrfolnir.webp)|
|3×1|赫尼爾|[PNG](../assets/portraits/norse/hoenir.png)|[WebP](../assets/portraits/thumbs/norse/hoenir.webp)|
|3×2|洛都爾|[PNG](../assets/portraits/norse/lodurr.png)|[WebP](../assets/portraits/thumbs/norse/lodurr.webp)|
|3×3|維利|[PNG](../assets/portraits/norse/vili.png)|[WebP](../assets/portraits/thumbs/norse/vili.webp)|
|3×4|威|[PNG](../assets/portraits/norse/ve.png)|[WebP](../assets/portraits/thumbs/norse/ve.webp)|
|3×5|奧丁|[PNG](../assets/portraits/norse/odin.png)|[WebP](../assets/portraits/thumbs/norse/odin.webp)|
|4×1|弗麗嘉|[PNG](../assets/portraits/norse/frigg.png)|[WebP](../assets/portraits/thumbs/norse/frigg.webp)|
|4×2|琳德|[PNG](../assets/portraits/norse/rind.png)|[WebP](../assets/portraits/thumbs/norse/rind.webp)|
|4×3|格莉德|[PNG](../assets/portraits/norse/grid.png)|[WebP](../assets/portraits/thumbs/norse/grid.webp)|
|4×4|葛馮|[PNG](../assets/portraits/norse/gefjun.png)|[WebP](../assets/portraits/thumbs/norse/gefjun.webp)|
|4×5|赫爾莫德|[PNG](../assets/portraits/norse/hermod.png)|[WebP](../assets/portraits/thumbs/norse/hermod.webp)|
|5×1|布拉基|[PNG](../assets/portraits/norse/bragi.png)|[WebP](../assets/portraits/thumbs/norse/bragi.webp)|
|5×2|伊登|[PNG](../assets/portraits/norse/idunn.png)|[WebP](../assets/portraits/thumbs/norse/idunn.webp)|
|5×3|海姆達爾|[PNG](../assets/portraits/norse/heimdall.png)|[WebP](../assets/portraits/thumbs/norse/heimdall.webp)|
|5×4|提爾|[PNG](../assets/portraits/norse/tyr.png)|[WebP](../assets/portraits/thumbs/norse/tyr.webp)|
|5×5|巴德爾|[PNG](../assets/portraits/norse/baldr.png)|[WebP](../assets/portraits/thumbs/norse/baldr.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. norse: Viking age Norse costumes, knotwork, fur cloaks, braided hair, Nordic skies, ice, fire, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 赫爾海姆 (Helheimr, 死者的國度・九界之一); 比伏羅斯特 (Bifröst, 連接神國與中庭的彩虹橋); 光精靈與黑暗精靈 (Ljósálfar ok Svartálfar, 精靈二族); 阿斯克與恩布拉 (Askr ok Embla, 最初的人類); 約頓（巨人族） (Jötnar, 與諸神對峙的古老族類)
Row 2: 矮人（侏儒） (Dvergar, 地底的巧匠); 諾恩三女神 (Nornir, 命運的紡織者); 尼德霍格 (Níðhöggr, 啃咬世界樹根的毒龍); 拉塔托斯克 (Ratatoskr, 世界樹上的傳話松鼠); 維德佛爾尼爾 (Veðrfölnir, 棲於樹頂的神鷹)
Row 3: 赫尼爾 (Hœnir, 賦予人類理性的神); 洛都爾 (Lóðurr, 賦予人類血色與言語的神); 維利 (Vili, 奧丁之弟); 威 (Vé, 奧丁之弟); 奧丁 (Óðinn, 眾神之父・戰爭與智慧之神)
Row 4: 弗麗嘉 (Frigg, 眾神之後・婚姻與命運女神); 琳德 (Rindr, 瓦利之母); 格莉德 (Gríðr, 維達爾之母・助索爾的女巨人); 葛馮 (Gefjun, 犁出西蘭島的豐饒女神); 赫爾莫德 (Hermóðr, 奔赴冥界求兄的信使)
Row 5: 布拉基 (Bragi, 詩歌與雄辯之神); 伊登 (Iðunn, 青春金蘋果的守護者); 海姆達爾 (Heimdallr, 彩虹橋的守衛・九位母親所生); 提爾 (Týr, 戰爭與正義・獨臂之神); 巴德爾 (Baldr, 光明與純潔之神)
```

</details>


## 第 18 組

原始圖組 `exec-9441fa97-554b-4ced-a102-ad7c800f73b4.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|霍德爾|[PNG](../assets/portraits/norse/hodr.png)|[WebP](../assets/portraits/thumbs/norse/hodr.webp)|
|1×2|索爾|[PNG](../assets/portraits/norse/thor.png)|[WebP](../assets/portraits/thumbs/norse/thor.webp)|
|1×3|瓦利|[PNG](../assets/portraits/norse/vali_odinson.png)|[WebP](../assets/portraits/thumbs/norse/vali_odinson.webp)|
|1×4|維達爾|[PNG](../assets/portraits/norse/vidar.png)|[WebP](../assets/portraits/thumbs/norse/vidar.webp)|
|1×5|南娜|[PNG](../assets/portraits/norse/nanna.png)|[WebP](../assets/portraits/thumbs/norse/nanna.webp)|
|2×1|希芙|[PNG](../assets/portraits/norse/sif.png)|[WebP](../assets/portraits/thumbs/norse/sif.webp)|
|2×2|雅恩莎撒|[PNG](../assets/portraits/norse/jarnsaxa.png)|[WebP](../assets/portraits/thumbs/norse/jarnsaxa.webp)|
|2×3|福爾塞提|[PNG](../assets/portraits/norse/forseti.png)|[WebP](../assets/portraits/thumbs/norse/forseti.webp)|
|2×4|烏勒爾|[PNG](../assets/portraits/norse/ullr.png)|[WebP](../assets/portraits/thumbs/norse/ullr.webp)|
|2×5|瑪格尼|[PNG](../assets/portraits/norse/magni.png)|[WebP](../assets/portraits/thumbs/norse/magni.webp)|
|3×1|摩迪|[PNG](../assets/portraits/norse/modi.png)|[WebP](../assets/portraits/thumbs/norse/modi.webp)|
|3×2|斯露德|[PNG](../assets/portraits/norse/thrud.png)|[WebP](../assets/portraits/thumbs/norse/thrud.webp)|
|3×3|薩迦|[PNG](../assets/portraits/norse/saga.png)|[WebP](../assets/portraits/thumbs/norse/saga.webp)|
|3×4|埃爾|[PNG](../assets/portraits/norse/eir.png)|[WebP](../assets/portraits/thumbs/norse/eir.webp)|
|3×5|芙拉|[PNG](../assets/portraits/norse/fulla.png)|[WebP](../assets/portraits/thumbs/norse/fulla.webp)|
|4×1|修芬|[PNG](../assets/portraits/norse/sjofn.png)|[WebP](../assets/portraits/thumbs/norse/sjofn.webp)|
|4×2|洛芬|[PNG](../assets/portraits/norse/lofn.png)|[WebP](../assets/portraits/thumbs/norse/lofn.webp)|
|4×3|華爾|[PNG](../assets/portraits/norse/var.png)|[WebP](../assets/portraits/thumbs/norse/var.webp)|
|4×4|瓦爾|[PNG](../assets/portraits/norse/vor.png)|[WebP](../assets/portraits/thumbs/norse/vor.webp)|
|4×5|席恩|[PNG](../assets/portraits/norse/syn.png)|[WebP](../assets/portraits/thumbs/norse/syn.webp)|
|5×1|赫琳|[PNG](../assets/portraits/norse/hlin.png)|[WebP](../assets/portraits/thumbs/norse/hlin.webp)|
|5×2|斯洛特拉|[PNG](../assets/portraits/norse/snotra.png)|[WebP](../assets/portraits/thumbs/norse/snotra.webp)|
|5×3|葛娜|[PNG](../assets/portraits/norse/gna.png)|[WebP](../assets/portraits/thumbs/norse/gna.webp)|
|5×4|瓦爾哈拉（英靈殿）|[PNG](../assets/portraits/norse/valhalla.png)|[WebP](../assets/portraits/thumbs/norse/valhalla.webp)|
|5×5|瓦爾基麗（女武神）|[PNG](../assets/portraits/norse/valkyrjur_note.png)|[WebP](../assets/portraits/thumbs/norse/valkyrjur_note.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. norse: Viking age Norse costumes, knotwork, fur cloaks, braided hair, Nordic skies, ice, fire, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 霍德爾 (Höðr, 巴德爾之弟・盲眼之神); 索爾 (Þórr, 雷神・米德加爾特的守護者); 瓦利 (Váli, 為復仇而生的奧丁之子); 維達爾 (Víðarr, 沉默的復仇之神); 南娜 (Nanna, 巴德爾之妻)
Row 2: 希芙 (Sif, 索爾之妻・金髮女神); 雅恩莎撒 (Járnsaxa, 瑪格尼之母的女巨人); 福爾塞提 (Forseti, 調停與司法之神); 烏勒爾 (Ullr, 滑雪與弓箭之神); 瑪格尼 (Magni, 索爾之子・力量)
Row 3: 摩迪 (Móði, 索爾之子・勇氣); 斯露德 (Þrúðr, 索爾之女); 薩迦 (Sága, 先見與往事的女神); 埃爾 (Eir, 醫療女神); 芙拉 (Fulla, 掌弗麗嘉飾盒的貼身侍女)
Row 4: 修芬 (Sjöfn, 使人傾心相愛的女神); 洛芬 (Lofn, 促成受阻姻緣的女神); 華爾 (Vár, 聆聽誓約的女神); 瓦爾 (Vör, 明察一切的智慧女神); 席恩 (Syn, 看守廳門與抗辯的女神)
Row 5: 赫琳 (Hlín, 受命護佑世人的守護女神); 斯洛特拉 (Snotra, 通曉禮節與自持的女神); 葛娜 (Gná, 馳行九界的信使女神); 瓦爾哈拉（英靈殿） (Valhöll, 戰死者的殿堂); 瓦爾基麗（女武神） (Valkyrjur, 揀選戰死者的女神)
```

</details>

## 第 19 組

原始圖組 `exec-a150e4e7-193b-402f-a470-c2c5bcea5092.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|英靈戰士|[PNG](../assets/portraits/norse/einherjar_note.png)|[WebP](../assets/portraits/thumbs/norse/einherjar_note.webp)|
|1×2|海德倫|[PNG](../assets/portraits/norse/heidrun.png)|[WebP](../assets/portraits/thumbs/norse/heidrun.webp)|
|1×3|埃克塞爾尼爾|[PNG](../assets/portraits/norse/eikthyrnir.png)|[WebP](../assets/portraits/thumbs/norse/eikthyrnir.webp)|
|1×4|阿薩－華納戰爭|[PNG](../assets/portraits/norse/aesir_vanir_war_note.png)|[WebP](../assets/portraits/thumbs/norse/aesir_vanir_war_note.webp)|
|1×5|古薇格|[PNG](../assets/portraits/norse/gullveig.png)|[WebP](../assets/portraits/thumbs/norse/gullveig.webp)|
|2×1|克瓦希爾|[PNG](../assets/portraits/norse/kvasir.png)|[WebP](../assets/portraits/thumbs/norse/kvasir.webp)|
|2×2|尼奧爾德|[PNG](../assets/portraits/norse/njord.png)|[WebP](../assets/portraits/thumbs/norse/njord.webp)|
|2×3|斯卡蒂|[PNG](../assets/portraits/norse/skadi.png)|[WebP](../assets/portraits/thumbs/norse/skadi.webp)|
|2×4|弗雷|[PNG](../assets/portraits/norse/freyr.png)|[WebP](../assets/portraits/thumbs/norse/freyr.webp)|
|2×5|格爾德|[PNG](../assets/portraits/norse/gerd.png)|[WebP](../assets/portraits/thumbs/norse/gerd.webp)|
|3×1|弗蕾亞|[PNG](../assets/portraits/norse/freyja.png)|[WebP](../assets/portraits/thumbs/norse/freyja.webp)|
|3×2|歐德|[PNG](../assets/portraits/norse/od.png)|[WebP](../assets/portraits/thumbs/norse/od.webp)|
|3×3|斯基尼爾|[PNG](../assets/portraits/norse/skirnir.png)|[WebP](../assets/portraits/thumbs/norse/skirnir.webp)|
|3×4|赫諾斯|[PNG](../assets/portraits/norse/hnoss.png)|[WebP](../assets/portraits/thumbs/norse/hnoss.webp)|
|3×5|葛爾塞蜜|[PNG](../assets/portraits/norse/gersemi.png)|[WebP](../assets/portraits/thumbs/norse/gersemi.webp)|
|4×1|法布提|[PNG](../assets/portraits/norse/farbauti.png)|[WebP](../assets/portraits/thumbs/norse/farbauti.webp)|
|4×2|勞菲|[PNG](../assets/portraits/norse/laufey.png)|[WebP](../assets/portraits/thumbs/norse/laufey.webp)|
|4×3|洛基|[PNG](../assets/portraits/norse/loki.png)|[WebP](../assets/portraits/thumbs/norse/loki.webp)|
|4×4|西格恩|[PNG](../assets/portraits/norse/sigyn.png)|[WebP](../assets/portraits/thumbs/norse/sigyn.webp)|
|4×5|安格爾波達|[PNG](../assets/portraits/norse/angrboda.png)|[WebP](../assets/portraits/thumbs/norse/angrboda.webp)|
|5×1|斯萊布尼爾|[PNG](../assets/portraits/norse/sleipnir.png)|[WebP](../assets/portraits/thumbs/norse/sleipnir.webp)|
|5×2|築城巨人與斯瓦迪爾法利|[PNG](../assets/portraits/norse/mason_giant_note.png)|[WebP](../assets/portraits/thumbs/norse/mason_giant_note.webp)|
|5×3|納爾維|[PNG](../assets/portraits/norse/narfi.png)|[WebP](../assets/portraits/thumbs/norse/narfi.webp)|
|5×4|瓦利（洛基之子）|[PNG](../assets/portraits/norse/vali_lokison.png)|[WebP](../assets/portraits/thumbs/norse/vali_lokison.webp)|
|5×5|芬里爾|[PNG](../assets/portraits/norse/fenrir.png)|[WebP](../assets/portraits/thumbs/norse/fenrir.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. norse: Viking age Norse costumes, knotwork, fur cloaks, braided hair, Nordic skies, ice, fire, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 英靈戰士 (Einherjar, 瓦爾哈拉的亡者軍團); 海德倫 (Heiðrún, 瓦爾哈拉屋頂的母山羊); 埃克塞爾尼爾 (Eikþyrnir, 瓦爾哈拉屋頂的牡鹿); 阿薩－華納戰爭 (Æsir-Vanir stríðið, 世界最初的戰爭); 古薇格 (Gullveig, 三度被焚而三度重生的女巫)
Row 2: 克瓦希爾 (Kvasir, 以唾液所造的智者); 尼奧爾德 (Njörðr, 華納神族・海洋與航行之神); 斯卡蒂 (Skaði, 滑雪與山林的女巨人); 弗雷 (Freyr, 豐饒・陽光與繁殖之神); 格爾德 (Gerðr, 弗雷所愛的女巨人)
Row 3: 弗蕾亞 (Freyja, 華納神族・愛與戰爭女神); 歐德 (Óðr, 弗蕾亞遠行不歸的丈夫); 斯基尼爾 (Skírnir, 弗雷的忠僕與說媒者); 赫諾斯 (Hnoss, 弗蕾亞之女・珍寶); 葛爾塞蜜 (Gersemi, 弗蕾亞之女・寶物)
Row 4: 法布提 (Fárbauti, 洛基之父・巨人); 勞菲 (Laufey, 洛基之母); 洛基 (Loki, 詭計之神・巨人之子); 西格恩 (Sigyn, 洛基忠貞的妻子); 安格爾波達 (Angrboða, 洛基在約頓海姆的伴侶)
Row 5: 斯萊布尼爾 (Sleipnir, 奧丁的八足神駒); 築城巨人與斯瓦迪爾法利 (Smiðrinn ok Svaðilfari, 阿斯嘉特城牆的建造者); 納爾維 (Narfi, 洛基之子・以腸縛父); 瓦利（洛基之子） (Váli Lokason, 被變成狼的兄弟); 芬里爾 (Fenrisúlfr, 終將吞噬奧丁的巨狼)
```

</details>

## 第 20 組

原始圖組 `exec-c1e3b7f1-0b2b-4992-99d1-11604fee3962.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|約爾曼岡德|[PNG](../assets/portraits/norse/jormungandr.png)|[WebP](../assets/portraits/thumbs/norse/jormungandr.webp)|
|1×2|海拉|[PNG](../assets/portraits/norse/hel.png)|[WebP](../assets/portraits/thumbs/norse/hel.webp)|
|1×3|斯庫爾|[PNG](../assets/portraits/norse/skoll.png)|[WebP](../assets/portraits/thumbs/norse/skoll.webp)|
|1×4|哈提|[PNG](../assets/portraits/norse/hati.png)|[WebP](../assets/portraits/thumbs/norse/hati.webp)|
|1×5|加爾姆|[PNG](../assets/portraits/norse/garmr.png)|[WebP](../assets/portraits/thumbs/norse/garmr.webp)|
|2×1|夏基|[PNG](../assets/portraits/norse/thiazi.png)|[WebP](../assets/portraits/thumbs/norse/thiazi.webp)|
|2×2|吉密爾|[PNG](../assets/portraits/norse/gymir.png)|[WebP](../assets/portraits/thumbs/norse/gymir.webp)|
|2×3|希米爾|[PNG](../assets/portraits/norse/hymir.png)|[WebP](../assets/portraits/thumbs/norse/hymir.webp)|
|2×4|赫朗格尼爾|[PNG](../assets/portraits/norse/hrungnir.png)|[WebP](../assets/portraits/thumbs/norse/hrungnir.webp)|
|2×5|索列姆|[PNG](../assets/portraits/norse/thrym.png)|[WebP](../assets/portraits/thumbs/norse/thrym.webp)|
|3×1|蓋爾羅德|[PNG](../assets/portraits/norse/geirrod.png)|[WebP](../assets/portraits/thumbs/norse/geirrod.webp)|
|3×2|蘇圖恩|[PNG](../assets/portraits/norse/suttungr.png)|[WebP](../assets/portraits/thumbs/norse/suttungr.webp)|
|3×3|貢勒德|[PNG](../assets/portraits/norse/gunnlod.png)|[WebP](../assets/portraits/thumbs/norse/gunnlod.webp)|
|3×4|烏特迦洛奇|[PNG](../assets/portraits/norse/utgard_loki.png)|[WebP](../assets/portraits/thumbs/norse/utgard_loki.webp)|
|3×5|埃吉爾|[PNG](../assets/portraits/norse/aegir.png)|[WebP](../assets/portraits/thumbs/norse/aegir.webp)|
|4×1|瀾|[PNG](../assets/portraits/norse/ran.png)|[WebP](../assets/portraits/thumbs/norse/ran.webp)|
|4×2|埃吉爾的九個女兒|[PNG](../assets/portraits/norse/aegir_daughters_note.png)|[WebP](../assets/portraits/thumbs/norse/aegir_daughters_note.webp)|
|4×3|赫拉斯瓦爾格|[PNG](../assets/portraits/norse/hraesvelgr.png)|[WebP](../assets/portraits/thumbs/norse/hraesvelgr.webp)|
|4×4|莫德古德|[PNG](../assets/portraits/norse/modgud.png)|[WebP](../assets/portraits/thumbs/norse/modgud.webp)|
|4×5|納吉爾法|[PNG](../assets/portraits/norse/naglfar.png)|[WebP](../assets/portraits/thumbs/norse/naglfar.webp)|
|5×1|伊瓦爾迪之子|[PNG](../assets/portraits/norse/ivaldi_sons_note.png)|[WebP](../assets/portraits/thumbs/norse/ivaldi_sons_note.webp)|
|5×2|布羅克與埃特里|[PNG](../assets/portraits/norse/brokkr_eitri_note.png)|[WebP](../assets/portraits/thumbs/norse/brokkr_eitri_note.webp)|
|5×3|安德瓦利|[PNG](../assets/portraits/norse/andvari.png)|[WebP](../assets/portraits/thumbs/norse/andvari.webp)|
|5×4|支撐天穹的四矮人|[PNG](../assets/portraits/norse/four_dwarfs_note.png)|[WebP](../assets/portraits/thumbs/norse/four_dwarfs_note.webp)|
|5×5|妙爾尼爾|[PNG](../assets/portraits/norse/mjolnir.png)|[WebP](../assets/portraits/thumbs/norse/mjolnir.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. norse: Viking age Norse costumes, knotwork, fur cloaks, braided hair, Nordic skies, ice, fire, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 約爾曼岡德 (Jörmungandr, 環繞中庭的世界巨蛇); 海拉 (Hel, 冥界的統治者); 斯庫爾 (Sköll, 追逐太陽的巨狼); 哈提 (Hati, 追逐月亮的巨狼); 加爾姆 (Garmr, 守衛冥界之門的巨犬)
Row 2: 夏基 (Þjazi, 擄走伊登的巨人); 吉密爾 (Gymir, 格爾德之父); 希米爾 (Hymir, 擁有巨釜的海之巨人); 赫朗格尼爾 (Hrungnir, 石頭做的巨人); 索列姆 (Þrymr, 盜走妙爾尼爾的巨人王)
Row 3: 蓋爾羅德 (Geirröðr, 以燒紅鐵塊招待索爾的巨人); 蘇圖恩 (Suttungr, 看守詩人之蜜酒的巨人); 貢勒德 (Gunnlöð, 看守蜜酒的女巨人); 烏特迦洛奇 (Útgarða-Loki, 以幻術愚弄索爾的巨人王); 埃吉爾 (Ægir, 設宴款待諸神的海之巨人)
Row 4: 瀾 (Rán, 以網捕撈溺者的海之女神); 埃吉爾的九個女兒 (Ægis dætur, 海浪的化身); 赫拉斯瓦爾格 (Hræsvelgr, 扇動雙翼生風的鷹形巨人); 莫德古德 (Móðguðr, 加拉爾橋的守衛); 納吉爾法 (Naglfari, 以死者指甲造成的巨船)
Row 5: 伊瓦爾迪之子 (Ívaldasynir, 打造三件寶物的矮人兄弟); 布羅克與埃特里 (Brokkr ok Eitri, 鍛造妙爾尼爾的矮人兄弟); 安德瓦利 (Andvari, 藏有詛咒黃金的矮人); 支撐天穹的四矮人 (Norðri, Suðri, Austri, Vestri, 北・南・東・西); 妙爾尼爾 (Mjölnir, 索爾的雷神之鎚)
```

</details>


## 第 21 組

原始圖組 `exec-68fe99be-809d-41cf-8fbe-a1f3144c7268.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|岡格尼爾|[PNG](../assets/portraits/norse/gungnir.png)|[WebP](../assets/portraits/thumbs/norse/gungnir.webp)|
|1×2|德勞普尼爾|[PNG](../assets/portraits/norse/draupnir.png)|[WebP](../assets/portraits/thumbs/norse/draupnir.webp)|
|1×3|斯基德布拉德尼爾|[PNG](../assets/portraits/norse/skidbladnir.png)|[WebP](../assets/portraits/thumbs/norse/skidbladnir.webp)|
|1×4|古林博斯帝|[PNG](../assets/portraits/norse/gullinbursti.png)|[WebP](../assets/portraits/thumbs/norse/gullinbursti.webp)|
|1×5|布里希嘉曼|[PNG](../assets/portraits/norse/brisingamen.png)|[WebP](../assets/portraits/thumbs/norse/brisingamen.webp)|
|2×1|格萊普尼爾|[PNG](../assets/portraits/norse/gleipnir.png)|[WebP](../assets/portraits/thumbs/norse/gleipnir.webp)|
|2×2|麥金約德|[PNG](../assets/portraits/norse/megingjord.png)|[WebP](../assets/portraits/thumbs/norse/megingjord.webp)|
|2×3|加拉爾號角|[PNG](../assets/portraits/norse/gjallarhorn.png)|[WebP](../assets/portraits/thumbs/norse/gjallarhorn.webp)|
|2×4|格拉姆|[PNG](../assets/portraits/norse/gram.png)|[WebP](../assets/portraits/thumbs/norse/gram.webp)|
|2×5|安德瓦拉諾特|[PNG](../assets/portraits/norse/andvaranaut.png)|[WebP](../assets/portraits/thumbs/norse/andvaranaut.webp)|
|3×1|弗雷之劍|[PNG](../assets/portraits/norse/freyr_sword.png)|[WebP](../assets/portraits/thumbs/norse/freyr_sword.webp)|
|3×2|胡金與穆寧|[PNG](../assets/portraits/norse/huginn_muninn.png)|[WebP](../assets/portraits/thumbs/norse/huginn_muninn.webp)|
|3×3|蓋利與弗雷基|[PNG](../assets/portraits/norse/geri_freki.png)|[WebP](../assets/portraits/thumbs/norse/geri_freki.webp)|
|3×4|坦格里斯尼爾與坦格約斯特|[PNG](../assets/portraits/norse/tanngrisnir_note.png)|[WebP](../assets/portraits/thumbs/norse/tanngrisnir_note.webp)|
|3×5|古爾法克西|[PNG](../assets/portraits/norse/gullfaxi.png)|[WebP](../assets/portraits/thumbs/norse/gullfaxi.webp)|
|4×1|赫瑞德瑪爾|[PNG](../assets/portraits/norse/hreidmar.png)|[WebP](../assets/portraits/thumbs/norse/hreidmar.webp)|
|4×2|奧特爾|[PNG](../assets/portraits/norse/otr.png)|[WebP](../assets/portraits/thumbs/norse/otr.webp)|
|4×3|法夫尼爾|[PNG](../assets/portraits/norse/fafnir.png)|[WebP](../assets/portraits/thumbs/norse/fafnir.webp)|
|4×4|雷金|[PNG](../assets/portraits/norse/regin.png)|[WebP](../assets/portraits/thumbs/norse/regin.webp)|
|4×5|西吉|[PNG](../assets/portraits/norse/sigi.png)|[WebP](../assets/portraits/thumbs/norse/sigi.webp)|
|5×1|雷利爾|[PNG](../assets/portraits/norse/rerir.png)|[WebP](../assets/portraits/thumbs/norse/rerir.webp)|
|5×2|沃爾松|[PNG](../assets/portraits/norse/volsung.png)|[WebP](../assets/portraits/thumbs/norse/volsung.webp)|
|5×3|希格妮|[PNG](../assets/portraits/norse/signy.png)|[WebP](../assets/portraits/thumbs/norse/signy.webp)|
|5×4|西格蒙德|[PNG](../assets/portraits/norse/sigmund.png)|[WebP](../assets/portraits/thumbs/norse/sigmund.webp)|
|5×5|希歐爾迪絲|[PNG](../assets/portraits/norse/hjordis.png)|[WebP](../assets/portraits/thumbs/norse/hjordis.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. norse: Viking age Norse costumes, knotwork, fur cloaks, braided hair, Nordic skies, ice, fire, luminous magic. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 岡格尼爾 (Gungnir, 奧丁的永恆之槍); 德勞普尼爾 (Draupnir, 奧丁的黃金臂環); 斯基德布拉德尼爾 (Skíðblaðnir, 弗雷的摺疊神船); 古林博斯帝 (Gullinbursti, 弗雷的金鬃野豬); 布里希嘉曼 (Brísingamen, 弗蕾亞的項鍊)
Row 2: 格萊普尼爾 (Gleipnir, 束縛芬里爾的魔法之鏈); 麥金約德 (Megingjörð, 索爾的力量之帶); 加拉爾號角 (Gjallarhorn, 海姆達爾的警世之角); 格拉姆 (Gramr, 西格爾德的屠龍之劍); 安德瓦拉諾特 (Andvaranaut, 招致毀滅的黃金指環)
Row 3: 弗雷之劍 (Sumarbrandr, 能自行作戰的神劍); 胡金與穆寧 (Huginn ok Muninn, 奧丁的雙鴉・思想與記憶); 蓋利與弗雷基 (Geri ok Freki, 奧丁的雙狼); 坦格里斯尼爾與坦格約斯特 (Tanngrisnir ok Tanngnjóstr, 索爾的兩隻公山羊); 古爾法克西 (Gullfaxi, 赫朗格尼爾的神駒)
Row 4: 赫瑞德瑪爾 (Hreiðmarr, 中了黃金詛咒的父親); 奧特爾 (Otr, 化身水獺的兒子); 法夫尼爾 (Fáfnir, 化身巨龍的貪婪之子); 雷金 (Reginn, 西格爾德的養父與鐵匠); 西吉 (Sigi, 弗爾松格家族的始祖)
Row 5: 雷利爾 (Rerir, 西吉之子); 沃爾松 (Völsungr, 弗爾松格家族的名祖); 希格妮 (Signý, 沃爾松之女); 西格蒙德 (Sigmundr, 拔出神劍的英雄); 希歐爾迪絲 (Hjördís, 西格爾德之母)
```

</details>

## 第 22 組

原始圖組 `exec-3f60a314-decf-4a69-b2c3-c5696ce31286.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|辛菲奧特利|[PNG](../assets/portraits/norse/sinfjotli.png)|[WebP](../assets/portraits/thumbs/norse/sinfjotli.webp)|
|1×2|赫爾吉|[PNG](../assets/portraits/norse/helgi.png)|[WebP](../assets/portraits/thumbs/norse/helgi.webp)|
|1×3|西格爾德|[PNG](../assets/portraits/norse/sigurd.png)|[WebP](../assets/portraits/thumbs/norse/sigurd.webp)|
|1×4|布倫希爾德|[PNG](../assets/portraits/norse/brynhild.png)|[WebP](../assets/portraits/thumbs/norse/brynhild.webp)|
|1×5|吉尤基|[PNG](../assets/portraits/norse/gjuki.png)|[WebP](../assets/portraits/thumbs/norse/gjuki.webp)|
|2×1|格林希爾德|[PNG](../assets/portraits/norse/grimhild.png)|[WebP](../assets/portraits/thumbs/norse/grimhild.webp)|
|2×2|貢納爾|[PNG](../assets/portraits/norse/gunnar.png)|[WebP](../assets/portraits/thumbs/norse/gunnar.webp)|
|2×3|霍格尼|[PNG](../assets/portraits/norse/hogni.png)|[WebP](../assets/portraits/thumbs/norse/hogni.webp)|
|2×4|古德露恩|[PNG](../assets/portraits/norse/gudrun.png)|[WebP](../assets/portraits/thumbs/norse/gudrun.webp)|
|2×5|阿特利|[PNG](../assets/portraits/norse/atli.png)|[WebP](../assets/portraits/thumbs/norse/atli.webp)|
|3×1|斯萬希爾德|[PNG](../assets/portraits/norse/svanhild.png)|[WebP](../assets/portraits/thumbs/norse/svanhild.webp)|
|3×2|阿斯拉琪|[PNG](../assets/portraits/norse/aslaug.png)|[WebP](../assets/portraits/thumbs/norse/aslaug.webp)|
|3×3|拉格納・洛德布羅克|[PNG](../assets/portraits/norse/ragnar.png)|[WebP](../assets/portraits/thumbs/norse/ragnar.webp)|
|3×4|芬布爾之冬|[PNG](../assets/portraits/norse/fimbulwinter_note.png)|[WebP](../assets/portraits/thumbs/norse/fimbulwinter_note.webp)|
|3×5|維格利德平原|[PNG](../assets/portraits/norse/vigrid.png)|[WebP](../assets/portraits/thumbs/norse/vigrid.webp)|
|4×1|諸神黃昏|[PNG](../assets/portraits/norse/ragnarok_note.png)|[WebP](../assets/portraits/thumbs/norse/ragnarok_note.webp)|
|4×2|麗芙與麗芙特拉希爾|[PNG](../assets/portraits/norse/lif_lifthrasir.png)|[WebP](../assets/portraits/thumbs/norse/lif_lifthrasir.webp)|
|4×3|齊格飛與尼伯龍根之歌|[PNG](../assets/portraits/nibelungen/nibelungen_root.png)|[WebP](../assets/portraits/thumbs/nibelungen/nibelungen_root.webp)|
|4×4|沃爾姆斯與鷹夢|[PNG](../assets/portraits/nibelungen/nb_worms_story.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_worms_story.webp)|
|4×5|克里姆希爾德|[PNG](../assets/portraits/nibelungen/nb_kriemhild.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_kriemhild.webp)|
|5×1|貢特爾|[PNG](../assets/portraits/nibelungen/nb_gunther.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_gunther.webp)|
|5×2|格爾諾特|[PNG](../assets/portraits/nibelungen/nb_gernot.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_gernot.webp)|
|5×3|吉瑟爾赫|[PNG](../assets/portraits/nibelungen/nb_giselher.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_giselher.webp)|
|5×4|烏特|[PNG](../assets/portraits/nibelungen/nb_ute.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_ute.webp)|
|5×5|丹克拉特|[PNG](../assets/portraits/nibelungen/nb_dankrat.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_dankrat.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. norse: Viking age Norse costumes, knotwork, fur cloaks, braided hair, Nordic skies, ice, fire, luminous magic. nibelungen: German High Medieval courts, brocade and knightly mail, Rhine castles and Burgundian armor. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 辛菲奧特利 (Sinfjötli, 為復仇而生的純血後裔); 赫爾吉 (Helgi Hundingsbani, 西格蒙德之子・殺胡丁者); 西格爾德 (Sigurðr, 北歐最偉大的屠龍英雄); 布倫希爾德 (Brynhildr, 被縛於火焰高塔的女武神); 吉尤基 (Gjúki, 勃艮第之王)
Row 2: 格林希爾德 (Grímhildr, 精通巫術的王后); 貢納爾 (Gunnarr, 古德露恩之兄); 霍格尼 (Högni, 貢納爾之弟); 古德露恩 (Guðrún, 吉尤基之女); 阿特利 (Atli, 覬覦黃金的匈人王)
Row 3: 斯萬希爾德 (Svanhildr, 西格爾德之女); 阿斯拉琪 (Áslaug, 西格爾德與布倫希爾德之女); 拉格納・洛德布羅克 (Ragnarr Loðbrók, 傳說中的維京王); 芬布爾之冬 (Fimbulvetr, 末日前的三年寒冬); 維格利德平原 (Vígríðr, 最終決戰的戰場)
Row 4: 諸神黃昏 (Ragnarök, 諸神的最終命運); 麗芙與麗芙特拉希爾 (Líf ok Lífþrasir, 重生世界的人類始祖); 齊格飛與尼伯龍根之歌 (Heroic epic, 文學傳承・版本分層); 沃爾姆斯與鷹夢 (Kriemhild’s dream, 第一歌・王室與預兆); 克里姆希爾德 (Kriemhild, 王妹・齊格飛之妻・後為匈人王后)
Row 5: 貢特爾 (Gunther, 勃艮第國王・布倫希爾德之夫); 格爾諾特 (Gernot, 貢特爾之弟・勃艮第王族); 吉瑟爾赫 (Giselher, 王室幼弟・呂迪格爾女兒的未婚夫); 烏特 (Ute, 勃艮第王族之母・解夢者); 丹克拉特 (Dankrat, 勃艮第王族已故父王)
```

</details>

## 第 23 組

原始圖組 `exec-aeb75a81-21b8-4b75-b4cc-934fb4562301.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|克桑滕與來訪|[PNG](../assets/portraits/nibelungen/nb_youth.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_youth.webp)|
|1×2|齊格飛|[PNG](../assets/portraits/nibelungen/nb_siegfried.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_siegfried.webp)|
|1×3|齊格蒙德|[PNG](../assets/portraits/nibelungen/nb_siegmund.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_siegmund.webp)|
|1×4|齊格琳德|[PNG](../assets/portraits/nibelungen/nb_siegelind.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_siegelind.webp)|
|1×5|丹麥與薩克森之戰|[PNG](../assets/portraits/nibelungen/nb_saxon_war.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_saxon_war.webp)|
|2×1|呂德格爾|[PNG](../assets/portraits/nibelungen/nb_ludeger.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_ludeger.webp)|
|2×2|呂德加斯特|[PNG](../assets/portraits/nibelungen/nb_ludegast.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_ludegast.webp)|
|2×3|小貢特爾|[PNG](../assets/portraits/nibelungen/nb_younggunther.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_younggunther.webp)|
|2×4|哈根口述的英雄往事|[PNG](../assets/portraits/nibelungen/nb_treasure_story.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_treasure_story.webp)|
|2×5|尼伯龍根寶藏|[PNG](../assets/portraits/nibelungen/nb_hoard.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_hoard.webp)|
|3×1|阿爾貝里希|[PNG](../assets/portraits/nibelungen/nb_alberich.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_alberich.webp)|
|3×2|隱形斗篷|[PNG](../assets/portraits/nibelungen/nb_tarnkappe.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_tarnkappe.webp)|
|3×3|巴爾蒙克|[PNG](../assets/portraits/nibelungen/nb_balmung.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_balmung.webp)|
|3×4|齊格飛所殺之龍|[PNG](../assets/portraits/nibelungen/nb_dragon.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_dragon.webp)|
|3×5|菩提葉與背上弱點|[PNG](../assets/portraits/nibelungen/nb_leaf.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_leaf.webp)|
|4×1|席爾邦|[PNG](../assets/portraits/nibelungen/nb_schilbung.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_schilbung.webp)|
|4×2|尼伯龍根王子|[PNG](../assets/portraits/nibelungen/nb_nibelung.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_nibelung.webp)|
|4×3|伊森蘭的三項競技|[PNG](../assets/portraits/nibelungen/nb_wooing.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_wooing.webp)|
|4×4|布倫希爾德|[PNG](../assets/portraits/nibelungen/nb_brunhild.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_brunhild.webp)|
|4×5|伊森蘭|[PNG](../assets/portraits/nibelungen/nb_isenland.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_isenland.webp)|
|5×1|丹克瓦爾特|[PNG](../assets/portraits/nibelungen/nb_dankwart.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_dankwart.webp)|
|5×2|沃爾姆斯的雙重婚姻|[PNG](../assets/portraits/nibelungen/nb_double_wedding.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_double_wedding.webp)|
|5×3|戒指與腰帶|[PNG](../assets/portraits/nibelungen/nb_ring_belt.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_ring_belt.webp)|
|5×4|兩位王后爭先|[PNG](../assets/portraits/nibelungen/nb_queens_quarrel.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_queens_quarrel.webp)|
|5×5|小齊格飛|[PNG](../assets/portraits/nibelungen/nb_youngsiegfried.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_youngsiegfried.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. nibelungen: German High Medieval courts, brocade and knightly mail, Rhine castles and Burgundian armor. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 克桑滕與來訪 (Xanten and Worms, 第二至五歌・出身、戰功與相遇); 齊格飛 (Siegfried, 屠龍英雄・克里姆希爾德之夫); 齊格蒙德 (Siegmund, 齊格飛之父・克桑滕國王); 齊格琳德 (Siegelind, 齊格飛之母); 丹麥與薩克森之戰 (War against the Saxons, 第四歌・英雄取得宮廷信任)
Row 2: 呂德格爾 (Lüdeger, 薩克森國王・呂德加斯特之兄弟); 呂德加斯特 (Lüdegast, 丹麥國王・戰爭中的俘虜); 小貢特爾 (Gunther, son of Siegfried, 第十一歌・齊格飛夫婦之子); 哈根口述的英雄往事 (Hagen’s account, 第三歌・先前冒險的回述); 尼伯龍根寶藏 (Nibelungen hoard, 財富・寡婦的權力與被奪之物)
Row 3: 阿爾貝里希 (Alberich, 矮人・寶藏守護者); 隱形斗篷 (Tarnkappe, 隱身與增力的奇物); 巴爾蒙克 (Balmung, 齊格飛之劍・後落入哈根手中); 齊格飛所殺之龍 (The dragon, 原詩未具名的龍); 菩提葉與背上弱點 (Linden leaf, 龍血未覆蓋的要害)
Row 4: 席爾邦 (Schilbung, 第三歌・原寶藏主人的一位王子); 尼伯龍根王子 (Nibelung, 第三歌・與父王同名的寶藏繼承者); 伊森蘭的三項競技 (Wooing in Isenland, 第六至十歌・暗中協助的婚盟); 布倫希爾德 (Brunhild, 伊森蘭女王・貢特爾之妻); 伊森蘭 (Isenland / Isenstein, 女王城堡與競技場所)
Row 5: 丹克瓦爾特 (Dankwart, 哈根之弟・求婚同行者); 沃爾姆斯的雙重婚姻 (Two royal marriages, 第十至十一歌・交換承諾的結果); 戒指與腰帶 (Ring and girdle, 婚房欺瞞留下的物證); 兩位王后爭先 (Quarrel of the queens, 第十四歌・教堂前的尊卑衝突); 小齊格飛 (Siegfried, son of Gunther, 第十一歌・貢特爾夫婦之子)
```

</details>


## 第 24 組

原始圖組 `exec-1529d936-4d1a-41bd-97ab-d02c09de194a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|由假戰訊到狩獵|[PNG](../assets/portraits/nibelungen/nb_betrayal.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_betrayal.webp)|
|1×2|哈根|[PNG](../assets/portraits/nibelungen/nb_hagen.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_hagen.webp)|
|1×3|泉邊刺殺|[PNG](../assets/portraits/nibelungen/nb_hunt.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_hunt.webp)|
|1×4|衣上的十字記號|[PNG](../assets/portraits/nibelungen/nb_cross.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_cross.webp)|
|1×5|棺前流血與哀悼|[PNG](../assets/portraits/nibelungen/nb_bier.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_bier.webp)|
|2×1|沉入萊茵的寶藏|[PNG](../assets/portraits/nibelungen/nb_rhine.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_rhine.webp)|
|2×2|埃克瓦爾特|[PNG](../assets/portraits/nibelungen/nb_eckewart.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_eckewart.webp)|
|2×3|再婚與復仇邀請|[PNG](../assets/portraits/nibelungen/nb_hun_story.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_hun_story.webp)|
|2×4|埃策爾|[PNG](../assets/portraits/nibelungen/nb_etzel.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_etzel.webp)|
|2×5|赫爾赫|[PNG](../assets/portraits/nibelungen/nb_helche.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_helche.webp)|
|3×1|呂迪格爾|[PNG](../assets/portraits/nibelungen/nb_rudiger.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_rudiger.webp)|
|3×2|奧特利布|[PNG](../assets/portraits/nibelungen/nb_ortlieb.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_ortlieb.webp)|
|3×3|韋爾貝爾|[PNG](../assets/portraits/nibelungen/nb_werbel.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_werbel.webp)|
|3×4|施韋梅爾|[PNG](../assets/portraits/nibelungen/nb_schwemmel.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_schwemmel.webp)|
|3×5|無歸的東行|[PNG](../assets/portraits/nibelungen/nb_journey.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_journey.webp)|
|4×1|多瑙河水中女子|[PNG](../assets/portraits/nibelungen/nb_waterwomen.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_waterwomen.webp)|
|4×2|生還的隨行教士|[PNG](../assets/portraits/nibelungen/nb_chaplain.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_chaplain.webp)|
|4×3|格爾弗拉特|[PNG](../assets/portraits/nibelungen/nb_gelfrat.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_gelfrat.webp)|
|4×4|戈特琳德|[PNG](../assets/portraits/nibelungen/nb_gotelind.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_gotelind.webp)|
|4×5|貝希拉倫婚約|[PNG](../assets/portraits/nibelungen/nb_betrothal.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_betrothal.webp)|
|5×1|福爾克爾|[PNG](../assets/portraits/nibelungen/nb_volker.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_volker.webp)|
|5×2|從侍從區到宴廳死戰|[PNG](../assets/portraits/nibelungen/nb_hall_battle.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_hall_battle.webp)|
|5×3|布勒德爾|[PNG](../assets/portraits/nibelungen/nb_bloedel.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_bloedel.webp)|
|5×4|伊林克|[PNG](../assets/portraits/nibelungen/nb_iring.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_iring.webp)|
|5×5|焚燒宴廳|[PNG](../assets/portraits/nibelungen/nb_fire.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_fire.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. nibelungen: German High Medieval courts, brocade and knightly mail, Rhine castles and Burgundian armor. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 由假戰訊到狩獵 (Betrayal and hunt, 第十五至十九歌・前半部轉折); 哈根 (Hagen of Tronje, 勃艮第重臣・齊格飛的殺手); 泉邊刺殺 (Murder at the spring, 第十六歌・沒有公平決鬥的殺害); 衣上的十字記號 (Sewn mark, 保護承諾被反用為瞄準); 棺前流血與哀悼 (Bleeding before the murderer, 第十七歌・指認凶手的文學徵兆)
Row 2: 沉入萊茵的寶藏 (Hoard in the Rhine, 第十九歌・奪走寡婦政治資源); 埃克瓦爾特 (Eckewart, 忠於克里姆希爾德的侍從領主); 再婚與復仇邀請 (Marriage and invitation, 第二十至二十四歌・後半部起點); 埃策爾 (Etzel, 匈人國王・克里姆希爾德再婚丈夫); 赫爾赫 (Helche, 埃策爾已故前妻)
Row 3: 呂迪格爾 (Rüdiger of Bechelaren, 邊侯・求婚使者・悲劇的款待者); 奧特利布 (Ortlieb, 克里姆希爾德與埃策爾之子); 韋爾貝爾 (Werbel, 匈人宮廷樂師與邀宴使者); 施韋梅爾 (Schwemmel, 與韋爾貝爾同行的使者); 無歸的東行 (Journey to the Huns, 第二十五至二十七歌・預兆與婚約)
Row 4: 多瑙河水中女子 (Water-women of the Danube, 預告旅隊幾乎無人生還); 生還的隨行教士 (The chaplain, 第二十五歌・被推入水後返鄉); 格爾弗拉特 (Gelfrat, 巴伐利亞領主・夜間攔截者); 戈特琳德 (Gotelind, 呂迪格爾之妻・貝希拉倫女主人); 貝希拉倫婚約 (Betrothal at Bechelaren, 吉瑟爾赫與邊侯女兒訂婚)
Row 5: 福爾克爾 (Volker of Alzey, 樂師騎士・哈根的守夜同伴); 從侍從區到宴廳死戰 (Battle in the hall, 第三十二至三十六歌・衝突全面化); 布勒德爾 (Blödel, 埃策爾之弟・侍從區襲擊者); 伊林克 (Iring, 與哈根交鋒的丹麥武士); 焚燒宴廳 (Burning of the hall, 第三十六歌・王后的火攻)
```

</details>

## 第 25 組

原始圖組 `exec-23636e94-51e3-4896-9e50-3373d7a051e4.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|呂迪格爾的最後贈盾|[PNG](../assets/portraits/nibelungen/nb_shield.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_shield.webp)|
|1×2|贈劍殺死贈劍者|[PNG](../assets/portraits/nibelungen/nb_mutual_death.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_mutual_death.webp)|
|1×3|沃爾夫哈特|[PNG](../assets/portraits/nibelungen/nb_wolfhart.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_wolfhart.webp)|
|1×4|最後的俘虜與復仇|[PNG](../assets/portraits/nibelungen/nb_ending.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_ending.webp)|
|1×5|迪特里希|[PNG](../assets/portraits/nibelungen/nb_dietrich.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_dietrich.webp)|
|2×1|希爾德布蘭德|[PNG](../assets/portraits/nibelungen/nb_hildebrand.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_hildebrand.webp)|
|2×2|只剩一人知道的沉寶秘密|[PNG](../assets/portraits/nibelungen/nb_secret.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_secret.webp)|
|2×3|北歐薩迦對照|[PNG](../assets/portraits/nibelungen/nb_north_compare.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_north_compare.webp)|
|2×4|華格納改編的界線|[PNG](../assets/portraits/nibelungen/nb_wagner_compare.png)|[WebP](../assets/portraits/thumbs/nibelungen/nb_wagner_compare.webp)|
|2×5|貝奧武夫|[PNG](../assets/portraits/beowulf/beowulf_root.png)|[WebP](../assets/portraits/thumbs/beowulf/beowulf_root.webp)|
|3×1|丹麥王庭的榮耀與危機|[PNG](../assets/portraits/beowulf/bw_danes.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_danes.webp)|
|3×2|斯基爾德|[PNG](../assets/portraits/beowulf/bw_scyld.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_scyld.webp)|
|3×3|貝奧：丹麥王系人物|[PNG](../assets/portraits/beowulf/bw_beow.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_beow.webp)|
|3×4|赫阿爾夫丹|[PNG](../assets/portraits/beowulf/bw_healfdene.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_healfdene.webp)|
|3×5|赫羅斯加|[PNG](../assets/portraits/beowulf/bw_hrothgar.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hrothgar.webp)|
|4×1|韋爾赫瑟|[PNG](../assets/portraits/beowulf/bw_wealhtheow.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_wealhtheow.webp)|
|4×2|鹿廳|[PNG](../assets/portraits/beowulf/bw_heorot.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_heorot.webp)|
|4×3|赫雷斯里克|[PNG](../assets/portraits/beowulf/bw_hrethric.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hrethric.webp)|
|4×4|赫羅斯蒙德|[PNG](../assets/portraits/beowulf/bw_hrothmund.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hrothmund.webp)|
|4×5|赫羅斯烏爾夫|[PNG](../assets/portraits/beowulf/bw_hrothulf.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hrothulf.webp)|
|5×1|渡海援救與自我陳述|[PNG](../assets/portraits/beowulf/bw_arrival.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_arrival.webp)|
|5×2|貝奧武夫|[PNG](../assets/portraits/beowulf/bw_beowulf.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_beowulf.webp)|
|5×3|埃克瑟奧|[PNG](../assets/portraits/beowulf/bw_ecgtheow.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_ecgtheow.webp)|
|5×4|赫格拉克|[PNG](../assets/portraits/beowulf/bw_hygelac.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hygelac.webp)|
|5×5|赫格德|[PNG](../assets/portraits/beowulf/bw_hygd.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hygd.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. nibelungen: German High Medieval courts, brocade and knightly mail, Rhine castles and Burgundian armor. beowulf: Migration era Scandinavian kingdoms, animal brooches, Sutton Hoo mail, halls and forest. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 呂迪格爾的最後贈盾 (Rüdiger’s shield, 第三十七歌・交戰前的禮物); 贈劍殺死贈劍者 (Deaths of Gernot and Rüdiger, 第三十七歌・兩方同歸於盡); 沃爾夫哈特 (Wolfhart, 迪特里希部將・復仇者); 最後的俘虜與復仇 (Final catastrophe, 第三十九歌・沒有勝利者的結尾); 迪特里希 (Dietrich of Bern, 流亡英雄・最後的擒俘者)
Row 2: 希爾德布蘭德 (Hildebrand, 迪特里希的老臣・末尾殺死王后者); 只剩一人知道的沉寶秘密 (The hoard’s secret, 第三十九歌・逼問與拒答); 北歐薩迦對照 (Sigurd and Gudrun, 同源傳統・不可互相回填); 華格納改編的界線 (Der Ring des Nibelungen, 十九世紀歌劇・不是原詩同一劇情); 貝奧武夫 (Heroic epic, 文學傳承・版本分層)
Row 3: 丹麥王庭的榮耀與危機 (The Danish court, 序篇至第二節); 斯基爾德 (Scyld Scefing, 丹麥王系的開篇始祖); 貝奧：丹麥王系人物 (Beow / Beowulf the Dane, 斯基爾德之子・非主角); 赫阿爾夫丹 (Healfdene, 赫羅斯加之父); 赫羅斯加 (Hrothgar, 丹麥王・鹿廳之主)
Row 4: 韋爾赫瑟 (Wealhtheow, 丹麥王后・宴席與王位的關切者); 鹿廳 (Heorot, 王庭宴飲、贈禮與夜戰的場所); 赫雷斯里克 (Hrethric, 丹麥王子・王后的未來憂慮); 赫羅斯蒙德 (Hrothmund, 赫羅斯加與韋爾赫瑟之子); 赫羅斯烏爾夫 (Hrothulf, 王室侄輩・王后所託的保護者)
Row 5: 渡海援救與自我陳述 (Arrival in Denmark, 第三至第十節・出身與名聲); 貝奧武夫 (Beowulf, 耶阿特英雄・後成國王); 埃克瑟奧 (Ecgtheow, 貝奧武夫之父); 赫格拉克 (Hygelac, 耶阿特王・英雄的舅父); 赫格德 (Hygd, 耶阿特王后・赫阿德雷德之母)
```

</details>

## 第 26 組

原始圖組 `exec-c1c478d5-e5f6-4915-bc8b-7426b85b7e43.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|烏恩弗斯|[PNG](../assets/portraits/beowulf/bw_unferth.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_unferth.webp)|
|1×2|布雷卡|[PNG](../assets/portraits/beowulf/bw_breca.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_breca.webp)|
|1×3|烏爾夫加爾|[PNG](../assets/portraits/beowulf/bw_wulfgar.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_wulfgar.webp)|
|1×4|兩場怪物之戰|[PNG](../assets/portraits/beowulf/bw_monsters.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_monsters.webp)|
|1×5|格倫德爾|[PNG](../assets/portraits/beowulf/bw_grendel.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_grendel.webp)|
|2×1|格倫德爾之母|[PNG](../assets/portraits/beowulf/bw_mother.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_mother.webp)|
|2×2|洪德席奧|[PNG](../assets/portraits/beowulf/bw_hondscio.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hondscio.webp)|
|2×3|埃施雷|[PNG](../assets/portraits/beowulf/bw_aeschere.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_aeschere.webp)|
|2×4|怪物之湖|[PNG](../assets/portraits/beowulf/bw_mere.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_mere.webp)|
|2×5|格倫德爾的斷臂|[PNG](../assets/portraits/beowulf/bw_arm.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_arm.webp)|
|3×1|武器與廳堂中的舊故事|[PNG](../assets/portraits/beowulf/bw_memory.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_memory.webp)|
|3×2|赫倫廷|[PNG](../assets/portraits/beowulf/bw_hrunting.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hrunting.webp)|
|3×3|巨人所造的古劍|[PNG](../assets/portraits/beowulf/bw_giant_sword.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_giant_sword.webp)|
|3×4|歌者所唱的西格蒙德|[PNG](../assets/portraits/beowulf/bw_sigemund.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_sigemund.webp)|
|3×5|赫雷莫德|[PNG](../assets/portraits/beowulf/bw_heremod.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_heremod.webp)|
|4×1|希爾德布爾赫|[PNG](../assets/portraits/beowulf/bw_hildeburh.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hildeburh.webp)|
|4×2|芬恩|[PNG](../assets/portraits/beowulf/bw_finn.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_finn.webp)|
|4×3|弗雷阿瓦魯|[PNG](../assets/portraits/beowulf/bw_freawaru.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_freawaru.webp)|
|4×4|英格爾德|[PNG](../assets/portraits/beowulf/bw_ingeld.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_ingeld.webp)|
|4×5|從戰士到守國君王|[PNG](../assets/portraits/beowulf/bw_kingship.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_kingship.webp)|
|5×1|赫阿德雷德|[PNG](../assets/portraits/beowulf/bw_heardred.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_heardred.webp)|
|5×2|埃阿德吉爾斯|[PNG](../assets/portraits/beowulf/bw_eadgils.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_eadgils.webp)|
|5×3|奧內拉|[PNG](../assets/portraits/beowulf/bw_onela.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_onela.webp)|
|5×4|赫雷瑟爾|[PNG](../assets/portraits/beowulf/bw_hrethel.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hrethel.webp)|
|5×5|耶阿特人|[PNG](../assets/portraits/beowulf/bw_geats.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_geats.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. beowulf: Migration era Scandinavian kingdoms, animal brooches, Sutton Hoo mail, halls and forest. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 烏恩弗斯 (Unferth, 宮廷發言者・赫倫廷的出借者); 布雷卡 (Breca, 青年游泳較量的同伴); 烏爾夫加爾 (Wulfgar, 丹麥王庭的接待與通報者); 兩場怪物之戰 (Grendel and his mother, 鹿廳勝利之後仍有復仇); 格倫德爾 (Grendel, 襲擊鹿廳的夜行怪物)
Row 2: 格倫德爾之母 (Grendel’s mother, 未具名的復仇者); 洪德席奧 (Hondscio, 格倫德爾夜襲中的同伴死者); 埃施雷 (Æschere / Aeschere, 丹麥王的親信與顧問); 怪物之湖 (The haunted mere, 霧崖、深水與湖底居所); 格倫德爾的斷臂 (Grendel’s arm, 勝利證物與復仇物件)
Row 3: 武器與廳堂中的舊故事 (Weapons and embedded tales, 第二十三節等・勝利不能終結血仇); 赫倫廷 (Hrunting, 烏恩弗斯所借的古劍); 巨人所造的古劍 (The giant sword, 湖底取用・刃身融解); 歌者所唱的西格蒙德 (Sigemund, 插敘中的屠龍英雄); 赫雷莫德 (Heremod, 作為反面典型的君王)
Row 4: 希爾德布爾赫 (Hildeburh, 芬恩歌謠中的悲劇女性); 芬恩 (Finn, 插敘中的弗里西亞君主); 弗雷阿瓦魯 (Freawaru, 赫羅斯加之女・婚盟的焦點); 英格爾德 (Ingeld, 弗羅達之子・婚盟能否終結父仇); 從戰士到守國君王 (Return and succession, 第二十六至第三十三節)
Row 5: 赫阿德雷德 (Heardred, 赫格拉克與赫格德之子); 埃阿德吉爾斯 (Eadgils, 受英雄支援的瑞典王族); 奧內拉 (Onela, 瑞典王族衝突中的君主); 赫雷瑟爾 (Hrethel, 耶阿特先王・撫育英雄者); 耶阿特人 (Geats / Weder-Geats, 英雄所保護的共同體)
```

</details>


## 第 27 組

原始圖組 `exec-e755866f-e8f0-42f4-91c9-3ac43127cc29.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|五十個冬季的王治|[PNG](../assets/portraits/beowulf/bw_fifty.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_fifty.webp)|
|1×2|親族悲劇與北方戰爭|[PNG](../assets/portraits/beowulf/bw_feuds.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_feuds.webp)|
|1×3|赫雷瑟爾之女|[PNG](../assets/portraits/beowulf/bw_herodaughter.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_herodaughter.webp)|
|1×4|赫雷貝阿爾德|[PNG](../assets/portraits/beowulf/bw_herebeald.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_herebeald.webp)|
|1×5|海瑟辛|[PNG](../assets/portraits/beowulf/bw_haethcyn.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_haethcyn.webp)|
|2×1|翁根瑟奧|[PNG](../assets/portraits/beowulf/bw_ongentheow.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_ongentheow.webp)|
|2×2|奧赫瑟|[PNG](../assets/portraits/beowulf/bw_ohthere.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_ohthere.webp)|
|2×3|埃阿恩蒙德|[PNG](../assets/portraits/beowulf/bw_eanmund.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_eanmund.webp)|
|2×4|維奧斯坦|[PNG](../assets/portraits/beowulf/bw_weohstan.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_weohstan.webp)|
|2×5|埃奧福爾|[PNG](../assets/portraits/beowulf/bw_eofor.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_eofor.webp)|
|3×1|烏爾夫・沃恩雷德之子|[PNG](../assets/portraits/beowulf/bw_wulf.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_wulf.webp)|
|3×2|火龍之災與最後一戰|[PNG](../assets/portraits/beowulf/bw_last_battle.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_last_battle.webp)|
|3×3|守寶火龍|[PNG](../assets/portraits/beowulf/bw_dragon.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_dragon.webp)|
|3×4|失竊的寶杯|[PNG](../assets/portraits/beowulf/bw_cup.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_cup.webp)|
|3×5|最後族人的寶藏|[PNG](../assets/portraits/beowulf/bw_hoard.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_hoard.webp)|
|4×1|維格拉夫|[PNG](../assets/portraits/beowulf/bw_wiglaf.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_wiglaf.webp)|
|4×2|內格林|[PNG](../assets/portraits/beowulf/bw_naegling.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_naegling.webp)|
|4×3|對抗龍火的鐵盾|[PNG](../assets/portraits/beowulf/bw_iron_shield.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_iron_shield.webp)|
|4×4|海岬墓丘與最後悼歌|[PNG](../assets/portraits/beowulf/bw_funeral.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_funeral.webp)|
|4×5|古英語抄本與舞臺背景|[PNG](../assets/portraits/beowulf/bw_manuscript.png)|[WebP](../assets/portraits/thumbs/beowulf/bw_manuscript.webp)|
|5×1|羅蘭之歌與查理曼聖騎士|[PNG](../assets/portraits/roland/roland_root.png)|[WebP](../assets/portraits/thumbs/roland/roland_root.webp)|
|5×2|西班牙遠征與議和|[PNG](../assets/portraits/roland/rl_council.png)|[WebP](../assets/portraits/thumbs/roland/rl_council.webp)|
|5×3|查理曼|[PNG](../assets/portraits/roland/rl_charlemagne.png)|[WebP](../assets/portraits/thumbs/roland/rl_charlemagne.webp)|
|5×4|奈姆公爵|[PNG](../assets/portraits/roland/rl_naimes.png)|[WebP](../assets/portraits/thumbs/roland/rl_naimes.webp)|
|5×5|圖爾平|[PNG](../assets/portraits/roland/rl_turpin.png)|[WebP](../assets/portraits/thumbs/roland/rl_turpin.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. beowulf: Migration era Scandinavian kingdoms, animal brooches, Sutton Hoo mail, halls and forest. roland: Carolingian Franks, Moors and Italian chivalric romances, medieval European and Iberian armor and courtiers. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 五十個冬季的王治 (Fifty winters, 青年冒險與晚年決戰的時間橋梁); 親族悲劇與北方戰爭 (Kinship and the northern feuds, 第三十二至三十九節・回憶與預警); 赫雷瑟爾之女 (Hrethel’s unnamed daughter, 貝奧武夫之母・原詩未具名); 赫雷貝阿爾德 (Herebeald, 赫雷瑟爾長子・死於弟弟誤射); 海瑟辛 (Hæthcyn / Haethcyn, 誤殺兄長・後死於瑞典戰爭)
Row 2: 翁根瑟奧 (Ongenþēow / Ongentheow, 瑞典老王・奧赫瑟與奧內拉之父); 奧赫瑟 (Ohthere / Ohtere, 埃阿德吉爾斯與埃阿恩蒙德之父); 埃阿恩蒙德 (Eanmund, 流亡王子・武器流轉的死者); 維奧斯坦 (Weohstan, 維格拉夫之父・留劍甲給兒子); 埃奧福爾 (Eofor, 擊殺翁根瑟奧的戰士)
Row 3: 烏爾夫・沃恩雷德之子 (Wulf Wonreding, 埃奧福爾的兄弟・重傷後生還); 火龍之災與最後一戰 (The dragon and the last battle, 第二十九至第四十三節); 守寶火龍 (The treasure-guarding dragon, 未具名的晚年大敵); 失竊的寶杯 (The stolen cup, 引起龍災的珍寶); 最後族人的寶藏 (The ancient hoard, 人已亡而珍寶仍在)
Row 4: 維格拉夫 (Wiglaf, 唯一留在龍戰的援助者); 內格林 (Nægling / Naegling, 屠龍時折斷的王劍); 對抗龍火的鐵盾 (The iron shield, 針對烈火打造的防具); 海岬墓丘與最後悼歌 (The funeral mound, 英雄死亡・共同體未定的將來); 古英語抄本與舞臺背景 (Cotton MS Vitellius A XV, 英格蘭的文學・斯堪地那維亞故事)
Row 5: 羅蘭之歌與查理曼聖騎士 (Heroic epic, 文學傳承・版本分層); 西班牙遠征與議和 (Council and embassy, 開篇・出使決策); 查理曼 (Charlemagne / Charles, 史詩皇帝・羅蘭的舅父); 奈姆公爵 (Naimes / Neimes, 謹慎的宮廷顧問); 圖爾平 (Turpin, 蘭斯大主教・後衛中的戰鬥教士)
```

</details>

## 第 28 組

原始圖組 `exec-343f8dac-b9ac-4f75-a07d-12d0faf227b0.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|奧德|[PNG](../assets/portraits/roland/rl_aude.png)|[WebP](../assets/portraits/thumbs/roland/rl_aude.webp)|
|1×2|奧吉爾|[PNG](../assets/portraits/roland/rl_ogier.png)|[WebP](../assets/portraits/thumbs/roland/rl_ogier.webp)|
|1×3|隆塞斯瓦耶斯|[PNG](../assets/portraits/roland/rl_ronceval.png)|[WebP](../assets/portraits/thumbs/roland/rl_ronceval.webp)|
|1×4|十二同儕的名單界線|[PNG](../assets/portraits/roland/rl_peers.png)|[WebP](../assets/portraits/thumbs/roland/rl_peers.webp)|
|1×5|羅蘭|[PNG](../assets/portraits/roland/rl_roland.png)|[WebP](../assets/portraits/thumbs/roland/rl_roland.webp)|
|2×1|奧利維耶|[PNG](../assets/portraits/roland/rl_oliver.png)|[WebP](../assets/portraits/thumbs/roland/rl_oliver.webp)|
|2×2|熱蘭|[PNG](../assets/portraits/roland/rl_gerin.png)|[WebP](../assets/portraits/thumbs/roland/rl_gerin.webp)|
|2×3|熱里耶|[PNG](../assets/portraits/roland/rl_gerer.png)|[WebP](../assets/portraits/thumbs/roland/rl_gerer.webp)|
|2×4|貝朗熱|[PNG](../assets/portraits/roland/rl_berenger.png)|[WebP](../assets/portraits/thumbs/roland/rl_berenger.webp)|
|2×5|奧頓|[PNG](../assets/portraits/roland/rl_oton.png)|[WebP](../assets/portraits/thumbs/roland/rl_oton.webp)|
|3×1|桑松|[PNG](../assets/portraits/roland/rl_sanson.png)|[WebP](../assets/portraits/thumbs/roland/rl_sanson.webp)|
|3×2|昂塞伊|[PNG](../assets/portraits/roland/rl_anseis.png)|[WebP](../assets/portraits/thumbs/roland/rl_anseis.webp)|
|3×3|伊馮|[PNG](../assets/portraits/roland/rl_ivon.png)|[WebP](../assets/portraits/thumbs/roland/rl_ivon.webp)|
|3×4|伊沃里|[PNG](../assets/portraits/roland/rl_ivoire.png)|[WebP](../assets/portraits/thumbs/roland/rl_ivoire.webp)|
|3×5|昂熱利耶|[PNG](../assets/portraits/roland/rl_engelier.png)|[WebP](../assets/portraits/thumbs/roland/rl_engelier.webp)|
|4×1|熱拉爾|[PNG](../assets/portraits/roland/rl_gerard.png)|[WebP](../assets/portraits/thumbs/roland/rl_gerard.webp)|
|4×2|薩拉戈薩與假降計|[PNG](../assets/portraits/roland/rl_saragossa.png)|[WebP](../assets/portraits/thumbs/roland/rl_saragossa.webp)|
|4×3|馬爾西勒|[PNG](../assets/portraits/roland/rl_marsile.png)|[WebP](../assets/portraits/thumbs/roland/rl_marsile.webp)|
|4×4|布朗康德|[PNG](../assets/portraits/roland/rl_blancandrin.png)|[WebP](../assets/portraits/thumbs/roland/rl_blancandrin.webp)|
|4×5|布拉米蒙德|[PNG](../assets/portraits/roland/rl_bramimunde.png)|[WebP](../assets/portraits/thumbs/roland/rl_bramimunde.webp)|
|5×1|巴里岡|[PNG](../assets/portraits/roland/rl_baligant.png)|[WebP](../assets/portraits/thumbs/roland/rl_baligant.webp)|
|5×2|埃爾羅特|[PNG](../assets/portraits/roland/rl_aelroth.png)|[WebP](../assets/portraits/thumbs/roland/rl_aelroth.webp)|
|5×3|敵方宗教形象的界線|[PNG](../assets/portraits/roland/rl_faith_boundary.png)|[WebP](../assets/portraits/thumbs/roland/rl_faith_boundary.webp)|
|5×4|使者怨恨與後衛任命|[PNG](../assets/portraits/roland/rl_betrayal.png)|[WebP](../assets/portraits/thumbs/roland/rl_betrayal.webp)|
|5×5|加尼隆|[PNG](../assets/portraits/roland/rl_ganelon.png)|[WebP](../assets/portraits/thumbs/roland/rl_ganelon.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. roland: Carolingian Franks, Moors and Italian chivalric romances, medieval European and Iberian armor and courtiers. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 奧德 (Aude / Alde, 奧利維耶之妹・羅蘭未婚妻); 奧吉爾 (Ogier / Oger, 查理曼武士・主力軍中的領袖); 隆塞斯瓦耶斯 (Roncevaux / Roncesvalles, 後衛受襲的山口); 十二同儕的名單界線 (The twelve peers, 本詩名單・後世異說另註); 羅蘭 (Roland / Rollant, 查理曼外甥・後衛領袖)
Row 2: 奧利維耶 (Olivier / Oliver, 羅蘭摯友・審慎的同儕); 熱蘭 (Gerin / Gerins, 十二同儕・熱里耶的戰友); 熱里耶 (Gerier / Gerers, 十二同儕・與熱蘭並肩); 貝朗熱 (Berenger / Berengier, 十二同儕・後衛戰士); 奧頓 (Oton / Otton / Otes, 十二同儕・後衛貴族)
Row 3: 桑松 (Sanson / Sansun, 十二同儕・戰死的公爵); 昂塞伊 (Anseis, 十二同儕・善用長矛); 伊馮 (Ivon / Ive, 十二同儕・與伊沃里分列); 伊沃里 (Ivoire / Yvoerie, 十二同儕・後衛死者); 昂熱利耶 (Engelier of Gascony, 十二同儕・加斯科涅武士)
Row 4: 熱拉爾 (Gerard of Roussillon, 十二同儕・年長的後衛英雄); 薩拉戈薩與假降計 (Saragossa, 敵方廷議與談判舞臺); 馬爾西勒 (Marsile / Marsilion, 薩拉戈薩國王・設伏一方的君主); 布朗康德 (Blancandrin, 馬爾西勒的謀士與使者); 布拉米蒙德 (Bramimunde, 馬爾西勒王后・後被帶往法國)
Row 5: 巴里岡 (Baligant, 遠來援軍首領・查理曼的決鬥對手); 埃爾羅特 (Aelroth, 馬爾西勒的外甥・先鋒武士); 敵方宗教形象的界線 (Literary religious polemic, 原詩的偏見・非伊斯蘭教事實); 使者怨恨與後衛任命 (Treachery and rearguard, 出使、合謀、撤軍三段連接); 加尼隆 (Ganelon / Guenes, 羅蘭的繼父・被判背叛的使者)
```

</details>

## 第 29 組

原始圖組 `exec-f50ce4e4-d821-49dc-82be-ee8a380ff7c6.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|奧利凡象牙號|[PNG](../assets/portraits/roland/rl_olifant.png)|[WebP](../assets/portraits/thumbs/roland/rl_olifant.webp)|
|1×2|何時應該吹號|[PNG](../assets/portraits/roland/rl_horn_debate.png)|[WebP](../assets/portraits/thumbs/roland/rl_horn_debate.webp)|
|1×3|好友誤擊與訣別|[PNG](../assets/portraits/roland/rl_oliver_death.png)|[WebP](../assets/portraits/thumbs/roland/rl_oliver_death.webp)|
|1×4|羅蘭最後的手套|[PNG](../assets/portraits/roland/rl_roland_death.png)|[WebP](../assets/portraits/thumbs/roland/rl_roland_death.webp)|
|1×5|圖爾平為同伴祝禱|[PNG](../assets/portraits/roland/rl_turpin_death.png)|[WebP](../assets/portraits/thumbs/roland/rl_turpin_death.webp)|
|2×1|戰士、裝備與主君|[PNG](../assets/portraits/roland/rl_equipment.png)|[WebP](../assets/portraits/thumbs/roland/rl_equipment.webp)|
|2×2|杜蘭達爾|[PNG](../assets/portraits/roland/rl_durendal.png)|[WebP](../assets/portraits/thumbs/roland/rl_durendal.webp)|
|2×3|奧特克萊爾|[PNG](../assets/portraits/roland/rl_hauteclere.png)|[WebP](../assets/portraits/thumbs/roland/rl_hauteclere.webp)|
|2×4|茹瓦約斯|[PNG](../assets/portraits/roland/rl_joyeuse.png)|[WebP](../assets/portraits/thumbs/roland/rl_joyeuse.webp)|
|2×5|維揚蒂夫|[PNG](../assets/portraits/roland/rl_veillantif.png)|[WebP](../assets/portraits/thumbs/roland/rl_veillantif.webp)|
|3×1|延長白晝的神蹟|[PNG](../assets/portraits/roland/rl_sun.png)|[WebP](../assets/portraits/thumbs/roland/rl_sun.webp)|
|3×2|加百列在羅蘭之歌|[PNG](../assets/portraits/roland/rl_gabriel.png)|[WebP](../assets/portraits/thumbs/roland/rl_gabriel.webp)|
|3×3|加尼隆受審與未完遠征|[PNG](../assets/portraits/roland/rl_trial.png)|[WebP](../assets/portraits/thumbs/roland/rl_trial.webp)|
|3×4|狄耶里|[PNG](../assets/portraits/roland/rl_thierry.png)|[WebP](../assets/portraits/thumbs/roland/rl_thierry.webp)|
|3×5|皮納貝爾|[PNG](../assets/portraits/roland/rl_pinabel.png)|[WebP](../assets/portraits/thumbs/roland/rl_pinabel.webp)|
|4×1|艾因哈德的史傳記錄|[PNG](../assets/portraits/roland/rl_einhard.png)|[WebP](../assets/portraits/thumbs/roland/rl_einhard.webp)|
|4×2|伏擊者與史詩對手的差異|[PNG](../assets/portraits/roland/rl_history_boundary.png)|[WebP](../assets/portraits/thumbs/roland/rl_history_boundary.webp)|
|4×3|圖羅爾德與末句|[PNG](../assets/portraits/roland/rl_turold.png)|[WebP](../assets/portraits/thumbs/roland/rl_turold.webp)|
|4×4|後世十二聖騎士異說|[PNG](../assets/portraits/roland/rl_later_peers.png)|[WebP](../assets/portraits/thumbs/roland/rl_later_peers.webp)|
|4×5|羅蘭（史傳記名）|[PNG](../assets/portraits/roland/rl_historicalroland.png)|[WebP](../assets/portraits/thumbs/roland/rl_historicalroland.webp)|
|5×1|埃吉哈德|[PNG](../assets/portraits/roland/rl_eggihard.png)|[WebP](../assets/portraits/thumbs/roland/rl_eggihard.webp)|
|5×2|安塞爾姆|[PNG](../assets/portraits/roland/rl_anselm.png)|[WebP](../assets/portraits/thumbs/roland/rl_anselm.webp)|
|5×3|《瘋狂奧蘭多》|[PNG](../assets/portraits/roland/rl_furioso.png)|[WebP](../assets/portraits/thumbs/roland/rl_furioso.webp)|
|5×4|雷納爾多|[PNG](../assets/portraits/roland/rl_rinaldo.png)|[WebP](../assets/portraits/thumbs/roland/rl_rinaldo.webp)|
|5×5|布拉達曼特|[PNG](../assets/portraits/roland/rl_bradamante.png)|[WebP](../assets/portraits/thumbs/roland/rl_bradamante.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. roland: Carolingian Franks, Moors and Italian chivalric romances, medieval European and Iberian armor and courtiers. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 奧利凡象牙號 (Olifant, 求援、悲痛與戰死的號角); 何時應該吹號 (Debate over the horn, 勇氣與審慎的衝突); 好友誤擊與訣別 (Oliver’s last fight, 傷重失明與最後歉意); 羅蘭最後的手套 (Death of Roland, 懺悔、朝向敵地與天使接引); 圖爾平為同伴祝禱 (Turpin’s final blessing, 戰鬥教士與收殮者)
Row 2: 戰士、裝備與主君 (Weapons and loyalty, 名物的敘事功能); 杜蘭達爾 (Durendal, 羅蘭之劍・不能被敲碎的寶劍); 奧特克萊爾 (Hauteclere, 奧利維耶之劍); 茹瓦約斯 (Joyeuse, 查理曼的名劍); 維揚蒂夫 (Veillantif, 羅蘭的戰馬)
Row 3: 延長白晝的神蹟 (The prolonged daylight, 查理曼追擊・宗教史詩場景); 加百列在羅蘭之歌 (Gabriel in the poem, 接引靈魂、鼓舞皇帝與末尾使命); 加尼隆受審與未完遠征 (Trial at Aix, 最後諸節・私仇還是背叛); 狄耶里 (Thierry, 反對寬赦叛徒的武士); 皮納貝爾 (Pinabel, 加尼隆親族・決鬥辯護者)
Row 4: 艾因哈德的史傳記錄 (Vita Karoli Magni, chapter 9, 歷史文獻・與史詩並讀); 伏擊者與史詩對手的差異 (History and epic, 巴斯克／加斯科涅與撒拉森軍); 圖羅爾德與末句 (Turold, 抄本末尾名稱・身分未定); 後世十二聖騎士異說 (Later paladin traditions, 法國素材的後續改寫); 羅蘭（史傳記名） (Hruodland / Roland, 布列塔尼邊境長官・第九章死者)
Row 5: 埃吉哈德 (Eggihard, 王室膳務主管・史傳死者); 安塞爾姆 (Anselm, 宮廷伯爵・史傳死者); 《瘋狂奧蘭多》 (Orlando furioso, 阿里奧斯托・後世查理曼文學); 雷納爾多 (Rinaldo / Renaud, 蒙塔爾巴諾武士・義大利版本); 布拉達曼特 (Bradamante / Bradamant, 女騎士・雷納爾多之妹)
```

</details>


## 第 30 組

原始圖組 `exec-8d2ad743-be44-4e43-9479-ed7dda0719af.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|魯傑羅|[PNG](../assets/portraits/roland/rl_ruggiero.png)|[WebP](../assets/portraits/thumbs/roland/rl_ruggiero.webp)|
|1×2|瑪爾菲莎|[PNG](../assets/portraits/roland/rl_marfisa.png)|[WebP](../assets/portraits/thumbs/roland/rl_marfisa.webp)|
|1×3|安潔莉卡|[PNG](../assets/portraits/roland/rl_angelica.png)|[WebP](../assets/portraits/thumbs/roland/rl_angelica.webp)|
|1×4|梅多羅|[PNG](../assets/portraits/roland/rl_medoro.png)|[WebP](../assets/portraits/thumbs/roland/rl_medoro.webp)|
|1×5|阿格拉曼特|[PNG](../assets/portraits/roland/rl_agramante.png)|[WebP](../assets/portraits/thumbs/roland/rl_agramante.webp)|
|2×1|羅多蒙特|[PNG](../assets/portraits/roland/rl_rodomonte.png)|[WebP](../assets/portraits/thumbs/roland/rl_rodomonte.webp)|
|2×2|布蘭迪馬爾特|[PNG](../assets/portraits/roland/rl_brandimarte.png)|[WebP](../assets/portraits/thumbs/roland/rl_brandimarte.webp)|
|2×3|拜亞爾|[PNG](../assets/portraits/roland/rl_bayard.png)|[WebP](../assets/portraits/thumbs/roland/rl_bayard.webp)|
|2×4|阿斯托爾福的魔法冒險|[PNG](../assets/portraits/roland/rl_astolfo_quest.png)|[WebP](../assets/portraits/thumbs/roland/rl_astolfo_quest.webp)|
|2×5|阿斯托爾福|[PNG](../assets/portraits/roland/rl_astolfo.png)|[WebP](../assets/portraits/thumbs/roland/rl_astolfo.webp)|
|3×1|阿爾琪娜|[PNG](../assets/portraits/roland/rl_alcina.png)|[WebP](../assets/portraits/thumbs/roland/rl_alcina.webp)|
|3×2|梅莉莎|[PNG](../assets/portraits/roland/rl_melissa.png)|[WebP](../assets/portraits/thumbs/roland/rl_melissa.webp)|
|3×3|洛吉斯蒂拉|[PNG](../assets/portraits/roland/rl_logistilla.png)|[WebP](../assets/portraits/thumbs/roland/rl_logistilla.webp)|
|3×4|桃金孃變形|[PNG](../assets/portraits/roland/rl_myrtle.png)|[WebP](../assets/portraits/thumbs/roland/rl_myrtle.webp)|
|3×5|破解魔法之書|[PNG](../assets/portraits/roland/rl_spellbook.png)|[WebP](../assets/portraits/thumbs/roland/rl_spellbook.webp)|
|4×1|驚逃號角|[PNG](../assets/portraits/roland/rl_magic_horn.png)|[WebP](../assets/portraits/thumbs/roland/rl_magic_horn.webp)|
|4×2|拉比卡諾|[PNG](../assets/portraits/roland/rl_rabicano.png)|[WebP](../assets/portraits/thumbs/roland/rl_rabicano.webp)|
|4×3|鷹馬|[PNG](../assets/portraits/roland/rl_hippogriff.png)|[WebP](../assets/portraits/thumbs/roland/rl_hippogriff.webp)|
|4×4|卡利戈蘭特|[PNG](../assets/portraits/roland/rl_caligorante.png)|[WebP](../assets/portraits/thumbs/roland/rl_caligorante.webp)|
|4×5|奧里洛|[PNG](../assets/portraits/roland/rl_orrilo.png)|[WebP](../assets/portraits/thumbs/roland/rl_orrilo.webp)|
|5×1|赴月尋回羅蘭理智|[PNG](../assets/portraits/roland/rl_moon_quest.png)|[WebP](../assets/portraits/thumbs/roland/rl_moon_quest.webp)|
|5×2|塞納波|[PNG](../assets/portraits/roland/rl_senapo.png)|[WebP](../assets/portraits/thumbs/roland/rl_senapo.webp)|
|5×3|七隻哈耳庇厄|[PNG](../assets/portraits/roland/rl_harpies.png)|[WebP](../assets/portraits/thumbs/roland/rl_harpies.webp)|
|5×4|聖約翰（詩中引路者）|[PNG](../assets/portraits/roland/rl_john.png)|[WebP](../assets/portraits/thumbs/roland/rl_john.webp)|
|5×5|以利亞之車（詩中）|[PNG](../assets/portraits/roland/rl_elijah_chariot.png)|[WebP](../assets/portraits/thumbs/roland/rl_elijah_chariot.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. roland: Carolingian Franks, Moors and Italian chivalric romances, medieval European and Iberian armor and courtiers. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 魯傑羅 (Ruggiero / Rogero, 布拉達曼特之戀人・後世主角); 瑪爾菲莎 (Marfisa / Marphisa, 女武士・魯傑羅的姊妹); 安潔莉卡 (Angelica, 東方公主・自主選擇戀人的人物); 梅多羅 (Medoro / Medore, 負傷青年・安潔莉卡的丈夫); 阿格拉曼特 (Agramante / Agramant, 義大利史詩的敵軍君主)
Row 2: 羅多蒙特 (Rodomonte / Rodomont, 驕傲武士・末歌決鬥者); 布蘭迪馬爾特 (Brandimarte / Brandimart, 羅蘭戰友・利帕杜薩悲劇人物); 拜亞爾 (Baiardo / Bayardo, 雷納爾多的戰馬・非鷹馬); 阿斯托爾福的魔法冒險 (Astolfo’s adventures, 後世羅曼史・從受困到救援者); 阿斯托爾福 (Astolfo / Astolpho, 英格蘭公爵・義大利羅曼史聖騎士)
Row 3: 阿爾琪娜 (Alcina, 施展美貌幻術與變形的女仙); 梅莉莎 (Melissa, 協助戀人與受困者的魔法導師); 洛吉斯蒂拉 (Logistilla, 理性女仙・魔法書與號角的贈與者); 桃金孃變形 (The speaking myrtle, 阿斯托爾福受困・第6至8歌); 破解魔法之書 (Logistilla’s book, 阿斯托爾福的工具・非歷史魔法書)
Row 4: 驚逃號角 (Astolfo’s enchanted horn, 洛吉斯蒂拉所贈・不同於奧利凡); 拉比卡諾 (Rabicano / Rabican / Rabicane, 阿斯托爾福的迅捷戰馬); 鷹馬 (Ippogrifo / Hippogryph, 有翼神獸・先魯傑羅後阿斯托爾福); 卡利戈蘭特 (Caligorante / Caligorant, 尼羅河畔巨人・陷阱反噬); 奧里洛 (Orrilo, 斷肢可復合者・命繫一根髮)
Row 5: 赴月尋回羅蘭理智 (The journey for Orlando’s wit, 第33至34、39歌・救援主線); 塞納波 (Senapo / Senapus, 努比亞君主・被怪鳥侵擾); 七隻哈耳庇厄 (The seven harpies, 人面怪鳥・奪食與污穢); 聖約翰（詩中引路者） (Saint John, 地上樂園與登月導師・文學角色); 以利亞之車（詩中） (Elijah’s chariot, 聖約翰與阿斯托爾福赴月的車乘)
```

</details>

## 第 31 組

原始圖組 `exec-f0c34c47-3522-41c4-b385-feb57e34fa53.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|月球上的失物之地|[PNG](../assets/portraits/roland/rl_moon.png)|[WebP](../assets/portraits/thumbs/roland/rl_moon.webp)|
|1×2|羅蘭的理智之瓶|[PNG](../assets/portraits/roland/rl_wit_vial.png)|[WebP](../assets/portraits/thumbs/roland/rl_wit_vial.webp)|
|1×3|安潔莉卡與梅多羅的刻字|[PNG](../assets/portraits/roland/rl_love_inscriptions.png)|[WebP](../assets/portraits/thumbs/roland/rl_love_inscriptions.webp)|
|1×4|羅蘭為情失智|[PNG](../assets/portraits/roland/rl_orlando_madness.png)|[WebP](../assets/portraits/thumbs/roland/rl_orlando_madness.webp)|
|1×5|羅蘭恢復理智|[PNG](../assets/portraits/roland/rl_orlando_recovery.png)|[WebP](../assets/portraits/thumbs/roland/rl_orlando_recovery.webp)|
|2×1|戀人重聚與婚禮終戰|[PNG](../assets/portraits/roland/rl_lovers_finale.png)|[WebP](../assets/portraits/thumbs/roland/rl_lovers_finale.webp)|
|2×2|阿特蘭特|[PNG](../assets/portraits/roland/rl_atlantes.png)|[WebP](../assets/portraits/thumbs/roland/rl_atlantes.webp)|
|2×3|眩光魔盾|[PNG](../assets/portraits/roland/rl_magic_shield.png)|[WebP](../assets/portraits/thumbs/roland/rl_magic_shield.webp)|
|2×4|破咒戒指|[PNG](../assets/portraits/roland/rl_magic_ring.png)|[WebP](../assets/portraits/thumbs/roland/rl_magic_ring.webp)|
|2×5|巴利薩爾達|[PNG](../assets/portraits/roland/rl_balisarda.png)|[WebP](../assets/portraits/thumbs/roland/rl_balisarda.webp)|
|3×1|弗龍蒂諾|[PNG](../assets/portraits/roland/rl_frontino.png)|[WebP](../assets/portraits/thumbs/roland/rl_frontino.webp)|
|3×2|里昂|[PNG](../assets/portraits/roland/rl_leone.png)|[WebP](../assets/portraits/thumbs/roland/rl_leone.webp)|
|3×3|查理曼主持的婚禮|[PNG](../assets/portraits/roland/rl_wedding.png)|[WebP](../assets/portraits/thumbs/roland/rl_wedding.webp)|
|3×4|婚宴後的最後決鬥|[PNG](../assets/portraits/roland/rl_final_duel.png)|[WebP](../assets/portraits/thumbs/roland/rl_final_duel.webp)|
|3×5|《艾蒙四子之歌》|[PNG](../assets/portraits/roland/rl_aymon_cycle.png)|[WebP](../assets/portraits/thumbs/roland/rl_aymon_cycle.webp)|
|4×1|艾蒙|[PNG](../assets/portraits/roland/rl_aymon.png)|[WebP](../assets/portraits/thumbs/roland/rl_aymon.webp)|
|4×2|阿拉爾|[PNG](../assets/portraits/roland/rl_alard.png)|[WebP](../assets/portraits/thumbs/roland/rl_alard.webp)|
|4×3|吉夏爾|[PNG](../assets/portraits/roland/rl_guichard.png)|[WebP](../assets/portraits/thumbs/roland/rl_guichard.webp)|
|4×4|理查（艾蒙之子）|[PNG](../assets/portraits/roland/rl_richard_aymon.png)|[WebP](../assets/portraits/thumbs/roland/rl_richard_aymon.webp)|
|4×5|毛吉斯|[PNG](../assets/portraits/roland/rl_maugis.png)|[WebP](../assets/portraits/thumbs/roland/rl_maugis.webp)|
|5×1|博夫・戴格勒蒙|[PNG](../assets/portraits/roland/rl_beuves.png)|[WebP](../assets/portraits/thumbs/roland/rl_beuves.webp)|
|5×2|貝爾托萊|[PNG](../assets/portraits/roland/rl_bertolais.png)|[WebP](../assets/portraits/thumbs/roland/rl_bertolais.webp)|
|5×3|伊斯王|[PNG](../assets/portraits/roland/rl_king_ys.png)|[WebP](../assets/portraits/thumbs/roland/rl_king_ys.webp)|
|5×4|克拉麗絲|[PNG](../assets/portraits/roland/rl_clarice.png)|[WebP](../assets/portraits/thumbs/roland/rl_clarice.webp)|
|5×5|蒙特索爾城|[PNG](../assets/portraits/roland/rl_montessor.png)|[WebP](../assets/portraits/thumbs/roland/rl_montessor.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. roland: Carolingian Franks, Moors and Italian chivalric romances, medieval European and Iberian armor and courtiers. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 月球上的失物之地 (The lunar realm, 失落名聲、希望與理智的諷喻); 羅蘭的理智之瓶 (Orlando’s wit in a vessel, 有姓名標示的容器・非奧利凡); 安潔莉卡與梅多羅的刻字 (The lovers’ inscriptions, 第19、23歌・幸福與痛苦的同一證據); 羅蘭為情失智 (Orlando’s madness, 第23歌・失戀、否認與暴烈失序); 羅蘭恢復理智 (Orlando’s recovery, 第39歌・同袍共同制伏與救援)
Row 2: 戀人重聚與婚禮終戰 (Ruggiero and Bradamante, 義大利後世主線・不是牛津本續章); 阿特蘭特 (Atlante / Atlantes / Atlanta, 魯傑羅的魔法保護者); 眩光魔盾 (Atlantes’ enchanted shield, 令人失去知覺的光・魔法裝備); 破咒戒指 (The magic ring, 識破幻術・解救主線的關鍵); 巴利薩爾達 (Balisarda, 魯傑羅的破魔名劍)
Row 3: 弗龍蒂諾 (Frontino, 魯傑羅的戰馬・末歌重聚坐騎); 里昂 (Leone / Leo / Leon, 希臘皇帝之子・成全情敵的武士); 查理曼主持的婚禮 (The royal wedding, 布拉達曼特與魯傑羅・末歌); 婚宴後的最後決鬥 (Ruggiero against Rodomonte, 第46歌・誓言、叛離指控與死亡); 《艾蒙四子之歌》 (Les Quatre Fils Aymon / Renaut de Montauba, 法國武功歌・版本摘要導覽)
Row 4: 艾蒙 (Aymon / Aymes de Dordonne, 四兄弟之父・親情與封建義務); 阿拉爾 (Alard / Aalard, 艾蒙之子・雷諾的兄弟); 吉夏爾 (Guichard, 艾蒙之子・四兄弟之一); 理查（艾蒙之子） (Richard / Richardet, 四兄弟之一・不同於諾曼第理查); 毛吉斯 (Maugis / Malagigi, 四兄弟的表親・魔法救援者)
Row 5: 博夫・戴格勒蒙 (Beuves d’Aigremont, 艾蒙的兄弟・四子的叔父); 貝爾托萊 (Bertolais, 皇帝之侄・棋局爭端的死者); 伊斯王 (Ys / Yon, 加斯科涅君主・庇護與背叛); 克拉麗絲 (Clarice / Clarisce / Aélis, 雷諾之妻・本摘要有異名); 蒙特索爾城 (Montessor, 亞爾丁森林避難堡壘)
```

</details>

## 第 32 組

原始圖組 `exec-455abf5e-aaa7-481e-9f42-189cf4d96773.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|蒙托邦城|[PNG](../assets/portraits/roland/rl_montauban.png)|[WebP](../assets/portraits/thumbs/roland/rl_montauban.webp)|
|1×2|拜亞爾沉河脫險|[PNG](../assets/portraits/roland/rl_bayard_escape.png)|[WebP](../assets/portraits/thumbs/roland/rl_bayard_escape.webp)|
|1×3|雷諾的朝聖與懺悔|[PNG](../assets/portraits/roland/rl_renaud_penance.png)|[WebP](../assets/portraits/thumbs/roland/rl_renaud_penance.webp)|
|1×4|弗羅貝爾日|[PNG](../assets/portraits/roland/rl_froberge.png)|[WebP](../assets/portraits/thumbs/roland/rl_froberge.webp)|
|1×5|艾蒙內|[PNG](../assets/portraits/roland/rl_aymonnet.png)|[WebP](../assets/portraits/thumbs/roland/rl_aymonnet.webp)|
|2×1|伊翁內|[PNG](../assets/portraits/roland/rl_yonnet.png)|[WebP](../assets/portraits/thumbs/roland/rl_yonnet.webp)|
|2×2|祖爾萬|[PNG](../assets/portraits/persia/zurvan.png)|[WebP](../assets/portraits/thumbs/persia/zurvan.webp)|
|2×3|阿胡拉·馬茲達|[PNG](../assets/portraits/persia/ahura_mazda.png)|[WebP](../assets/portraits/thumbs/persia/ahura_mazda.webp)|
|2×4|安格拉·曼紐（阿里曼）|[PNG](../assets/portraits/persia/angra_mainyu.png)|[WebP](../assets/portraits/thumbs/persia/angra_mainyu.webp)|
|2×5|斯彭塔·曼紐|[PNG](../assets/portraits/persia/spenta_mainyu.png)|[WebP](../assets/portraits/thumbs/persia/spenta_mainyu.webp)|
|3×1|沃胡·瑪納|[PNG](../assets/portraits/persia/vohu_manah.png)|[WebP](../assets/portraits/thumbs/persia/vohu_manah.webp)|
|3×2|阿沙·瓦希什塔|[PNG](../assets/portraits/persia/asha_vahishta.png)|[WebP](../assets/portraits/thumbs/persia/asha_vahishta.webp)|
|3×3|赫沙特拉·瓦伊里亞|[PNG](../assets/portraits/persia/khshathra_vairya.png)|[WebP](../assets/portraits/thumbs/persia/khshathra_vairya.webp)|
|3×4|斯彭塔·阿爾邁蒂|[PNG](../assets/portraits/persia/spenta_armaiti.png)|[WebP](../assets/portraits/thumbs/persia/spenta_armaiti.webp)|
|3×5|豪爾瓦塔特|[PNG](../assets/portraits/persia/haurvatat.png)|[WebP](../assets/portraits/thumbs/persia/haurvatat.webp)|
|4×1|阿梅雷塔特|[PNG](../assets/portraits/persia/ameretat.png)|[WebP](../assets/portraits/thumbs/persia/ameretat.webp)|
|4×2|密特拉|[PNG](../assets/portraits/persia/mithra.png)|[WebP](../assets/portraits/thumbs/persia/mithra.webp)|
|4×3|阿娜希塔|[PNG](../assets/portraits/persia/anahita.png)|[WebP](../assets/portraits/thumbs/persia/anahita.webp)|
|4×4|斯羅沙|[PNG](../assets/portraits/persia/sraosha.png)|[WebP](../assets/portraits/thumbs/persia/sraosha.webp)|
|4×5|拉什努|[PNG](../assets/portraits/persia/rashnu.png)|[WebP](../assets/portraits/thumbs/persia/rashnu.webp)|
|5×1|瓦尤|[PNG](../assets/portraits/persia/vayu.png)|[WebP](../assets/portraits/thumbs/persia/vayu.webp)|
|5×2|阿塔爾|[PNG](../assets/portraits/persia/atar.png)|[WebP](../assets/portraits/thumbs/persia/atar.webp)|
|5×3|提什特里亞|[PNG](../assets/portraits/persia/tishtrya.png)|[WebP](../assets/portraits/thumbs/persia/tishtrya.webp)|
|5×4|韋雷斯拉格納|[PNG](../assets/portraits/persia/verethragna.png)|[WebP](../assets/portraits/thumbs/persia/verethragna.webp)|
|5×5|奇斯塔（達埃娜）|[PNG](../assets/portraits/persia/chista.png)|[WebP](../assets/portraits/thumbs/persia/chista.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. roland: Carolingian Franks, Moors and Italian chivalric romances, medieval European and Iberian armor and courtiers. persia: ancient Persian epic and mythology, Persian miniature palettes, gold arabesques, Zoroastrian fire and radiance, Iranian faces. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 蒙托邦城 (Montauban, 加斯科涅據點・圍城與逃離); 拜亞爾沉河脫險 (Bayard escapes the Meuse, 和解代價・皇帝與同儕的分歧); 雷諾的朝聖與懺悔 (Renaud’s pilgrimage and penance, 從戰士到勞工・聖傳式結尾); 弗羅貝爾日 (Froberge, 雷諾的名劍・法國旁系); 艾蒙內 (Aymonnet / Aymonet, 雷諾之子・晚段世代延伸)
Row 2: 伊翁內 (Yonnet / Yon, 雷諾之子・蒙托邦繼承分枝); 祖爾萬 (𐬰𐬭𐬎𐬎𐬀𐬥（Zurvan）, 無限時間之神); 阿胡拉·馬茲達 (𐬀𐬵𐬎𐬭𐬀𐬬𐬀𐬀𐬬𐬀𐬵𐬌𐬌𐬀（Ahura Mazdā）, 智慧之主・至善造物主); 安格拉·曼紐（阿里曼） (𐬀𐬢𐬭𐬀𐬨𐬀𐬌𐬥𐬌𐬌𐬎（Aŋra Mainyu）, 破壞之靈・萬惡之源); 斯彭塔·曼紐 (𐬯𐬞𐬆𐬧𐬙𐬀⸱𐬨𐬀𐬌𐬥𐬌𐬌𐬎（Spənta Mainyu）, 善靈・馬茲達的能動化身)
Row 3: 沃胡·瑪納 (𐬬𐬊𐬵𐬎⸱𐬨𐬀𐬥𐬀𐬵（Vohu Manah）, 善念之神); 阿沙·瓦希什塔 (𐬀𐬴𐬀⸱𐬬𐬀𐬵𐬌𐬱𐬙𐬀（Aša Vahišta）, 至善真理與宇宙秩序); 赫沙特拉·瓦伊里亞 (𐬑𐬱𐬀𐬚𐬭𐬀⸱𐬬𐬀𐬌𐬭𐬌𐬌𐬀（Xšaθra Vairya）, 理想國度與金屬之神); 斯彭塔·阿爾邁蒂 (𐬯𐬞𐬆𐬧𐬙𐬀⸱𐬁𐬭𐬨𐬀𐬌𐬙𐬌（Spənta Ārmaiti, 大地與虔誠女神); 豪爾瓦塔特 (𐬵𐬀𐬎𐬭𐬎𐬎𐬀𐬙𐬁𐬙（Haurvatāt）, 完整與水之女神)
Row 4: 阿梅雷塔特 (𐬀𐬨𐬆𐬭𐬆𐬙𐬁𐬙（Amərətāt）, 不朽與植物女神); 密特拉 (𐬨𐬌𐬚𐬭𐬀（Miθra）, 契約、光明與誓約之神); 阿娜希塔 (𐬀𐬭𐬆𐬛𐬎𐬎𐬍⸱𐬯𐬏𐬭𐬁⸱𐬀𐬥𐬁𐬵𐬌𐬙𐬁（Ard, 純潔之水與豐饒女神); 斯羅沙 (𐬯𐬭𐬀𐬊𐬱𐬀（Sraoša）, 服從、祈禱與秩序守護神); 拉什努 (𐬭𐬀𐬴𐬥𐬎（Rašnu）, 公正審判之神)
Row 5: 瓦尤 (𐬬𐬀𐬌𐬎（Vayu）, 風之神・生死之間的力量); 阿塔爾 (𐬁𐬙𐬀𐬭（Ātar）, 聖火之神); 提什特里亞 (𐬙𐬌𐬱𐬙𐬭𐬌𐬌𐬀（Tištrya）, 天狼星・降雨之神); 韋雷斯拉格納 (𐬬𐬆𐬭𐬆𐬚𐬭𐬀𐬖𐬥𐬀（Vərəθraγna）, 勝利之神); 奇斯塔（達埃娜） (𐬜𐬌𐬱𐬙𐬍 ／ 𐬛𐬀𐬉𐬥𐬁（Daēnā）, 宗教良知與靈魂之鏡女神)
```

</details>


## 第 33 組

原始圖組 `exec-6f7d6a11-445c-4452-89b7-7a48c1bd4e2a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|阿什|[PNG](../assets/portraits/persia/ashi.png)|[WebP](../assets/portraits/thumbs/persia/ashi.webp)|
|1×2|扎姆|[PNG](../assets/portraits/persia/zam.png)|[WebP](../assets/portraits/thumbs/persia/zam.webp)|
|1×3|拉皮特維那|[PNG](../assets/portraits/persia/rapithwina.png)|[WebP](../assets/portraits/thumbs/persia/rapithwina.webp)|
|1×4|埃什瑪（阿斯莫德）|[PNG](../assets/portraits/persia/aeshma.png)|[WebP](../assets/portraits/thumbs/persia/aeshma.webp)|
|1×5|阿卡·瑪納|[PNG](../assets/portraits/persia/aka_manah.png)|[WebP](../assets/portraits/thumbs/persia/aka_manah.webp)|
|2×1|因德拉（謊言魔）|[PNG](../assets/portraits/persia/indra_daeva.png)|[WebP](../assets/portraits/thumbs/persia/indra_daeva.webp)|
|2×2|紹爾瓦|[PNG](../assets/portraits/persia/saurva.png)|[WebP](../assets/portraits/thumbs/persia/saurva.webp)|
|2×3|瑙恩海希亞|[PNG](../assets/portraits/persia/naonhaithya.png)|[WebP](../assets/portraits/thumbs/persia/naonhaithya.webp)|
|2×4|阿茲|[PNG](../assets/portraits/persia/az_daeva.png)|[WebP](../assets/portraits/thumbs/persia/az_daeva.webp)|
|2×5|阿帕奧沙|[PNG](../assets/portraits/persia/apaosha.png)|[WebP](../assets/portraits/thumbs/persia/apaosha.webp)|
|3×1|傑赫|[PNG](../assets/portraits/persia/jeh.png)|[WebP](../assets/portraits/thumbs/persia/jeh.webp)|
|3×2|阿茲赫達哈卡|[PNG](../assets/portraits/persia/azhi_dahaka_myth.png)|[WebP](../assets/portraits/thumbs/persia/azhi_dahaka_myth.webp)|
|3×3|蓋約瑪特|[PNG](../assets/portraits/persia/gayomard.png)|[WebP](../assets/portraits/thumbs/persia/gayomard.webp)|
|3×4|原初公牛（戈沙烏爾萬）|[PNG](../assets/portraits/persia/primordial_ox.png)|[WebP](../assets/portraits/thumbs/persia/primordial_ox.webp)|
|3×5|瑪希亞與瑪希亞娜|[PNG](../assets/portraits/persia/mashya_mashyana.png)|[WebP](../assets/portraits/thumbs/persia/mashya_mashyana.webp)|
|4×1|欽瓦特橋|[PNG](../assets/portraits/persia/chinvat_bridge.png)|[WebP](../assets/portraits/thumbs/persia/chinvat_bridge.webp)|
|4×2|凱尤瑪爾斯|[PNG](../assets/portraits/persia/keyumars.png)|[WebP](../assets/portraits/thumbs/persia/keyumars.webp)|
|4×3|胡尚|[PNG](../assets/portraits/persia/hushang.png)|[WebP](../assets/portraits/thumbs/persia/hushang.webp)|
|4×4|塔赫穆拉斯|[PNG](../assets/portraits/persia/tahmuras.png)|[WebP](../assets/portraits/thumbs/persia/tahmuras.webp)|
|4×5|賈姆希德|[PNG](../assets/portraits/persia/jamshid.png)|[WebP](../assets/portraits/thumbs/persia/jamshid.webp)|
|5×1|賈姆希德的寶盞（占世杯）|[PNG](../assets/portraits/persia/jam_e_jam.png)|[WebP](../assets/portraits/thumbs/persia/jam_e_jam.webp)|
|5×2|佐哈克|[PNG](../assets/portraits/persia/zahhak.png)|[WebP](../assets/portraits/thumbs/persia/zahhak.webp)|
|5×3|卡維|[PNG](../assets/portraits/persia/kaveh.png)|[WebP](../assets/portraits/thumbs/persia/kaveh.webp)|
|5×4|費里頓|[PNG](../assets/portraits/persia/fereydun.png)|[WebP](../assets/portraits/thumbs/persia/fereydun.webp)|
|5×5|薩勒姆|[PNG](../assets/portraits/persia/salm.png)|[WebP](../assets/portraits/thumbs/persia/salm.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. persia: ancient Persian epic and mythology, Persian miniature palettes, gold arabesques, Zoroastrian fire and radiance, Iranian faces. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 阿什 (𐬀𐬴𐬌（Aši）, 福運與獎賞女神); 扎姆 (𐬰𐬁𐬨（Zam）, 大地女神); 拉皮特維那 (𐬭𐬀𐬞𐬌𐬚𐬬𐬌𐬥𐬀（Rapithwina）, 正午與夏季之神); 埃什瑪（阿斯莫德） (𐬀𐬉𐬢𐬨𐬀（Aēšma）, 狂怒之魔); 阿卡·瑪納 (𐬀𐬐𐬆𐬨⸱𐬨𐬀𐬥𐬀𐬵（Aka Manah）, 惡念之魔)
Row 2: 因德拉（謊言魔） (𐬌𐬥𐬛𐬭𐬀（Indra）, 抗拒真理之魔); 紹爾瓦 (𐬱𐬀𐬎𐬭𐬎𐬎𐬀（Saurva）, 無序與壓迫之魔); 瑙恩海希亞 (𐬥𐬀𐬊𐬧𐬵𐬀𐬌𐬚𐬌𐬌𐬀（Nåŋhaiθya）, 不滿與異端之魔); 阿茲 (𐬁𐬰（Āz）, 貪婪之魔); 阿帕奧沙 (𐬀𐬞𐬀𐬴𐬀（Apaoša）, 旱魃惡魔)
Row 3: 傑赫 (𐬘𐬀𐬵𐬀𐬍（Jahī）, 污穢的原魔); 阿茲赫達哈卡 (𐬀𐬲𐬌⸱𐬛𐬀𐬵𐬁𐬐𐬀（Aži Dahāka）, 三頭巨龍・暴君原型); 蓋約瑪特 (𐬔𐬀𐬌𐬌𐬀⸱𐬨𐬀𐬭𐬆𐬙𐬀𐬥（Gayō.marətan）, 原初之人); 原初公牛（戈沙烏爾萬） (𐬔𐬀𐬎𐬎𐬀⸱𐬀𐬉𐬎𐬛𐬁𐬙（Gav Aēwōdāta）, 單獨受造的原初之牛); 瑪希亞與瑪希亞娜 (𐬨𐬀𐬴𐬌𐬌𐬁 ／ 𐬨𐬀𐬴𐬌𐬌𐬁𐬥𐬀（Mašya ／ Ma, 人類的始祖)
Row 4: 欽瓦特橋 (𐬗𐬌𐬥𐬬𐬀𐬙（Cinvatō Pərətu）, 分辨者之橋・生死審判所); 凱尤瑪爾斯 (𐬐𐬍𐬎𐬎𐬀（Kayūmarθ）, 《王書》開篇的第一位國王); 胡尚 (𐬵𐬎𐬎𐬊𐬱𐬀𐬥𐬄（Hōšang）, 發現火與鍛鐵的君王); 塔赫穆拉斯 (𐬙𐬀𐬵𐬨𐬎𐬎𐬭𐬀𐬯（Taxma Urupi）, 制服惡魔的「縛魔王」); 賈姆希德 (Yima Xšaēta（賈姆希德）, 黃金時代的光輝之王)
Row 5: 賈姆希德的寶盞（占世杯） (𐬘𐬁𐬨⸱𐬔𐬌𐬙𐬍⸱𐬥𐬨𐬁（Jām-e Jam）, 映照世界的魔法酒杯); 佐哈克 (𐬀𐬲𐬌⸱𐬛𐬀𐬵𐬁𐬐𐬀（Zahhāk）, 肩生雙蛇的暴君); 卡維 (𐬐𐬁𐬬𐬀（Kāve）, 揭竿起義的鐵匠); 費里頓 (𐬚𐬭𐬀𐬉𐬙𐬀𐬊𐬥𐬀（Θraētaona）, 擊敗巨龍暴君的英雄王); 薩勒姆 (𐬯𐬀𐬭𐬨（Salm）, 費里頓的長子)
```

</details>

## 第 34 組

原始圖組 `exec-786dcaaf-8b52-4db4-8f3b-becad00b3247.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|圖爾|[PNG](../assets/portraits/persia/tur.png)|[WebP](../assets/portraits/thumbs/persia/tur.webp)|
|1×2|伊拉治|[PNG](../assets/portraits/persia/iraj.png)|[WebP](../assets/portraits/thumbs/persia/iraj.webp)|
|1×3|馬努切赫爾|[PNG](../assets/portraits/persia/manuchehr.png)|[WebP](../assets/portraits/thumbs/persia/manuchehr.webp)|
|1×4|西摩爾格（神鳥）|[PNG](../assets/portraits/persia/simurgh.png)|[WebP](../assets/portraits/thumbs/persia/simurgh.webp)|
|1×5|薩姆|[PNG](../assets/portraits/persia/sam.png)|[WebP](../assets/portraits/thumbs/persia/sam.webp)|
|2×1|扎爾|[PNG](../assets/portraits/persia/zal.png)|[WebP](../assets/portraits/thumbs/persia/zal.webp)|
|2×2|魯達貝|[PNG](../assets/portraits/persia/rudabeh.png)|[WebP](../assets/portraits/thumbs/persia/rudabeh.webp)|
|2×3|羅斯坦|[PNG](../assets/portraits/persia/rostam.png)|[WebP](../assets/portraits/thumbs/persia/rostam.webp)|
|2×4|拉赫什|[PNG](../assets/portraits/persia/rakhsh.png)|[WebP](../assets/portraits/thumbs/persia/rakhsh.webp)|
|2×5|塔赫米娜|[PNG](../assets/portraits/persia/tahmineh.png)|[WebP](../assets/portraits/thumbs/persia/tahmineh.webp)|
|3×1|索赫拉布|[PNG](../assets/portraits/persia/sohrab.png)|[WebP](../assets/portraits/thumbs/persia/sohrab.webp)|
|3×2|法拉馬爾茲|[PNG](../assets/portraits/persia/faramarz.png)|[WebP](../assets/portraits/thumbs/persia/faramarz.webp)|
|3×3|白魔（迪弗·賽皮德）|[PNG](../assets/portraits/persia/div_sepid.png)|[WebP](../assets/portraits/thumbs/persia/div_sepid.webp)|
|3×4|凱卡烏斯|[PNG](../assets/portraits/persia/kay_kavus.png)|[WebP](../assets/portraits/thumbs/persia/kay_kavus.webp)|
|3×5|西亞武什|[PNG](../assets/portraits/persia/siyavash.png)|[WebP](../assets/portraits/thumbs/persia/siyavash.webp)|
|4×1|阿弗拉西亞卜|[PNG](../assets/portraits/persia/afrasiyab.png)|[WebP](../assets/portraits/thumbs/persia/afrasiyab.webp)|
|4×2|凱霍斯羅|[PNG](../assets/portraits/persia/kay_khosrow.png)|[WebP](../assets/portraits/thumbs/persia/kay_khosrow.webp)|
|4×3|比讓|[PNG](../assets/portraits/persia/bijan.png)|[WebP](../assets/portraits/thumbs/persia/bijan.webp)|
|4×4|馬妮傑|[PNG](../assets/portraits/persia/manijeh.png)|[WebP](../assets/portraits/thumbs/persia/manijeh.webp)|
|4×5|埃斯凡迪亞爾|[PNG](../assets/portraits/persia/esfandiyar.png)|[WebP](../assets/portraits/thumbs/persia/esfandiyar.webp)|
|5×1|戈爾達芙麗德|[PNG](../assets/portraits/persia/gordafarid.png)|[WebP](../assets/portraits/thumbs/persia/gordafarid.webp)|
|5×2|王書（列王紀）|[PNG](../assets/portraits/persia/shahnameh.png)|[WebP](../assets/portraits/thumbs/persia/shahnameh.webp)|
|5×3|阿維斯陀|[PNG](../assets/portraits/persia/avesta.png)|[WebP](../assets/portraits/thumbs/persia/avesta.webp)|
|5×4|伽薩讚歌|[PNG](../assets/portraits/persia/gathas.png)|[WebP](../assets/portraits/thumbs/persia/gathas.webp)|
|5×5|七功績（哈夫特·汗）|[PNG](../assets/portraits/persia/haft_khan.png)|[WebP](../assets/portraits/thumbs/persia/haft_khan.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. persia: ancient Persian epic and mythology, Persian miniature palettes, gold arabesques, Zoroastrian fire and radiance, Iranian faces. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 圖爾 (𐬙𐬏𐬭（Tūr）, 費里頓的次子・圖蘭的祖先); 伊拉治 (𐬀𐬍𐬭𐬀𐬘（Ēraj）, 伊朗的傳說始祖); 馬努切赫爾 (𐬨𐬀𐬥𐬎𐬴⸱𐬗𐬌𐬚𐬭𐬀（Manuščiθra）, 為父復仇的伊拉治之孫); 西摩爾格（神鳥） (𐬯𐬀𐬉𐬥𐬀⸱𐬨𐬆𐬭𐬆𐬖𐬊（Saēna Mərəγō）, 撫養扎爾的智慧神鳥); 薩姆 (𐬯𐬁𐬨（Sām）, 扎爾之父・薩姆王朝英雄)
Row 2: 扎爾 (𐬰𐬁𐬍（Zāl）, 白髮英雄・羅斯坦之父); 魯達貝 (𐬭𐬎𐬛𐬁𐬀𐬥𐬎𐬴（Rūdābe）, 扎爾之妻・羅斯坦之母); 羅斯坦 (𐬭𐬎𐬎𐬯𐬙𐬀𐬈𐬨（Rustahm）, 波斯第一勇士); 拉赫什 (𐬭𐬀𐬑𐬴（Raxš）, 羅斯坦的神駒); 塔赫米娜 (𐬙𐬀𐬵𐬨𐬍𐬥𐬀（Tahmīna）, 索赫拉布之母)
Row 3: 索赫拉布 (𐬯𐬎𐬵𐬭𐬁𐬈（Suhrāb）, 羅斯坦未曾相認的兒子); 法拉馬爾茲 (𐬟𐬭𐬁𐬨𐬀𐬭𐬰（Farāmarz）, 羅斯坦之子・王國的復仇者); 白魔（迪弗·賽皮德） (𐬛𐬀𐬉𐬎𐬎𐬀⸱𐬯𐬏𐬐𐬀𐬥𐬀（Dēw ī Spēd）, 七功績中最強的巨魔); 凱卡烏斯 (𐬐𐬀𐬬𐬀⸱𐬎𐬎𐬎𐬀𐬎𐬎𐬀（Kavi Usan）, 屢屢闖禍卻蒙庇佑的君王); 西亞武什 (𐬯𐬎𐬎𐬁𐬀𐬬𐬀𐬭𐬴𐬀𐬥（Syāvarshān）, 含冤慘死的悲劇王子)
Row 4: 阿弗拉西亞卜 (𐬟𐬭𐬀𐬧𐬭𐬀𐬯𐬌𐬌𐬁𐬧（Frangrasyan）, 圖蘭的宿敵之王); 凱霍斯羅 (𐬐𐬀𐬬𐬍⸱𐬵𐬎𐬯𐬭𐬀𐬬𐬀𐬵（Kavi Haosravah）, 為父復仇的聖王); 比讓 (𐬀𐬥𐬀（Bijan）, 被囚枯井的青年勇士); 馬妮傑 (𐬨𐬀𐬥𐬍𐬘𐬀（Manijeh）, 忠貞的圖蘭公主); 埃斯凡迪亞爾 (𐬀𐬎𐬎𐬮𐬀𐬧𐬛𐬁𐬙𐬀（Spəntōdāta）, 刀槍不入卻雙眼致命的王子)
Row 5: 戈爾達芙麗德 (𐬔𐬀𐬭𐬛𐬁𐬟𐬭𐬍𐬛（Gordāfarīd）, 女扮男裝的巾幗英雄); 王書（列王紀） (𐬱𐬁𐬵𐬥𐬁𐬨𐬀（Šāhnāme）, 波斯民族的史詩巨著); 阿維斯陀 (Avesta（阿維斯陀）, 瑣羅亞斯德教的聖典總集); 伽薩讚歌 (𐬔𐬁𐬚𐬁（Gāθā）, 瑣羅亞斯德親筆的讚美詩); 七功績（哈夫特·汗） (𐬵𐬀𐬟𐬙⸱𐬑𐬁𐬥（Haft Xān）, 羅斯坦降魔救主的七道試煉)
```

</details>

## 第 35 組

原始圖組 `exec-aab0948a-883f-4c2a-a91d-b7476614a866.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|王權光輝（法爾）|[PNG](../assets/portraits/persia/farr.png)|[WebP](../assets/portraits/thumbs/persia/farr.webp)|
|1×2|達馬萬德山|[PNG](../assets/portraits/persia/mount_damavand.png)|[WebP](../assets/portraits/thumbs/persia/mount_damavand.webp)|
|1×3|魯斯塔姆與列王紀|[PNG](../assets/portraits/rostam/rostam_root.png)|[WebP](../assets/portraits/thumbs/rostam/rostam_root.webp)|
|1×4|錫斯坦英雄家族|[PNG](../assets/portraits/rostam/rs_family.png)|[WebP](../assets/portraits/thumbs/rostam/rs_family.webp)|
|1×5|薩姆|[PNG](../assets/portraits/rostam/rs_sam.png)|[WebP](../assets/portraits/thumbs/rostam/rs_sam.webp)|
|2×1|札爾|[PNG](../assets/portraits/rostam/rs_zal.png)|[WebP](../assets/portraits/thumbs/rostam/rs_zal.webp)|
|2×2|西穆爾格|[PNG](../assets/portraits/rostam/rs_simurgh.png)|[WebP](../assets/portraits/thumbs/rostam/rs_simurgh.webp)|
|2×3|魯達貝|[PNG](../assets/portraits/rostam/rs_rudabeh.png)|[WebP](../assets/portraits/thumbs/rostam/rs_rudabeh.webp)|
|2×4|米赫拉布|[PNG](../assets/portraits/rostam/rs_mihrab.png)|[WebP](../assets/portraits/thumbs/rostam/rs_mihrab.webp)|
|2×5|辛多赫特|[PNG](../assets/portraits/rostam/rs_sindokht.png)|[WebP](../assets/portraits/thumbs/rostam/rs_sindokht.webp)|
|3×1|西穆爾格的羽毛|[PNG](../assets/portraits/rostam/rs_feather.png)|[WebP](../assets/portraits/thumbs/rostam/rs_feather.webp)|
|3×2|英雄的成長|[PNG](../assets/portraits/rostam/rs_youth.png)|[WebP](../assets/portraits/thumbs/rostam/rs_youth.webp)|
|3×3|魯斯塔姆|[PNG](../assets/portraits/rostam/rs_rostam.png)|[WebP](../assets/portraits/thumbs/rostam/rs_rostam.webp)|
|3×4|拉赫什|[PNG](../assets/portraits/rostam/rs_rakhsh.png)|[WebP](../assets/portraits/thumbs/rostam/rs_rakhsh.webp)|
|3×5|制服白象|[PNG](../assets/portraits/rostam/rs_elephant.png)|[WebP](../assets/portraits/thumbs/rostam/rs_elephant.webp)|
|4×1|山城征討|[PNG](../assets/portraits/rostam/rs_fortress.png)|[WebP](../assets/portraits/thumbs/rostam/rs_fortress.webp)|
|4×2|凱・科巴德|[PNG](../assets/portraits/rostam/rs_kobad.png)|[WebP](../assets/portraits/thumbs/rostam/rs_kobad.webp)|
|4×3|凱・卡烏斯|[PNG](../assets/portraits/rostam/rs_kavus.png)|[WebP](../assets/portraits/thumbs/rostam/rs_kavus.webp)|
|4×4|錫斯坦與扎布里斯坦|[PNG](../assets/portraits/rostam/rs_seistan.png)|[WebP](../assets/portraits/thumbs/rostam/rs_seistan.webp)|
|4×5|魯斯塔姆的七關|[PNG](../assets/portraits/rostam/rs_trials.png)|[WebP](../assets/portraits/thumbs/rostam/rs_trials.webp)|
|5×1|第一關：獅子|[PNG](../assets/portraits/rostam/rs_lion.png)|[WebP](../assets/portraits/thumbs/rostam/rs_lion.webp)|
|5×2|第二關：荒漠|[PNG](../assets/portraits/rostam/rs_desert.png)|[WebP](../assets/portraits/thumbs/rostam/rs_desert.webp)|
|5×3|第三關：巨龍|[PNG](../assets/portraits/rostam/rs_dragon.png)|[WebP](../assets/portraits/thumbs/rostam/rs_dragon.webp)|
|5×4|第四關：女巫|[PNG](../assets/portraits/rostam/rs_witch.png)|[WebP](../assets/portraits/thumbs/rostam/rs_witch.webp)|
|5×5|第五關：烏拉德|[PNG](../assets/portraits/rostam/rs_ulad.png)|[WebP](../assets/portraits/thumbs/rostam/rs_ulad.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. persia: ancient Persian epic and mythology, Persian miniature palettes, gold arabesques, Zoroastrian fire and radiance, Iranian faces. rostam: Persian Shahnameh, Persian miniature palettes, gold arabesques, tiger tunic, Iranian faces. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 王權光輝（法爾） (𐬓𐬀𐬭𐬥𐬀𐬵（Xᵛarənah）, 君權神授的神聖光環); 達馬萬德山 (𐬛𐬎𐬎𐬦𐬎𐬎𐬁𐬥𐬙（Duvunāvant）, 囚禁佐哈克的聖山地牢); 魯斯塔姆與列王紀 (Heroic epic, 文學傳承・版本分層); 錫斯坦英雄家族 (House of Sām, 史詩家世・不等於王朝年表); 薩姆 (Sām / Saum, 札爾之父・魯斯塔姆祖父)
Row 2: 札爾 (Zāl / Zal, 神鳥養子・英雄之父); 西穆爾格 (Sīmorḡ / Simurgh, 養育、助產與療傷的神鳥); 魯達貝 (Rūdāba / Rudabeh, 喀布爾公主・魯斯塔姆之母); 米赫拉布 (Mehrāb / Mihrab, 魯達貝之父・喀布爾君主); 辛多赫特 (Sīndoḵt / Sindokht, 魯達貝之母・婚姻調停者)
Row 3: 西穆爾格的羽毛 (Feather of the Simurgh, 危難求援信物・不是戰利品); 英雄的成長 (Youth of Rustem, 幼年神力到擁立君王); 魯斯塔姆 (Rostam / Rustem, 札爾與魯達貝之子・波斯英雄); 拉赫什 (Raḵš / Rakush, 英雄坐騎・能自行示警作戰); 制服白象 (The white elephant, 幼年事蹟・保護受威脅者)
Row 4: 山城征討 (Mountain fortress, 幼年冒險・以喬裝進入敵堡); 凱・科巴德 (Kay Qobād / Kai Kobad, 魯斯塔姆迎來的君王); 凱・卡烏斯 (Kay Kāvus / Kai Kaous, 冒進失敗・屢需英雄救援的王); 錫斯坦與扎布里斯坦 (Seistan / Zābolestān, 家族領地・往返王廷的根據地); 魯斯塔姆的七關 (Haft Ḵᵛān of Rostam, 營救失明君王・七段試煉)
Row 5: 第一關：獅子 (The lion, 坐騎在主人睡眠時作戰); 第二關：荒漠 (Thirst in the desert, 飢渴、引路動物與水源); 第三關：巨龍 (The dragon, 拉赫什示警・人馬共同迎敵); 第四關：女巫 (The sorceress, 宴席幻象與真面目); 第五關：烏拉德 (Olād / Ulād, 被擒後引路的地方人物)
```

</details>

## 第 36 組

原始圖組 `exec-609020e1-6f08-4db4-a9fe-f8ff7bdf5577.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|第六關：阿爾贊格魔|[PNG](../assets/portraits/rostam/rs_arzhang.png)|[WebP](../assets/portraits/thumbs/rostam/rs_arzhang.webp)|
|1×2|第七關：白魔|[PNG](../assets/portraits/rostam/rs_white_div.png)|[WebP](../assets/portraits/thumbs/rostam/rs_white_div.webp)|
|1×3|父子悲劇|[PNG](../assets/portraits/rostam/rs_sohrab_story.png)|[WebP](../assets/portraits/thumbs/rostam/rs_sohrab_story.webp)|
|1×4|塔赫米內|[PNG](../assets/portraits/rostam/rs_tahmineh.png)|[WebP](../assets/portraits/thumbs/rostam/rs_tahmineh.webp)|
|1×5|索赫拉布|[PNG](../assets/portraits/rostam/rs_sohrab.png)|[WebP](../assets/portraits/thumbs/rostam/rs_sohrab.webp)|
|2×1|臂上的父親信物|[PNG](../assets/portraits/rostam/rs_token.png)|[WebP](../assets/portraits/thumbs/rostam/rs_token.webp)|
|2×2|胡吉爾|[PNG](../assets/portraits/rostam/rs_hujir.png)|[WebP](../assets/portraits/thumbs/rostam/rs_hujir.webp)|
|2×3|戈爾達法里德|[PNG](../assets/portraits/rostam/rs_gordafarid.png)|[WebP](../assets/portraits/thumbs/rostam/rs_gordafarid.webp)|
|2×4|阿弗拉西亞布|[PNG](../assets/portraits/rostam/rs_afrasiyab.png)|[WebP](../assets/portraits/thumbs/rostam/rs_afrasiyab.webp)|
|2×5|胡曼與巴爾曼|[PNG](../assets/portraits/rostam/rs_human.png)|[WebP](../assets/portraits/thumbs/rostam/rs_human.webp)|
|3×1|決鬥後的相認|[PNG](../assets/portraits/rostam/rs_recognition.png)|[WebP](../assets/portraits/thumbs/rostam/rs_recognition.webp)|
|3×2|英雄、王廷與救援|[PNG](../assets/portraits/rostam/rs_rescues.png)|[WebP](../assets/portraits/thumbs/rostam/rs_rescues.webp)|
|3×3|西亞瓦什|[PNG](../assets/portraits/rostam/rs_siyavash.png)|[WebP](../assets/portraits/thumbs/rostam/rs_siyavash.webp)|
|3×4|蘇達貝|[PNG](../assets/portraits/rostam/rs_sudabeh.png)|[WebP](../assets/portraits/thumbs/rostam/rs_sudabeh.webp)|
|3×5|西亞瓦什的火焰試煉|[PNG](../assets/portraits/rostam/rs_fire.png)|[WebP](../assets/portraits/thumbs/rostam/rs_fire.webp)|
|4×1|比詹|[PNG](../assets/portraits/rostam/rs_bijan.png)|[WebP](../assets/portraits/thumbs/rostam/rs_bijan.webp)|
|4×2|瑪妮傑|[PNG](../assets/portraits/rostam/rs_manizheh.png)|[WebP](../assets/portraits/thumbs/rostam/rs_manizheh.webp)|
|4×3|戈爾金|[PNG](../assets/portraits/rostam/rs_gorgin.png)|[WebP](../assets/portraits/thumbs/rostam/rs_gorgin.webp)|
|4×4|凱・霍斯勞|[PNG](../assets/portraits/rostam/rs_khosrow.png)|[WebP](../assets/portraits/thumbs/rostam/rs_khosrow.webp)|
|4×5|深坑與商隊救援|[PNG](../assets/portraits/rostam/rs_pit.png)|[WebP](../assets/portraits/thumbs/rostam/rs_pit.webp)|
|5×1|護孤與對敵的兩難|[PNG](../assets/portraits/rostam/rs_turan.png)|[WebP](../assets/portraits/thumbs/rostam/rs_turan.webp)|
|5×2|法蘭吉絲|[PNG](../assets/portraits/rostam/rs_farangis.png)|[WebP](../assets/portraits/thumbs/rostam/rs_farangis.webp)|
|5×3|皮蘭|[PNG](../assets/portraits/rostam/rs_piran.png)|[WebP](../assets/portraits/thumbs/rostam/rs_piran.webp)|
|5×4|蓋夫|[PNG](../assets/portraits/rostam/rs_gew.png)|[WebP](../assets/portraits/thumbs/rostam/rs_gew.webp)|
|5×5|貝赫扎|[PNG](../assets/portraits/rostam/rs_behzah.png)|[WebP](../assets/portraits/thumbs/rostam/rs_behzah.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. rostam: Persian Shahnameh, Persian miniature palettes, gold arabesques, tiger tunic, Iranian faces. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 第六關：阿爾贊格魔 (Aržang Dīv, 白魔之前的敵方首領); 第七關：白魔 (Dīv-e Sepīd, 洞穴決戰・解除失明); 父子悲劇 (Rostam and Sohrāb, 尋父、隱瞞與致命誤認); 塔赫米內 (Tahmina / Tehmineh, 薩曼甘公主・索赫拉布之母); 索赫拉布 (Sohrāb / Sohrab, 年輕勇士・尋找父親)
Row 2: 臂上的父親信物 (The identifying token, 遲來相認的證據); 胡吉爾 (Hojīr / Hujir, 守將・拒絕指認英雄); 戈爾達法里德 (Gordāfarīd / Gurdafrid, 披甲迎戰的女勇士); 阿弗拉西亞布 (Afrāsīāb / Afrasiyab, 圖蘭王・利用父子衝突); 胡曼與巴爾曼 (Hūmān and Bārmān, 受命隱瞞的將領)
Row 3: 決鬥後的相認 (Recognition after the duel, 信物揭露・救援來不及); 英雄、王廷與救援 (Court tragedies and rescue, 西亞瓦什與比詹兩條故事); 西亞瓦什 (Sīāvaš / Saiawush, 受英雄教養的王子); 蘇達貝 (Sūdāba / Sudabeh, 王后・對王子的誣告); 西亞瓦什的火焰試煉 (Trial by fire, 史詩中的清白證明)
Row 4: 比詹 (Bīžan / Byzun, 除野豬後陷入異國戀情); 瑪妮傑 (Manīža / Manijeh, 阿弗拉西亞布之女・照料囚徒); 戈爾金 (Gorgīn / Girgin, 嫉妒的同行者); 凱・霍斯勞 (Kay Ḵosrow / Kai Khosrau, 查找失蹤者的君王); 深坑與商隊救援 (The pit and merchant disguise, 巨石封口・智謀開路)
Row 5: 護孤與對敵的兩難 (Protection and enmity, 戰爭不等於血統決定善惡); 法蘭吉絲 (Farangīs / Ferangis, 阿弗拉西亞布之女・霍斯勞之母); 皮蘭 (Pīrān / Piran, 圖蘭將領・護養敵方王子); 蓋夫 (Gīv / Gew, 古達爾茲之子・比詹之父); 貝赫扎 (Behzād / Behzah, 西亞瓦什的馬・協助母子逃亡)
```

</details>

## 第 37 組

原始圖組 `exec-ee8887c7-800d-4259-8d65-31dcbcd6da7e.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|卡穆斯|[PNG](../assets/portraits/rostam/rs_kamous.png)|[WebP](../assets/portraits/thumbs/rostam/rs_kamous.webp)|
|1×2|阿克萬妖魔|[PNG](../assets/portraits/rostam/rs_akvan.png)|[WebP](../assets/portraits/thumbs/rostam/rs_akvan.webp)|
|1×3|反話與海中脫險|[PNG](../assets/portraits/rostam/rs_seaescape.png)|[WebP](../assets/portraits/thumbs/rostam/rs_seaescape.webp)|
|1×4|英雄的最後悲劇|[PNG](../assets/portraits/rostam/rs_last.png)|[WebP](../assets/portraits/thumbs/rostam/rs_last.webp)|
|1×5|伊斯凡迪亞爾|[PNG](../assets/portraits/rostam/rs_esfandiyar.png)|[WebP](../assets/portraits/thumbs/rostam/rs_esfandiyar.webp)|
|2×1|古什塔斯普|[PNG](../assets/portraits/rostam/rs_gushtasp.png)|[WebP](../assets/portraits/thumbs/rostam/rs_gushtasp.webp)|
|2×2|巴赫曼|[PNG](../assets/portraits/rostam/rs_bahman.png)|[WebP](../assets/portraits/thumbs/rostam/rs_bahman.webp)|
|2×3|檉柳箭與雙眼弱點|[PNG](../assets/portraits/rostam/rs_arrow.png)|[WebP](../assets/portraits/thumbs/rostam/rs_arrow.webp)|
|2×4|沙格哈德|[PNG](../assets/portraits/rostam/rs_shaghad.png)|[WebP](../assets/portraits/thumbs/rostam/rs_shaghad.webp)|
|2×5|設陷阱的喀布爾王|[PNG](../assets/portraits/rostam/rs_kabulking.png)|[WebP](../assets/portraits/thumbs/rostam/rs_kabulking.webp)|
|3×1|狩獵陷坑與最後一箭|[PNG](../assets/portraits/rostam/rs_deathtrap.png)|[WebP](../assets/portraits/thumbs/rostam/rs_deathtrap.webp)|
|3×2|法拉馬爾茲|[PNG](../assets/portraits/rostam/rs_faramarz.png)|[WebP](../assets/portraits/thumbs/rostam/rs_faramarz.webp)|
|3×3|英雄與坐騎的墓|[PNG](../assets/portraits/rostam/rs_tomb.png)|[WebP](../assets/portraits/thumbs/rostam/rs_tomb.webp)|
|3×4|神／至高者|[PNG](../assets/portraits/angels/divine_note.png)|[WebP](../assets/portraits/thumbs/angels/divine_note.webp)|
|3×5|熾天使|[PNG](../assets/portraits/angels/seraphim.png)|[WebP](../assets/portraits/thumbs/angels/seraphim.webp)|
|4×1|智天使／基路伯|[PNG](../assets/portraits/angels/cherubim.png)|[WebP](../assets/portraits/thumbs/angels/cherubim.webp)|
|4×2|座天使|[PNG](../assets/portraits/angels/thrones.png)|[WebP](../assets/portraits/thumbs/angels/thrones.webp)|
|4×3|主天使|[PNG](../assets/portraits/angels/dominions.png)|[WebP](../assets/portraits/thumbs/angels/dominions.webp)|
|4×4|力天使|[PNG](../assets/portraits/angels/virtues.png)|[WebP](../assets/portraits/thumbs/angels/virtues.webp)|
|4×5|能天使|[PNG](../assets/portraits/angels/powers.png)|[WebP](../assets/portraits/thumbs/angels/powers.webp)|
|5×1|權天使|[PNG](../assets/portraits/angels/principalities.png)|[WebP](../assets/portraits/thumbs/angels/principalities.webp)|
|5×2|天使長|[PNG](../assets/portraits/angels/archangels.png)|[WebP](../assets/portraits/thumbs/angels/archangels.webp)|
|5×3|天使|[PNG](../assets/portraits/angels/angels.png)|[WebP](../assets/portraits/thumbs/angels/angels.webp)|
|5×4|米迦勒|[PNG](../assets/portraits/angels/michael.png)|[WebP](../assets/portraits/thumbs/angels/michael.webp)|
|5×5|加百列|[PNG](../assets/portraits/angels/gabriel.png)|[WebP](../assets/portraits/thumbs/angels/gabriel.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. rostam: Persian Shahnameh, Persian miniature palettes, gold arabesques, tiger tunic, Iranian faces. angels: Abrahamic angelic iconography; avoid rendering any text or glyphs. Show artifacts or landscape for concepts; ornate brocade, lapis and gold, correct angelic wings. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 卡穆斯 (Kāmūs / Kamous of Kushan, 援助圖蘭的強將); 阿克萬妖魔 (Akvān Dīv / Akwan, 化作野驢・反行其意的對手); 反話與海中脫險 (The escape from Akwan, 智謀、游泳與重尋坐騎); 英雄的最後悲劇 (Last conflicts of Rostam, 王命、自由與背叛); 伊斯凡迪亞爾 (Esfandīār / Isfendiyar, 奉王命受困的王子)
Row 2: 古什塔斯普 (Goštāsp / Gushtasp, 伊斯凡迪亞爾之父・發出拘捕命令); 巴赫曼 (Bahman, 臨終託付給英雄的王子之子); 檉柳箭與雙眼弱點 (Tamarisk arrow, 神鳥指導・勝利伴隨警告); 沙格哈德 (Šaḡād / Shugdad, 同父異母弟・設計陷害); 設陷阱的喀布爾王 (The king of Cabul, 沙格哈德的岳父・共謀者)
Row 3: 狩獵陷坑與最後一箭 (The concealed pits and last arrow, 人馬同難・臨死反擊); 法拉馬爾茲 (Farāmarz / Feramorz, 魯斯塔姆之子・處理身後事); 英雄與坐騎的墓 (The tomb of Rostam and Rakhsh, 札爾、魯達貝的悲悼); 神／至高者 (The Most High, 各傳統中的創造主・非天使節點); 熾天使 (Seraphim, 上三・神聖階級・燃燒與讚頌)
Row 4: 智天使／基路伯 (Cherubim, 上三・神聖階級・守護神聖邊界); 座天使 (Thrones, 上三・神聖階級・神聖審判之座); 主天使 (Dominions, 中三・子階級・分派職務); 力天使 (Virtues, 中三・子階級・奇蹟與力量); 能天使 (Powers, 中三・子階級・約束敵對力量)
Row 5: 權天使 (Principalities, 下三・聖靈階級・群體與國度); 天使長 (Archangels, 下三・聖靈階級・重大宣告); 天使 (Angels, 下三・聖靈階級・使者); 米迦勒 (Mīkāʾēl, 「誰能像神？」・以色列的守護者); 加百列 (Gaḇrīʾēl／Jibrīl, 「神是我的力量」・啟示使者；後期傳統亦列熾天使／終)
```

</details>

## 第 38 組

原始圖組 `exec-eeda521c-e67d-4ca9-9c4a-55e409af5d6a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|加百列的三次啟示使命|[PNG](../assets/portraits/angels/gabriel_missions.png)|[WebP](../assets/portraits/thumbs/angels/gabriel_missions.webp)|
|1×2|向但以理解釋異象|[PNG](../assets/portraits/angels/gabriel_daniel.png)|[WebP](../assets/portraits/thumbs/angels/gabriel_daniel.webp)|
|1×3|向撒迦利亞預告約翰出生|[PNG](../assets/portraits/angels/gabriel_zechariah.png)|[WebP](../assets/portraits/thumbs/angels/gabriel_zechariah.webp)|
|1×4|向馬利亞宣告受孕|[PNG](../assets/portraits/angels/gabriel_mary.png)|[WebP](../assets/portraits/thumbs/angels/gabriel_mary.webp)|
|1×5|拉斐爾|[PNG](../assets/portraits/angels/raphael.png)|[WebP](../assets/portraits/thumbs/angels/raphael.webp)|
|2×1|烏列爾|[PNG](../assets/portraits/angels/uriel.png)|[WebP](../assets/portraits/thumbs/angels/uriel.webp)|
|2×2|梅塔特隆|[PNG](../assets/portraits/angels/metatron.png)|[WebP](../assets/portraits/thumbs/angels/metatron.webp)|
|2×3|守望者|[PNG](../assets/portraits/angels/watchers.png)|[WebP](../assets/portraits/thumbs/angels/watchers.webp)|
|2×4|舍米哈札|[PNG](../assets/portraits/angels/shemihazah.png)|[WebP](../assets/portraits/thumbs/angels/shemihazah.webp)|
|2×5|阿撒茲勒|[PNG](../assets/portraits/angels/azazel.png)|[WebP](../assets/portraits/thumbs/angels/azazel.webp)|
|3×1|路西法|[PNG](../assets/portraits/angels/lucifer.png)|[WebP](../assets/portraits/thumbs/angels/lucifer.webp)|
|3×2|易卜劣斯|[PNG](../assets/portraits/angels/iblis.png)|[WebP](../assets/portraits/thumbs/angels/iblis.webp)|
|3×3|拉貴爾|[PNG](../assets/portraits/angels/raguel.png)|[WebP](../assets/portraits/thumbs/angels/raguel.webp)|
|3×4|薩列爾／撒拉結|[PNG](../assets/portraits/angels/sariel.png)|[WebP](../assets/portraits/thumbs/angels/sariel.webp)|
|3×5|雷米爾|[PNG](../assets/portraits/angels/remiel.png)|[WebP](../assets/portraits/thumbs/angels/remiel.webp)|
|4×1|死亡天使|[PNG](../assets/portraits/angels/malak_mawt.png)|[WebP](../assets/portraits/thumbs/angels/malak_mawt.webp)|
|4×2|薩拉斐爾|[PNG](../assets/portraits/angels/selaphiel.png)|[WebP](../assets/portraits/thumbs/angels/selaphiel.webp)|
|4×3|耶古第爾|[PNG](../assets/portraits/angels/jegudiel.png)|[WebP](../assets/portraits/thumbs/angels/jegudiel.webp)|
|4×4|巴拉基爾|[PNG](../assets/portraits/angels/barachiel.png)|[WebP](../assets/portraits/thumbs/angels/barachiel.webp)|
|4×5|耶雷米爾|[PNG](../assets/portraits/angels/jeremiel.png)|[WebP](../assets/portraits/thumbs/angels/jeremiel.webp)|
|5×1|法紐爾|[PNG](../assets/portraits/angels/phanuel.png)|[WebP](../assets/portraits/thumbs/angels/phanuel.webp)|
|5×2|扎德基爾|[PNG](../assets/portraits/angels/zadkiel.png)|[WebP](../assets/portraits/thumbs/angels/zadkiel.webp)|
|5×3|約菲爾|[PNG](../assets/portraits/angels/jophiel.png)|[WebP](../assets/portraits/thumbs/angels/jophiel.webp)|
|5×4|夏彌爾|[PNG](../assets/portraits/angels/chamuel.png)|[WebP](../assets/portraits/thumbs/angels/chamuel.webp)|
|5×5|哈尼爾|[PNG](../assets/portraits/angels/haniel.png)|[WebP](../assets/portraits/thumbs/angels/haniel.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. angels: Abrahamic angelic iconography; avoid rendering any text or glyphs. Show artifacts or landscape for concepts; ornate brocade, lapis and gold, correct angelic wings. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 加百列的三次啟示使命 (Three Gabriel missions, 但以理、撒迦利亞、馬利亞・常見敘事整理); 向但以理解釋異象 (Daniel 8–9, 第一項・公綿羊、公山羊與七十個七); 向撒迦利亞預告約翰出生 (Luke 1:5–25, 第二項・聖殿中的施洗約翰預告); 向馬利亞宣告受孕 (Luke 1:26–38, 第三項・拿撒勒的報喜); 拉斐爾 (Rafaʾel, 「神治癒了」・醫治者與同行者)
Row 2: 烏列爾 (Ūrīʾēl, 「神是我的光」・以諾傳統的引導者); 梅塔特隆 (Metatron, 詞源有爭議・天上書記與以諾傳統); 守望者 (Watchers, 以諾傳統中的下凡天使群); 舍米哈札 (Šemîḥazah, 語源有異說・守望者首領之一); 阿撒茲勒 (ʿAzāʾzēl, 「神使強壯」・守望者傳統的墮天者)
Row 3: 路西法 (Lucifer, 「攜光者」・後世以晨星連結的墮天形象); 易卜劣斯 (Iblīs, 拒絕向亞當叩頭者); 拉貴爾 (Raguel, 「神的朋友」・《以諾一書》的聖天使); 薩列爾／撒拉結 (Sariel／Saraqael, 「神的命令」・《以諾一書》的聖天使); 雷米爾 (Remiel, 「神的憐憫」・《以諾一書》的聖天使)
Row 4: 死亡天使 (Malak al-Mawt, 《古蘭經》所稱受命取魂者); 薩拉斐爾 (Selaphiel, 「神的祈禱」・東正教大天使); 耶古第爾 (Jegudiel, 「讚美神」・東正教大天使); 巴拉基爾 (Barachiel, 「神的祝福」・東正教大天使); 耶雷米爾 (Jeremiel, 「神的憐憫」・東正教大天使)
Row 5: 法紐爾 (Phanuel, 「神的面容」・以諾傳統的聖天使); 扎德基爾 (Zadkiel, 「神的公義」・後期大天使名單); 約菲爾 (Jophiel, 「神的美」・後期大天使名單); 夏彌爾 (Chamuel, 「看見神者」・後期大天使名單); 哈尼爾 (Haniel, 「神的恩典」・後期大天使名單)
```

</details>

## 第 39 組

原始圖組 `exec-74d64ea5-aecb-47f7-8915-6b5384876554.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|拉結爾|[PNG](../assets/portraits/angels/raziel.png)|[WebP](../assets/portraits/thumbs/angels/raziel.webp)|
|1×2|亞茲拉伊勒|[PNG](../assets/portraits/angels/azrael.png)|[WebP](../assets/portraits/thumbs/angels/azrael.webp)|
|1×3|卡麥爾／卡瑪爾|[PNG](../assets/portraits/angels/camael.png)|[WebP](../assets/portraits/thumbs/angels/camael.webp)|
|1×4|薩麥爾|[PNG](../assets/portraits/angels/samael.png)|[WebP](../assets/portraits/thumbs/angels/samael.webp)|
|1×5|聖德芬|[PNG](../assets/portraits/angels/sandalphon.png)|[WebP](../assets/portraits/thumbs/angels/sandalphon.webp)|
|2×1|亞列爾|[PNG](../assets/portraits/angels/ariel.png)|[WebP](../assets/portraits/thumbs/angels/ariel.webp)|
|2×2|沙基爾|[PNG](../assets/portraits/angels/sachiel.png)|[WebP](../assets/portraits/thumbs/angels/sachiel.webp)|
|2×3|耶霍埃爾|[PNG](../assets/portraits/angels/jehoel.png)|[WebP](../assets/portraits/thumbs/angels/jehoel.webp)|
|2×4|以賽亞的聖殿異象|[PNG](../assets/portraits/angels/isaiah_vision.png)|[WebP](../assets/portraits/thumbs/angels/isaiah_vision.webp)|
|2×5|祭壇的火炭|[PNG](../assets/portraits/angels/burning_coal.png)|[WebP](../assets/portraits/thumbs/angels/burning_coal.webp)|
|3×1|四活物|[PNG](../assets/portraits/angels/living_creatures.png)|[WebP](../assets/portraits/thumbs/angels/living_creatures.webp)|
|3×2|多眼輪／輪中套輪|[PNG](../assets/portraits/angels/ophanim.png)|[WebP](../assets/portraits/thumbs/angels/ophanim.webp)|
|3×3|七美德對照|[PNG](../assets/portraits/angels/virtue_note.png)|[WebP](../assets/portraits/thumbs/angels/virtue_note.webp)|
|3×4|謙卑|[PNG](../assets/portraits/angels/virtue_humility.png)|[WebP](../assets/portraits/thumbs/angels/virtue_humility.webp)|
|3×5|仁慈|[PNG](../assets/portraits/angels/virtue_kindness.png)|[WebP](../assets/portraits/thumbs/angels/virtue_kindness.webp)|
|4×1|忍耐|[PNG](../assets/portraits/angels/virtue_patience.png)|[WebP](../assets/portraits/thumbs/angels/virtue_patience.webp)|
|4×2|勤勉|[PNG](../assets/portraits/angels/virtue_diligence.png)|[WebP](../assets/portraits/thumbs/angels/virtue_diligence.webp)|
|4×3|寬厚／施與|[PNG](../assets/portraits/angels/virtue_charity.png)|[WebP](../assets/portraits/thumbs/angels/virtue_charity.webp)|
|4×4|節制|[PNG](../assets/portraits/angels/virtue_temperance.png)|[WebP](../assets/portraits/thumbs/angels/virtue_temperance.webp)|
|4×5|貞潔|[PNG](../assets/portraits/angels/virtue_chastity.png)|[WebP](../assets/portraits/thumbs/angels/virtue_chastity.webp)|
|5×1|撒拉艾爾|[PNG](../assets/portraits/angels/sabrael.png)|[WebP](../assets/portraits/thumbs/angels/sabrael.webp)|
|5×2|撒拉斐爾|[PNG](../assets/portraits/angels/seraphiel.png)|[WebP](../assets/portraits/thumbs/angels/seraphiel.webp)|
|5×3|《以諾書》的七重天|[PNG](../assets/portraits/angels/enoch_heavens.png)|[WebP](../assets/portraits/thumbs/angels/enoch_heavens.webp)|
|5×4|第一重天|[PNG](../assets/portraits/angels/heaven_1.png)|[WebP](../assets/portraits/thumbs/angels/heaven_1.webp)|
|5×5|第二重天|[PNG](../assets/portraits/angels/heaven_2.png)|[WebP](../assets/portraits/thumbs/angels/heaven_2.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. angels: Abrahamic angelic iconography; avoid rendering any text or glyphs. Show artifacts or landscape for concepts; ornate brocade, lapis and gold, correct angelic wings. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 拉結爾 (Raziel, 「神的祕密」・神秘知識的天使); 亞茲拉伊勒 (ʿAzrāʾīl, 「神所幫助者」・後期死亡天使名); 卡麥爾／卡瑪爾 (Camael／Chamuel, 「仰望神者」・名字與夏彌爾異寫); 薩麥爾 (Samael, 「神之毒／盲者」・爭議性的敵對天使); 聖德芬 (Sandalphon, 詞源有爭議・後期猶太傳統的天使)
Row 2: 亞列爾 (Ariel, 「神的獅子」・多重文本名稱); 沙基爾 (Sachiel, 「神的覆蓋／屏障」・後期天使名錄); 耶霍埃爾 (Jehoel, 「神活著」・猶太神秘傳統的天使); 以賽亞的聖殿異象 (Isaiah 6, 《以賽亞書》6章・熾天使與寶座); 祭壇的火炭 (Burning coal, 《以賽亞書》6章・潔淨與受召的象徵)
Row 3: 四活物 (Ḥayyot, 《以西結書》1、10章・異象中的複合活物); 多眼輪／輪中套輪 (Ophanim, 《以西結書》1章・伴隨活物的輪); 七美德對照 (Seven virtues, 後期道德分類・非正典天使名錄); 謙卑 (Humility, 對照傲慢・米迦勒的常見意象); 仁慈 (Kindness, 對照嫉妒・拉斐爾的醫治意象)
Row 4: 忍耐 (Patience, 對照憤怒・烏列爾的引導意象); 勤勉 (Diligence, 對照懶惰・耶古第爾的勞動意象); 寬厚／施與 (Charity, 對照貪婪・巴拉基爾的祝福意象); 節制 (Temperance, 對照暴食・拉貴爾的秩序意象); 貞潔 (Chastity, 對照色慾・加百列的宣告意象)
Row 5: 撒拉艾爾 (Sabrael, 後期猶太偽經／《所羅門遺訓》的天使長); 撒拉斐爾 (Seraphiel, 熾天使之首・「神之雷光」的常見解釋); 《以諾書》的七重天 (Seven Heavens, 《以諾二書》宇宙上升異象・文本異說); 第一重天 (First Heaven, 雲與天候的領域・以諾二書概述); 第二重天 (Second Heaven, 受囚墮天者的黑暗領域・以諾二書概述)
```

</details>

## 第 40 組

原始圖組 `exec-0efc210c-ade2-405e-90ee-6344f5fc15f1.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|第三重天|[PNG](../assets/portraits/angels/heaven_3.png)|[WebP](../assets/portraits/thumbs/angels/heaven_3.webp)|
|1×2|第四重天|[PNG](../assets/portraits/angels/heaven_4.png)|[WebP](../assets/portraits/thumbs/angels/heaven_4.webp)|
|1×3|第五重天|[PNG](../assets/portraits/angels/heaven_5.png)|[WebP](../assets/portraits/thumbs/angels/heaven_5.webp)|
|1×4|第六重天|[PNG](../assets/portraits/angels/heaven_6.png)|[WebP](../assets/portraits/thumbs/angels/heaven_6.webp)|
|1×5|第七重天|[PNG](../assets/portraits/angels/heaven_7.png)|[WebP](../assets/portraits/thumbs/angels/heaven_7.webp)|
|2×1|《光輝之書》|[PNG](../assets/portraits/angels/zohar_note.png)|[WebP](../assets/portraits/thumbs/angels/zohar_note.webp)|
|2×2|卡巴拉生命樹|[PNG](../assets/portraits/angels/tree_life.png)|[WebP](../assets/portraits/thumbs/angels/tree_life.webp)|
|2×3|王冠|[PNG](../assets/portraits/angels/keter.png)|[WebP](../assets/portraits/thumbs/angels/keter.webp)|
|2×4|智慧|[PNG](../assets/portraits/angels/chokmah.png)|[WebP](../assets/portraits/thumbs/angels/chokmah.webp)|
|2×5|理解|[PNG](../assets/portraits/angels/binah.png)|[WebP](../assets/portraits/thumbs/angels/binah.webp)|
|3×1|慈愛|[PNG](../assets/portraits/angels/chesed.png)|[WebP](../assets/portraits/thumbs/angels/chesed.webp)|
|3×2|嚴厲|[PNG](../assets/portraits/angels/gevurah.png)|[WebP](../assets/portraits/thumbs/angels/gevurah.webp)|
|3×3|美麗|[PNG](../assets/portraits/angels/tiferet.png)|[WebP](../assets/portraits/thumbs/angels/tiferet.webp)|
|3×4|勝利|[PNG](../assets/portraits/angels/netzach.png)|[WebP](../assets/portraits/thumbs/angels/netzach.webp)|
|3×5|榮耀|[PNG](../assets/portraits/angels/hod.png)|[WebP](../assets/portraits/thumbs/angels/hod.webp)|
|4×1|基礎|[PNG](../assets/portraits/angels/yesod.png)|[WebP](../assets/portraits/thumbs/angels/yesod.webp)|
|4×2|王國|[PNG](../assets/portraits/angels/malkuth.png)|[WebP](../assets/portraits/thumbs/angels/malkuth.webp)|
|4×3|札菲基爾|[PNG](../assets/portraits/angels/tzaphkiel.png)|[WebP](../assets/portraits/thumbs/angels/tzaphkiel.webp)|
|4×4|《啟示錄》的天使異象|[PNG](../assets/portraits/angels/revelation_note.png)|[WebP](../assets/portraits/thumbs/angels/revelation_note.webp)|
|4×5|七枝號角|[PNG](../assets/portraits/angels/seven_trumpets.png)|[WebP](../assets/portraits/thumbs/angels/seven_trumpets.webp)|
|5×1|第一號角天使|[PNG](../assets/portraits/angels/trumpet_1.png)|[WebP](../assets/portraits/thumbs/angels/trumpet_1.webp)|
|5×2|第二號角天使|[PNG](../assets/portraits/angels/trumpet_2.png)|[WebP](../assets/portraits/thumbs/angels/trumpet_2.webp)|
|5×3|第三號角天使|[PNG](../assets/portraits/angels/trumpet_3.png)|[WebP](../assets/portraits/thumbs/angels/trumpet_3.webp)|
|5×4|第四號角天使|[PNG](../assets/portraits/angels/trumpet_4.png)|[WebP](../assets/portraits/thumbs/angels/trumpet_4.webp)|
|5×5|第五號角天使|[PNG](../assets/portraits/angels/trumpet_5.png)|[WebP](../assets/portraits/thumbs/angels/trumpet_5.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. angels: Abrahamic angelic iconography; avoid rendering any text or glyphs. Show artifacts or landscape for concepts; ornate brocade, lapis and gold, correct angelic wings. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 第三重天 (Third Heaven, 樂園與刑罰之地・以諾二書概述); 第四重天 (Fourth Heaven, 日月與天體運行・以諾二書概述); 第五重天 (Fifth Heaven, 守望者悔哭之所・以諾二書概述); 第六重天 (Sixth Heaven, 管理宇宙秩序的天使群・以諾二書概述); 第七重天 (Seventh Heaven, 神聖寶座與最高天軍・以諾二書概述)
Row 2: 《光輝之書》 (Zohar, 十三世紀形成的卡巴拉核心文獻); 卡巴拉生命樹 (Etz Ḥayyim, 十個質點的關係圖・後期卡巴拉呈現); 王冠 (Keter, 生命樹第一質點・意志／至高根源); 智慧 (Ḥokhmah, 生命樹第二質點・創發性的智慧); 理解 (Binah, 生命樹第三質點・分辨與形構)
Row 3: 慈愛 (Ḥesed, 生命樹第四質點・仁慈與擴展); 嚴厲 (Gevurah, 生命樹第五質點・力量與界限); 美麗 (Tiferet, 生命樹第六質點・調和與中心); 勝利 (Netzaḥ, 生命樹第七質點・持續與欲求); 榮耀 (Hod, 生命樹第八質點・理智與表述)
Row 4: 基礎 (Yesod, 生命樹第九質點・連結與傳遞); 王國 (Malkhut, 生命樹第十質點・顯現世界); 札菲基爾 (Tzaphkiel, 「神之觀照」・生命樹理解的後期守護天使); 《啟示錄》的天使異象 (Revelation, 新約末世異象・象徵性敘事); 七枝號角 (Seven Trumpets, 《啟示錄》8–11章・七位未具名天使)
Row 5: 第一號角天使 (Trumpet 1, 《啟示錄》・第一位吹號天使); 第二號角天使 (Trumpet 2, 《啟示錄》・第二位吹號天使); 第三號角天使 (Trumpet 3, 《啟示錄》・第三位吹號天使); 第四號角天使 (Trumpet 4, 《啟示錄》・第四位吹號天使); 第五號角天使 (Trumpet 5, 《啟示錄》・第五位吹號天使)
```

</details>

## 第 41 組

原始圖組 `exec-ae029610-5b6d-43c7-82bb-56c0d531ad7a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|第六號角天使|[PNG](../assets/portraits/angels/trumpet_6.png)|[WebP](../assets/portraits/thumbs/angels/trumpet_6.webp)|
|1×2|第七號角天使|[PNG](../assets/portraits/angels/trumpet_7.png)|[WebP](../assets/portraits/thumbs/angels/trumpet_7.webp)|
|1×3|伊斯蘭教的天使|[PNG](../assets/portraits/angels/islam_angels.png)|[WebP](../assets/portraits/thumbs/angels/islam_angels.webp)|
|1×4|伊斯拉菲爾|[PNG](../assets/portraits/angels/israfil.png)|[WebP](../assets/portraits/thumbs/angels/israfil.webp)|
|1×5|米卡伊勒|[PNG](../assets/portraits/angels/mikail.png)|[WebP](../assets/portraits/thumbs/angels/mikail.webp)|
|2×1|馬立克|[PNG](../assets/portraits/angels/malik.png)|[WebP](../assets/portraits/thumbs/angels/malik.webp)|
|2×2|里德萬|[PNG](../assets/portraits/angels/ridwan.png)|[WebP](../assets/portraits/thumbs/angels/ridwan.webp)|
|2×3|蒙卡爾|[PNG](../assets/portraits/angels/munkar.png)|[WebP](../assets/portraits/thumbs/angels/munkar.webp)|
|2×4|納基爾|[PNG](../assets/portraits/angels/nakir.png)|[WebP](../assets/portraits/thumbs/angels/nakir.webp)|
|2×5|哈魯特|[PNG](../assets/portraits/angels/harut.png)|[WebP](../assets/portraits/thumbs/angels/harut.webp)|
|3×1|馬魯特|[PNG](../assets/portraits/angels/marut.png)|[WebP](../assets/portraits/thumbs/angels/marut.webp)|
|3×2|尊貴記錄天使|[PNG](../assets/portraits/angels/kiraman_katibin.png)|[WebP](../assets/portraits/thumbs/angels/kiraman_katibin.webp)|
|3×3|《創世記》與天使|[PNG](../assets/portraits/angels/genesis_note.png)|[WebP](../assets/portraits/thumbs/angels/genesis_note.webp)|
|3×4|伊甸園|[PNG](../assets/portraits/angels/eden.png)|[WebP](../assets/portraits/thumbs/angels/eden.webp)|
|3×5|亞當|[PNG](../assets/portraits/angels/adam.png)|[WebP](../assets/portraits/thumbs/angels/adam.webp)|
|4×1|夏娃|[PNG](../assets/portraits/angels/eve.png)|[WebP](../assets/portraits/thumbs/angels/eve.webp)|
|4×2|伊甸園之蛇|[PNG](../assets/portraits/angels/serpent_genesis.png)|[WebP](../assets/portraits/thumbs/angels/serpent_genesis.webp)|
|4×3|火焰之劍|[PNG](../assets/portraits/angels/flaming_sword.png)|[WebP](../assets/portraits/thumbs/angels/flaming_sword.webp)|
|4×4|耶和華的使者|[PNG](../assets/portraits/angels/angel_yhwh.png)|[WebP](../assets/portraits/thumbs/angels/angel_yhwh.webp)|
|4×5|天上之戰|[PNG](../assets/portraits/angels/war_heaven.png)|[WebP](../assets/portraits/thumbs/angels/war_heaven.webp)|
|5×1|大紅龍|[PNG](../assets/portraits/angels/dragon_revelation.png)|[WebP](../assets/portraits/thumbs/angels/dragon_revelation.webp)|
|5×2|天軍|[PNG](../assets/portraits/angels/angel_hosts.png)|[WebP](../assets/portraits/thumbs/angels/angel_hosts.webp)|
|5×3|阿格尼爾|[PNG](../assets/portraits/angels/agniel.png)|[WebP](../assets/portraits/thumbs/angels/agniel.webp)|
|5×4|阿米耶爾|[PNG](../assets/portraits/angels/ammiel.png)|[WebP](../assets/portraits/thumbs/angels/ammiel.webp)|
|5×5|阿爾奎爾／撒拉奎爾|[PNG](../assets/portraits/angels/arquiel.png)|[WebP](../assets/portraits/thumbs/angels/arquiel.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. angels: Abrahamic angelic iconography; avoid rendering any text or glyphs. Show artifacts or landscape for concepts; ornate brocade, lapis and gold, correct angelic wings. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 第六號角天使 (Trumpet 6, 《啟示錄》・第六位吹號天使); 第七號角天使 (Trumpet 7, 《啟示錄》・第七位吹號天使); 伊斯蘭教的天使 (Malāʾika, 《古蘭經》與聖訓傳統・不可等同九階); 伊斯拉菲爾 (Isrāfīl, 伊斯蘭傳統的吹號天使); 米卡伊勒 (Mīkāʾīl, 伊斯蘭傳統中的天使・供養與自然秩序)
Row 2: 馬立克 (Mālik, 地獄守門的天使); 里德萬 (Riḍwān, 後期傳統的樂園守護天使); 蒙卡爾 (Munkar, 墓中詢問者之一・聖訓傳統); 納基爾 (Nakīr, 墓中詢問者之一・聖訓傳統); 哈魯特 (Hārūt, 《古蘭經》2:102所提及的兩位者之一)
Row 3: 馬魯特 (Mārūt, 《古蘭經》2:102所提及的兩位者之一); 尊貴記錄天使 (Kirāman Kātibīn, 記錄行為的天使群・古蘭經傳統); 《創世記》與天使 (Genesis, 伊甸園、逐出與神使者的敘事); 伊甸園 (Garden of Eden, 《創世記》2–3章・起初的園子); 亞當 (Adam, 《創世記》的人類始祖)
Row 4: 夏娃 (Eve, 《創世記》的人類始祖); 伊甸園之蛇 (Serpent, 《創世記》3章・誘惑者); 火焰之劍 (Flaming sword, 基路伯守護生命樹的象徵); 耶和華的使者 (Malʾakh YHWH, 《創世記》等文本的神使者稱呼); 天上之戰 (War in Heaven, 《啟示錄》12章・米迦勒對巨龍)
Row 5: 大紅龍 (Great Dragon, 《啟示錄》12章・魔鬼／撒但的異象符號); 天軍 (Heavenly host, 米迦勒同盟的天使群); 阿格尼爾 (Agniel, 傳授人類魔法與召靈的邪法); 阿米耶爾 (Ammiel, 誘惑神的名號給人類女子); 阿爾奎爾／撒拉奎爾 (Arquiel／Saraquiel, 教導人類關於水之術)
```

</details>

## 第 42 組

原始圖組 `exec-857c0fe1-19bf-44ce-ae67-6c2bb6249ecf.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|阿拉齊爾|[PNG](../assets/portraits/angels/araziel.png)|[WebP](../assets/portraits/thumbs/angels/araziel.webp)|
|1×2|阿薩艾爾|[PNG](../assets/portraits/angels/asael.png)|[WebP](../assets/portraits/thumbs/angels/asael.webp)|
|1×3|阿斯貝爾|[PNG](../assets/portraits/angels/asbeel.png)|[WebP](../assets/portraits/thumbs/angels/asbeel.webp)|
|1×4|巴拉奎爾|[PNG](../assets/portraits/angels/baraquiel.png)|[WebP](../assets/portraits/thumbs/angels/baraquiel.webp)|
|1×5|艾克薩爾|[PNG](../assets/portraits/angels/echsael.png)|[WebP](../assets/portraits/thumbs/angels/echsael.webp)|
|2×1|加德列爾|[PNG](../assets/portraits/angels/gadreel.png)|[WebP](../assets/portraits/thumbs/angels/gadreel.webp)|
|2×2|卡斯代|[PNG](../assets/portraits/angels/cassday.png)|[WebP](../assets/portraits/thumbs/angels/cassday.webp)|
|2×3|卡斯賈|[PNG](../assets/portraits/angels/casja.png)|[WebP](../assets/portraits/thumbs/angels/casja.webp)|
|2×4|可卡貝爾|[PNG](../assets/portraits/angels/cocabel.png)|[WebP](../assets/portraits/thumbs/angels/cocabel.webp)|
|2×5|佩內繆|[PNG](../assets/portraits/angels/penemue.png)|[WebP](../assets/portraits/thumbs/angels/penemue.webp)|
|3×1|法爾馬洛斯|[PNG](../assets/portraits/angels/pharmaros.png)|[WebP](../assets/portraits/thumbs/angels/pharmaros.webp)|
|3×2|圖雷爾|[PNG](../assets/portraits/angels/turel.png)|[WebP](../assets/portraits/thumbs/angels/turel.webp)|
|3×3|烏西爾|[PNG](../assets/portraits/angels/usiel.png)|[WebP](../assets/portraits/thumbs/angels/usiel.webp)|
|3×4|伊圖里爾|[PNG](../assets/portraits/angels/ithuriel.png)|[WebP](../assets/portraits/thumbs/angels/ithuriel.webp)|
|3×5|澤豐|[PNG](../assets/portraits/angels/zephon.png)|[WebP](../assets/portraits/thumbs/angels/zephon.webp)|
|4×1|貝梅內爾|[PNG](../assets/portraits/angels/bemenel.png)|[WebP](../assets/portraits/thumbs/angels/bemenel.webp)|
|4×2|敵對靈與惡魔傳統|[PNG](../assets/portraits/demons/evil_note.png)|[WebP](../assets/portraits/thumbs/demons/evil_note.webp)|
|4×3|撒但|[PNG](../assets/portraits/demons/satan.png)|[WebP](../assets/portraits/thumbs/demons/satan.webp)|
|4×4|路西法|[PNG](../assets/portraits/demons/lucifer.png)|[WebP](../assets/portraits/thumbs/demons/lucifer.webp)|
|4×5|別西卜|[PNG](../assets/portraits/demons/beelzebub.png)|[WebP](../assets/portraits/thumbs/demons/beelzebub.webp)|
|5×1|彼列|[PNG](../assets/portraits/demons/belial.png)|[WebP](../assets/portraits/thumbs/demons/belial.webp)|
|5×2|阿斯摩太|[PNG](../assets/portraits/demons/asmodeus.png)|[WebP](../assets/portraits/thumbs/demons/asmodeus.webp)|
|5×3|亞巴頓|[PNG](../assets/portraits/demons/abaddon.png)|[WebP](../assets/portraits/thumbs/demons/abaddon.webp)|
|5×4|利維坦|[PNG](../assets/portraits/demons/leviathan.png)|[WebP](../assets/portraits/thumbs/demons/leviathan.webp)|
|5×5|莉莉絲|[PNG](../assets/portraits/demons/lilith.png)|[WebP](../assets/portraits/thumbs/demons/lilith.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. angels: Abrahamic angelic iconography; avoid rendering any text or glyphs. Show artifacts or landscape for concepts; ornate brocade, lapis and gold, correct angelic wings. demons: medieval illuminated bestiary of fantastic beings and demons, distinct animal hybrids, no writing, no seals or glyphs. Follow each visual description.. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 阿拉齊爾 (Araziel, 「神是正午」的守望者); 阿薩艾爾 (Asael, 「神所造的」・守望者名錄異寫); 阿斯貝爾 (Asbeel, 棄神者與誘惑看守天使); 巴拉奎爾 (Baraqiel, 傳授人類占星術); 艾克薩爾 (Echsael, 人類氣象學的祖師)
Row 2: 加德列爾 (Gadreel, 引誘夏娃，傳授兵器鍛造); 卡斯代 (Cassday, 列於天界天使團); 卡斯賈 (Casja, 重症治療術的指導者); 可卡貝爾 (Kokabiel, 教給人類天文學); 佩內繆 (Penemue, 教人文字與書寫)
Row 3: 法爾馬洛斯 (Pharmaros, 藥草與臨床診斷等技術的指導者); 圖雷爾 (Turel, 「神之岩」・守望者名錄); 烏西爾 (Usiel, 「神的力量」・守望者名錄); 伊圖里爾 (Ithuriel, 「神的發現」・《失樂園》天使); 澤豐 (Zephon, 《失樂園》中的看守天使)
Row 4: 貝梅內爾 (Bemenel, 「人類文明的最大功臣」・後期墮天使名錄); 敵對靈與惡魔傳統 (Adversarial spirits, 文本層次與名目差異); 撒但 (Satan, 對頭／控告者・後世魔王形象); 路西法 (Lucifer, 後世墮天晨星形象); 別西卜 (Beelzebub, 福音書中的鬼王名目)
Row 5: 彼列 (Belial, 無法無天／邪惡的擬人化); 阿斯摩太 (Asmodeus, 《多俾亞傳》的惡魔); 亞巴頓 (Abaddon／Apollyon, 無底坑的毀滅天使); 利維坦 (Leviathan, 海中巨獸・混沌象徵); 莉莉絲 (Lîlîṯ, 後期猶太傳說的夜魔)
```

</details>

## 第 43 組

原始圖組 `exec-f10bee5e-66f9-4716-8a88-37cdfcfcc1d5.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|阿撒茲勒|[PNG](../assets/portraits/demons/azazel.png)|[WebP](../assets/portraits/thumbs/demons/azazel.webp)|
|1×2|舍米哈札|[PNG](../assets/portraits/demons/shemihazah.png)|[WebP](../assets/portraits/thumbs/demons/shemihazah.webp)|
|1×3|易卜劣斯|[PNG](../assets/portraits/demons/iblis.png)|[WebP](../assets/portraits/thumbs/demons/iblis.webp)|
|1×4|精靈|[PNG](../assets/portraits/demons/jinn_note.png)|[WebP](../assets/portraits/thumbs/demons/jinn_note.webp)|
|1×5|伊夫利特|[PNG](../assets/portraits/demons/ifrit.png)|[WebP](../assets/portraits/thumbs/demons/ifrit.webp)|
|2×1|《所羅門小鑰匙》／戈埃提亞|[PNG](../assets/portraits/demons/goetia_note.png)|[WebP](../assets/portraits/thumbs/demons/goetia_note.webp)|
|2×2|巴力／拜耳|[PNG](../assets/portraits/demons/bael.png)|[WebP](../assets/portraits/thumbs/demons/bael.webp)|
|2×3|阿加雷斯|[PNG](../assets/portraits/demons/agares.png)|[WebP](../assets/portraits/thumbs/demons/agares.webp)|
|2×4|瓦薩戈|[PNG](../assets/portraits/demons/vassago.png)|[WebP](../assets/portraits/thumbs/demons/vassago.webp)|
|2×5|薩米基納|[PNG](../assets/portraits/demons/samigina.png)|[WebP](../assets/portraits/thumbs/demons/samigina.webp)|
|3×1|馬巴斯|[PNG](../assets/portraits/demons/marbas.png)|[WebP](../assets/portraits/thumbs/demons/marbas.webp)|
|3×2|瓦勒弗|[PNG](../assets/portraits/demons/valefor.png)|[WebP](../assets/portraits/thumbs/demons/valefor.webp)|
|3×3|阿蒙|[PNG](../assets/portraits/demons/amon.png)|[WebP](../assets/portraits/thumbs/demons/amon.webp)|
|3×4|巴巴托斯|[PNG](../assets/portraits/demons/barbatos.png)|[WebP](../assets/portraits/thumbs/demons/barbatos.webp)|
|3×5|布耶爾|[PNG](../assets/portraits/demons/buer.png)|[WebP](../assets/portraits/thumbs/demons/buer.webp)|
|4×1|古辛|[PNG](../assets/portraits/demons/gusion.png)|[WebP](../assets/portraits/thumbs/demons/gusion.webp)|
|4×2|西特里|[PNG](../assets/portraits/demons/sitri.png)|[WebP](../assets/portraits/thumbs/demons/sitri.webp)|
|4×3|派蒙|[PNG](../assets/portraits/demons/paimon.png)|[WebP](../assets/portraits/thumbs/demons/paimon.webp)|
|4×4|貝利斯|[PNG](../assets/portraits/demons/beleth.png)|[WebP](../assets/portraits/thumbs/demons/beleth.webp)|
|4×5|萊拉耶|[PNG](../assets/portraits/demons/leraje.png)|[WebP](../assets/portraits/thumbs/demons/leraje.webp)|
|5×1|埃利戈斯|[PNG](../assets/portraits/demons/eligos.png)|[WebP](../assets/portraits/thumbs/demons/eligos.webp)|
|5×2|澤帕爾|[PNG](../assets/portraits/demons/zepar.png)|[WebP](../assets/portraits/thumbs/demons/zepar.webp)|
|5×3|博蒂斯|[PNG](../assets/portraits/demons/botis.png)|[WebP](../assets/portraits/thumbs/demons/botis.webp)|
|5×4|巴辛|[PNG](../assets/portraits/demons/bathin.png)|[WebP](../assets/portraits/thumbs/demons/bathin.webp)|
|5×5|薩洛斯|[PNG](../assets/portraits/demons/sallos.png)|[WebP](../assets/portraits/thumbs/demons/sallos.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. demons: medieval illuminated bestiary of fantastic beings and demons, distinct animal hybrids, no writing, no seals or glyphs. Follow each visual description.. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 阿撒茲勒 (ʿAzāʾzēl, 以諾傳統的受罰守望者); 舍米哈札 (Šemîḥazah, 守望者首領之一); 易卜劣斯 (Iblīs, 伊斯蘭傳統的拒絕者); 精靈 (Jinn, 伊斯蘭傳統的有意志靈類); 伊夫利特 (ʿIfrīt, 強大的火性精靈類)
Row 2: 《所羅門小鑰匙》／戈埃提亞 (Lemegeton／Ars Goetia, 早期近代儀式魔法文本); 巴力／拜耳 (Bael, 三首（人、蟾蜍、貓）或其任一形態); 阿加雷斯 (Agares, 騎鱷魚的老者，手持鷹); 瓦薩戈 (Vassago, 性情溫和的王子); 薩米基納 (Samigina／Gamigin, 小馬或驢，後化人形)
Row 3: 馬巴斯 (Marbas, 先為大獅，後化人形); 瓦勒弗 (Valefor, 獅子形，或獅首人身); 阿蒙 (Amon, 狼首人身、蛇尾，吐火); 巴巴托斯 (Barbatos, 獵人隨四王與樂隊而來); 布耶爾 (Buer, 獅首、五羊足的輪形)
Row 4: 古辛 (Gusion, 外形不固定，常作人形); 西特里 (Sitri, 豹首具獅翼，後化美男子); 派蒙 (Paimon, 騎駱駝、戴冠的男子，前有樂隊); 貝利斯 (Beleth, 騎蒼白馬的威嚴王者); 萊拉耶 (Leraje, 綠衣持弓的射手)
Row 5: 埃利戈斯 (Eligos, 持旗槍、騎馬的騎士); 澤帕爾 (Zepar, 紅衣戰士); 博蒂斯 (Botis, 毒蛇，後化有大牙角的人); 巴辛 (Bathin, 騎蒼白馬的強壯男子); 薩洛斯 (Sallos, 戴公爵冠、騎鱷魚的勇士)
```

</details>

## 第 44 組

原始圖組 `exec-8b4cd5a0-760d-4393-92fe-0fe628c65c53.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|普爾森|[PNG](../assets/portraits/demons/purson.png)|[WebP](../assets/portraits/thumbs/demons/purson.webp)|
|1×2|馬拉克斯|[PNG](../assets/portraits/demons/marax.png)|[WebP](../assets/portraits/thumbs/demons/marax.webp)|
|1×3|伊波斯|[PNG](../assets/portraits/demons/ipos.png)|[WebP](../assets/portraits/thumbs/demons/ipos.webp)|
|1×4|艾姆|[PNG](../assets/portraits/demons/aim.png)|[WebP](../assets/portraits/thumbs/demons/aim.webp)|
|1×5|納貝流士|[PNG](../assets/portraits/demons/naberius.png)|[WebP](../assets/portraits/thumbs/demons/naberius.webp)|
|2×1|格拉西亞・拉博拉斯|[PNG](../assets/portraits/demons/glasya_labolas.png)|[WebP](../assets/portraits/thumbs/demons/glasya_labolas.webp)|
|2×2|布涅|[PNG](../assets/portraits/demons/bune.png)|[WebP](../assets/portraits/thumbs/demons/bune.webp)|
|2×3|羅諾維|[PNG](../assets/portraits/demons/ronove.png)|[WebP](../assets/portraits/thumbs/demons/ronove.webp)|
|2×4|貝利斯／貝里特|[PNG](../assets/portraits/demons/berith.png)|[WebP](../assets/portraits/thumbs/demons/berith.webp)|
|2×5|阿斯塔羅特|[PNG](../assets/portraits/demons/astaroth.png)|[WebP](../assets/portraits/thumbs/demons/astaroth.webp)|
|3×1|佛內烏斯|[PNG](../assets/portraits/demons/forneus.png)|[WebP](../assets/portraits/thumbs/demons/forneus.webp)|
|3×2|佛拉斯|[PNG](../assets/portraits/demons/foras.png)|[WebP](../assets/portraits/thumbs/demons/foras.webp)|
|3×3|阿斯莫代|[PNG](../assets/portraits/demons/asmoday.png)|[WebP](../assets/portraits/thumbs/demons/asmoday.webp)|
|3×4|加普|[PNG](../assets/portraits/demons/gaap.png)|[WebP](../assets/portraits/thumbs/demons/gaap.webp)|
|3×5|弗弗爾|[PNG](../assets/portraits/demons/furfur.png)|[WebP](../assets/portraits/thumbs/demons/furfur.webp)|
|4×1|馬可西亞斯|[PNG](../assets/portraits/demons/marchosias.png)|[WebP](../assets/portraits/thumbs/demons/marchosias.webp)|
|4×2|斯托拉斯|[PNG](../assets/portraits/demons/stolas.png)|[WebP](../assets/portraits/thumbs/demons/stolas.webp)|
|4×3|菲尼克斯|[PNG](../assets/portraits/demons/phenex.png)|[WebP](../assets/portraits/thumbs/demons/phenex.webp)|
|4×4|哈帕斯|[PNG](../assets/portraits/demons/halphas.png)|[WebP](../assets/portraits/thumbs/demons/halphas.webp)|
|4×5|馬爾法斯|[PNG](../assets/portraits/demons/malphas.png)|[WebP](../assets/portraits/thumbs/demons/malphas.webp)|
|5×1|勞姆|[PNG](../assets/portraits/demons/raum.png)|[WebP](../assets/portraits/thumbs/demons/raum.webp)|
|5×2|佛卡洛|[PNG](../assets/portraits/demons/focalor.png)|[WebP](../assets/portraits/thumbs/demons/focalor.webp)|
|5×3|維帕爾|[PNG](../assets/portraits/demons/vepar.png)|[WebP](../assets/portraits/thumbs/demons/vepar.webp)|
|5×4|薩布諾克|[PNG](../assets/portraits/demons/sabnock.png)|[WebP](../assets/portraits/thumbs/demons/sabnock.webp)|
|5×5|夏克斯|[PNG](../assets/portraits/demons/shax.png)|[WebP](../assets/portraits/thumbs/demons/shax.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. demons: medieval illuminated bestiary of fantastic beings and demons, distinct animal hybrids, no writing, no seals or glyphs. Follow each visual description.. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 普爾森 (Purson, 熊首人身、騎熊，前有號角); 馬拉克斯 (Marax, 牛首人身); 伊波斯 (Ipos, 獅首、鵝足、兔尾); 艾姆 (Aim, 持火炬的三首人：蛇、人、貓); 納貝流士 (Naberius, 黑鶴般的形象)
Row 2: 格拉西亞・拉博拉斯 (Glasya-Labolas, 有獅翼的狗); 布涅 (Bune, 三首龍：狗、人、獅鷲); 羅諾維 (Ronové, 怪物形象); 貝利斯／貝里特 (Berith, 紅衣軍人、戴金冠、騎紅馬); 阿斯塔羅特 (Astaroth, 騎龍的醜天使，手持蛇)
Row 3: 佛內烏斯 (Forneus, 海中巨獸); 佛拉斯 (Foras, 強壯男子); 阿斯莫代 (Asmoday, 三首、蛇尾、鵝足，騎龍); 加普 (Gaap, 人形，前有四位強王); 弗弗爾 (Furfur, 鹿首具天使翼；命令下才說真話)
Row 4: 馬可西亞斯 (Marchosias, 狼形具獅鷲翼與蛇尾，後化人形); 斯托拉斯 (Stolas, 戴冠的烏鴉，後化人形); 菲尼克斯 (Phenex, 鳳凰鳥聲，後化人形); 哈帕斯 (Halphas, 鴿形、聲音粗啞); 馬爾法斯 (Malphas, 烏鴉，後化人形)
Row 5: 勞姆 (Raum, 烏鴉，後化人形); 佛卡洛 (Focalor, 具獅鷲翼的人形); 維帕爾 (Vepar, 美人魚形); 薩布諾克 (Sabnock, 武裝兵士、獅首、騎蒼白馬); 夏克斯 (Shax, 鶴形、聲音嘶啞)
```

</details>

## 第 45 組

原始圖組 `exec-c535f37b-ed6a-4fd8-9b50-3abc0de6f7a1.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|維內|[PNG](../assets/portraits/demons/vine.png)|[WebP](../assets/portraits/thumbs/demons/vine.webp)|
|1×2|比夫龍斯|[PNG](../assets/portraits/demons/bifrons.png)|[WebP](../assets/portraits/thumbs/demons/bifrons.webp)|
|1×3|烏瓦爾|[PNG](../assets/portraits/demons/uvall.png)|[WebP](../assets/portraits/thumbs/demons/uvall.webp)|
|1×4|哈根提|[PNG](../assets/portraits/demons/haagenti.png)|[WebP](../assets/portraits/thumbs/demons/haagenti.webp)|
|1×5|克羅賽爾|[PNG](../assets/portraits/demons/crocell.png)|[WebP](../assets/portraits/thumbs/demons/crocell.webp)|
|2×1|弗卡斯|[PNG](../assets/portraits/demons/furcas.png)|[WebP](../assets/portraits/thumbs/demons/furcas.webp)|
|2×2|巴拉姆|[PNG](../assets/portraits/demons/balam.png)|[WebP](../assets/portraits/thumbs/demons/balam.webp)|
|2×3|阿洛刻斯|[PNG](../assets/portraits/demons/alloces.png)|[WebP](../assets/portraits/thumbs/demons/alloces.webp)|
|2×4|凱姆|[PNG](../assets/portraits/demons/caim.png)|[WebP](../assets/portraits/thumbs/demons/caim.webp)|
|2×5|穆爾穆爾|[PNG](../assets/portraits/demons/murmur.png)|[WebP](../assets/portraits/thumbs/demons/murmur.webp)|
|3×1|歐洛巴斯|[PNG](../assets/portraits/demons/orobas.png)|[WebP](../assets/portraits/thumbs/demons/orobas.webp)|
|3×2|格莫瑞|[PNG](../assets/portraits/demons/gremory.png)|[WebP](../assets/portraits/thumbs/demons/gremory.webp)|
|3×3|歐賽|[PNG](../assets/portraits/demons/ose.png)|[WebP](../assets/portraits/thumbs/demons/ose.webp)|
|3×4|艾米|[PNG](../assets/portraits/demons/amy.png)|[WebP](../assets/portraits/thumbs/demons/amy.webp)|
|3×5|歐利亞斯|[PNG](../assets/portraits/demons/oriax.png)|[WebP](../assets/portraits/thumbs/demons/oriax.webp)|
|4×1|瓦普拉|[PNG](../assets/portraits/demons/vapula.png)|[WebP](../assets/portraits/thumbs/demons/vapula.webp)|
|4×2|札岡|[PNG](../assets/portraits/demons/zagan.png)|[WebP](../assets/portraits/thumbs/demons/zagan.webp)|
|4×3|瓦拉克|[PNG](../assets/portraits/demons/valac.png)|[WebP](../assets/portraits/thumbs/demons/valac.webp)|
|4×4|安德拉斯|[PNG](../assets/portraits/demons/andras.png)|[WebP](../assets/portraits/thumbs/demons/andras.webp)|
|4×5|豪瑞斯|[PNG](../assets/portraits/demons/haures.png)|[WebP](../assets/portraits/thumbs/demons/haures.webp)|
|5×1|安德拉弗斯|[PNG](../assets/portraits/demons/andrealphus.png)|[WebP](../assets/portraits/thumbs/demons/andrealphus.webp)|
|5×2|西米耶斯|[PNG](../assets/portraits/demons/cimejes.png)|[WebP](../assets/portraits/thumbs/demons/cimejes.webp)|
|5×3|安杜西亞斯|[PNG](../assets/portraits/demons/amdusias.png)|[WebP](../assets/portraits/thumbs/demons/amdusias.webp)|
|5×4|貝利亞爾|[PNG](../assets/portraits/demons/belial_goetia.png)|[WebP](../assets/portraits/thumbs/demons/belial_goetia.webp)|
|5×5|德卡拉比亞|[PNG](../assets/portraits/demons/decarabia.png)|[WebP](../assets/portraits/thumbs/demons/decarabia.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. demons: medieval illuminated bestiary of fantastic beings and demons, distinct animal hybrids, no writing, no seals or glyphs. Follow each visual description.. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 維內 (Vine, 獅形、騎黑馬、手持蛇); 比夫龍斯 (Bifrons, 怪物形，後化人形); 烏瓦爾 (Uvall, 駱駝，後化男子); 哈根提 (Haagenti, 大牛具獅鷲翼，後化人形); 克羅賽爾 (Crocell, 帶天使翼的人)
Row 2: 弗卡斯 (Furcas, 騎馬的白髮長鬚老人、持叉); 巴拉姆 (Balam, 三首：牛、人、公羊；蛇尾、火眼); 阿洛刻斯 (Alloces, 騎馬的獅首戰士); 凱姆 (Caim, 鶇鳥，後化持劍男子); 穆爾穆爾 (Murmur, 騎獅鷲、戴公爵冠，前有樂隊)
Row 3: 歐洛巴斯 (Orobas, 馬形，後化人形); 格莫瑞 (Gremory, 美麗女子、戴公爵冠、騎駱駝); 歐賽 (Ose, 豹形，後化人形); 艾米 (Amy, 火焰，後化人形); 歐利亞斯 (Oriax, 騎獅的獅形男子、蛇尾)
Row 4: 瓦普拉 (Vapula, 獅鷲翼的獅子); 札岡 (Zagan, 牛首鷲翼，後化人形); 瓦拉克 (Valac, 騎雙頭龍的小男孩、具天使翼); 安德拉斯 (Andras, 烏鴉首天使、騎黑狼、持劍); 豪瑞斯 (Haures, 兇豹，後化人形)
Row 5: 安德拉弗斯 (Andrealphus, 孔雀，後化人形); 西米耶斯 (Cimejes, 勇士騎黑馬); 安杜西亞斯 (Amdusias, 獨角獸，後化人形); 貝利亞爾 (Belial, 兩位美麗天使坐火戰車而來); 德卡拉比亞 (Decarabia, 五芒星，後化人形)
```

</details>

## 第 46 組

原始圖組 `exec-f7d631d6-0655-45f2-8ed1-8a7acbb5282b.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|賽雷|[PNG](../assets/portraits/demons/seere.png)|[WebP](../assets/portraits/thumbs/demons/seere.webp)|
|1×2|丹塔林|[PNG](../assets/portraits/demons/dantalion.png)|[WebP](../assets/portraits/thumbs/demons/dantalion.webp)|
|1×3|安德洛馬利烏斯|[PNG](../assets/portraits/demons/andromalius.png)|[WebP](../assets/portraits/thumbs/demons/andromalius.webp)|
|1×4|跨傳統註記：帕祖祖|[PNG](../assets/portraits/demons/pazuzu_note.png)|[WebP](../assets/portraits/thumbs/demons/pazuzu_note.webp)|
|1×5|七宗罪與賓斯費爾德對照|[PNG](../assets/portraits/demons/binsfeld_note.png)|[WebP](../assets/portraits/thumbs/demons/binsfeld_note.webp)|
|2×1|瑪門|[PNG](../assets/portraits/demons/mammon.png)|[WebP](../assets/portraits/thumbs/demons/mammon.webp)|
|2×2|貝爾菲格|[PNG](../assets/portraits/demons/belphegor.png)|[WebP](../assets/portraits/thumbs/demons/belphegor.webp)|
|2×3|傲慢|[PNG](../assets/portraits/demons/sin_pride.png)|[WebP](../assets/portraits/thumbs/demons/sin_pride.webp)|
|2×4|貪婪|[PNG](../assets/portraits/demons/sin_greed.png)|[WebP](../assets/portraits/thumbs/demons/sin_greed.webp)|
|2×5|色慾|[PNG](../assets/portraits/demons/sin_lust.png)|[WebP](../assets/portraits/thumbs/demons/sin_lust.webp)|
|3×1|嫉妒|[PNG](../assets/portraits/demons/sin_envy.png)|[WebP](../assets/portraits/thumbs/demons/sin_envy.webp)|
|3×2|暴食|[PNG](../assets/portraits/demons/sin_gluttony.png)|[WebP](../assets/portraits/thumbs/demons/sin_gluttony.webp)|
|3×3|憤怒|[PNG](../assets/portraits/demons/sin_wrath.png)|[WebP](../assets/portraits/thumbs/demons/sin_wrath.webp)|
|3×4|懶惰|[PNG](../assets/portraits/demons/sin_sloth.png)|[WebP](../assets/portraits/thumbs/demons/sin_sloth.webp)|
|3×5|魔鬼與其使者|[PNG](../assets/portraits/demons/satans_angels.png)|[WebP](../assets/portraits/thumbs/demons/satans_angels.webp)|
|4×1|群（軍團）|[PNG](../assets/portraits/demons/legion.png)|[WebP](../assets/portraits/thumbs/demons/legion.webp)|
|4×2|阿格尼爾|[PNG](../assets/portraits/demons/agniel.png)|[WebP](../assets/portraits/thumbs/demons/agniel.webp)|
|4×3|阿米耶爾|[PNG](../assets/portraits/demons/ammiel.png)|[WebP](../assets/portraits/thumbs/demons/ammiel.webp)|
|4×4|阿爾奎爾／撒拉奎爾|[PNG](../assets/portraits/demons/arquiel.png)|[WebP](../assets/portraits/thumbs/demons/arquiel.webp)|
|4×5|阿拉齊爾|[PNG](../assets/portraits/demons/araziel.png)|[WebP](../assets/portraits/thumbs/demons/araziel.webp)|
|5×1|阿薩艾爾|[PNG](../assets/portraits/demons/asael.png)|[WebP](../assets/portraits/thumbs/demons/asael.webp)|
|5×2|阿斯貝爾|[PNG](../assets/portraits/demons/asbeel.png)|[WebP](../assets/portraits/thumbs/demons/asbeel.webp)|
|5×3|巴拉奎爾|[PNG](../assets/portraits/demons/baraquiel.png)|[WebP](../assets/portraits/thumbs/demons/baraquiel.webp)|
|5×4|艾克薩爾|[PNG](../assets/portraits/demons/echsael.png)|[WebP](../assets/portraits/thumbs/demons/echsael.webp)|
|5×5|加德列爾|[PNG](../assets/portraits/demons/gadreel.png)|[WebP](../assets/portraits/thumbs/demons/gadreel.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. demons: medieval illuminated bestiary of fantastic beings and demons, distinct animal hybrids, no writing, no seals or glyphs. Follow each visual description.. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 賽雷 (Seere, 騎翼馬的美男子); 丹塔林 (Dantalion, 多張男女面孔的人，手持書); 安德洛馬利烏斯 (Andromalius, 手持大蛇的男子); 跨傳統註記：帕祖祖 (Pazuzu, 美索不達米亞惡魔，不併入本頁); 七宗罪與賓斯費爾德對照 (Binsfeld (1589), 後期惡魔學分類・非正典)
Row 2: 瑪門 (Mammon, 賓斯費爾德對照中的貪婪); 貝爾菲格 (Belphegor, 賓斯費爾德對照中的懶惰); 傲慢 (Pride, 七宗罪・賓斯費爾德對照：路西法); 貪婪 (Greed, 七宗罪・賓斯費爾德對照：瑪門); 色慾 (Lust, 七宗罪・賓斯費爾德對照：阿斯摩太)
Row 3: 嫉妒 (Envy, 七宗罪・賓斯費爾德對照：利維坦); 暴食 (Gluttony, 七宗罪・賓斯費爾德對照：別西卜); 憤怒 (Wrath, 七宗罪・賓斯費爾德對照：撒但); 懶惰 (Sloth, 七宗罪・賓斯費爾德對照：貝爾菲格); 魔鬼與其使者 (The devil and his angels, 新約概稱・未列個別名單)
Row 4: 群（軍團） (Legion, 《馬可福音》5章的污靈自稱); 阿格尼爾 (Agniel, 後期名錄：魔法與召靈); 阿米耶爾 (Ammiel, 後期名錄：誘惑人類女子); 阿爾奎爾／撒拉奎爾 (Arquiel／Saraquiel, 守望者異寫：水之術); 阿拉齊爾 (Araziel, 後期守望者：「神是正午」)
Row 5: 阿薩艾爾 (Asael, 守望者名錄異寫); 阿斯貝爾 (Asbeel, 《以諾一書》69章：邪惡計謀); 巴拉奎爾 (Baraqiel, 守望者首領：星象知識); 艾克薩爾 (Echsael, 後期名錄：氣象知識); 加德列爾 (Gadreel, 《以諾一書》69章：兵器與夏娃)
```

</details>

## 第 47 組

原始圖組 `exec-fd49ef76-9a77-4ae2-a71c-000629dda1ac.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|卡斯代|[PNG](../assets/portraits/demons/cassday.png)|[WebP](../assets/portraits/thumbs/demons/cassday.webp)|
|1×2|卡斯賈|[PNG](../assets/portraits/demons/casja.png)|[WebP](../assets/portraits/thumbs/demons/casja.webp)|
|1×3|可卡貝爾|[PNG](../assets/portraits/demons/cocabel.png)|[WebP](../assets/portraits/thumbs/demons/cocabel.webp)|
|1×4|貝梅內爾|[PNG](../assets/portraits/demons/bemenel.png)|[WebP](../assets/portraits/thumbs/demons/bemenel.webp)|
|1×5|佩內繆|[PNG](../assets/portraits/demons/penemue.png)|[WebP](../assets/portraits/thumbs/demons/penemue.webp)|
|2×1|法爾馬洛斯|[PNG](../assets/portraits/demons/pharmaros.png)|[WebP](../assets/portraits/thumbs/demons/pharmaros.webp)|
|2×2|圖雷爾|[PNG](../assets/portraits/demons/turel.png)|[WebP](../assets/portraits/thumbs/demons/turel.webp)|
|2×3|烏西爾|[PNG](../assets/portraits/demons/usiel.png)|[WebP](../assets/portraits/thumbs/demons/usiel.webp)|
|2×4|伊圖里爾|[PNG](../assets/portraits/demons/ithuriel.png)|[WebP](../assets/portraits/thumbs/demons/ithuriel.webp)|
|2×5|澤豐|[PNG](../assets/portraits/demons/zephon.png)|[WebP](../assets/portraits/thumbs/demons/zephon.webp)|
|3×1|佛教世界|[PNG](../assets/portraits/buddhism/buddhism_note.png)|[WebP](../assets/portraits/thumbs/buddhism/buddhism_note.webp)|
|3×2|摩耶夫人|[PNG](../assets/portraits/buddhism/maya.png)|[WebP](../assets/portraits/thumbs/buddhism/maya.webp)|
|3×3|淨飯王|[PNG](../assets/portraits/buddhism/suddhodana.png)|[WebP](../assets/portraits/thumbs/buddhism/suddhodana.webp)|
|3×4|釋迦牟尼佛|[PNG](../assets/portraits/buddhism/siddhartha.png)|[WebP](../assets/portraits/thumbs/buddhism/siddhartha.webp)|
|3×5|耶輸陀羅|[PNG](../assets/portraits/buddhism/yashodhara.png)|[WebP](../assets/portraits/thumbs/buddhism/yashodhara.webp)|
|4×1|羅睺羅|[PNG](../assets/portraits/buddhism/rahula.png)|[WebP](../assets/portraits/thumbs/buddhism/rahula.webp)|
|4×2|藍毘尼誕生|[PNG](../assets/portraits/buddhism/lumbini.png)|[WebP](../assets/portraits/thumbs/buddhism/lumbini.webp)|
|4×3|四門出遊|[PNG](../assets/portraits/buddhism/four_sights.png)|[WebP](../assets/portraits/thumbs/buddhism/four_sights.webp)|
|4×4|踰城出家|[PNG](../assets/portraits/buddhism/renunciation.png)|[WebP](../assets/portraits/thumbs/buddhism/renunciation.webp)|
|4×5|魔羅|[PNG](../assets/portraits/buddhism/mara.png)|[WebP](../assets/portraits/thumbs/buddhism/mara.webp)|
|5×1|菩提樹|[PNG](../assets/portraits/buddhism/bodhi_tree.png)|[WebP](../assets/portraits/thumbs/buddhism/bodhi_tree.webp)|
|5×2|菩提伽耶成道|[PNG](../assets/portraits/buddhism/awakening.png)|[WebP](../assets/portraits/thumbs/buddhism/awakening.webp)|
|5×3|鹿野苑|[PNG](../assets/portraits/buddhism/deer_park.png)|[WebP](../assets/portraits/thumbs/buddhism/deer_park.webp)|
|5×4|初轉法輪|[PNG](../assets/portraits/buddhism/first_sermon.png)|[WebP](../assets/portraits/thumbs/buddhism/first_sermon.webp)|
|5×5|五比丘|[PNG](../assets/portraits/buddhism/five_ascetics.png)|[WebP](../assets/portraits/thumbs/buddhism/five_ascetics.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. demons: medieval illuminated bestiary of fantastic beings and demons, distinct animal hybrids, no writing, no seals or glyphs. Follow each visual description.. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 卡斯代 (Cassday, 後期天使／墮天使名錄); 卡斯賈 (Casja, 後期名錄：醫療技術); 可卡貝爾 (Kokabiel, 守望者首領：天文知識); 貝梅內爾 (Bemenel, 後期名錄：文字與文明); 佩內繆 (Penemue, 《以諾一書》69章：文字與知識)
Row 2: 法爾馬洛斯 (Pharmaros, 後期名錄：藥草與診療); 圖雷爾 (Turel, 守望者異寫：「神之岩」); 烏西爾 (Usiel, 後期守望者：「神的力量」); 伊圖里爾 (Ithuriel, 《失樂園》的天使（非墮天者）); 澤豐 (Zephon, 《失樂園》的天使（非墮天者）)
Row 3: 佛教世界 (Buddhism, 跨傳統導覽・非單一神譜); 摩耶夫人 (Māyādevī, 釋迦牟尼之母); 淨飯王 (Śuddhodana, 釋迦族首長・悉達多之父); 釋迦牟尼佛 (Siddhārtha Gautama, 歷史佛陀・佛教教法的導師); 耶輸陀羅 (Yaśodharā, 悉達多之妻・羅睺羅之母)
Row 4: 羅睺羅 (Rāhula, 佛陀之子・後出家為弟子); 藍毘尼誕生 (Lumbinī, 佛傳聖地・誕生); 四門出遊 (Four sights, 老人、病人、死者與出家人); 踰城出家 (Great Renunciation, 離開宮廷、尋求不死之道); 魔羅 (Māra, 欲界障礙與死亡的擬人格化)
Row 5: 菩提樹 (Bodhi tree, 菩提伽耶的覺悟之樹); 菩提伽耶成道 (Bodh Gayā, 覺悟・成佛); 鹿野苑 (Sārnāth／Isipatana, 初轉法輪的地點); 初轉法輪 (Dharmacakrapravartana, 中道、四聖諦與八正道); 五比丘 (Pañcavaggiya, 最初聞法的五位修行者)
```

</details>

## 第 48 組

原始圖組 `exec-4fb5d151-3028-4e37-b972-cf5186f1a301.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|般涅槃|[PNG](../assets/portraits/buddhism/parinirvana.png)|[WebP](../assets/portraits/thumbs/buddhism/parinirvana.webp)|
|1×2|拘尸那羅|[PNG](../assets/portraits/buddhism/kushinagar.png)|[WebP](../assets/portraits/thumbs/buddhism/kushinagar.webp)|
|1×3|核心教法|[PNG](../assets/portraits/buddhism/teachings_note.png)|[WebP](../assets/portraits/thumbs/buddhism/teachings_note.webp)|
|1×4|三寶|[PNG](../assets/portraits/buddhism/triple_gem.png)|[WebP](../assets/portraits/thumbs/buddhism/triple_gem.webp)|
|1×5|四聖諦|[PNG](../assets/portraits/buddhism/four_truths.png)|[WebP](../assets/portraits/thumbs/buddhism/four_truths.webp)|
|2×1|八正道|[PNG](../assets/portraits/buddhism/eightfold_path.png)|[WebP](../assets/portraits/thumbs/buddhism/eightfold_path.webp)|
|2×2|中道|[PNG](../assets/portraits/buddhism/middle_way.png)|[WebP](../assets/portraits/thumbs/buddhism/middle_way.webp)|
|2×3|緣起|[PNG](../assets/portraits/buddhism/dependent_origination.png)|[WebP](../assets/portraits/thumbs/buddhism/dependent_origination.webp)|
|2×4|三法印|[PNG](../assets/portraits/buddhism/three_marks.png)|[WebP](../assets/portraits/thumbs/buddhism/three_marks.webp)|
|2×5|業|[PNG](../assets/portraits/buddhism/karma.png)|[WebP](../assets/portraits/thumbs/buddhism/karma.webp)|
|3×1|輪迴|[PNG](../assets/portraits/buddhism/samsara.png)|[WebP](../assets/portraits/thumbs/buddhism/samsara.webp)|
|3×2|涅槃|[PNG](../assets/portraits/buddhism/nirvana.png)|[WebP](../assets/portraits/thumbs/buddhism/nirvana.webp)|
|3×3|佛陀弟子與僧團|[PNG](../assets/portraits/buddhism/sangha_note.png)|[WebP](../assets/portraits/thumbs/buddhism/sangha_note.webp)|
|3×4|舍利弗|[PNG](../assets/portraits/buddhism/sariputra.png)|[WebP](../assets/portraits/thumbs/buddhism/sariputra.webp)|
|3×5|目犍連|[PNG](../assets/portraits/buddhism/maudgalyayana.png)|[WebP](../assets/portraits/thumbs/buddhism/maudgalyayana.webp)|
|4×1|摩訶迦葉|[PNG](../assets/portraits/buddhism/mahakasyapa.png)|[WebP](../assets/portraits/thumbs/buddhism/mahakasyapa.webp)|
|4×2|阿難|[PNG](../assets/portraits/buddhism/ananda.png)|[WebP](../assets/portraits/thumbs/buddhism/ananda.webp)|
|4×3|優波離|[PNG](../assets/portraits/buddhism/upali.png)|[WebP](../assets/portraits/thumbs/buddhism/upali.webp)|
|4×4|阿那律|[PNG](../assets/portraits/buddhism/anuruddha.png)|[WebP](../assets/portraits/thumbs/buddhism/anuruddha.webp)|
|4×5|摩訶波闍波提|[PNG](../assets/portraits/buddhism/mahapajapati.png)|[WebP](../assets/portraits/thumbs/buddhism/mahapajapati.webp)|
|5×1|翅舍瞿曇彌|[PNG](../assets/portraits/buddhism/kisa_gotami.png)|[WebP](../assets/portraits/thumbs/buddhism/kisa_gotami.webp)|
|5×2|央掘魔羅|[PNG](../assets/portraits/buddhism/angulimala.png)|[WebP](../assets/portraits/thumbs/buddhism/angulimala.webp)|
|5×3|諸佛與五方佛|[PNG](../assets/portraits/buddhism/buddhas_note.png)|[WebP](../assets/portraits/thumbs/buddhism/buddhas_note.webp)|
|5×4|阿彌陀佛|[PNG](../assets/portraits/buddhism/amitabha.png)|[WebP](../assets/portraits/thumbs/buddhism/amitabha.webp)|
|5×5|藥師佛|[PNG](../assets/portraits/buddhism/medicine_buddha.png)|[WebP](../assets/portraits/thumbs/buddhism/medicine_buddha.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 般涅槃 (Parinirvāṇa, 佛陀最後行旅與入滅); 拘尸那羅 (Kuśinagara, 佛陀般涅槃聖地); 核心教法 (Dharma, 早期經典的共通修行框架); 三寶 (Triratna, 佛、法、僧); 四聖諦 (Catvāri āryasatyāni, 苦、集、滅、道)
Row 2: 八正道 (Āryāṣṭāṅgamārga, 戒、定、慧的中道修行); 中道 (Madhyamā pratipad, 遠離享樂與苦行兩端); 緣起 (Pratītyasamutpāda, 此有故彼有・條件性生起); 三法印 (Tilakkhaṇa, 無常、苦、無我); 業 (Karma／Kamma, 有意志行為及其果報)
Row 3: 輪迴 (Saṃsāra, 生死流轉); 涅槃 (Nirvāṇa／Nibbāna, 貪瞋癡止息・解脫); 佛陀弟子與僧團 (Saṅgha, 出家與在家傳承群體); 舍利弗 (Śāriputra, 智慧第一・佛陀上首弟子); 目犍連 (Maudgalyāyana, 神通第一・佛陀上首弟子)
Row 4: 摩訶迦葉 (Mahākāśyapa, 頭陀第一・第一次結集領導者); 阿難 (Ānanda, 多聞第一・佛陀侍者); 優波離 (Upāli, 持律第一・律藏傳承者); 阿那律 (Anuruddha, 天眼第一・佛陀堂弟); 摩訶波闍波提 (Mahāpajāpatī Gotamī, 第一位比丘尼傳統的核心人物)
Row 5: 翅舍瞿曇彌 (Kisāgotamī, 芥子譬喻中的喪子母親); 央掘魔羅 (Aṅgulimāla, 由殺人者轉為阿羅漢的改變故事); 諸佛與五方佛 (Buddhas, 三世佛、淨土與密教曼荼羅); 阿彌陀佛 (Amitābha／Amitāyus, 西方極樂世界教主); 藥師佛 (Bhaiṣajyaguru, 東方淨琉璃世界教主)
```

</details>

## 第 49 組

原始圖組 `exec-a9a7c7cd-5035-4b3b-af4d-675b49eafb7b.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|毘盧遮那佛|[PNG](../assets/portraits/buddhism/vairocana.png)|[WebP](../assets/portraits/thumbs/buddhism/vairocana.webp)|
|1×2|阿閦佛|[PNG](../assets/portraits/buddhism/akshobhya.png)|[WebP](../assets/portraits/thumbs/buddhism/akshobhya.webp)|
|1×3|寶生佛|[PNG](../assets/portraits/buddhism/ratnasambhava.png)|[WebP](../assets/portraits/thumbs/buddhism/ratnasambhava.webp)|
|1×4|不空成就佛|[PNG](../assets/portraits/buddhism/amoghasiddhi.png)|[WebP](../assets/portraits/thumbs/buddhism/amoghasiddhi.webp)|
|1×5|燃燈佛|[PNG](../assets/portraits/buddhism/dipankara.png)|[WebP](../assets/portraits/thumbs/buddhism/dipankara.webp)|
|2×1|彌勒|[PNG](../assets/portraits/buddhism/maitreya.png)|[WebP](../assets/portraits/thumbs/buddhism/maitreya.webp)|
|2×2|大乘菩薩|[PNG](../assets/portraits/buddhism/bodhisattvas_note.png)|[WebP](../assets/portraits/thumbs/buddhism/bodhisattvas_note.webp)|
|2×3|觀世音菩薩|[PNG](../assets/portraits/buddhism/avalokiteshvara.png)|[WebP](../assets/portraits/thumbs/buddhism/avalokiteshvara.webp)|
|2×4|文殊菩薩|[PNG](../assets/portraits/buddhism/manjushri.png)|[WebP](../assets/portraits/thumbs/buddhism/manjushri.webp)|
|2×5|普賢菩薩|[PNG](../assets/portraits/buddhism/samantabhadra.png)|[WebP](../assets/portraits/thumbs/buddhism/samantabhadra.webp)|
|3×1|地藏菩薩|[PNG](../assets/portraits/buddhism/ksitigarbha.png)|[WebP](../assets/portraits/thumbs/buddhism/ksitigarbha.webp)|
|3×2|大勢至菩薩|[PNG](../assets/portraits/buddhism/mahasthamaprapta.png)|[WebP](../assets/portraits/thumbs/buddhism/mahasthamaprapta.webp)|
|3×3|金剛手菩薩|[PNG](../assets/portraits/buddhism/vajrapani.png)|[WebP](../assets/portraits/thumbs/buddhism/vajrapani.webp)|
|3×4|度母|[PNG](../assets/portraits/buddhism/tara.png)|[WebP](../assets/portraits/thumbs/buddhism/tara.webp)|
|3×5|虛空藏菩薩|[PNG](../assets/portraits/buddhism/akasagarbha.png)|[WebP](../assets/portraits/thumbs/buddhism/akasagarbha.webp)|
|4×1|佛教重要經典|[PNG](../assets/portraits/buddhism/scriptures_note.png)|[WebP](../assets/portraits/thumbs/buddhism/scriptures_note.webp)|
|4×2|巴利三藏|[PNG](../assets/portraits/buddhism/pali_canon.png)|[WebP](../assets/portraits/thumbs/buddhism/pali_canon.webp)|
|4×3|法句經|[PNG](../assets/portraits/buddhism/dhammapada.png)|[WebP](../assets/portraits/thumbs/buddhism/dhammapada.webp)|
|4×4|法華經|[PNG](../assets/portraits/buddhism/lotus_sutra.png)|[WebP](../assets/portraits/thumbs/buddhism/lotus_sutra.webp)|
|4×5|心經|[PNG](../assets/portraits/buddhism/heart_sutra.png)|[WebP](../assets/portraits/thumbs/buddhism/heart_sutra.webp)|
|5×1|金剛經|[PNG](../assets/portraits/buddhism/diamond_sutra.png)|[WebP](../assets/portraits/thumbs/buddhism/diamond_sutra.webp)|
|5×2|華嚴經|[PNG](../assets/portraits/buddhism/avatamsaka_sutra.png)|[WebP](../assets/portraits/thumbs/buddhism/avatamsaka_sutra.webp)|
|5×3|淨土三經|[PNG](../assets/portraits/buddhism/pure_land_sutras.png)|[WebP](../assets/portraits/thumbs/buddhism/pure_land_sutras.webp)|
|5×4|維摩詰經|[PNG](../assets/portraits/buddhism/vimalakirti_sutra.png)|[WebP](../assets/portraits/thumbs/buddhism/vimalakirti_sutra.webp)|
|5×5|地藏菩薩本願經|[PNG](../assets/portraits/buddhism/ksitigarbha_sutra.png)|[WebP](../assets/portraits/thumbs/buddhism/ksitigarbha_sutra.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 毘盧遮那佛 (Vairocana, 遍照・華嚴與密教核心佛); 阿閦佛 (Akṣobhya, 不動如來・東方妙喜世界); 寶生佛 (Ratnasambhava, 密教五方佛・南方); 不空成就佛 (Amoghasiddhi, 密教五方佛・北方); 燃燈佛 (Dīpaṅkara, 過去佛・授記釋迦成佛)
Row 2: 彌勒 (Maitreya／Metteyya, 未來佛・現居兜率天的菩薩); 大乘菩薩 (Mahābodhisattvas, 以菩提心與利他行為核心); 觀世音菩薩 (Avalokiteśvara, 慈悲・聞聲救苦); 文殊菩薩 (Mañjuśrī, 般若智慧・常持智慧劍); 普賢菩薩 (Samantabhadra, 廣大行願・華嚴傳統)
Row 3: 地藏菩薩 (Kṣitigarbha, 悲願救度・地獄與亡者信仰); 大勢至菩薩 (Mahāsthāmaprāpta, 智慧光・阿彌陀佛脅侍); 金剛手菩薩 (Vajrapāṇi, 力量與護持・密教重要尊格); 度母 (Tārā, 救度母尊・藏傳重要女尊); 虛空藏菩薩 (Ākāśagarbha, 智慧、福德與虛空藏)
Row 4: 佛教重要經典 (Buddhist scriptures, 三藏與跨語言大藏經); 巴利三藏 (Tipiṭaka, 南傳上座部經、律、論藏); 法句經 (Dhammapada, 巴利小部的偈頌集); 法華經 (Saddharmapuṇḍarīka, 一乘、方便與久遠佛); 心經 (Prajñāpāramitāhṛdaya, 般若空性・五蘊皆空)
Row 5: 金剛經 (Vajracchedikā Prajñāpāramitā, 無住、離相與般若); 華嚴經 (Avataṃsaka, 法界緣起與菩薩行); 淨土三經 (Three Pure Land Sutras, 無量壽經、觀無量壽經、阿彌陀經); 維摩詰經 (Vimalakīrtinirdeśa, 居士維摩詰與不二法門); 地藏菩薩本願經 (Kṣitigarbha Sūtra, 東亞地藏、孝親與救苦經典)
```

</details>

## 第 50 組

原始圖組 `exec-ce5a1771-f4b4-4883-a2b8-9d4d468246d4.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|天龍八部|[PNG](../assets/portraits/buddhism/eight_classes.png)|[WebP](../assets/portraits/thumbs/buddhism/eight_classes.webp)|
|1×2|天眾|[PNG](../assets/portraits/buddhism/devas.png)|[WebP](../assets/portraits/thumbs/buddhism/devas.webp)|
|1×3|龍眾|[PNG](../assets/portraits/buddhism/nagas.png)|[WebP](../assets/portraits/thumbs/buddhism/nagas.webp)|
|1×4|夜叉眾|[PNG](../assets/portraits/buddhism/yakshas.png)|[WebP](../assets/portraits/thumbs/buddhism/yakshas.webp)|
|1×5|乾闥婆眾|[PNG](../assets/portraits/buddhism/gandharvas.png)|[WebP](../assets/portraits/thumbs/buddhism/gandharvas.webp)|
|2×1|阿修羅眾|[PNG](../assets/portraits/buddhism/asuras.png)|[WebP](../assets/portraits/thumbs/buddhism/asuras.webp)|
|2×2|迦樓羅眾|[PNG](../assets/portraits/buddhism/garudas.png)|[WebP](../assets/portraits/thumbs/buddhism/garudas.webp)|
|2×3|緊那羅眾|[PNG](../assets/portraits/buddhism/kinnaras.png)|[WebP](../assets/portraits/thumbs/buddhism/kinnaras.webp)|
|2×4|摩睺羅伽眾|[PNG](../assets/portraits/buddhism/mahoragas.png)|[WebP](../assets/portraits/thumbs/buddhism/mahoragas.webp)|
|2×5|四大天王|[PNG](../assets/portraits/buddhism/four_kings_note.png)|[WebP](../assets/portraits/thumbs/buddhism/four_kings_note.webp)|
|3×1|持國天王|[PNG](../assets/portraits/buddhism/dhritarashtra.png)|[WebP](../assets/portraits/thumbs/buddhism/dhritarashtra.webp)|
|3×2|增長天王|[PNG](../assets/portraits/buddhism/virudhaka.png)|[WebP](../assets/portraits/thumbs/buddhism/virudhaka.webp)|
|3×3|廣目天王|[PNG](../assets/portraits/buddhism/virupaksha.png)|[WebP](../assets/portraits/thumbs/buddhism/virupaksha.webp)|
|3×4|多聞天王／毘沙門天|[PNG](../assets/portraits/buddhism/vaishravana.png)|[WebP](../assets/portraits/thumbs/buddhism/vaishravana.webp)|
|3×5|帝釋天|[PNG](../assets/portraits/buddhism/sakka.png)|[WebP](../assets/portraits/thumbs/buddhism/sakka.webp)|
|4×1|梵天娑婆主|[PNG](../assets/portraits/buddhism/brahma_sahampati.png)|[WebP](../assets/portraits/thumbs/buddhism/brahma_sahampati.webp)|
|4×2|他化自在天魔羅|[PNG](../assets/portraits/buddhism/mara_deva.png)|[WebP](../assets/portraits/thumbs/buddhism/mara_deva.webp)|
|4×3|六道輪迴|[PNG](../assets/portraits/buddhism/six_realms.png)|[WebP](../assets/portraits/thumbs/buddhism/six_realms.webp)|
|4×4|地獄道|[PNG](../assets/portraits/buddhism/hell_realm.png)|[WebP](../assets/portraits/thumbs/buddhism/hell_realm.webp)|
|4×5|餓鬼道|[PNG](../assets/portraits/buddhism/hungry_ghost_realm.png)|[WebP](../assets/portraits/thumbs/buddhism/hungry_ghost_realm.webp)|
|5×1|畜生道|[PNG](../assets/portraits/buddhism/animal_realm.png)|[WebP](../assets/portraits/thumbs/buddhism/animal_realm.webp)|
|5×2|人道|[PNG](../assets/portraits/buddhism/human_realm.png)|[WebP](../assets/portraits/thumbs/buddhism/human_realm.webp)|
|5×3|阿修羅道|[PNG](../assets/portraits/buddhism/asura_realm.png)|[WebP](../assets/portraits/thumbs/buddhism/asura_realm.webp)|
|5×4|天道|[PNG](../assets/portraits/buddhism/deva_realm.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_realm.webp)|
|5×5|須彌山世界|[PNG](../assets/portraits/buddhism/mount_meru.png)|[WebP](../assets/portraits/thumbs/buddhism/mount_meru.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 天龍八部 (Eight classes of beings, 護法與聽法的八類非人眾); 天眾 (Deva, 輪迴中的天界眾生); 龍眾 (Nāga, 水域、雨與守護經法的非人眾); 夜叉眾 (Yakṣa, 地方自然靈與護法／威脅者); 乾闥婆眾 (Gandharva, 天界音樂與香氣相關眾生)
Row 2: 阿修羅眾 (Asura, 好鬥而有福力的非人眾); 迦樓羅眾 (Garuḍa, 巨大神鳥・龍族天敵與護法); 緊那羅眾 (Kiṃnara, 音樂與人獸複合形象的非人眾); 摩睺羅伽眾 (Mahoraga, 大腹行／大蛇形非人眾); 四大天王 (Caturmahārāja, 四方守護與佛法護持)
Row 3: 持國天王 (Dhṛtarāṣṭra, 東方守護・乾闥婆主); 增長天王 (Virūḍhaka, 南方守護・鳩槃荼主); 廣目天王 (Virūpākṣa, 西方守護・龍眾之主); 多聞天王／毘沙門天 (Vaiśravaṇa, 北方守護・夜叉主與財寶神); 帝釋天 (Śakra／Sakka, 忉利天主・護持佛法的天神)
Row 4: 梵天娑婆主 (Brahmā Sahampati, 勸請佛陀說法的梵天); 他化自在天魔羅 (Māra as deva, 欲界魔天的宇宙觀表述); 六道輪迴 (Ṣaḍgati, 天、人、阿修羅、畜生、餓鬼、地獄); 地獄道 (Naraka, 劇苦果報境界・非永恆刑罰); 餓鬼道 (Preta, 匱乏與貪著的果報境界)
Row 5: 畜生道 (Tiryagyoni, 愚癡、恐懼與互相吞食的生存境界); 人道 (Manuṣya, 苦樂參半、適合修行的境界); 阿修羅道 (Asura-gati, 競爭、嫉妒與戰鬥的境界); 天道 (Deva-gati, 福樂長壽但仍無常的境界); 須彌山世界 (Mount Sumeru, 古印度佛教宇宙中心模型)
```

</details>

## 第 51 組

原始圖組 `exec-5263015a-ca8b-44aa-986a-d724132ab2b6.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|兜率天|[PNG](../assets/portraits/buddhism/tushita.png)|[WebP](../assets/portraits/thumbs/buddhism/tushita.webp)|
|1×2|極樂世界|[PNG](../assets/portraits/buddhism/sukhavati.png)|[WebP](../assets/portraits/thumbs/buddhism/sukhavati.webp)|
|1×3|佛教主要傳承|[PNG](../assets/portraits/buddhism/traditions_note.png)|[WebP](../assets/portraits/thumbs/buddhism/traditions_note.webp)|
|1×4|部派佛教|[PNG](../assets/portraits/buddhism/trad_early_schools.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_early_schools.webp)|
|1×5|上座部佛教|[PNG](../assets/portraits/buddhism/trad_theravada.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_theravada.webp)|
|2×1|大乘佛教|[PNG](../assets/portraits/buddhism/trad_mahayana.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_mahayana.webp)|
|2×2|金剛乘／密教|[PNG](../assets/portraits/buddhism/trad_vajrayana.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_vajrayana.webp)|
|2×3|漢傳佛教|[PNG](../assets/portraits/buddhism/trad_chinese.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_chinese.webp)|
|2×4|藏傳佛教|[PNG](../assets/portraits/buddhism/trad_tibetan.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_tibetan.webp)|
|2×5|日本佛教|[PNG](../assets/portraits/buddhism/trad_japanese.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_japanese.webp)|
|3×1|東南亞上座部傳統|[PNG](../assets/portraits/buddhism/trad_southeast_asia.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_southeast_asia.webp)|
|3×2|禪宗|[PNG](../assets/portraits/buddhism/trad_chan.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_chan.webp)|
|3×3|淨土宗派與法門|[PNG](../assets/portraits/buddhism/trad_pure_land.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_pure_land.webp)|
|3×4|漢傳密教／唐密、東密與台密|[PNG](../assets/portraits/buddhism/trad_east_asian_esoteric.png)|[WebP](../assets/portraits/thumbs/buddhism/trad_east_asian_esoteric.webp)|
|3×5|阿含經|[PNG](../assets/portraits/buddhism/text_agamas.png)|[WebP](../assets/portraits/thumbs/buddhism/text_agamas.webp)|
|4×1|巴利五部尼柯耶|[PNG](../assets/portraits/buddhism/text_nikayas.png)|[WebP](../assets/portraits/thumbs/buddhism/text_nikayas.webp)|
|4×2|律藏|[PNG](../assets/portraits/buddhism/text_vinaya.png)|[WebP](../assets/portraits/thumbs/buddhism/text_vinaya.webp)|
|4×3|阿毘達磨|[PNG](../assets/portraits/buddhism/text_abhidharma.png)|[WebP](../assets/portraits/thumbs/buddhism/text_abhidharma.webp)|
|4×4|般若經典群|[PNG](../assets/portraits/buddhism/text_prajnaparamita.png)|[WebP](../assets/portraits/thumbs/buddhism/text_prajnaparamita.webp)|
|4×5|大般涅槃經（大乘）|[PNG](../assets/portraits/buddhism/text_nirvana.png)|[WebP](../assets/portraits/thumbs/buddhism/text_nirvana.webp)|
|5×1|楞伽經|[PNG](../assets/portraits/buddhism/text_lankavatara.png)|[WebP](../assets/portraits/thumbs/buddhism/text_lankavatara.webp)|
|5×2|解深密經|[PNG](../assets/portraits/buddhism/text_samdhinirmocana.png)|[WebP](../assets/portraits/thumbs/buddhism/text_samdhinirmocana.webp)|
|5×3|楞嚴經|[PNG](../assets/portraits/buddhism/text_shurangama.png)|[WebP](../assets/portraits/thumbs/buddhism/text_shurangama.webp)|
|5×4|圓覺經|[PNG](../assets/portraits/buddhism/text_perfect_enlightenment.png)|[WebP](../assets/portraits/thumbs/buddhism/text_perfect_enlightenment.webp)|
|5×5|藥師經|[PNG](../assets/portraits/buddhism/text_medicine.png)|[WebP](../assets/portraits/thumbs/buddhism/text_medicine.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 兜率天 (Tuṣita, 彌勒菩薩候補成佛之天界); 極樂世界 (Sukhāvatī, 阿彌陀佛西方淨土); 佛教主要傳承 (Buddhist traditions, 地域、語言與修行系統的多元發展); 部派佛教 (Early Buddhist schools, 佛滅後形成的多個部派與律藏傳承); 上座部佛教 (Theravāda, 巴利三藏傳承・南亞與東南亞)
Row 2: 大乘佛教 (Mahāyāna, 菩薩道與多系大乘經論); 金剛乘／密教 (Vajrayāna／Esoteric Buddhism, 真言、曼荼羅、灌頂與本尊瑜伽); 漢傳佛教 (Chinese Buddhism, 漢譯大藏經與東亞宗派母體); 藏傳佛教 (Tibetan Buddhism, 甘珠爾、丹珠爾與四大主要教派); 日本佛教 (Japanese Buddhism, 漢傳基礎上的本土宗派發展)
Row 3: 東南亞上座部傳統 (Southeast Asian Theravāda, 斯里蘭卡與東南亞的多地傳承); 禪宗 (Chan／Zen／Seon／Thiền, 以禪修與師資傳承為核心的東亞宗派); 淨土宗派與法門 (Pure Land traditions, 阿彌陀佛信仰、發願與念佛); 漢傳密教／唐密、東密與台密 (East Asian Esoteric Buddhism, 《大日經》《金剛頂經》系與兩部曼荼羅); 阿含經 (Āgama, 漢譯早期經藏四部合集)
Row 4: 巴利五部尼柯耶 (Five Nikāyas, 長部、中部、相應部、增支部、小部); 律藏 (Vinaya Piṭaka, 僧團戒律、羯磨與制度記錄); 阿毘達磨 (Abhidharma, 法相分類與教理系統化); 般若經典群 (Prajñāpāramitā, 空性與菩薩般若的多種篇幅經典); 大般涅槃經（大乘） (Mahāyāna Mahāparinirvāṇa Sūtra, 佛性、常樂我淨與如來常住)
Row 5: 楞伽經 (Laṅkāvatāra Sūtra, 唯心、如來藏與自證智); 解深密經 (Saṃdhinirmocana Sūtra, 三性、三無性與三轉法輪); 楞嚴經 (Śūraṅgama Sūtra, 漢傳禪修、心性與道場儀軌經典); 圓覺經 (Sūtra of Perfect Enlightenment, 十二菩薩問答與圓覺修行); 藥師經 (Bhaiṣajyaguru Sūtra, 藥師佛十二大願與東方淨土)
```

</details>

## 第 52 組

原始圖組 `exec-5545c366-4fc1-495d-9729-89657793ad20.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|大日經|[PNG](../assets/portraits/buddhism/text_maha_vairocana.png)|[WebP](../assets/portraits/thumbs/buddhism/text_maha_vairocana.webp)|
|1×2|金剛頂經系|[PNG](../assets/portraits/buddhism/text_vajrasekhara.png)|[WebP](../assets/portraits/thumbs/buddhism/text_vajrasekhara.webp)|
|1×3|蘇悉地羯羅經|[PNG](../assets/portraits/buddhism/text_susiddhikara.png)|[WebP](../assets/portraits/thumbs/buddhism/text_susiddhikara.webp)|
|1×4|漢文大藏經|[PNG](../assets/portraits/buddhism/text_chinese_canon.png)|[WebP](../assets/portraits/thumbs/buddhism/text_chinese_canon.webp)|
|1×5|甘珠爾|[PNG](../assets/portraits/buddhism/text_kangyur.png)|[WebP](../assets/portraits/thumbs/buddhism/text_kangyur.webp)|
|2×1|丹珠爾|[PNG](../assets/portraits/buddhism/text_tengyur.png)|[WebP](../assets/portraits/thumbs/buddhism/text_tengyur.webp)|
|2×2|六祖壇經|[PNG](../assets/portraits/buddhism/text_platform.png)|[WebP](../assets/portraits/thumbs/buddhism/text_platform.webp)|
|2×3|本生經／本生故事|[PNG](../assets/portraits/buddhism/text_jataka.png)|[WebP](../assets/portraits/thumbs/buddhism/text_jataka.webp)|
|2×4|彌蘭王問經|[PNG](../assets/portraits/buddhism/text_milinda.png)|[WebP](../assets/portraits/thumbs/buddhism/text_milinda.webp)|
|2×5|瑜伽師地論|[PNG](../assets/portraits/buddhism/text_yogacarabhumi.png)|[WebP](../assets/portraits/thumbs/buddhism/text_yogacarabhumi.webp)|
|3×1|中論|[PNG](../assets/portraits/buddhism/text_madhyamaka.png)|[WebP](../assets/portraits/thumbs/buddhism/text_madhyamaka.webp)|
|3×2|俱舍論|[PNG](../assets/portraits/buddhism/text_abhidharmakosha.png)|[WebP](../assets/portraits/thumbs/buddhism/text_abhidharmakosha.webp)|
|3×3|八方天至二十四諸天|[PNG](../assets/portraits/buddhism/deva_system_note.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_system_note.webp)|
|3×4|八方天|[PNG](../assets/portraits/buddhism/deva_eight_note.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_eight_note.webp)|
|3×5|十二天|[PNG](../assets/portraits/buddhism/deva_twelve_note.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_twelve_note.webp)|
|4×1|十六諸天|[PNG](../assets/portraits/buddhism/deva_sixteen_note.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_sixteen_note.webp)|
|4×2|二十諸天|[PNG](../assets/portraits/buddhism/deva_twenty_note.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_twenty_note.webp)|
|4×3|二十四諸天|[PNG](../assets/portraits/buddhism/deva_twentyfour_note.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_twentyfour_note.webp)|
|4×4|大梵天王|[PNG](../assets/portraits/buddhism/deva_mahabrahma.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_mahabrahma.webp)|
|4×5|密跡金剛|[PNG](../assets/portraits/buddhism/deva_secret_vajra.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_secret_vajra.webp)|
|5×1|摩醯首羅天|[PNG](../assets/portraits/buddhism/deva_mahesvara.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_mahesvara.webp)|
|5×2|散脂大將|[PNG](../assets/portraits/buddhism/deva_pancika.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_pancika.webp)|
|5×3|大辯才天|[PNG](../assets/portraits/buddhism/deva_sarasvati.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_sarasvati.webp)|
|5×4|大功德天／吉祥天|[PNG](../assets/portraits/buddhism/deva_lakshmi.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_lakshmi.webp)|
|5×5|韋馱天|[PNG](../assets/portraits/buddhism/deva_skanda.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_skanda.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 大日經 (Mahāvairocana Sūtra, 胎藏界與東亞密教核心經典); 金剛頂經系 (Vajraśekhara corpus, 金剛界曼荼羅與瑜伽密教經典群); 蘇悉地羯羅經 (Susiddhikara Sūtra, 真言行法、供養與悉地儀軌); 漢文大藏經 (Chinese Buddhist Canon, 經律論、譯經與東亞著述總集); 甘珠爾 (Kangyur, 藏譯佛語：律、經、密續與陀羅尼)
Row 2: 丹珠爾 (Tengyur, 印度論師註疏與學術論典藏譯集); 六祖壇經 (Platform Sūtra, 慧能敘事與南宗禪思想); 本生經／本生故事 (Jātaka, 佛陀過去世菩薩行故事集); 彌蘭王問經 (Milindapañha, 彌蘭王與那先比丘問答); 瑜伽師地論 (Yogācārabhūmi, 瑜伽行派修道與心識百科性論書)
Row 3: 中論 (Mūlamadhyamakakārikā, 龍樹的緣起性空論證); 俱舍論 (Abhidharmakośabhāṣya, 世親的阿毘達磨綱要與批判); 八方天至二十四諸天 (Directional and guardian deities, 密教方位護法與漢傳諸天名數); 八方天 (Eight directional deities, 東、南、西、北及四隅護方); 十二天 (Twelve devas, 八方加梵、地、日、月)
Row 4: 十六諸天 (Sixteen devas, 漢傳護法名冊之一・另有十六外護異說); 二十諸天 (Twenty devas, 十六諸天增日、月、龍王與閻摩羅王); 二十四諸天 (Twenty-four devas, 漢傳二十諸天再加入四尊的地方系統); 大梵天王 (Mahābrahmā, 十六／二十／二十四諸天之一); 密跡金剛 (Guhyapāda Vajra, 執金剛護法・十六諸天之一)
Row 5: 摩醯首羅天 (Maheśvara, 大自在天・十六諸天之一); 散脂大將 (Pāñcika, 夜叉大將・十六諸天之一); 大辯才天 (Sarasvatī, 智慧、辯才與音樂護法); 大功德天／吉祥天 (Śrī Mahādevī, 福德吉祥護法女神); 韋馱天 (Skanda, 僧坊與伽藍護法)
```

</details>

## 第 53 組

原始圖組 `exec-5619681a-9223-4b71-8f9d-e1ad387b734b.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|堅牢地神／地天|[PNG](../assets/portraits/buddhism/deva_earth.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_earth.webp)|
|1×2|菩提樹神|[PNG](../assets/portraits/buddhism/deva_bodhi_tree.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_bodhi_tree.webp)|
|1×3|鬼子母神|[PNG](../assets/portraits/buddhism/deva_hariti.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_hariti.webp)|
|1×4|摩利支天|[PNG](../assets/portraits/buddhism/deva_marici.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_marici.webp)|
|1×5|日宮天子／日天|[PNG](../assets/portraits/buddhism/deva_sun.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_sun.webp)|
|2×1|月宮天子／月天|[PNG](../assets/portraits/buddhism/deva_moon.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_moon.webp)|
|2×2|娑竭羅龍王|[PNG](../assets/portraits/buddhism/deva_sagara.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_sagara.webp)|
|2×3|閻摩羅王|[PNG](../assets/portraits/buddhism/deva_yama_king.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_yama_king.webp)|
|2×4|緊那羅王|[PNG](../assets/portraits/buddhism/deva_kinnara_king.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_kinnara_king.webp)|
|2×5|紫微大帝|[PNG](../assets/portraits/buddhism/deva_ziwei.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_ziwei.webp)|
|3×1|東嶽大帝|[PNG](../assets/portraits/buddhism/deva_dongyue.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_dongyue.webp)|
|3×2|雷神|[PNG](../assets/portraits/buddhism/deva_thunder.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_thunder.webp)|
|3×3|火天|[PNG](../assets/portraits/buddhism/deva_agni.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_agni.webp)|
|3×4|焰摩天|[PNG](../assets/portraits/buddhism/deva_yama_direction.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_yama_direction.webp)|
|3×5|羅剎天|[PNG](../assets/portraits/buddhism/deva_nirrti.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_nirrti.webp)|
|4×1|水天|[PNG](../assets/portraits/buddhism/deva_varuna.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_varuna.webp)|
|4×2|風天|[PNG](../assets/portraits/buddhism/deva_vayu.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_vayu.webp)|
|4×3|伊舍那天|[PNG](../assets/portraits/buddhism/deva_ishana.png)|[WebP](../assets/portraits/thumbs/buddhism/deva_ishana.webp)|
|4×4|千手觀音二十八部眾|[PNG](../assets/portraits/buddhism/att28_note.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_note.webp)|
|4×5|第一部・密跡金剛士等|[PNG](../assets/portraits/buddhism/att28_01.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_01.webp)|
|5×1|第二部・八部力士賞迦羅|[PNG](../assets/portraits/buddhism/att28_02.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_02.webp)|
|5×2|第三部・摩醯那羅延|[PNG](../assets/portraits/buddhism/att28_03.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_03.webp)|
|5×3|第四部・金剛羅陀迦毘羅|[PNG](../assets/portraits/buddhism/att28_04.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_04.webp)|
|5×4|第五部・婆馺娑樓羅|[PNG](../assets/portraits/buddhism/att28_05.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_05.webp)|
|5×5|第六部・滿善車缽真陀羅|[PNG](../assets/portraits/buddhism/att28_06.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_06.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 堅牢地神／地天 (Pṛthivī, 大地護法・十二天與十六諸天之一); 菩提樹神 (Bodhi-tree deity, 守護佛陀成道處的樹神); 鬼子母神 (Hārītī, 由害童夜叉轉為護童與護法者); 摩利支天 (Mārīcī, 光焰、隱形與行旅護法); 日宮天子／日天 (Sūrya／Āditya, 十二天及二十諸天中的日神)
Row 2: 月宮天子／月天 (Candra／Soma, 十二天及二十諸天中的月神); 娑竭羅龍王 (Sāgara Nāgarāja, 海龍王・二十諸天之一); 閻摩羅王 (Yama-rāja, 冥界審判形象・二十諸天之一); 緊那羅王 (Kiṃnara-rāja, 樂神之王・二十四諸天增列者); 紫微大帝 (Ziwei Dadi, 中國星辰神祇・部分二十四諸天名冊)
Row 3: 東嶽大帝 (Dongyue Dadi, 中國泰山冥府神・部分二十四諸天名冊); 雷神 (Thunder deity, 中國雷神・部分二十四諸天名冊); 火天 (Agni, 八方天東南方護法); 焰摩天 (Yama, 八方天南方護法); 羅剎天 (Nirṛti／Rākṣasa, 八方天西南方護法)
Row 4: 水天 (Varuṇa, 八方天西方護法); 風天 (Vāyu, 八方天西北方護法); 伊舍那天 (Īśāna, 八方天東北方護法); 千手觀音二十八部眾 (Twenty-eight attendant groups, 《千手陀羅尼經》護持受持者的二十八部); 第一部・密跡金剛士等 (Guhyaka Vajra group, 烏芻君荼、鴦俱尸等金剛力士)
Row 5: 第二部・八部力士賞迦羅 (Śaṅkara and strongmen, 八部力士護法); 第三部・摩醯那羅延 (Maheśvara–Nārāyaṇa group, 大自在與那羅延相關護法部); 第四部・金剛羅陀迦毘羅 (Vajra Rādhaka-Kapila group, 金剛護法部); 第五部・婆馺娑樓羅 (Vāsava-Asura group, 天神與阿修羅相關護法部); 第六部・滿善車缽真陀羅 (Pūrṇabhadra-Pañcāla group, 夜叉／護法名號組)
```

</details>

## 第 54 組

原始圖組 `exec-274af168-89b4-4f9a-8a07-11aad36c1740.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|第七部・薩遮摩和羅|[PNG](../assets/portraits/buddhism/att28_07.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_07.webp)|
|1×2|第八部・鳩闌單吒半祇羅|[PNG](../assets/portraits/buddhism/att28_08.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_08.webp)|
|1×3|第九部・畢婆伽羅王|[PNG](../assets/portraits/buddhism/att28_09.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_09.webp)|
|1×4|第十部・應德毘多薩和羅|[PNG](../assets/portraits/buddhism/att28_10.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_10.webp)|
|1×5|第十一部・梵摩三缽羅|[PNG](../assets/portraits/buddhism/att28_11.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_11.webp)|
|2×1|第十二部・五部淨居炎摩羅|[PNG](../assets/portraits/buddhism/att28_12.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_12.webp)|
|2×2|第十三部・釋王三十三|[PNG](../assets/portraits/buddhism/att28_13.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_13.webp)|
|2×3|第十四部・大辯功德婆怛那|[PNG](../assets/portraits/buddhism/att28_14.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_14.webp)|
|2×4|第十五部・提頭賴吒王|[PNG](../assets/portraits/buddhism/att28_15.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_15.webp)|
|2×5|第十六部・神母女等大力眾|[PNG](../assets/portraits/buddhism/att28_16.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_16.webp)|
|3×1|第十七部・毘樓勒叉王|[PNG](../assets/portraits/buddhism/att28_17.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_17.webp)|
|3×2|第十八部・毘樓博叉|[PNG](../assets/portraits/buddhism/att28_18.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_18.webp)|
|3×3|第十九部・毘沙門|[PNG](../assets/portraits/buddhism/att28_19.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_19.webp)|
|3×4|第二十部・金色孔雀王|[PNG](../assets/portraits/buddhism/att28_20.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_20.webp)|
|3×5|第二十一部・二十八部大仙眾|[PNG](../assets/portraits/buddhism/att28_21.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_21.webp)|
|4×1|第二十二部・摩尼跋陀羅|[PNG](../assets/portraits/buddhism/att28_22.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_22.webp)|
|4×2|第二十三部・散支大將弗羅婆|[PNG](../assets/portraits/buddhism/att28_23.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_23.webp)|
|4×3|第二十四部・難陀等龍王|[PNG](../assets/portraits/buddhism/att28_24.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_24.webp)|
|4×4|第二十五部・修羅乾闥婆等|[PNG](../assets/portraits/buddhism/att28_25.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_25.webp)|
|4×5|第二十六部・水火雷電神|[PNG](../assets/portraits/buddhism/att28_26.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_26.webp)|
|5×1|第二十七部・鳩槃荼王|[PNG](../assets/portraits/buddhism/att28_27.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_27.webp)|
|5×2|第二十八部・毘舍闍|[PNG](../assets/portraits/buddhism/att28_28.png)|[WebP](../assets/portraits/thumbs/buddhism/att28_28.webp)|
|5×3|胎藏界曼荼羅|[PNG](../assets/portraits/buddhism/womb_note.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_note.webp)|
|5×4|中臺八葉院|[PNG](../assets/portraits/buddhism/womb_center.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_center.webp)|
|5×5|遍知院|[PNG](../assets/portraits/buddhism/womb_universal_knowledge.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_universal_knowledge.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 第七部・薩遮摩和羅 (Satya-Mahā group, 陀羅尼經護法部); 第八部・鳩闌單吒半祇羅 (Kumbhāṇḍa-Pāñcika group, 鳩槃荼與夜叉將相關部); 第九部・畢婆伽羅王 (Pippala king group, 護法王部); 第十部・應德毘多薩和羅 (Virtuous guardian group, 具德護法部); 第十一部・梵摩三缽羅 (Brahmā-Saṃvara group, 梵天相關護法部)
Row 2: 第十二部・五部淨居炎摩羅 (Śuddhāvāsa-Yama group, 淨居天與炎摩羅相關眾); 第十三部・釋王三十三 (Śakra and the Thirty-three, 帝釋與三十三天眾); 第十四部・大辯功德婆怛那 (Sarasvatī-Śrī group, 辯才與功德女神相關部); 第十五部・提頭賴吒王 (Dhṛtarāṣṭra group, 東方持國天王部); 第十六部・神母女等大力眾 (Mother-goddess group, 神母女與大力眷屬)
Row 3: 第十七部・毘樓勒叉王 (Virūḍhaka group, 南方增長天王部); 第十八部・毘樓博叉 (Virūpākṣa group, 西方廣目天王部); 第十九部・毘沙門 (Vaiśravaṇa group, 北方多聞天王部); 第二十部・金色孔雀王 (Golden Peacock King, 孔雀護法王部); 第二十一部・二十八部大仙眾 (Twenty-eight great seers, 大仙眾部)
Row 4: 第二十二部・摩尼跋陀羅 (Maṇibhadra group, 寶賢夜叉將部); 第二十三部・散支大將弗羅婆 (Pāñcika general group, 散脂夜叉大將部); 第二十四部・難陀等龍王 (Nanda and dragon kings, 難陀、跋難陀、娑伽羅、伊缽羅龍眾); 第二十五部・修羅乾闥婆等 (Asura-Gandharva group, 阿修羅、乾闥婆、迦樓羅、緊那羅、摩睺羅伽); 第二十六部・水火雷電神 (Water, fire, thunder and lightning, 自然現象護法神眾)
Row 5: 第二十七部・鳩槃荼王 (Kumbhāṇḍa king, 鳩槃荼眾之王); 第二十八部・毘舍闍 (Piśāca group, 毘舍闍鬼神部); 胎藏界曼荼羅 (Garbhadhātu Maṇḍala, 《大日經》系・大悲胎藏生的十二大院); 中臺八葉院 (Central eight-petaled lotus court, 大日如來、四佛與四菩薩的中央院); 遍知院 (Court of Universal Knowledge, 三角遍知印與佛眼佛母之智德)
```

</details>

## 第 55 組

原始圖組 `exec-101baf20-55bf-41b5-bc90-7cb4d886b6a3.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|持明院|[PNG](../assets/portraits/buddhism/womb_vidyadhara.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_vidyadhara.webp)|
|1×2|觀音院|[PNG](../assets/portraits/buddhism/womb_avalokiteshvara.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_avalokiteshvara.webp)|
|1×3|金剛手院|[PNG](../assets/portraits/buddhism/womb_vajrapani.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_vajrapani.webp)|
|1×4|釋迦院|[PNG](../assets/portraits/buddhism/womb_sakyamuni.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_sakyamuni.webp)|
|1×5|文殊院|[PNG](../assets/portraits/buddhism/womb_manjushri.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_manjushri.webp)|
|2×1|除蓋障院|[PNG](../assets/portraits/buddhism/womb_sarvanivaranaviskambhin.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_sarvanivaranaviskambhin.webp)|
|2×2|地藏院|[PNG](../assets/portraits/buddhism/womb_ksitigarbha.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_ksitigarbha.webp)|
|2×3|虛空藏院|[PNG](../assets/portraits/buddhism/womb_akasagarbha.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_akasagarbha.webp)|
|2×4|蘇悉地院|[PNG](../assets/portraits/buddhism/womb_susiddhi.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_susiddhi.webp)|
|2×5|外金剛部院|[PNG](../assets/portraits/buddhism/womb_outer_vajra.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_outer_vajra.webp)|
|3×1|寶幢如來|[PNG](../assets/portraits/buddhism/womb_ratnaketu.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_ratnaketu.webp)|
|3×2|開敷華王如來|[PNG](../assets/portraits/buddhism/womb_samkusumitaraja.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_samkusumitaraja.webp)|
|3×3|天鼓雷音如來|[PNG](../assets/portraits/buddhism/womb_divyadundubhi.png)|[WebP](../assets/portraits/thumbs/buddhism/womb_divyadundubhi.webp)|
|3×4|明王與忿怒尊|[PNG](../assets/portraits/buddhism/myoo_note.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_note.webp)|
|3×5|不動明王|[PNG](../assets/portraits/buddhism/myoo_acala.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_acala.webp)|
|4×1|降三世明王|[PNG](../assets/portraits/buddhism/myoo_trailokyavijaya.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_trailokyavijaya.webp)|
|4×2|軍荼利明王|[PNG](../assets/portraits/buddhism/myoo_kundali.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_kundali.webp)|
|4×3|大威德明王|[PNG](../assets/portraits/buddhism/myoo_yamantaka.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_yamantaka.webp)|
|4×4|金剛夜叉明王|[PNG](../assets/portraits/buddhism/myoo_vajrayaksha.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_vajrayaksha.webp)|
|4×5|烏樞沙摩明王／穢跡金剛|[PNG](../assets/portraits/buddhism/myoo_ucchusma.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_ucchusma.webp)|
|5×1|大笑金剛明王|[PNG](../assets/portraits/buddhism/myoo_great_laughter.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_great_laughter.webp)|
|5×2|大輪金剛明王|[PNG](../assets/portraits/buddhism/myoo_great_wheel.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_great_wheel.webp)|
|5×3|無能勝金剛明王|[PNG](../assets/portraits/buddhism/myoo_invincible.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_invincible.webp)|
|5×4|馬頭明王／馬頭觀音|[PNG](../assets/portraits/buddhism/myoo_hayagriva.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_hayagriva.webp)|
|5×5|步擲金剛明王|[PNG](../assets/portraits/buddhism/myoo_foot_hurled.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_foot_hurled.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 持明院 (Vidyādhara court, 般若菩薩與忿怒明王的五大院); 觀音院 (Avalokiteśvara court, 蓮華部・大悲救度); 金剛手院 (Vajrapāṇi court, 金剛部・如來智德); 釋迦院 (Śākyamuni court, 大日如來化現的教化身); 文殊院 (Mañjuśrī court, 妙慧與觀照智)
Row 2: 除蓋障院 (Obstacle-removing court, 斷除五蓋與煩惱的智用); 地藏院 (Kṣitigarbha court, 拔苦與救度惡趣); 虛空藏院 (Ākāśagarbha court, 福德、智慧與自在施與); 蘇悉地院 (Susiddhi court, 妙成就與利他事業圓滿); 外金剛部院 (Outer Vajra court, 最外院・攝納諸天與世間神)
Row 3: 寶幢如來 (Ratnaketu, 中臺八葉院東方佛); 開敷華王如來 (Saṃkusumitarāja, 中臺八葉院南方佛); 天鼓雷音如來 (Divyadundubhimeghanirghoṣa, 中臺八葉院北方佛); 明王與忿怒尊 (Vidyārāja, 密教以智慧威力調伏障礙的教令輪身); 不動明王 (Acala／Fudō Myōō, 五大明王中央・大日如來教令輪身)
Row 4: 降三世明王 (Trailokyavijaya, 五大明王東方・降伏三界煩惱); 軍荼利明王 (Kuṇḍalī, 五大明王南方・甘露與降障); 大威德明王 (Yamāntaka, 五大明王西方・降伏死魔); 金剛夜叉明王 (Vajrayakṣa, 五大明王北方・東密系); 烏樞沙摩明王／穢跡金剛 (Ucchuṣma, 淨除不淨・台密五大明王異說)
Row 5: 大笑金剛明王 (Mahāhāsa Vajrarāja, 八大金剛明王異本・虛空藏化現); 大輪金剛明王 (Mahācakra Vajrarāja, 八大金剛明王異本・彌勒化現); 無能勝金剛明王 (Aparājita Vajrarāja, 八大金剛明王異本・地藏／釋迦系); 馬頭明王／馬頭觀音 (Hayagrīva, 觀音系忿怒尊・八大明王之一); 步擲金剛明王 (Padanikṣepa Vajrarāja, 八大金剛明王異本・普賢化現)
```

</details>

## 第 56 組

原始圖組 `exec-fc321ac0-98d6-4c37-8a89-3dcbfb9ede91.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|愛染明王|[PNG](../assets/portraits/buddhism/myoo_aizen.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_aizen.webp)|
|1×2|孔雀明王|[PNG](../assets/portraits/buddhism/myoo_mahamayuri.png)|[WebP](../assets/portraits/thumbs/buddhism/myoo_mahamayuri.webp)|
|1×3|佛教護法神|[PNG](../assets/portraits/buddhism/guardian_note.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_note.webp)|
|1×4|藥師十二神將|[PNG](../assets/portraits/buddhism/yaksha12_note.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_note.webp)|
|1×5|宮毘羅大將|[PNG](../assets/portraits/buddhism/yaksha12_kumbhira.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_kumbhira.webp)|
|2×1|伐折羅大將|[PNG](../assets/portraits/buddhism/yaksha12_vajra.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_vajra.webp)|
|2×2|迷企羅大將|[PNG](../assets/portraits/buddhism/yaksha12_mihira.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_mihira.webp)|
|2×3|安底羅大將|[PNG](../assets/portraits/buddhism/yaksha12_andira.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_andira.webp)|
|2×4|頞儞羅大將|[PNG](../assets/portraits/buddhism/yaksha12_anila.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_anila.webp)|
|2×5|珊底羅大將|[PNG](../assets/portraits/buddhism/yaksha12_sandila.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_sandila.webp)|
|3×1|因達羅大將|[PNG](../assets/portraits/buddhism/yaksha12_indra.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_indra.webp)|
|3×2|波夷羅大將|[PNG](../assets/portraits/buddhism/yaksha12_pajra.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_pajra.webp)|
|3×3|摩虎羅大將|[PNG](../assets/portraits/buddhism/yaksha12_makura.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_makura.webp)|
|3×4|真達羅大將|[PNG](../assets/portraits/buddhism/yaksha12_sindura.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_sindura.webp)|
|3×5|招杜羅大將|[PNG](../assets/portraits/buddhism/yaksha12_catura.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_catura.webp)|
|4×1|毘羯羅大將|[PNG](../assets/portraits/buddhism/yaksha12_vikarala.png)|[WebP](../assets/portraits/thumbs/buddhism/yaksha12_vikarala.webp)|
|4×2|漢傳與日本寺院護法|[PNG](../assets/portraits/buddhism/east_guardian_note.png)|[WebP](../assets/portraits/thumbs/buddhism/east_guardian_note.webp)|
|4×3|伽藍神／伽藍菩薩|[PNG](../assets/portraits/buddhism/sangharama_guardian.png)|[WebP](../assets/portraits/thumbs/buddhism/sangharama_guardian.webp)|
|4×4|關帝伽藍|[PNG](../assets/portraits/buddhism/guandi_guardian.png)|[WebP](../assets/portraits/thumbs/buddhism/guandi_guardian.webp)|
|4×5|金剛力士／仁王|[PNG](../assets/portraits/buddhism/nio_note.png)|[WebP](../assets/portraits/thumbs/buddhism/nio_note.webp)|
|5×1|阿形金剛力士|[PNG](../assets/portraits/buddhism/nio_agyo.png)|[WebP](../assets/portraits/thumbs/buddhism/nio_agyo.webp)|
|5×2|吽形金剛力士|[PNG](../assets/portraits/buddhism/nio_ungyo.png)|[WebP](../assets/portraits/thumbs/buddhism/nio_ungyo.webp)|
|5×3|八幡大菩薩|[PNG](../assets/portraits/buddhism/hachiman_bodhisattva.png)|[WebP](../assets/portraits/thumbs/buddhism/hachiman_bodhisattva.webp)|
|5×4|藏傳佛教護法|[PNG](../assets/portraits/buddhism/tibetan_guardian_note.png)|[WebP](../assets/portraits/thumbs/buddhism/tibetan_guardian_note.webp)|
|5×5|大黑天／瑪哈嘎拉|[PNG](../assets/portraits/buddhism/guardian_mahakala.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_mahakala.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 愛染明王 (Rāgarāja, 轉欲染為菩提的東亞密教忿怒尊); 孔雀明王 (Mahāmāyūrī, 息災、除毒與孔雀佛母); 佛教護法神 (Dharmapāla／Dharma protector, 護持佛法、道場與修行者的跨傳統總覽); 藥師十二神將 (Twelve Yakṣa Generals, 《藥師經》誓護持名供養者的十二位夜叉大將); 宮毘羅大將 (Kumbhīra, 十二神將第一・日本後世配子鼠)
Row 2: 伐折羅大將 (Vajra, 十二神將第二・日本後世配丑牛); 迷企羅大將 (Mihira／Mekhila, 十二神將第三・日本後世配寅虎); 安底羅大將 (Andira, 十二神將第四・日本後世配卯兔); 頞儞羅大將 (Anila, 十二神將第五・日本後世配辰龍); 珊底羅大將 (Sandila, 十二神將第六・日本後世配巳蛇)
Row 3: 因達羅大將 (Indra, 十二神將第七・日本後世配午馬); 波夷羅大將 (Pajra／Pāyila, 十二神將第八・日本後世配未羊); 摩虎羅大將 (Makura, 十二神將第九・日本後世配申猴); 真達羅大將 (Sindura, 十二神將第十・日本後世配酉雞); 招杜羅大將 (Catura, 十二神將第十一・日本後世配戌狗)
Row 4: 毘羯羅大將 (Vikarāla, 十二神將第十二・日本後世配亥豬); 漢傳與日本寺院護法 (East Asian temple guardians, 伽藍、山門與神佛習合的地方發展); 伽藍神／伽藍菩薩 (Saṅghārāma guardian, 寺院境域與僧團的護法泛稱); 關帝伽藍 (Guān Dì as Sangharama guardian, 關羽進入中國佛教寺院護法的後世傳統); 金剛力士／仁王 (Kongō Rikishi／Niō, 日本寺院山門常見的一對護門力士)
Row 5: 阿形金剛力士 (A-gyō, 張口發阿音的仁王); 吽形金剛力士 (Un-gyō, 閉口表吽音的仁王); 八幡大菩薩 (Hachiman Daibosatsu, 日本神佛習合的國家與武家護法); 藏傳佛教護法 (Tibetan Buddhist protectors, 智慧護法與世間誓願護法的多系傳承); 大黑天／瑪哈嘎拉 (Mahākāla, 多種密續與教派的智慧護法)
```

</details>

## 第 57 組

原始圖組 `exec-3aa5fe98-b05c-4ab1-b2fd-caa7889ee847.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|吉祥天母／班丹拉姆|[PNG](../assets/portraits/buddhism/guardian_palden_lhamo.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_palden_lhamo.webp)|
|1×2|閻魔法王|[PNG](../assets/portraits/buddhism/guardian_yama_dharmaraja.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_yama_dharmaraja.webp)|
|1×3|具誓甲護法／貝格孜|[PNG](../assets/portraits/buddhism/guardian_begtse.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_begtse.webp)|
|1×4|一髻佛母|[PNG](../assets/portraits/buddhism/guardian_ekajati.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_ekajati.webp)|
|1×5|羅睺羅護法|[PNG](../assets/portraits/buddhism/guardian_rahula.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_rahula.webp)|
|2×1|金剛善護／多傑列巴|[PNG](../assets/portraits/buddhism/guardian_dorje_legpa.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_dorje_legpa.webp)|
|2×2|白哈爾王|[PNG](../assets/portraits/buddhism/guardian_pehar.png)|[WebP](../assets/portraits/thumbs/buddhism/guardian_pehar.webp)|
|2×3|佛陀十大弟子|[PNG](../assets/portraits/buddhism/ten_disciples_note.png)|[WebP](../assets/portraits/thumbs/buddhism/ten_disciples_note.webp)|
|2×4|須菩提|[PNG](../assets/portraits/buddhism/subhuti.png)|[WebP](../assets/portraits/thumbs/buddhism/subhuti.webp)|
|2×5|富樓那彌多羅尼子|[PNG](../assets/portraits/buddhism/purna.png)|[WebP](../assets/portraits/thumbs/buddhism/purna.webp)|
|3×1|摩訶迦旃延|[PNG](../assets/portraits/buddhism/mahakatyayana.png)|[WebP](../assets/portraits/thumbs/buddhism/mahakatyayana.webp)|
|3×2|十六羅漢／十六尊者|[PNG](../assets/portraits/buddhism/arhats16_note.png)|[WebP](../assets/portraits/thumbs/buddhism/arhats16_note.webp)|
|3×3|賓度羅跋囉惰闍|[PNG](../assets/portraits/buddhism/arhat_pindola.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_pindola.webp)|
|3×4|迦諾迦伐蹉|[PNG](../assets/portraits/buddhism/arhat_kanakavatsa.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_kanakavatsa.webp)|
|3×5|迦諾迦跋釐墮闍|[PNG](../assets/portraits/buddhism/arhat_kanakabharadvaja.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_kanakabharadvaja.webp)|
|4×1|蘇頻陀|[PNG](../assets/portraits/buddhism/arhat_subinda.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_subinda.webp)|
|4×2|諾距羅|[PNG](../assets/portraits/buddhism/arhat_nakula.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_nakula.webp)|
|4×3|跋陀羅|[PNG](../assets/portraits/buddhism/arhat_bhadra.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_bhadra.webp)|
|4×4|迦理迦|[PNG](../assets/portraits/buddhism/arhat_kalika.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_kalika.webp)|
|4×5|伐闍羅弗多羅|[PNG](../assets/portraits/buddhism/arhat_vajraputra.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_vajraputra.webp)|
|5×1|戍博迦|[PNG](../assets/portraits/buddhism/arhat_jivaka.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_jivaka.webp)|
|5×2|半託迦|[PNG](../assets/portraits/buddhism/arhat_panthaka.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_panthaka.webp)|
|5×3|那伽犀那|[PNG](../assets/portraits/buddhism/arhat_nagasena.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_nagasena.webp)|
|5×4|因揭陀|[PNG](../assets/portraits/buddhism/arhat_angaja.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_angaja.webp)|
|5×5|伐那婆斯|[PNG](../assets/portraits/buddhism/arhat_vanavasin.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_vanavasin.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 吉祥天母／班丹拉姆 (Śrī Devī／Palden Lhamo, 藏傳重要女性智慧護法); 閻魔法王 (Yama Dharmarāja, 格魯派尤重的智慧護法與大威德眷屬); 具誓甲護法／貝格孜 (Begtse Chen, 紅色甲冑戰神形護法); 一髻佛母 (Ekajaṭī, 寧瑪與密教伏藏傳承的重要護法); 羅睺羅護法 (Rāhula／Za Rāhula, 寧瑪重要世間護法・九首蛇身與千眼形象)
Row 2: 金剛善護／多傑列巴 (Dorje Legpa, 寧瑪伏藏與工藝傳承的世間護法); 白哈爾王 (Pehar Gyalpo, 桑耶寺與乃瓊傳統的世間護法); 佛陀十大弟子 (Ten Great Disciples, 漢傳常見的十位代表弟子名單); 須菩提 (Subhūti, 解空第一・般若經典重要對話者); 富樓那彌多羅尼子 (Pūrṇa Maitrāyaṇīputra／Puṇṇa Mantānīputta, 說法第一・弘法比丘)
Row 3: 摩訶迦旃延 (Mahākātyāyana／Mahākaccāna, 論議第一・善於廣解略說); 十六羅漢／十六尊者 (Sixteen Arhats, 玄奘譯《法住記》的護持正法者); 賓度羅跋囉惰闍 (Piṇḍola Bhāradvāja, 十六羅漢第一・西瞿陀尼洲); 迦諾迦伐蹉 (Kanakavatsa, 十六羅漢第二・迦濕彌羅國); 迦諾迦跋釐墮闍 (Kanakabhāradvāja, 十六羅漢第三・東勝身洲)
Row 4: 蘇頻陀 (Subinda／Śobhita, 十六羅漢第四・北俱盧洲); 諾距羅 (Nakula, 十六羅漢第五・南贍部洲); 跋陀羅 (Bhadra, 十六羅漢第六・耽沒羅洲); 迦理迦 (Kālika, 十六羅漢第七・僧伽荼洲); 伐闍羅弗多羅 (Vajraputra, 十六羅漢第八・缽刺拏洲)
Row 5: 戍博迦 (Jīvaka／Śvaka, 十六羅漢第九・香醉山); 半託迦 (Panthaka, 十六羅漢第十・三十三天); 那伽犀那 (Nāgasena, 十六羅漢第十二・半度波山); 因揭陀 (Aṅgaja／Iṅgata, 十六羅漢第十三・廣脅山); 伐那婆斯 (Vanavāsin, 十六羅漢第十四・可住山)
```

</details>

## 第 58 組

原始圖組 `exec-743f817e-1255-449c-85ae-3c76909cd512.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|阿氏多|[PNG](../assets/portraits/buddhism/arhat_ajita.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_ajita.webp)|
|1×2|注荼半託迦|[PNG](../assets/portraits/buddhism/arhat_cudapanthaka.png)|[WebP](../assets/portraits/thumbs/buddhism/arhat_cudapanthaka.webp)|
|1×3|八大菩薩曼荼羅|[PNG](../assets/portraits/buddhism/eight_bodhisattvas_note.png)|[WebP](../assets/portraits/thumbs/buddhism/eight_bodhisattvas_note.webp)|
|1×4|除蓋障菩薩|[PNG](../assets/portraits/buddhism/sarvanivaranaviskambhin.png)|[WebP](../assets/portraits/thumbs/buddhism/sarvanivaranaviskambhin.webp)|
|1×5|佛三身|[PNG](../assets/portraits/buddhism/trikaya_note.png)|[WebP](../assets/portraits/thumbs/buddhism/trikaya_note.webp)|
|2×1|法身|[PNG](../assets/portraits/buddhism/dharmakaya.png)|[WebP](../assets/portraits/thumbs/buddhism/dharmakaya.webp)|
|2×2|報身|[PNG](../assets/portraits/buddhism/sambhogakaya.png)|[WebP](../assets/portraits/thumbs/buddhism/sambhogakaya.webp)|
|2×3|化身／應身|[PNG](../assets/portraits/buddhism/nirmanakaya.png)|[WebP](../assets/portraits/thumbs/buddhism/nirmanakaya.webp)|
|2×4|五蘊|[PNG](../assets/portraits/buddhism/aggregates_note.png)|[WebP](../assets/portraits/thumbs/buddhism/aggregates_note.webp)|
|2×5|色蘊|[PNG](../assets/portraits/buddhism/aggregate_form.png)|[WebP](../assets/portraits/thumbs/buddhism/aggregate_form.webp)|
|3×1|受蘊|[PNG](../assets/portraits/buddhism/aggregate_feeling.png)|[WebP](../assets/portraits/thumbs/buddhism/aggregate_feeling.webp)|
|3×2|想蘊|[PNG](../assets/portraits/buddhism/aggregate_perception.png)|[WebP](../assets/portraits/thumbs/buddhism/aggregate_perception.webp)|
|3×3|行蘊|[PNG](../assets/portraits/buddhism/aggregate_formations.png)|[WebP](../assets/portraits/thumbs/buddhism/aggregate_formations.webp)|
|3×4|識蘊|[PNG](../assets/portraits/buddhism/aggregate_consciousness.png)|[WebP](../assets/portraits/thumbs/buddhism/aggregate_consciousness.webp)|
|3×5|十二支緣起|[PNG](../assets/portraits/buddhism/nidana_note.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_note.webp)|
|4×1|無明|[PNG](../assets/portraits/buddhism/nidana_ignorance.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_ignorance.webp)|
|4×2|行|[PNG](../assets/portraits/buddhism/nidana_formations.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_formations.webp)|
|4×3|識|[PNG](../assets/portraits/buddhism/nidana_consciousness.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_consciousness.webp)|
|4×4|名色|[PNG](../assets/portraits/buddhism/nidana_name_form.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_name_form.webp)|
|4×5|六入|[PNG](../assets/portraits/buddhism/nidana_six_senses.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_six_senses.webp)|
|5×1|觸|[PNG](../assets/portraits/buddhism/nidana_contact.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_contact.webp)|
|5×2|受|[PNG](../assets/portraits/buddhism/nidana_feeling.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_feeling.webp)|
|5×3|愛|[PNG](../assets/portraits/buddhism/nidana_craving.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_craving.webp)|
|5×4|取|[PNG](../assets/portraits/buddhism/nidana_clinging.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_clinging.webp)|
|5×5|有|[PNG](../assets/portraits/buddhism/nidana_becoming.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_becoming.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 阿氏多 (Ajita, 十六羅漢第十五・鷲峰山); 注荼半託迦 (Cūḍapanthaka, 十六羅漢第十六・持軸山); 八大菩薩曼荼羅 (Maṇḍala of the Eight Great Bodhisattvas, 釋迦牟尼與八位大菩薩的經典曼荼羅); 除蓋障菩薩 (Sarvanīvaraṇaviṣkambhin, 清除障礙與五蓋的大菩薩); 佛三身 (Trikāya, 大乘佛教對佛果的三種面向)
Row 2: 法身 (Dharmakāya, 覺悟實相與諸佛共同清淨自性); 報身 (Saṃbhogakāya, 菩薩所見的受用與莊嚴佛身); 化身／應身 (Nirmāṇakāya, 在世間示現並施行佛事的佛身); 五蘊 (Pañcakkhandhā／Pañcaskandhā, 色、受、想、行、識；分析經驗而非五位神祇); 色蘊 (Rūpa, 物質形色)
Row 3: 受蘊 (Vedanā, 苦、樂與不苦不樂的感受); 想蘊 (Saññā, 辨認與表象); 行蘊 (Saṅkhārā, 意志造作與有條件形成的活動); 識蘊 (Viññāṇa, 依感官與對象而有的識知); 十二支緣起 (Paṭiccasamuppāda／Pratītyasamutpāda, 依條件生起與止息的十二個支分)
Row 4: 無明 (Avijjā, 不如實知四聖諦); 行 (Saṅkhārā, 身、語、意的造作); 識 (Viññāṇa, 緣起中的識); 名色 (Nāmarūpa, 心理與物質面向); 六入 (Saḷāyatana, 眼、耳、鼻、舌、身、意六處)
Row 5: 觸 (Phassa, 感官、對象與識相遇); 受 (Vedanā, 依觸而生的感受); 愛 (Taṇhā, 對感官與存在的渴愛); 取 (Upādāna, 攀取與執取); 有 (Bhava, 欲、色、無色三種存在脈絡)
```

</details>

## 第 59 組

原始圖組 `exec-c11ac20b-c83d-4689-b2ed-5c33a0dc5998.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|生|[PNG](../assets/portraits/buddhism/nidana_birth.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_birth.webp)|
|1×2|老死|[PNG](../assets/portraits/buddhism/nidana_aging_death.png)|[WebP](../assets/portraits/thumbs/buddhism/nidana_aging_death.webp)|
|1×3|六波羅蜜|[PNG](../assets/portraits/buddhism/paramitas_note.png)|[WebP](../assets/portraits/thumbs/buddhism/paramitas_note.webp)|
|1×4|布施波羅蜜|[PNG](../assets/portraits/buddhism/paramita_generosity.png)|[WebP](../assets/portraits/thumbs/buddhism/paramita_generosity.webp)|
|1×5|持戒波羅蜜|[PNG](../assets/portraits/buddhism/paramita_ethics.png)|[WebP](../assets/portraits/thumbs/buddhism/paramita_ethics.webp)|
|2×1|忍辱波羅蜜|[PNG](../assets/portraits/buddhism/paramita_patience.png)|[WebP](../assets/portraits/thumbs/buddhism/paramita_patience.webp)|
|2×2|精進波羅蜜|[PNG](../assets/portraits/buddhism/paramita_diligence.png)|[WebP](../assets/portraits/thumbs/buddhism/paramita_diligence.webp)|
|2×3|禪定波羅蜜|[PNG](../assets/portraits/buddhism/paramita_meditation.png)|[WebP](../assets/portraits/thumbs/buddhism/paramita_meditation.webp)|
|2×4|般若波羅蜜|[PNG](../assets/portraits/buddhism/paramita_wisdom.png)|[WebP](../assets/portraits/thumbs/buddhism/paramita_wisdom.webp)|
|2×5|三十七道品|[PNG](../assets/portraits/buddhism/bodhipakkhiya_note.png)|[WebP](../assets/portraits/thumbs/buddhism/bodhipakkhiya_note.webp)|
|3×1|四念處|[PNG](../assets/portraits/buddhism/satipatthana_note.png)|[WebP](../assets/portraits/thumbs/buddhism/satipatthana_note.webp)|
|3×2|身念處|[PNG](../assets/portraits/buddhism/satipatthana_body.png)|[WebP](../assets/portraits/thumbs/buddhism/satipatthana_body.webp)|
|3×3|受念處|[PNG](../assets/portraits/buddhism/satipatthana_feeling.png)|[WebP](../assets/portraits/thumbs/buddhism/satipatthana_feeling.webp)|
|3×4|心念處|[PNG](../assets/portraits/buddhism/satipatthana_mind.png)|[WebP](../assets/portraits/thumbs/buddhism/satipatthana_mind.webp)|
|3×5|法念處|[PNG](../assets/portraits/buddhism/satipatthana_dhammas.png)|[WebP](../assets/portraits/thumbs/buddhism/satipatthana_dhammas.webp)|
|4×1|四正勤|[PNG](../assets/portraits/buddhism/efforts_note.png)|[WebP](../assets/portraits/thumbs/buddhism/efforts_note.webp)|
|4×2|未生惡令不生|[PNG](../assets/portraits/buddhism/effort_prevent.png)|[WebP](../assets/portraits/thumbs/buddhism/effort_prevent.webp)|
|4×3|已生惡令斷|[PNG](../assets/portraits/buddhism/effort_abandon.png)|[WebP](../assets/portraits/thumbs/buddhism/effort_abandon.webp)|
|4×4|未生善令生|[PNG](../assets/portraits/buddhism/effort_arouse.png)|[WebP](../assets/portraits/thumbs/buddhism/effort_arouse.webp)|
|4×5|已生善令增長|[PNG](../assets/portraits/buddhism/effort_maintain.png)|[WebP](../assets/portraits/thumbs/buddhism/effort_maintain.webp)|
|5×1|四神足|[PNG](../assets/portraits/buddhism/iddhipada_note.png)|[WebP](../assets/portraits/thumbs/buddhism/iddhipada_note.webp)|
|5×2|欲神足|[PNG](../assets/portraits/buddhism/iddhipada_desire.png)|[WebP](../assets/portraits/thumbs/buddhism/iddhipada_desire.webp)|
|5×3|勤神足|[PNG](../assets/portraits/buddhism/iddhipada_energy.png)|[WebP](../assets/portraits/thumbs/buddhism/iddhipada_energy.webp)|
|5×4|心神足|[PNG](../assets/portraits/buddhism/iddhipada_mind.png)|[WebP](../assets/portraits/thumbs/buddhism/iddhipada_mind.webp)|
|5×5|觀神足|[PNG](../assets/portraits/buddhism/iddhipada_inquiry.png)|[WebP](../assets/portraits/thumbs/buddhism/iddhipada_inquiry.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 生 (Jāti, 在眾生類別中出生); 老死 (Jarāmaraṇa, 衰老、死亡及隨之而來的苦); 六波羅蜜 (Ṣaṭpāramitā, 大乘菩薩道的六種修行); 布施波羅蜜 (Dāna, 分享與利他); 持戒波羅蜜 (Śīla, 約束傷害與培養善行)
Row 2: 忍辱波羅蜜 (Kṣānti, 面對逆境而不以瞋報瞋); 精進波羅蜜 (Vīrya, 持續修善而不退縮); 禪定波羅蜜 (Dhyāna, 定心與觀察); 般若波羅蜜 (Prajñā, 洞察實相的智慧); 三十七道品 (Bodhipakkhiyā dhammā, 七組、三十七個修道項目)
Row 3: 四念處 (Cattāro satipaṭṭhānāni, 身、受、心、法四種觀察); 身念處 (Kāyānupassanā, 觀察身體與呼吸); 受念處 (Vedanānupassanā, 觀察苦、樂與中性的感受); 心念處 (Cittānupassanā, 覺察有貪、無貪等心狀態); 法念處 (Dhammānupassanā, 觀察教法所分析的現象)
Row 4: 四正勤 (Cattāro sammappadhānā, 未生惡不生、已生惡斷、未生善生、已生善增長); 未生惡令不生 (Saṃvara-padhāna, 預防不善狀態); 已生惡令斷 (Pahāna-padhāna, 斷除已起的不善); 未生善令生 (Bhāvanā-padhāna, 培養尚未生起的善); 已生善令增長 (Anurakkhaṇā-padhāna, 護持並增長已生善)
Row 5: 四神足 (Cattāro iddhipādā, 欲、勤、心、觀察四種定心基礎); 欲神足 (Chanda-iddhipāda, 修行的意願與熱誠); 勤神足 (Viriya-iddhipāda, 以精進支持定心); 心神足 (Citta-iddhipāda, 以心的投入支持定心); 觀神足 (Vīmaṃsā-iddhipāda, 以觀察探究支持定心)
```

</details>

## 第 60 組

原始圖組 `exec-1beb3646-194f-4ace-a2b2-cdceffecb09a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|五根|[PNG](../assets/portraits/buddhism/faculties_note.png)|[WebP](../assets/portraits/thumbs/buddhism/faculties_note.webp)|
|1×2|信根|[PNG](../assets/portraits/buddhism/faculty_faith.png)|[WebP](../assets/portraits/thumbs/buddhism/faculty_faith.webp)|
|1×3|精進根|[PNG](../assets/portraits/buddhism/faculty_energy.png)|[WebP](../assets/portraits/thumbs/buddhism/faculty_energy.webp)|
|1×4|念根|[PNG](../assets/portraits/buddhism/faculty_mindfulness.png)|[WebP](../assets/portraits/thumbs/buddhism/faculty_mindfulness.webp)|
|1×5|定根|[PNG](../assets/portraits/buddhism/faculty_concentration.png)|[WebP](../assets/portraits/thumbs/buddhism/faculty_concentration.webp)|
|2×1|慧根|[PNG](../assets/portraits/buddhism/faculty_wisdom.png)|[WebP](../assets/portraits/thumbs/buddhism/faculty_wisdom.webp)|
|2×2|五力|[PNG](../assets/portraits/buddhism/powers_note.png)|[WebP](../assets/portraits/thumbs/buddhism/powers_note.webp)|
|2×3|信力|[PNG](../assets/portraits/buddhism/power_faith.png)|[WebP](../assets/portraits/thumbs/buddhism/power_faith.webp)|
|2×4|精進力|[PNG](../assets/portraits/buddhism/power_energy.png)|[WebP](../assets/portraits/thumbs/buddhism/power_energy.webp)|
|2×5|念力|[PNG](../assets/portraits/buddhism/power_mindfulness.png)|[WebP](../assets/portraits/thumbs/buddhism/power_mindfulness.webp)|
|3×1|定力|[PNG](../assets/portraits/buddhism/power_concentration.png)|[WebP](../assets/portraits/thumbs/buddhism/power_concentration.webp)|
|3×2|慧力|[PNG](../assets/portraits/buddhism/power_wisdom.png)|[WebP](../assets/portraits/thumbs/buddhism/power_wisdom.webp)|
|3×3|七覺支|[PNG](../assets/portraits/buddhism/awakening_factors_note.png)|[WebP](../assets/portraits/thumbs/buddhism/awakening_factors_note.webp)|
|3×4|念覺支|[PNG](../assets/portraits/buddhism/factor_mindfulness.png)|[WebP](../assets/portraits/thumbs/buddhism/factor_mindfulness.webp)|
|3×5|擇法覺支|[PNG](../assets/portraits/buddhism/factor_investigation.png)|[WebP](../assets/portraits/thumbs/buddhism/factor_investigation.webp)|
|4×1|精進覺支|[PNG](../assets/portraits/buddhism/factor_energy.png)|[WebP](../assets/portraits/thumbs/buddhism/factor_energy.webp)|
|4×2|喜覺支|[PNG](../assets/portraits/buddhism/factor_rapture.png)|[WebP](../assets/portraits/thumbs/buddhism/factor_rapture.webp)|
|4×3|輕安覺支|[PNG](../assets/portraits/buddhism/factor_tranquility.png)|[WebP](../assets/portraits/thumbs/buddhism/factor_tranquility.webp)|
|4×4|定覺支|[PNG](../assets/portraits/buddhism/factor_concentration.png)|[WebP](../assets/portraits/thumbs/buddhism/factor_concentration.webp)|
|4×5|捨覺支|[PNG](../assets/portraits/buddhism/factor_equanimity.png)|[WebP](../assets/portraits/thumbs/buddhism/factor_equanimity.webp)|
|5×1|八正道逐項|[PNG](../assets/portraits/buddhism/path_factors_note.png)|[WebP](../assets/portraits/thumbs/buddhism/path_factors_note.webp)|
|5×2|正見|[PNG](../assets/portraits/buddhism/path_right_view.png)|[WebP](../assets/portraits/thumbs/buddhism/path_right_view.webp)|
|5×3|正思惟|[PNG](../assets/portraits/buddhism/path_right_intention.png)|[WebP](../assets/portraits/thumbs/buddhism/path_right_intention.webp)|
|5×4|正語|[PNG](../assets/portraits/buddhism/path_right_speech.png)|[WebP](../assets/portraits/thumbs/buddhism/path_right_speech.webp)|
|5×5|正業|[PNG](../assets/portraits/buddhism/path_right_action.png)|[WebP](../assets/portraits/thumbs/buddhism/path_right_action.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 五根 (Pañcindriyāni, 信、精進、念、定、慧五種修道能力); 信根 (Saddhindriya, 對覺悟與教法的信心); 精進根 (Viriyindriya, 願意持續修善的能力); 念根 (Satindriya, 能記持與保持覺察的能力); 定根 (Samādhindriya, 使心穩定專注的能力)
Row 2: 慧根 (Paññindriya, 觀察生滅與苦的智慧); 五力 (Pañca balāni, 信、精進、念、定、慧五種堅固力量); 信力 (Saddhā-bala, 以信心支持修道); 精進力 (Viriya-bala, 持續發起正勤的力量); 念力 (Sati-bala, 支持四念處的正念力量)
Row 3: 定力 (Samādhi-bala, 安住禪定的力量); 慧力 (Paññā-bala, 如實知四聖諦的力量); 七覺支 (Satta bojjhaṅgā, 念、擇法、精進、喜、輕安、定、捨); 念覺支 (Sati-sambojjhaṅga, 保持正念); 擇法覺支 (Dhammavicaya-sambojjhaṅga, 辨別善巧與不善巧)
Row 4: 精進覺支 (Viriya-sambojjhaṅga, 發起修習的精進); 喜覺支 (Pīti-sambojjhaṅga, 善法修習中的喜悅); 輕安覺支 (Passaddhi-sambojjhaṅga, 身心安寧); 定覺支 (Samādhi-sambojjhaṅga, 安定而不散亂的心); 捨覺支 (Upekkhā-sambojjhaṅga, 對經驗保持平衡)
Row 5: 八正道逐項 (Ariya aṭṭhaṅgika magga, 正見至正定的八項修道因素); 正見 (Sammādiṭṭhi, 理解四聖諦); 正思惟 (Sammāsaṅkappa, 出離、無瞋與無害的意向); 正語 (Sammāvācā, 遠離妄語、兩舌、惡口與綺語); 正業 (Sammākammanta, 避免殺害、偷盜與不當性行為)
```

</details>

## 第 61 組

原始圖組 `exec-4dbfee3d-d78f-4482-958f-7d26f1780d97.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|正命|[PNG](../assets/portraits/buddhism/path_right_livelihood.png)|[WebP](../assets/portraits/thumbs/buddhism/path_right_livelihood.webp)|
|1×2|正精進|[PNG](../assets/portraits/buddhism/path_right_effort.png)|[WebP](../assets/portraits/thumbs/buddhism/path_right_effort.webp)|
|1×3|正念|[PNG](../assets/portraits/buddhism/path_right_mindfulness.png)|[WebP](../assets/portraits/thumbs/buddhism/path_right_mindfulness.webp)|
|1×4|正定|[PNG](../assets/portraits/buddhism/path_right_concentration.png)|[WebP](../assets/portraits/thumbs/buddhism/path_right_concentration.webp)|
|1×5|五蓋|[PNG](../assets/portraits/buddhism/hindrances_note.png)|[WebP](../assets/portraits/thumbs/buddhism/hindrances_note.webp)|
|2×1|欲貪蓋|[PNG](../assets/portraits/buddhism/hindrance_desire.png)|[WebP](../assets/portraits/thumbs/buddhism/hindrance_desire.webp)|
|2×2|瞋恚蓋|[PNG](../assets/portraits/buddhism/hindrance_ill_will.png)|[WebP](../assets/portraits/thumbs/buddhism/hindrance_ill_will.webp)|
|2×3|昏沉睡眠蓋|[PNG](../assets/portraits/buddhism/hindrance_sloth.png)|[WebP](../assets/portraits/thumbs/buddhism/hindrance_sloth.webp)|
|2×4|掉舉惡作蓋|[PNG](../assets/portraits/buddhism/hindrance_restlessness.png)|[WebP](../assets/portraits/thumbs/buddhism/hindrance_restlessness.webp)|
|2×5|疑蓋|[PNG](../assets/portraits/buddhism/hindrance_doubt.png)|[WebP](../assets/portraits/thumbs/buddhism/hindrance_doubt.webp)|
|3×1|四禪|[PNG](../assets/portraits/buddhism/jhanas_note.png)|[WebP](../assets/portraits/thumbs/buddhism/jhanas_note.webp)|
|3×2|初禪|[PNG](../assets/portraits/buddhism/jhana_first.png)|[WebP](../assets/portraits/thumbs/buddhism/jhana_first.webp)|
|3×3|第二禪|[PNG](../assets/portraits/buddhism/jhana_second.png)|[WebP](../assets/portraits/thumbs/buddhism/jhana_second.webp)|
|3×4|第三禪|[PNG](../assets/portraits/buddhism/jhana_third.png)|[WebP](../assets/portraits/thumbs/buddhism/jhana_third.webp)|
|3×5|第四禪|[PNG](../assets/portraits/buddhism/jhana_fourth.png)|[WebP](../assets/portraits/thumbs/buddhism/jhana_fourth.webp)|
|4×1|在家五戒|[PNG](../assets/portraits/buddhism/precepts_note.png)|[WebP](../assets/portraits/thumbs/buddhism/precepts_note.webp)|
|4×2|不殺生戒|[PNG](../assets/portraits/buddhism/precept_no_killing.png)|[WebP](../assets/portraits/thumbs/buddhism/precept_no_killing.webp)|
|4×3|不偷盜戒|[PNG](../assets/portraits/buddhism/precept_no_stealing.png)|[WebP](../assets/portraits/thumbs/buddhism/precept_no_stealing.webp)|
|4×4|不邪淫戒|[PNG](../assets/portraits/buddhism/precept_no_misconduct.png)|[WebP](../assets/portraits/thumbs/buddhism/precept_no_misconduct.webp)|
|4×5|不妄語戒|[PNG](../assets/portraits/buddhism/precept_no_lying.png)|[WebP](../assets/portraits/thumbs/buddhism/precept_no_lying.webp)|
|5×1|不飲酒戒|[PNG](../assets/portraits/buddhism/precept_no_intoxicants.png)|[WebP](../assets/portraits/thumbs/buddhism/precept_no_intoxicants.webp)|
|5×2|四沙門果|[PNG](../assets/portraits/buddhism/fruits_note.png)|[WebP](../assets/portraits/thumbs/buddhism/fruits_note.webp)|
|5×3|入流果／須陀洹|[PNG](../assets/portraits/buddhism/fruit_stream_enterer.png)|[WebP](../assets/portraits/thumbs/buddhism/fruit_stream_enterer.webp)|
|5×4|一來果／斯陀含|[PNG](../assets/portraits/buddhism/fruit_once_returner.png)|[WebP](../assets/portraits/thumbs/buddhism/fruit_once_returner.webp)|
|5×5|不還果／阿那含|[PNG](../assets/portraits/buddhism/fruit_non_returner.png)|[WebP](../assets/portraits/thumbs/buddhism/fruit_non_returner.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 正命 (Sammāājīva, 遠離傷害性的謀生方式); 正精進 (Sammāvāyāma, 修習四正勤); 正念 (Sammāsati, 修習四念處); 正定 (Sammāsamādhi, 修習禪那與心的安住); 五蓋 (Pañca nīvaraṇāni, 妨礙禪修與智慧的五類障礙)
Row 2: 欲貪蓋 (Kāmacchanda, 執取感官欲樂); 瞋恚蓋 (Vyāpāda, 敵意與排斥); 昏沉睡眠蓋 (Thīna-middha, 心的遲鈍與睡眠傾向); 掉舉惡作蓋 (Uddhacca-kukkucca, 躁動與追悔); 疑蓋 (Vicikicchā, 妨礙修行的疑惑)
Row 3: 四禪 (Cattāri jhānāni, 初、二、三、四禪的定心層次); 初禪 (Paṭhama-jhāna, 離欲而有尋伺、喜與樂); 第二禪 (Dutiya-jhāna, 尋伺止息、內心統一); 第三禪 (Tatiya-jhāna, 喜退、捨念而仍有樂); 第四禪 (Catuttha-jhāna, 苦樂止息、捨念清淨)
Row 4: 在家五戒 (Pañca sīlāni, 不殺、不盜、不邪淫、不妄語、不飲酒); 不殺生戒 (Pāṇātipātā veramaṇī, 不故意奪取生命); 不偷盜戒 (Adinnādānā veramaṇī, 不取未與之物); 不邪淫戒 (Kāmesumicchācārā veramaṇī, 避免傷害性的性行為); 不妄語戒 (Musāvādā veramaṇī, 避免故意說謊)
Row 5: 不飲酒戒 (Surāmerayamajjapamādaṭṭhānā veramaṇī, 避免致醉物導致放逸); 四沙門果 (Cattāri sāmaññaphalāni, 入流、一來、不還、阿羅漢); 入流果／須陀洹 (Sotāpanna, 斷三結・入聖者之流); 一來果／斯陀含 (Sakadāgāmi, 貪瞋癡減弱・至多一來); 不還果／阿那含 (Anāgāmi, 斷五下分結・不返欲界)
```

</details>

## 第 62 組

原始圖組 `exec-048ac424-f0e0-4a59-bc7b-b22ffe0cac59.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|阿羅漢果|[PNG](../assets/portraits/buddhism/fruit_arhat.png)|[WebP](../assets/portraits/thumbs/buddhism/fruit_arhat.webp)|
|1×2|佛教結集與律藏傳承|[PNG](../assets/portraits/buddhism/councils_note.png)|[WebP](../assets/portraits/thumbs/buddhism/councils_note.webp)|
|1×3|第一次結集／王舍城五百結集|[PNG](../assets/portraits/buddhism/council_first.png)|[WebP](../assets/portraits/thumbs/buddhism/council_first.webp)|
|1×4|第二次結集／毘舍離七百結集|[PNG](../assets/portraits/buddhism/council_second.png)|[WebP](../assets/portraits/thumbs/buddhism/council_second.webp)|
|1×5|上座部第三次結集傳承|[PNG](../assets/portraits/buddhism/council_third_theravada.png)|[WebP](../assets/portraits/thumbs/buddhism/council_third_theravada.webp)|
|2×1|菩薩十地|[PNG](../assets/portraits/buddhism/ten_bhumis_note.png)|[WebP](../assets/portraits/thumbs/buddhism/ten_bhumis_note.webp)|
|2×2|歡喜地|[PNG](../assets/portraits/buddhism/bhumi_01.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_01.webp)|
|2×3|離垢地|[PNG](../assets/portraits/buddhism/bhumi_02.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_02.webp)|
|2×4|發光地|[PNG](../assets/portraits/buddhism/bhumi_03.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_03.webp)|
|2×5|焰慧地|[PNG](../assets/portraits/buddhism/bhumi_04.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_04.webp)|
|3×1|難勝地|[PNG](../assets/portraits/buddhism/bhumi_05.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_05.webp)|
|3×2|現前地|[PNG](../assets/portraits/buddhism/bhumi_06.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_06.webp)|
|3×3|遠行地|[PNG](../assets/portraits/buddhism/bhumi_07.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_07.webp)|
|3×4|不動地|[PNG](../assets/portraits/buddhism/bhumi_08.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_08.webp)|
|3×5|善慧地|[PNG](../assets/portraits/buddhism/bhumi_09.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_09.webp)|
|4×1|法雲地|[PNG](../assets/portraits/buddhism/bhumi_10.png)|[WebP](../assets/portraits/thumbs/buddhism/bhumi_10.webp)|
|4×2|大乘思想學派與論師|[PNG](../assets/portraits/buddhism/philosophy_note.png)|[WebP](../assets/portraits/thumbs/buddhism/philosophy_note.webp)|
|4×3|中觀派|[PNG](../assets/portraits/buddhism/school_madhyamaka.png)|[WebP](../assets/portraits/thumbs/buddhism/school_madhyamaka.webp)|
|4×4|瑜伽行派／唯識|[PNG](../assets/portraits/buddhism/school_yogacara.png)|[WebP](../assets/portraits/thumbs/buddhism/school_yogacara.webp)|
|4×5|龍樹|[PNG](../assets/portraits/buddhism/nagarjuna.png)|[WebP](../assets/portraits/thumbs/buddhism/nagarjuna.webp)|
|5×1|無著|[PNG](../assets/portraits/buddhism/asanga.png)|[WebP](../assets/portraits/thumbs/buddhism/asanga.webp)|
|5×2|世親|[PNG](../assets/portraits/buddhism/vasubandhu.png)|[WebP](../assets/portraits/thumbs/buddhism/vasubandhu.webp)|
|5×3|玄奘|[PNG](../assets/portraits/buddhism/xuanzang.png)|[WebP](../assets/portraits/thumbs/buddhism/xuanzang.webp)|
|5×4|空性|[PNG](../assets/portraits/buddhism/concept_emptiness.png)|[WebP](../assets/portraits/thumbs/buddhism/concept_emptiness.webp)|
|5×5|二諦|[PNG](../assets/portraits/buddhism/concept_two_truths.png)|[WebP](../assets/portraits/thumbs/buddhism/concept_two_truths.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 阿羅漢果 (Arahant, 漏盡與現生解脫); 佛教結集與律藏傳承 (Buddhist councils, 早期律藏記錄與後來傳承史須分層); 第一次結集／王舍城五百結集 (Pañcasatikā saṅgīti, 摩訶迦葉領導的法與律共同誦出); 第二次結集／毘舍離七百結集 (Sattasatikā saṅgīti, 約佛滅百年後的戒律爭議); 上座部第三次結集傳承 (Theravāda Third Council tradition, 阿育王、目犍連子帝須與華氏城)
Row 2: 菩薩十地 (Daśabhūmi, 大乘菩薩道的十種修行地); 歡喜地 (Pramuditā, 第一地・入菩薩地而生歡喜); 離垢地 (Vimalā, 第二地・清淨戒行); 發光地 (Prabhākarī, 第三地・以教法與智慧發光); 焰慧地 (Arciṣmatī, 第四地・智慧如焰)
Row 3: 難勝地 (Sudurjayā, 第五地・更難勝的修道); 現前地 (Abhimukhī, 第六地・緣起與空性的觀察現前); 遠行地 (Dūraṅgamā, 第七地・修道行遠); 不動地 (Acalā, 第八地・修道不退動); 善慧地 (Sādhumatī, 第九地・善於辨析與說法)
Row 4: 法雲地 (Dharmameghā, 第十地・法雨譬喻); 大乘思想學派與論師 (Mahāyāna philosophy, 中觀、瑜伽行派及重要論師); 中觀派 (Madhyamaka, 緣起、空性與二諦的哲學傳統); 瑜伽行派／唯識 (Yogācāra, 心識、修行與認識的分析); 龍樹 (Nāgārjuna, 中觀核心論師・《中論》)
Row 5: 無著 (Asaṅga, 瑜伽行派重要論師); 世親 (Vasubandhu, 《俱舍論》與唯識論述); 玄奘 (Xuánzàng, 唐代譯師・印度取經與唯識傳承); 空性 (Śūnyatā, 緣起故無獨立自性); 二諦 (Satyadvaya, 世俗諦與勝義諦)
```

</details>

## 第 63 組

原始圖組 `exec-e6a7f16e-3c12-47a1-b7ac-c1353ead49e0.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|阿賴耶識|[PNG](../assets/portraits/buddhism/concept_alaya.png)|[WebP](../assets/portraits/thumbs/buddhism/concept_alaya.webp)|
|1×2|三學|[PNG](../assets/portraits/buddhism/three_trainings_note.png)|[WebP](../assets/portraits/thumbs/buddhism/three_trainings_note.webp)|
|1×3|戒學|[PNG](../assets/portraits/buddhism/training_ethics.png)|[WebP](../assets/portraits/thumbs/buddhism/training_ethics.webp)|
|1×4|定學／增上心學|[PNG](../assets/portraits/buddhism/training_mind.png)|[WebP](../assets/portraits/thumbs/buddhism/training_mind.webp)|
|1×5|慧學|[PNG](../assets/portraits/buddhism/training_wisdom.png)|[WebP](../assets/portraits/thumbs/buddhism/training_wisdom.webp)|
|2×1|三毒／三不善根|[PNG](../assets/portraits/buddhism/three_poisons_note.png)|[WebP](../assets/portraits/thumbs/buddhism/three_poisons_note.webp)|
|2×2|貪|[PNG](../assets/portraits/buddhism/poison_greed.png)|[WebP](../assets/portraits/thumbs/buddhism/poison_greed.webp)|
|2×3|瞋|[PNG](../assets/portraits/buddhism/poison_hatred.png)|[WebP](../assets/portraits/thumbs/buddhism/poison_hatred.webp)|
|2×4|癡|[PNG](../assets/portraits/buddhism/poison_delusion.png)|[WebP](../assets/portraits/thumbs/buddhism/poison_delusion.webp)|
|2×5|四無量心／四梵住|[PNG](../assets/portraits/buddhism/immeasurables_note.png)|[WebP](../assets/portraits/thumbs/buddhism/immeasurables_note.webp)|
|3×1|慈無量|[PNG](../assets/portraits/buddhism/immeasurable_lovingkindness.png)|[WebP](../assets/portraits/thumbs/buddhism/immeasurable_lovingkindness.webp)|
|3×2|悲無量|[PNG](../assets/portraits/buddhism/immeasurable_compassion.png)|[WebP](../assets/portraits/thumbs/buddhism/immeasurable_compassion.webp)|
|3×3|喜無量|[PNG](../assets/portraits/buddhism/immeasurable_joy.png)|[WebP](../assets/portraits/thumbs/buddhism/immeasurable_joy.webp)|
|3×4|捨無量|[PNG](../assets/portraits/buddhism/immeasurable_equanimity.png)|[WebP](../assets/portraits/thumbs/buddhism/immeasurable_equanimity.webp)|
|3×5|菩提心|[PNG](../assets/portraits/buddhism/bodhicitta.png)|[WebP](../assets/portraits/thumbs/buddhism/bodhicitta.webp)|
|4×1|佛教歷史人物與傳承導師|[PNG](../assets/portraits/buddhism/teachers_note.png)|[WebP](../assets/portraits/thumbs/buddhism/teachers_note.webp)|
|4×2|阿育王|[PNG](../assets/portraits/buddhism/ashoka.png)|[WebP](../assets/portraits/thumbs/buddhism/ashoka.webp)|
|4×3|覺音／佛音|[PNG](../assets/portraits/buddhism/buddhaghosa.png)|[WebP](../assets/portraits/thumbs/buddhism/buddhaghosa.webp)|
|4×4|菩提達摩|[PNG](../assets/portraits/buddhism/bodhidharma.png)|[WebP](../assets/portraits/thumbs/buddhism/bodhidharma.webp)|
|4×5|智顗|[PNG](../assets/portraits/buddhism/zhiyi.png)|[WebP](../assets/portraits/thumbs/buddhism/zhiyi.webp)|
|5×1|惠能|[PNG](../assets/portraits/buddhism/huineng.png)|[WebP](../assets/portraits/thumbs/buddhism/huineng.webp)|
|5×2|寂天|[PNG](../assets/portraits/buddhism/shantideva.png)|[WebP](../assets/portraits/thumbs/buddhism/shantideva.webp)|
|5×3|蓮花生／蓮師|[PNG](../assets/portraits/buddhism/padmasambhava.png)|[WebP](../assets/portraits/thumbs/buddhism/padmasambhava.webp)|
|5×4|阿底峽|[PNG](../assets/portraits/buddhism/atisha.png)|[WebP](../assets/portraits/thumbs/buddhism/atisha.webp)|
|5×5|空海／弘法大師|[PNG](../assets/portraits/buddhism/kukai.png)|[WebP](../assets/portraits/thumbs/buddhism/kukai.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 阿賴耶識 (Ālayavijñāna, 瑜伽行派的藏識／基礎識概念); 三學 (Tisso sikkhā, 增上戒、增上心、增上慧); 戒學 (Adhisīla-sikkhā, 約束行為、培養不害); 定學／增上心學 (Adhicitta-sikkhā, 安定與統一心的訓練); 慧學 (Adhipaññā-sikkhā, 如實知苦與解脫道路)
Row 2: 三毒／三不善根 (Akusala-mūla, 貪、瞋、癡); 貪 (Lobha／Rāga, 執取與渴求的不善根); 瞋 (Dosa／Dveṣa, 敵意與排斥的不善根); 癡 (Moha, 對因果與實相的迷惑); 四無量心／四梵住 (Appamaññā／Brahmavihāra, 慈、悲、喜、捨遍滿一切方向)
Row 3: 慈無量 (Mettā／Maitrī, 願眾生安樂的友善); 悲無量 (Karuṇā, 面對苦而願其止息); 喜無量 (Muditā, 隨喜眾生的善與安樂); 捨無量 (Upekkhā／Upekṣā, 不隨偏愛與敵意動搖); 菩提心 (Bodhicitta, 為利益一切眾生而求圓滿覺悟)
Row 4: 佛教歷史人物與傳承導師 (Historical teachers, 跨印度、斯里蘭卡、漢地、西藏與日本的代表人物); 阿育王 (Aśoka, 孔雀王朝君主・敕令與佛教護持); 覺音／佛音 (Buddhaghosa, 五世紀上座部論師・《清淨道論》); 菩提達摩 (Bodhidharma, 禪宗傳統初祖形象・史傳與聖傳交織); 智顗 (Zhiyi, 天台宗重要奠基者・止觀與教判)
Row 5: 惠能 (Huineng, 禪宗六祖傳統・《六祖壇經》); 寂天 (Śāntideva, 《入菩薩行論》・菩提心與大乘倫理); 蓮花生／蓮師 (Padmasambhava, 八世紀西藏密教傳承的重要導師); 阿底峽 (Atiśa Dīpaṃkaraśrījñāna, 十一世紀印度論師・西藏後弘期); 空海／弘法大師 (Kūkai, 日本真言宗祖師・唐密傳承)
```

</details>

## 第 64 組

原始圖組 `exec-d04e4a0d-165b-4d43-8c47-4372b818b280.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|三乘與修行目標|[PNG](../assets/portraits/buddhism/vehicles_note.png)|[WebP](../assets/portraits/thumbs/buddhism/vehicles_note.webp)|
|1×2|聲聞乘|[PNG](../assets/portraits/buddhism/sravakayana.png)|[WebP](../assets/portraits/thumbs/buddhism/sravakayana.webp)|
|1×3|獨覺乘／緣覺乘|[PNG](../assets/portraits/buddhism/pratyekabuddhayana.png)|[WebP](../assets/portraits/thumbs/buddhism/pratyekabuddhayana.webp)|
|1×4|菩薩乘|[PNG](../assets/portraits/buddhism/bodhisattvayana.png)|[WebP](../assets/portraits/thumbs/buddhism/bodhisattvayana.webp)|
|1×5|「小乘」／下乘（歷史術語）|[PNG](../assets/portraits/buddhism/hinayana_term.png)|[WebP](../assets/portraits/thumbs/buddhism/hinayana_term.webp)|
|2×1|早期部派代表|[PNG](../assets/portraits/buddhism/nikaya_schools_note.png)|[WebP](../assets/portraits/thumbs/buddhism/nikaya_schools_note.webp)|
|2×2|上座部系／上座部根源|[PNG](../assets/portraits/buddhism/sthavira_nikaya.png)|[WebP](../assets/portraits/thumbs/buddhism/sthavira_nikaya.webp)|
|2×3|大眾部|[PNG](../assets/portraits/buddhism/mahasamghika.png)|[WebP](../assets/portraits/thumbs/buddhism/mahasamghika.webp)|
|2×4|說一切有部|[PNG](../assets/portraits/buddhism/sarvastivada.png)|[WebP](../assets/portraits/thumbs/buddhism/sarvastivada.webp)|
|2×5|法藏部|[PNG](../assets/portraits/buddhism/dharmaguptaka.png)|[WebP](../assets/portraits/thumbs/buddhism/dharmaguptaka.webp)|
|3×1|根本說一切有部|[PNG](../assets/portraits/buddhism/mulasarvastivada.png)|[WebP](../assets/portraits/thumbs/buddhism/mulasarvastivada.webp)|
|3×2|世界系統與三千大千世界|[PNG](../assets/portraits/buddhism/worldsystems_note.png)|[WebP](../assets/portraits/thumbs/buddhism/worldsystems_note.webp)|
|3×3|一世界系統／一四天下|[PNG](../assets/portraits/buddhism/single_world_system.png)|[WebP](../assets/portraits/thumbs/buddhism/single_world_system.webp)|
|3×4|小千世界|[PNG](../assets/portraits/buddhism/small_thousand_world.png)|[WebP](../assets/portraits/thumbs/buddhism/small_thousand_world.webp)|
|3×5|中千世界|[PNG](../assets/portraits/buddhism/middle_thousand_world.png)|[WebP](../assets/portraits/thumbs/buddhism/middle_thousand_world.webp)|
|4×1|三千大千世界|[PNG](../assets/portraits/buddhism/great_trichiliocosm.png)|[WebP](../assets/portraits/thumbs/buddhism/great_trichiliocosm.webp)|
|4×2|娑婆世界|[PNG](../assets/portraits/buddhism/saha_world.png)|[WebP](../assets/portraits/thumbs/buddhism/saha_world.webp)|
|4×3|四大部洲|[PNG](../assets/portraits/buddhism/four_continents_note.png)|[WebP](../assets/portraits/thumbs/buddhism/four_continents_note.webp)|
|4×4|南贍部洲／閻浮提|[PNG](../assets/portraits/buddhism/jambudvipa.png)|[WebP](../assets/portraits/thumbs/buddhism/jambudvipa.webp)|
|4×5|東勝身洲|[PNG](../assets/portraits/buddhism/purvavideha.png)|[WebP](../assets/portraits/thumbs/buddhism/purvavideha.webp)|
|5×1|西牛貨洲／西牛賀洲|[PNG](../assets/portraits/buddhism/aparagodaniya.png)|[WebP](../assets/portraits/thumbs/buddhism/aparagodaniya.webp)|
|5×2|北俱盧洲|[PNG](../assets/portraits/buddhism/uttarakuru.png)|[WebP](../assets/portraits/thumbs/buddhism/uttarakuru.webp)|
|5×3|三界與三十一生存界|[PNG](../assets/portraits/buddhism/triloka_note.png)|[WebP](../assets/portraits/thumbs/buddhism/triloka_note.webp)|
|5×4|欲界|[PNG](../assets/portraits/buddhism/realm_desire.png)|[WebP](../assets/portraits/thumbs/buddhism/realm_desire.webp)|
|5×5|色界|[PNG](../assets/portraits/buddhism/realm_form.png)|[WebP](../assets/portraits/thumbs/buddhism/realm_form.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 三乘與修行目標 (Yāna classifications, 聲聞、獨覺與菩薩三乘); 聲聞乘 (Śrāvakayāna, 聞佛教法、以阿羅漢解脫為目標); 獨覺乘／緣覺乘 (Pratyekabuddhayāna, 無佛出世時獨自覺悟的道路); 菩薩乘 (Bodhisattvayāna, 發菩提心、以圓滿佛果利益眾生); 「小乘」／下乘（歷史術語） (Hīnayāna, 大乘文獻中的批判性稱呼・非現代宗派自稱)
Row 2: 早期部派代表 (Early Nikāya schools, 傳統十八部名數並非一致名單); 上座部系／上座部根源 (Sthavira nikāya, 早期分支・不等同現代上座部全體); 大眾部 (Mahāsāṃghika, 早期主要分支・後續分成多個支派); 說一切有部 (Sarvāstivāda, 西北印度與中亞的重要阿毘達磨傳承); 法藏部 (Dharmaguptaka, 犍陀羅與中亞傳承・四分律系)
Row 3: 根本說一切有部 (Mūlasarvāstivāda, 藏傳佛教主要律統); 世界系統與三千大千世界 (Lokadhātu cosmology, 一世界、小千、中千與大千的千倍層級); 一世界系統／一四天下 (Lokadhātu, 一須彌山、四洲、日月與諸天); 小千世界 (Sāhasra-lokadhātu, 一千個基本世界系統); 中千世界 (Dvisāhasra-lokadhātu, 一千個小千世界・約一百萬基本世界)
Row 4: 三千大千世界 (Trisāhasra-mahāsāhasra-lokadhātu, 一千個中千世界・約十億基本世界); 娑婆世界 (Sahālokadhātu, 釋迦牟尼教化的堪忍世界系統); 四大部洲 (Caturdvīpa, 須彌山四方的人間洲); 南贍部洲／閻浮提 (Jambudvīpa, 人類所在的南方洲・佛陀出世之處); 東勝身洲 (Pūrvavideha, 須彌山東方洲)
Row 5: 西牛貨洲／西牛賀洲 (Aparagodānīya, 須彌山西方洲); 北俱盧洲 (Uttarakuru, 須彌山北方洲・長壽富足的世界); 三界與三十一生存界 (Tiloka／Thirty-one planes, 欲界十一、色界十六、無色界四); 欲界 (Kāmadhātu／Kāmaloka, 感官欲望仍起作用的十一種生存處); 色界 (Rūpadhātu／Rūpaloka, 離粗重欲、具微細色身的禪定相應天界)
```

</details>

## 第 65 組

原始圖組 `exec-e72aff8a-e1a1-470c-926d-00e083e95fd1.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|無色界|[PNG](../assets/portraits/buddhism/realm_formless.png)|[WebP](../assets/portraits/thumbs/buddhism/realm_formless.webp)|
|1×2|四大王眾天|[PNG](../assets/portraits/buddhism/plane_catumaharajika.png)|[WebP](../assets/portraits/thumbs/buddhism/plane_catumaharajika.webp)|
|1×3|忉利天／三十三天|[PNG](../assets/portraits/buddhism/plane_tavatimsa.png)|[WebP](../assets/portraits/thumbs/buddhism/plane_tavatimsa.webp)|
|1×4|夜摩天|[PNG](../assets/portraits/buddhism/plane_yama.png)|[WebP](../assets/portraits/thumbs/buddhism/plane_yama.webp)|
|1×5|化樂天|[PNG](../assets/portraits/buddhism/plane_nimmanarati.png)|[WebP](../assets/portraits/thumbs/buddhism/plane_nimmanarati.webp)|
|2×1|他化自在天|[PNG](../assets/portraits/buddhism/plane_paranimmita.png)|[WebP](../assets/portraits/thumbs/buddhism/plane_paranimmita.webp)|
|2×2|梵眾天|[PNG](../assets/portraits/buddhism/rupa_brahma_retinue.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_brahma_retinue.webp)|
|2×3|梵輔天|[PNG](../assets/portraits/buddhism/rupa_brahma_ministers.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_brahma_ministers.webp)|
|2×4|大梵天|[PNG](../assets/portraits/buddhism/rupa_mahabrahma.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_mahabrahma.webp)|
|2×5|少光天|[PNG](../assets/portraits/buddhism/rupa_limited_radiance.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_limited_radiance.webp)|
|3×1|無量光天|[PNG](../assets/portraits/buddhism/rupa_unbounded_radiance.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_unbounded_radiance.webp)|
|3×2|光音天|[PNG](../assets/portraits/buddhism/rupa_streaming_radiance.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_streaming_radiance.webp)|
|3×3|少淨天|[PNG](../assets/portraits/buddhism/rupa_limited_glory.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_limited_glory.webp)|
|3×4|無量淨天|[PNG](../assets/portraits/buddhism/rupa_unbounded_glory.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_unbounded_glory.webp)|
|3×5|遍淨天|[PNG](../assets/portraits/buddhism/rupa_refulgent_glory.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_refulgent_glory.webp)|
|4×1|廣果天|[PNG](../assets/portraits/buddhism/rupa_great_fruit.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_great_fruit.webp)|
|4×2|無想天|[PNG](../assets/portraits/buddhism/rupa_unconscious.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_unconscious.webp)|
|4×3|五淨居天|[PNG](../assets/portraits/buddhism/pure_abodes_note.png)|[WebP](../assets/portraits/thumbs/buddhism/pure_abodes_note.webp)|
|4×4|無煩天|[PNG](../assets/portraits/buddhism/rupa_aviha.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_aviha.webp)|
|4×5|無熱天|[PNG](../assets/portraits/buddhism/rupa_atappa.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_atappa.webp)|
|5×1|善現天|[PNG](../assets/portraits/buddhism/rupa_sudassa.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_sudassa.webp)|
|5×2|善見天|[PNG](../assets/portraits/buddhism/rupa_sudassi.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_sudassi.webp)|
|5×3|色究竟天|[PNG](../assets/portraits/buddhism/rupa_akanittha.png)|[WebP](../assets/portraits/thumbs/buddhism/rupa_akanittha.webp)|
|5×4|空無邊處|[PNG](../assets/portraits/buddhism/arupa_infinite_space.png)|[WebP](../assets/portraits/thumbs/buddhism/arupa_infinite_space.webp)|
|5×5|識無邊處|[PNG](../assets/portraits/buddhism/arupa_infinite_consciousness.png)|[WebP](../assets/portraits/thumbs/buddhism/arupa_infinite_consciousness.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 無色界 (Arūpadhātu／Arūpaloka, 只有極微細心識活動的四種生存處); 四大王眾天 (Cātumahārājika, 欲界第六處・六欲天第一層); 忉利天／三十三天 (Tāvatiṃsa／Trāyastriṃśa, 欲界第七處・帝釋天所在); 夜摩天 (Yāma, 欲界第八處・六欲天第三層); 化樂天 (Nimmānarati／Nirmāṇarati, 欲界第十處・以自身化現為樂)
Row 2: 他化自在天 (Paranimmitavasavatti／Paranirmitavaśavartin, 欲界第十一處・受用他者所化欲樂); 梵眾天 (Brahma-pārisajja, 色界第十二處・初禪下品相應); 梵輔天 (Brahma-purohita, 色界第十三處・初禪中品相應); 大梵天 (Mahābrahmā, 色界第十四處・初禪上品相應); 少光天 (Parittābha, 色界第十五處・二禪下品相應)
Row 3: 無量光天 (Appamāṇābha, 色界第十六處・二禪中品相應); 光音天 (Ābhassara／Ābhāsvara, 色界第十七處・二禪上品相應); 少淨天 (Parittasubha, 色界第十八處・三禪下品相應); 無量淨天 (Appamāṇasubha, 色界第十九處・三禪中品相應); 遍淨天 (Subhakiṇṇa／Śubhakṛtsna, 色界第二十處・三禪上品相應)
Row 4: 廣果天 (Vehapphala／Bṛhatphala, 色界第二十一處・四禪果報廣大); 無想天 (Asaññasatta／Asaṃjñasattva, 色界第二十二處・只有色身而無現行心識); 五淨居天 (Suddhāvāsa, 不還者往生的五個色界天); 無煩天 (Aviha, 色界第二十三處・五淨居第一); 無熱天 (Atappa／Atapa, 色界第二十四處・五淨居第二)
Row 5: 善現天 (Sudassa／Sudṛśa, 色界第二十五處・五淨居第三); 善見天 (Sudassī／Sudarśana, 色界第二十六處・五淨居第四); 色究竟天 (Akaniṭṭha／Akaniṣṭha, 色界第二十七處・五淨居最高); 空無邊處 (Ākāsānañcāyatana／Ākāśānantyāyatana, 無色界第二十八處); 識無邊處 (Viññāṇañcāyatana／Vijñānānantyāyatana, 無色界第二十九處)
```

</details>

## 第 66 組

原始圖組 `exec-48cdffe3-b6fd-44f4-8c52-737a7b007ade.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|無所有處|[PNG](../assets/portraits/buddhism/arupa_nothingness.png)|[WebP](../assets/portraits/thumbs/buddhism/arupa_nothingness.webp)|
|1×2|非想非非想處|[PNG](../assets/portraits/buddhism/arupa_neither_perception.png)|[WebP](../assets/portraits/thumbs/buddhism/arupa_neither_perception.webp)|
|1×3|苦聖諦|[PNG](../assets/portraits/buddhism/truth_suffering.png)|[WebP](../assets/portraits/thumbs/buddhism/truth_suffering.webp)|
|1×4|集聖諦|[PNG](../assets/portraits/buddhism/truth_origin.png)|[WebP](../assets/portraits/thumbs/buddhism/truth_origin.webp)|
|1×5|滅聖諦|[PNG](../assets/portraits/buddhism/truth_cessation.png)|[WebP](../assets/portraits/thumbs/buddhism/truth_cessation.webp)|
|2×1|道聖諦|[PNG](../assets/portraits/buddhism/truth_path.png)|[WebP](../assets/portraits/thumbs/buddhism/truth_path.webp)|
|2×2|諸行無常|[PNG](../assets/portraits/buddhism/mark_impermanence.png)|[WebP](../assets/portraits/thumbs/buddhism/mark_impermanence.webp)|
|2×3|諸行皆苦|[PNG](../assets/portraits/buddhism/mark_suffering.png)|[WebP](../assets/portraits/thumbs/buddhism/mark_suffering.webp)|
|2×4|諸法無我|[PNG](../assets/portraits/buddhism/mark_not_self.png)|[WebP](../assets/portraits/thumbs/buddhism/mark_not_self.webp)|
|2×5|十二處／十二入|[PNG](../assets/portraits/buddhism/sense_bases_note.png)|[WebP](../assets/portraits/thumbs/buddhism/sense_bases_note.webp)|
|3×1|眼處／眼根|[PNG](../assets/portraits/buddhism/sense_eye.png)|[WebP](../assets/portraits/thumbs/buddhism/sense_eye.webp)|
|3×2|耳處／耳根|[PNG](../assets/portraits/buddhism/sense_ear.png)|[WebP](../assets/portraits/thumbs/buddhism/sense_ear.webp)|
|3×3|鼻處／鼻根|[PNG](../assets/portraits/buddhism/sense_nose.png)|[WebP](../assets/portraits/thumbs/buddhism/sense_nose.webp)|
|3×4|舌處／舌根|[PNG](../assets/portraits/buddhism/sense_tongue.png)|[WebP](../assets/portraits/thumbs/buddhism/sense_tongue.webp)|
|3×5|身處／身根|[PNG](../assets/portraits/buddhism/sense_body.png)|[WebP](../assets/portraits/thumbs/buddhism/sense_body.webp)|
|4×1|意處／意根|[PNG](../assets/portraits/buddhism/sense_mind.png)|[WebP](../assets/portraits/thumbs/buddhism/sense_mind.webp)|
|4×2|色處／色境|[PNG](../assets/portraits/buddhism/object_forms.png)|[WebP](../assets/portraits/thumbs/buddhism/object_forms.webp)|
|4×3|聲處／聲境|[PNG](../assets/portraits/buddhism/object_sounds.png)|[WebP](../assets/portraits/thumbs/buddhism/object_sounds.webp)|
|4×4|香處／香境|[PNG](../assets/portraits/buddhism/object_odors.png)|[WebP](../assets/portraits/thumbs/buddhism/object_odors.webp)|
|4×5|味處／味境|[PNG](../assets/portraits/buddhism/object_tastes.png)|[WebP](../assets/portraits/thumbs/buddhism/object_tastes.webp)|
|5×1|觸處／所觸境|[PNG](../assets/portraits/buddhism/object_touches.png)|[WebP](../assets/portraits/thumbs/buddhism/object_touches.webp)|
|5×2|法處／法境|[PNG](../assets/portraits/buddhism/object_mental.png)|[WebP](../assets/portraits/thumbs/buddhism/object_mental.webp)|
|5×3|十八界|[PNG](../assets/portraits/buddhism/elements_note.png)|[WebP](../assets/portraits/thumbs/buddhism/elements_note.webp)|
|5×4|眼識界|[PNG](../assets/portraits/buddhism/consciousness_eye.png)|[WebP](../assets/portraits/thumbs/buddhism/consciousness_eye.webp)|
|5×5|耳識界|[PNG](../assets/portraits/buddhism/consciousness_ear.png)|[WebP](../assets/portraits/thumbs/buddhism/consciousness_ear.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 無所有處 (Ākiñcaññāyatana／Ākiṃcanyāyatana, 無色界第三十處); 非想非非想處 (Nevasaññānāsaññāyatana／Naivasaṃjñānāsaṃjñā, 無色界第三十一處・三十一界最高); 苦聖諦 (Dukkha ariyasacca, 應遍知・五取蘊等苦); 集聖諦 (Samudaya ariyasacca, 應斷・導向再有的渴愛); 滅聖諦 (Nirodha ariyasacca, 應證・渴愛無餘離貪止息)
Row 2: 道聖諦 (Magga ariyasacca, 應修・導向苦滅的八正道); 諸行無常 (Anicca, 一切有為條件皆會變化); 諸行皆苦 (Dukkha, 有為法不能提供恆常滿足); 諸法無我 (Anattā／Anātman, 一切法不可認作固定自我); 十二處／十二入 (Dvādasāyatana, 六內處與六外處)
Row 3: 眼處／眼根 (Cakkhāyatana／Cakṣurāyatana, 視覺能力的內處); 耳處／耳根 (Sotāyatana／Śrotrāyatana, 聽覺能力的內處); 鼻處／鼻根 (Ghānāyatana／Ghrāṇāyatana, 嗅覺能力的內處); 舌處／舌根 (Jivhāyatana／Jihvāyatana, 味覺能力的內處); 身處／身根 (Kāyāyatana, 觸覺能力的內處)
Row 4: 意處／意根 (Manāyatana, 心意活動的內處); 色處／色境 (Rūpāyatana, 眼所見的形色); 聲處／聲境 (Saddāyatana／Śabdāyatana, 耳所聞的聲音); 香處／香境 (Gandhāyatana, 鼻所嗅的氣味); 味處／味境 (Rasāyatana, 舌所嚐的味道)
Row 5: 觸處／所觸境 (Phoṭṭhabbāyatana／Spraṣṭavyāyatana, 身所感的可觸性質); 法處／法境 (Dhammāyatana／Dharmāyatana, 意所知的觀念與心理對象); 十八界 (Aṭṭhārasa dhātu, 六根、六境與六識); 眼識界 (Cakkhuviññāṇa-dhātu, 依眼與色生起的視覺識); 耳識界 (Sotaviññāṇa-dhātu, 依耳與聲生起的聽覺識)
```

</details>

## 第 67 組

原始圖組 `exec-f3e887a5-bb3e-4422-8da7-e063f1f97978.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|鼻識界|[PNG](../assets/portraits/buddhism/consciousness_nose.png)|[WebP](../assets/portraits/thumbs/buddhism/consciousness_nose.webp)|
|1×2|舌識界|[PNG](../assets/portraits/buddhism/consciousness_tongue.png)|[WebP](../assets/portraits/thumbs/buddhism/consciousness_tongue.webp)|
|1×3|身識界|[PNG](../assets/portraits/buddhism/consciousness_body.png)|[WebP](../assets/portraits/thumbs/buddhism/consciousness_body.webp)|
|1×4|意識界|[PNG](../assets/portraits/buddhism/consciousness_mind.png)|[WebP](../assets/portraits/thumbs/buddhism/consciousness_mind.webp)|
|1×5|中國神話與傳說|[PNG](../assets/portraits/china/china_note.png)|[WebP](../assets/portraits/thumbs/china/china_note.webp)|
|2×1|創世與天地秩序|[PNG](../assets/portraits/china/creation_note.png)|[WebP](../assets/portraits/thumbs/china/creation_note.webp)|
|2×2|混沌|[PNG](../assets/portraits/china/hundun.png)|[WebP](../assets/portraits/thumbs/china/hundun.webp)|
|2×3|盤古|[PNG](../assets/portraits/china/pangu.png)|[WebP](../assets/portraits/thumbs/china/pangu.webp)|
|2×4|女媧|[PNG](../assets/portraits/china/nuwa.png)|[WebP](../assets/portraits/thumbs/china/nuwa.webp)|
|2×5|伏羲|[PNG](../assets/portraits/china/fuxi.png)|[WebP](../assets/portraits/thumbs/china/fuxi.webp)|
|3×1|共工|[PNG](../assets/portraits/china/gonggong.png)|[WebP](../assets/portraits/thumbs/china/gonggong.webp)|
|3×2|祝融|[PNG](../assets/portraits/china/zhurong.png)|[WebP](../assets/portraits/thumbs/china/zhurong.webp)|
|3×3|不周山|[PNG](../assets/portraits/china/buzhou.png)|[WebP](../assets/portraits/thumbs/china/buzhou.webp)|
|3×4|女媧補天|[PNG](../assets/portraits/china/sky_mending.png)|[WebP](../assets/portraits/thumbs/china/sky_mending.webp)|
|3×5|三皇五帝與禪讓傳說|[PNG](../assets/portraits/china/rulers_note.png)|[WebP](../assets/portraits/thumbs/china/rulers_note.webp)|
|4×1|燧人氏／燧皇|[PNG](../assets/portraits/china/suiren.png)|[WebP](../assets/portraits/thumbs/china/suiren.webp)|
|4×2|上古文明始祖|[PNG](../assets/portraits/china/civilization_note.png)|[WebP](../assets/portraits/thumbs/china/civilization_note.webp)|
|4×3|有巢氏|[PNG](../assets/portraits/china/youchao.png)|[WebP](../assets/portraits/thumbs/china/youchao.webp)|
|4×4|倉頡／蒼頡|[PNG](../assets/portraits/china/cangjie.png)|[WebP](../assets/portraits/thumbs/china/cangjie.webp)|
|4×5|嫘祖|[PNG](../assets/portraits/china/leizu.png)|[WebP](../assets/portraits/thumbs/china/leizu.webp)|
|5×1|后稷／棄|[PNG](../assets/portraits/china/houji.png)|[WebP](../assets/portraits/thumbs/china/houji.webp)|
|5×2|契|[PNG](../assets/portraits/china/xie_shang.png)|[WebP](../assets/portraits/thumbs/china/xie_shang.webp)|
|5×3|神農／炎帝|[PNG](../assets/portraits/china/shennong.png)|[WebP](../assets/portraits/thumbs/china/shennong.webp)|
|5×4|黃帝／軒轅氏|[PNG](../assets/portraits/china/huangdi.png)|[WebP](../assets/portraits/thumbs/china/huangdi.webp)|
|5×5|顓頊|[PNG](../assets/portraits/china/zhuanxu.png)|[WebP](../assets/portraits/thumbs/china/zhuanxu.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. buddhism: Buddhist temple iconography adapted to anime format; traditional attributes, appropriate dark curls for Buddhas, bodhisattva jewelry, shaved heads for monks, lotus background, modest fully clothed robes. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 鼻識界 (Ghānaviññāṇa-dhātu, 依鼻與香生起的嗅覺識); 舌識界 (Jivhāviññāṇa-dhātu, 依舌與味生起的味覺識); 身識界 (Kāyaviññāṇa-dhātu, 依身與所觸生起的觸覺識); 意識界 (Manoviññāṇa-dhātu, 依意與法生起的意識); 中國神話與傳說 (Chinese mythology, 跨時代文本導覽・非單一固定神譜)
Row 2: 創世與天地秩序 (Cosmogony, 混沌、開天、造人與補天); 混沌 (Hùndùn, 未分化狀態／《莊子》寓言人物); 盤古 (Pángǔ, 後出創世巨人・開天闢地); 女媧 (Nǚwā, 造人女神・煉石補天); 伏羲 (Fúxī, 文化始祖・八卦與漁獵傳統)
Row 3: 共工 (Gònggōng, 水神・觸不周山的失序者); 祝融 (Zhùróng, 火神／古代官名・譜系有異); 不周山 (Bùzhōu Shān, 西北天柱・天地傾斜神話地點); 女媧補天 (Mending the sky, 五色石、鰲足與止水); 三皇五帝與禪讓傳說 (Three Sovereigns and Five Emperors, 名單隨經籍而異・不可視為固定朝代表)
Row 4: 燧人氏／燧皇 (Suìrén Shì, 鑽木取火・三皇之一說); 上古文明始祖 (Culture heroes, 居所、文字、蠶桑、農業與族源傳說); 有巢氏 (Yǒucháo Shì, 構木為巢、教民避害); 倉頡／蒼頡 (Cāngjié, 造字始祖・黃帝史官說為後世系統); 嫘祖 (Léizǔ, 黃帝正妃・蠶桑始祖)
Row 5: 后稷／棄 (Hòujì／Qì, 周族始祖・農業之神); 契 (Xiè, 商族始祖・玄鳥生商傳統); 神農／炎帝 (Shénnóng／Yándì, 農耕、醫藥與市場的文化始祖); 黃帝／軒轅氏 (Huángdì, 五帝之首・華夏始祖與蚩尤之戰); 顓頊 (Zhuānxū, 五帝之一・高陽氏)
```

</details>

## 第 68 組

原始圖組 `exec-ba93b9b8-9021-4ed2-8865-51949a2d9483.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|帝嚳|[PNG](../assets/portraits/china/diku.png)|[WebP](../assets/portraits/thumbs/china/diku.webp)|
|1×2|堯|[PNG](../assets/portraits/china/yao.png)|[WebP](../assets/portraits/thumbs/china/yao.webp)|
|1×3|舜|[PNG](../assets/portraits/china/shun.png)|[WebP](../assets/portraits/thumbs/china/shun.webp)|
|1×4|洪水與夏初傳說|[PNG](../assets/portraits/china/flood_note.png)|[WebP](../assets/portraits/thumbs/china/flood_note.webp)|
|1×5|鯀|[PNG](../assets/portraits/china/gun.png)|[WebP](../assets/portraits/thumbs/china/gun.webp)|
|2×1|大禹|[PNG](../assets/portraits/china/yu.png)|[WebP](../assets/portraits/thumbs/china/yu.webp)|
|2×2|息壤|[PNG](../assets/portraits/china/xirang.png)|[WebP](../assets/portraits/thumbs/china/xirang.webp)|
|2×3|應龍|[PNG](../assets/portraits/china/yinglong.png)|[WebP](../assets/portraits/thumbs/china/yinglong.webp)|
|2×4|相柳|[PNG](../assets/portraits/china/xiangliu.png)|[WebP](../assets/portraits/thumbs/china/xiangliu.webp)|
|2×5|日月與天象神話|[PNG](../assets/portraits/china/celestial_note.png)|[WebP](../assets/portraits/thumbs/china/celestial_note.webp)|
|3×1|帝俊|[PNG](../assets/portraits/china/dijun.png)|[WebP](../assets/portraits/thumbs/china/dijun.webp)|
|3×2|羲和|[PNG](../assets/portraits/china/xihe.png)|[WebP](../assets/portraits/thumbs/china/xihe.webp)|
|3×3|常羲|[PNG](../assets/portraits/china/changxi.png)|[WebP](../assets/portraits/thumbs/china/changxi.webp)|
|3×4|十日|[PNG](../assets/portraits/china/ten_suns.png)|[WebP](../assets/portraits/thumbs/china/ten_suns.webp)|
|3×5|后羿／羿|[PNG](../assets/portraits/china/houyi.png)|[WebP](../assets/portraits/thumbs/china/houyi.webp)|
|4×1|嫦娥|[PNG](../assets/portraits/china/change.png)|[WebP](../assets/portraits/thumbs/china/change.webp)|
|4×2|不死藥|[PNG](../assets/portraits/china/elixir.png)|[WebP](../assets/portraits/thumbs/china/elixir.webp)|
|4×3|月宮／廣寒宮|[PNG](../assets/portraits/china/moon_palace.png)|[WebP](../assets/portraits/thumbs/china/moon_palace.webp)|
|4×4|玉兔|[PNG](../assets/portraits/china/jade_rabbit.png)|[WebP](../assets/portraits/thumbs/china/jade_rabbit.webp)|
|4×5|三足烏／金烏|[PNG](../assets/portraits/china/sun_crow.png)|[WebP](../assets/portraits/thumbs/china/sun_crow.webp)|
|5×1|扶桑神木|[PNG](../assets/portraits/china/fusang.png)|[WebP](../assets/portraits/thumbs/china/fusang.webp)|
|5×2|《山海經》英雄與異怪|[PNG](../assets/portraits/china/heroes_note.png)|[WebP](../assets/portraits/thumbs/china/heroes_note.webp)|
|5×3|夸父|[PNG](../assets/portraits/china/kuafu.png)|[WebP](../assets/portraits/thumbs/china/kuafu.webp)|
|5×4|精衛|[PNG](../assets/portraits/china/jingwei.png)|[WebP](../assets/portraits/thumbs/china/jingwei.webp)|
|5×5|刑天|[PNG](../assets/portraits/china/xingtian.png)|[WebP](../assets/portraits/thumbs/china/xingtian.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 帝嚳 (Dìkù, 五帝之一・高辛氏); 堯 (Yáo, 陶唐氏・禪讓與洪水時代的聖王); 舜 (Shùn, 有虞氏・孝行與禪讓傳說); 洪水與夏初傳說 (Great Flood, 鯀、禹、息壤與疏導九川); 鯀 (Gǔn, 禹之父・竊息壤治洪水)
Row 2: 大禹 (Dà Yǔ, 治水英雄・夏代始祖); 息壤 (Xīrǎng, 能自行增長的神土); 應龍 (Yìnglóng, 有翼之龍・助戰與治水); 相柳 (Xiāngliǔ, 九首蛇身・共工臣屬); 日月與天象神話 (Sun and Moon myths, 帝俊、羲和、常羲、后羿與嫦娥)
Row 3: 帝俊 (Dìjùn, 《山海經》的上古天帝); 羲和 (Xīhé, 太陽之母・御日傳統); 常羲 (Chángxī, 十二月之母); 十日 (Ten Suns, 扶桑輪值與並出災變); 后羿／羿 (Yì, 射日英雄・古籍中形象多層)
Row 4: 嫦娥 (Cháng’é, 竊藥奔月的月宮女神); 不死藥 (Elixir of immortality, 西王母授羿・嫦娥奔月媒介); 月宮／廣寒宮 (Moon Palace, 後世月界仙境); 玉兔 (Jade Rabbit, 月中搗藥靈獸); 三足烏／金烏 (Three-legged Crow, 日中神鳥・太陽象徵)
Row 5: 扶桑神木 (Fúsāng, 東方日出之樹); 《山海經》英雄與異怪 (Shanhaijing myths, 逐日、填海、戰神與異獸); 夸父 (Kuāfù, 逐日巨人); 精衛 (Jīngwèi, 銜木石填東海之鳥); 刑天 (Xíngtiān, 失首仍以乳為目、臍為口的戰神)
```

</details>

## 第 69 組

原始圖組 `exec-fb1de253-1901-4a64-a048-25c2743380c4.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|蚩尤|[PNG](../assets/portraits/china/chiyou.png)|[WebP](../assets/portraits/thumbs/china/chiyou.webp)|
|1×2|白澤|[PNG](../assets/portraits/china/baize.png)|[WebP](../assets/portraits/thumbs/china/baize.webp)|
|1×3|九尾狐|[PNG](../assets/portraits/china/nine_tailed_fox.png)|[WebP](../assets/portraits/thumbs/china/nine_tailed_fox.webp)|
|1×4|鯤鵬|[PNG](../assets/portraits/china/kunpeng.png)|[WebP](../assets/portraits/thumbs/china/kunpeng.webp)|
|1×5|天界與民間神祇|[PNG](../assets/portraits/china/heaven_note.png)|[WebP](../assets/portraits/thumbs/china/heaven_note.webp)|
|2×1|玉皇上帝|[PNG](../assets/portraits/china/jade_emperor.png)|[WebP](../assets/portraits/thumbs/china/jade_emperor.webp)|
|2×2|西王母|[PNG](../assets/portraits/china/xiwangmu.png)|[WebP](../assets/portraits/thumbs/china/xiwangmu.webp)|
|2×3|東王公|[PNG](../assets/portraits/china/dongwanggong.png)|[WebP](../assets/portraits/thumbs/china/dongwanggong.webp)|
|2×4|太一／東皇太一|[PNG](../assets/portraits/china/taiyi.png)|[WebP](../assets/portraits/thumbs/china/taiyi.webp)|
|2×5|雷公|[PNG](../assets/portraits/china/leigong.png)|[WebP](../assets/portraits/thumbs/china/leigong.webp)|
|3×1|電母|[PNG](../assets/portraits/china/dianmu.png)|[WebP](../assets/portraits/thumbs/china/dianmu.webp)|
|3×2|風伯|[PNG](../assets/portraits/china/fengbo.png)|[WebP](../assets/portraits/thumbs/china/fengbo.webp)|
|3×3|雨師|[PNG](../assets/portraits/china/yushi.png)|[WebP](../assets/portraits/thumbs/china/yushi.webp)|
|3×4|灶君|[PNG](../assets/portraits/china/zaojun.png)|[WebP](../assets/portraits/thumbs/china/zaojun.webp)|
|3×5|三清|[PNG](../assets/portraits/china/sanqing_note.png)|[WebP](../assets/portraits/thumbs/china/sanqing_note.webp)|
|4×1|元始天尊|[PNG](../assets/portraits/china/yuanshi_tianzun.png)|[WebP](../assets/portraits/thumbs/china/yuanshi_tianzun.webp)|
|4×2|靈寶天尊|[PNG](../assets/portraits/china/lingbao_tianzun.png)|[WebP](../assets/portraits/thumbs/china/lingbao_tianzun.webp)|
|4×3|道德天尊／太上老君|[PNG](../assets/portraits/china/daode_tianzun.png)|[WebP](../assets/portraits/thumbs/china/daode_tianzun.webp)|
|4×4|四御／六御異說|[PNG](../assets/portraits/china/siyu_note.png)|[WebP](../assets/portraits/thumbs/china/siyu_note.webp)|
|4×5|中天紫微北極大帝|[PNG](../assets/portraits/china/ziwei_dadi.png)|[WebP](../assets/portraits/thumbs/china/ziwei_dadi.webp)|
|5×1|勾陳上宮天皇大帝|[PNG](../assets/portraits/china/gouchen_dadi.png)|[WebP](../assets/portraits/thumbs/china/gouchen_dadi.webp)|
|5×2|承天效法后土皇地祇|[PNG](../assets/portraits/china/houtu.png)|[WebP](../assets/portraits/thumbs/china/houtu.webp)|
|5×3|南極長生大帝|[PNG](../assets/portraits/china/nanji_changsheng.png)|[WebP](../assets/portraits/thumbs/china/nanji_changsheng.webp)|
|5×4|東極青華大帝／太乙救苦天尊|[PNG](../assets/portraits/china/taiyi_jiuku.png)|[WebP](../assets/portraits/thumbs/china/taiyi_jiuku.webp)|
|5×5|地方與社會守護神|[PNG](../assets/portraits/china/local_gods_note.png)|[WebP](../assets/portraits/thumbs/china/local_gods_note.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 蚩尤 (Chīyóu, 戰神／部族首領・黃帝對手); 白澤 (Báizé, 通萬物之情的瑞獸); 九尾狐 (Nine-tailed Fox, 青丘異獸・祥瑞與妖狐形象並存); 鯤鵬 (Kūnpéng, 《莊子》巨魚化鳥的寓言神獸); 天界與民間神祇 (Heavenly pantheon, 道教、國家祭祀與地方信仰的後期匯流)
Row 2: 玉皇上帝 (Yùhuáng Shàngdì, 道教與民間信仰的天界至尊); 西王母 (Xīwángmǔ, 崑崙女神・災厲之神至仙界女主); 東王公 (Dōngwánggōng, 漢代以後與西王母相配的東方神); 太一／東皇太一 (Tàiyī, 最高天神名號・楚辭與秦漢祭祀); 雷公 (Léigōng, 雷霆與懲戒之神)
Row 3: 電母 (Diànmǔ, 閃電女神・雷部配祀); 風伯 (Fēngbó, 風神稱號・飛廉等異名系統); 雨師 (Yǔshī, 降雨之神職・赤松子等異說); 灶君 (Zàojūn, 家宅灶神・歲末上天報告); 三清 (Three Pure Ones, 道教最高尊神群・玉清、上清、太清)
Row 4: 元始天尊 (Yuánshǐ Tiānzūn, 玉清境・三清之一); 靈寶天尊 (Língbǎo Tiānzūn, 上清境・三清之一); 道德天尊／太上老君 (Dàodé Tiānzūn, 太清境・三清之一); 四御／六御異說 (Four or Six Sovereigns, 三清之下的天界輔政尊神群); 中天紫微北極大帝 (Zǐwēi Dàdì, 北極星垣與眾星之主)
Row 5: 勾陳上宮天皇大帝 (Gōuchén Dàdì, 勾陳星官・兵戈與天界樞機); 承天效法后土皇地祇 (Hòutǔ, 大地之神・四御中的女性地祇); 南極長生大帝 (Nánjí Chángshēng Dàdì, 六御增列・壽命與生化); 東極青華大帝／太乙救苦天尊 (Tàiyǐ Jiùkǔ Tiānzūn, 六御增列・救苦度亡); 地方與社會守護神 (Local tutelary deities, 城池、土地、門戶、忠義與航海)
```

</details>

## 第 70 組

原始圖組 `exec-6df0525e-2dbf-4cc8-99ce-a2cba6e3c3ce.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|城隍神|[PNG](../assets/portraits/china/chenghuang.png)|[WebP](../assets/portraits/thumbs/china/chenghuang.webp)|
|1×2|土地公／福德正神|[PNG](../assets/portraits/china/tudigong.png)|[WebP](../assets/portraits/thumbs/china/tudigong.webp)|
|1×3|門神|[PNG](../assets/portraits/china/menshen.png)|[WebP](../assets/portraits/thumbs/china/menshen.webp)|
|1×4|關帝／關聖帝君|[PNG](../assets/portraits/china/guandi.png)|[WebP](../assets/portraits/thumbs/china/guandi.webp)|
|1×5|媽祖／天上聖母|[PNG](../assets/portraits/china/mazu.png)|[WebP](../assets/portraits/thumbs/china/mazu.webp)|
|2×1|三官大帝|[PNG](../assets/portraits/china/sanguan_note.png)|[WebP](../assets/portraits/thumbs/china/sanguan_note.webp)|
|2×2|上元天官大帝|[PNG](../assets/portraits/china/tianguan.png)|[WebP](../assets/portraits/thumbs/china/tianguan.webp)|
|2×3|中元地官大帝|[PNG](../assets/portraits/china/diguan.png)|[WebP](../assets/portraits/thumbs/china/diguan.webp)|
|2×4|下元水官大帝|[PNG](../assets/portraits/china/shuiguan.png)|[WebP](../assets/portraits/thumbs/china/shuiguan.webp)|
|2×5|福祿壽三星|[PNG](../assets/portraits/china/fulushou_note.png)|[WebP](../assets/portraits/thumbs/china/fulushou_note.webp)|
|3×1|福星|[PNG](../assets/portraits/china/fuxing.png)|[WebP](../assets/portraits/thumbs/china/fuxing.webp)|
|3×2|祿星|[PNG](../assets/portraits/china/luxing.png)|[WebP](../assets/portraits/thumbs/china/luxing.webp)|
|3×3|壽星／南極老人|[PNG](../assets/portraits/china/shouxing.png)|[WebP](../assets/portraits/thumbs/china/shouxing.webp)|
|3×4|八仙|[PNG](../assets/portraits/china/baxian_note.png)|[WebP](../assets/portraits/thumbs/china/baxian_note.webp)|
|3×5|鐵拐李|[PNG](../assets/portraits/china/tieguai_li.png)|[WebP](../assets/portraits/thumbs/china/tieguai_li.webp)|
|4×1|鍾離權／漢鍾離|[PNG](../assets/portraits/china/zhongli_quan.png)|[WebP](../assets/portraits/thumbs/china/zhongli_quan.webp)|
|4×2|呂洞賓／呂祖|[PNG](../assets/portraits/china/lu_dongbin.png)|[WebP](../assets/portraits/thumbs/china/lu_dongbin.webp)|
|4×3|張果老|[PNG](../assets/portraits/china/zhang_guolao.png)|[WebP](../assets/portraits/thumbs/china/zhang_guolao.webp)|
|4×4|何仙姑|[PNG](../assets/portraits/china/he_xiangu.png)|[WebP](../assets/portraits/thumbs/china/he_xiangu.webp)|
|4×5|藍采和|[PNG](../assets/portraits/china/lan_caihe.png)|[WebP](../assets/portraits/thumbs/china/lan_caihe.webp)|
|5×1|韓湘子|[PNG](../assets/portraits/china/han_xiangzi.png)|[WebP](../assets/portraits/thumbs/china/han_xiangzi.webp)|
|5×2|曹國舅|[PNG](../assets/portraits/china/cao_guojiu.png)|[WebP](../assets/portraits/thumbs/china/cao_guojiu.webp)|
|5×3|地府與冥界信仰|[PNG](../assets/portraits/china/underworld_note.png)|[WebP](../assets/portraits/thumbs/china/underworld_note.webp)|
|5×4|東嶽大帝|[PNG](../assets/portraits/china/dongyue_dadi.png)|[WebP](../assets/portraits/thumbs/china/dongyue_dadi.webp)|
|5×5|酆都大帝|[PNG](../assets/portraits/china/fengdu_dadi.png)|[WebP](../assets/portraits/thumbs/china/fengdu_dadi.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 城隍神 (Chénghuáng Shén, 城市守護與冥界司法); 土地公／福德正神 (Tǔdìgōng, 里社與土地的基層守護神); 門神 (Ménshén, 門戶辟邪守護神); 關帝／關聖帝君 (Guāndì, 由關羽歷史人物神化的忠義武神); 媽祖／天上聖母 (Māzǔ, 宋代福建興起的航海守護女神)
Row 2: 三官大帝 (Three Great Emperor-Officials, 天官賜福、地官赦罪、水官解厄); 上元天官大帝 (Tiānguān Dàdì, 正月十五・賜福); 中元地官大帝 (Dìguān Dàdì, 七月十五・赦罪); 下元水官大帝 (Shuǐguān Dàdì, 十月十五・解厄); 福祿壽三星 (Three Stars, 福、祿、壽的明代以後通行組合)
Row 3: 福星 (Fúxīng, 福德與吉慶之星神); 祿星 (Lùxīng, 官祿與功名之星神); 壽星／南極老人 (Shòuxīng, 長壽之星神); 八仙 (Eight Immortals, 元明以後逐步定型的民間仙人群); 鐵拐李 (Tiěguǎi Lǐ, 鐵拐與葫蘆・身世版本不一)
Row 4: 鍾離權／漢鍾離 (Zhōnglí Quán, 扇與外露腹部・鍾呂內丹傳統); 呂洞賓／呂祖 (Lǚ Dòngbīn, 純陽真人・劍仙與度人傳說); 張果老 (Zhāng Guǒlǎo, 倒騎白驢・唐代方士傳說); 何仙姑 (Hé Xiāngū, 八仙中的女仙・荷花與笊籬); 藍采和 (Lán Cǎihé, 踏歌仙人・性別與形象多變)
Row 5: 韓湘子 (Hán Xiāngzǐ, 洞簫與花開頃刻傳說); 曹國舅 (Cáo Guójiù, 玉板與皇親身分傳說); 地府與冥界信仰 (Chinese underworld, 泰山、酆都、佛教地獄與地方司法的融合); 東嶽大帝 (Dōngyuè Dàdì, 泰山神・生死與冥籍之主); 酆都大帝 (Fēngdū Dàdì, 道教鬼都主宰)
```

</details>

## 第 71 組

原始圖組 `exec-b8206ea2-a0a2-44b6-ad63-dc9eecdba1c5.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|閻羅王|[PNG](../assets/portraits/china/yanluo.png)|[WebP](../assets/portraits/thumbs/china/yanluo.webp)|
|1×2|孟婆|[PNG](../assets/portraits/china/mengpo.png)|[WebP](../assets/portraits/thumbs/china/mengpo.webp)|
|1×3|牛頭|[PNG](../assets/portraits/china/ox_head.png)|[WebP](../assets/portraits/thumbs/china/ox_head.webp)|
|1×4|馬面|[PNG](../assets/portraits/china/horse_face.png)|[WebP](../assets/portraits/thumbs/china/horse_face.webp)|
|1×5|黑白無常|[PNG](../assets/portraits/china/black_white.png)|[WebP](../assets/portraits/thumbs/china/black_white.webp)|
|2×1|十殿閻王|[PNG](../assets/portraits/china/ten_kings_note.png)|[WebP](../assets/portraits/thumbs/china/ten_kings_note.webp)|
|2×2|秦廣王|[PNG](../assets/portraits/china/qinguang_wang.png)|[WebP](../assets/portraits/thumbs/china/qinguang_wang.webp)|
|2×3|楚江王／初江王|[PNG](../assets/portraits/china/chujiang_wang.png)|[WebP](../assets/portraits/thumbs/china/chujiang_wang.webp)|
|2×4|宋帝王|[PNG](../assets/portraits/china/songdi_wang.png)|[WebP](../assets/portraits/thumbs/china/songdi_wang.webp)|
|2×5|五官王／伍官王|[PNG](../assets/portraits/china/wuguan_wang.png)|[WebP](../assets/portraits/thumbs/china/wuguan_wang.webp)|
|3×1|卞城王／變成王|[PNG](../assets/portraits/china/biancheng_wang.png)|[WebP](../assets/portraits/thumbs/china/biancheng_wang.webp)|
|3×2|泰山王|[PNG](../assets/portraits/china/taishan_wang.png)|[WebP](../assets/portraits/thumbs/china/taishan_wang.webp)|
|3×3|平等王／平正王|[PNG](../assets/portraits/china/pingdeng_wang.png)|[WebP](../assets/portraits/thumbs/china/pingdeng_wang.webp)|
|3×4|都市王|[PNG](../assets/portraits/china/dushi_wang.png)|[WebP](../assets/portraits/thumbs/china/dushi_wang.webp)|
|3×5|轉輪王／五道轉輪王|[PNG](../assets/portraits/china/zhuanlun_wang.png)|[WebP](../assets/portraits/thumbs/china/zhuanlun_wang.webp)|
|4×1|四象與祥瑞神獸|[PNG](../assets/portraits/china/beasts_note.png)|[WebP](../assets/portraits/thumbs/china/beasts_note.webp)|
|4×2|青龍|[PNG](../assets/portraits/china/qinglong.png)|[WebP](../assets/portraits/thumbs/china/qinglong.webp)|
|4×3|白虎|[PNG](../assets/portraits/china/baihu.png)|[WebP](../assets/portraits/thumbs/china/baihu.webp)|
|4×4|朱雀|[PNG](../assets/portraits/china/zhuque.png)|[WebP](../assets/portraits/thumbs/china/zhuque.webp)|
|4×5|玄武|[PNG](../assets/portraits/china/xuanwu.png)|[WebP](../assets/portraits/thumbs/china/xuanwu.webp)|
|5×1|麒麟|[PNG](../assets/portraits/china/qilin.png)|[WebP](../assets/portraits/thumbs/china/qilin.webp)|
|5×2|鳳凰|[PNG](../assets/portraits/china/fenghuang.png)|[WebP](../assets/portraits/thumbs/china/fenghuang.webp)|
|5×3|龍|[PNG](../assets/portraits/china/chinese_dragon.png)|[WebP](../assets/portraits/thumbs/china/chinese_dragon.webp)|
|5×4|饕餮|[PNG](../assets/portraits/china/taotie.png)|[WebP](../assets/portraits/thumbs/china/taotie.webp)|
|5×5|四凶|[PNG](../assets/portraits/china/four_perils_note.png)|[WebP](../assets/portraits/thumbs/china/four_perils_note.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 閻羅王 (Yánluó Wáng, 佛教閻魔在中國的冥府法官化); 孟婆 (Mèng Pó, 奈何橋與忘魂湯的後世冥界人物); 牛頭 (Niútóu, 佛教地獄獄卒形象); 馬面 (Mǎmiàn, 牛頭的後世搭檔); 黑白無常 (Hēibái Wúcháng, 地方城隍與冥府勾魂使者)
Row 2: 十殿閻王 (Ten Kings of Hell, 中國佛道與民間信仰融合的冥府十王); 秦廣王 (Qínguǎng Wáng, 第一殿・初審善惡); 楚江王／初江王 (Chǔjiāng Wáng, 第二殿); 宋帝王 (Sòngdì Wáng, 第三殿); 五官王／伍官王 (Wǔguān Wáng, 第四殿)
Row 3: 卞城王／變成王 (Biànchéng Wáng, 第六殿); 泰山王 (Tàishān Wáng, 第七殿・連結泰山治鬼傳統); 平等王／平正王 (Píngděng Wáng, 第八殿); 都市王 (Dūshì Wáng, 第九殿); 轉輪王／五道轉輪王 (Zhuǎnlún Wáng, 第十殿・依業安排轉生)
Row 4: 四象與祥瑞神獸 (Mythic creatures, 方位星宿、王權祥瑞與水域神靈); 青龍 (Qīnglóng, 東方七宿・春・木); 白虎 (Báihǔ, 西方七宿・秋・金); 朱雀 (Zhūquè, 南方七宿・夏・火); 玄武 (Xuánwǔ, 北方七宿・冬・水・龜蛇合體)
Row 5: 麒麟 (Qílín, 仁獸與聖王祥瑞); 鳳凰 (Fènghuáng, 百鳥之王・德治祥瑞); 龍 (Lóng, 水雨、王權與變化的複合神獸); 饕餮 (Tāotiè, 貪食象徵與青銅獸面紋後世命名); 四凶 (Four Perils, 《左傳》的四個惡族名號・後世獸化)
```

</details>

## 第 72 組

原始圖組 `exec-4354456c-d5dc-4321-bff7-519f8b31a8f6.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|窮奇|[PNG](../assets/portraits/china/qiongqi.png)|[WebP](../assets/portraits/thumbs/china/qiongqi.webp)|
|1×2|檮杌|[PNG](../assets/portraits/china/taowu.png)|[WebP](../assets/portraits/thumbs/china/taowu.webp)|
|1×3|《山海經》神獸與山海神|[PNG](../assets/portraits/china/shanhai_beasts_note.png)|[WebP](../assets/portraits/thumbs/china/shanhai_beasts_note.webp)|
|1×4|燭龍／燭陰|[PNG](../assets/portraits/china/zhulong.png)|[WebP](../assets/portraits/thumbs/china/zhulong.webp)|
|1×5|陸吾|[PNG](../assets/portraits/china/luwu.png)|[WebP](../assets/portraits/thumbs/china/luwu.webp)|
|2×1|帝江|[PNG](../assets/portraits/china/dijiang.png)|[WebP](../assets/portraits/thumbs/china/dijiang.webp)|
|2×2|畢方|[PNG](../assets/portraits/china/bifang.png)|[WebP](../assets/portraits/thumbs/china/bifang.webp)|
|2×3|肥遺|[PNG](../assets/portraits/china/feiyi.png)|[WebP](../assets/portraits/thumbs/china/feiyi.webp)|
|2×4|英招|[PNG](../assets/portraits/china/yingzhao.png)|[WebP](../assets/portraits/thumbs/china/yingzhao.webp)|
|2×5|開明獸|[PNG](../assets/portraits/china/kaiming_beast.png)|[WebP](../assets/portraits/thumbs/china/kaiming_beast.webp)|
|3×1|巴蛇|[PNG](../assets/portraits/china/bashe.png)|[WebP](../assets/portraits/thumbs/china/bashe.webp)|
|3×2|旋龜|[PNG](../assets/portraits/china/xuangui.png)|[WebP](../assets/portraits/thumbs/china/xuangui.webp)|
|3×3|禺𧇫／禺強|[PNG](../assets/portraits/china/yufu.png)|[WebP](../assets/portraits/thumbs/china/yufu.webp)|
|3×4|明代小說神魔世界|[PNG](../assets/portraits/china/literature_note.png)|[WebP](../assets/portraits/thumbs/china/literature_note.webp)|
|3×5|姜子牙／姜尚|[PNG](../assets/portraits/china/jiang_ziya.png)|[WebP](../assets/portraits/thumbs/china/jiang_ziya.webp)|
|4×1|哪吒|[PNG](../assets/portraits/china/nezha.png)|[WebP](../assets/portraits/thumbs/china/nezha.webp)|
|4×2|二郎神／楊戩|[PNG](../assets/portraits/china/erlang.png)|[WebP](../assets/portraits/thumbs/china/erlang.webp)|
|4×3|孫悟空|[PNG](../assets/portraits/china/sun_wukong.png)|[WebP](../assets/portraits/thumbs/china/sun_wukong.webp)|
|4×4|四海龍王|[PNG](../assets/portraits/china/dragon_kings.png)|[WebP](../assets/portraits/thumbs/china/dragon_kings.webp)|
|4×5|東海龍王敖廣|[PNG](../assets/portraits/china/aoguang.png)|[WebP](../assets/portraits/thumbs/china/aoguang.webp)|
|5×1|南海龍王敖欽|[PNG](../assets/portraits/china/aoqin.png)|[WebP](../assets/portraits/thumbs/china/aoqin.webp)|
|5×2|西海龍王敖閏|[PNG](../assets/portraits/china/aorun.png)|[WebP](../assets/portraits/thumbs/china/aorun.webp)|
|5×3|北海龍王敖順|[PNG](../assets/portraits/china/aoshun.png)|[WebP](../assets/portraits/thumbs/china/aoshun.webp)|
|5×4|封神榜|[PNG](../assets/portraits/china/fengshen_list.png)|[WebP](../assets/portraits/thumbs/china/fengshen_list.webp)|
|5×5|如意金箍棒|[PNG](../assets/portraits/china/ruyi_staff.png)|[WebP](../assets/portraits/thumbs/china/ruyi_staff.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 窮奇 (Qióngqí, 四凶之一・族號與惡獸形象並存); 檮杌 (Táowù, 四凶之一・頑凶族號與異獸化); 《山海經》神獸與山海神 (Shanhaijing beings, 依原典保留多種形貌與職能); 燭龍／燭陰 (Zhúlóng, 鐘山之神・睜眼為晝、閉眼為夜); 陸吾 (Lùwú, 崑崙山神・虎身九尾人面)
Row 2: 帝江 (Dìjiāng, 六足四翼、無面而識歌舞); 畢方 (Bìfāng, 獨足火鳥・出現預示火災); 肥遺 (Féiyí, 同名異獸・旱災徵兆); 英招 (Yīngzhāo, 天帝園圃守護神); 開明獸 (Kāimíng Shòu, 崑崙九門守護者)
Row 3: 巴蛇 (Bāshé, 吞象巨蛇); 旋龜 (Xuánguī, 鳥首虺尾的龜形異獸); 禺𧇫／禺強 (Yúqiáng, 北海海神與風神傳統); 明代小說神魔世界 (Ming supernatural fiction, 《封神演義》《西遊記》的後世文學宇宙); 姜子牙／姜尚 (Jiāng Zǐyá, 周初傳說人物・《封神演義》封神者)
Row 4: 哪吒 (Nézhā, 佛教護法來源與中國小說英雄); 二郎神／楊戩 (Èrláng Shén, 治水、地方神與小說戰神的匯流); 孫悟空 (Sūn Wùkōng, 《西遊記》齊天大聖); 四海龍王 (Dragon Kings of the Four Seas, 東南西北海的水府君王); 東海龍王敖廣 (Áo Guǎng, 四海龍王之東・小說通行名)
Row 5: 南海龍王敖欽 (Áo Qīn, 四海龍王之南・小說通行名); 西海龍王敖閏 (Áo Rùn, 四海龍王之西・小說通行名); 北海龍王敖順 (Áo Shùn, 四海龍王之北・小說通行名); 封神榜 (Investiture list, 小說中敕封亡魂為周天神祇的名冊); 如意金箍棒 (Rúyì Jīngū Bàng, 孫悟空兵器・大禹定海神珍鐵的小說設定)
```

</details>

## 第 73 組

原始圖組 `exec-0dbe5c38-daf3-443d-8af4-a37f9524dc80.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|哪吒法寶|[PNG](../assets/portraits/china/nezha_artifacts.png)|[WebP](../assets/portraits/thumbs/china/nezha_artifacts.webp)|
|1×2|中國神話重要典籍|[PNG](../assets/portraits/china/texts_note.png)|[WebP](../assets/portraits/thumbs/china/texts_note.webp)|
|1×3|《山海經》|[PNG](../assets/portraits/china/text_shanhaijing.png)|[WebP](../assets/portraits/thumbs/china/text_shanhaijing.webp)|
|1×4|《淮南子》|[PNG](../assets/portraits/china/text_huainanzi.png)|[WebP](../assets/portraits/thumbs/china/text_huainanzi.webp)|
|1×5|《楚辭》|[PNG](../assets/portraits/china/text_chuci.png)|[WebP](../assets/portraits/thumbs/china/text_chuci.webp)|
|2×1|《尚書》|[PNG](../assets/portraits/china/text_shangshu.png)|[WebP](../assets/portraits/thumbs/china/text_shangshu.webp)|
|2×2|《史記》|[PNG](../assets/portraits/china/text_shiji.png)|[WebP](../assets/portraits/thumbs/china/text_shiji.webp)|
|2×3|《封神演義》|[PNG](../assets/portraits/china/text_fengshen.png)|[WebP](../assets/portraits/thumbs/china/text_fengshen.webp)|
|2×4|《西遊記》|[PNG](../assets/portraits/china/text_xiyouji.png)|[WebP](../assets/portraits/thumbs/china/text_xiyouji.webp)|
|2×5|《楚辭・九歌》祭歌|[PNG](../assets/portraits/china/jiuge_note.png)|[WebP](../assets/portraits/thumbs/china/jiuge_note.webp)|
|3×1|雲中君|[PNG](../assets/portraits/china/yunzhongjun.png)|[WebP](../assets/portraits/thumbs/china/yunzhongjun.webp)|
|3×2|湘君|[PNG](../assets/portraits/china/xiangjun.png)|[WebP](../assets/portraits/thumbs/china/xiangjun.webp)|
|3×3|湘夫人|[PNG](../assets/portraits/china/xiangfuren.png)|[WebP](../assets/portraits/thumbs/china/xiangfuren.webp)|
|3×4|大司命|[PNG](../assets/portraits/china/dasiming.png)|[WebP](../assets/portraits/thumbs/china/dasiming.webp)|
|3×5|少司命|[PNG](../assets/portraits/china/shaosiming.png)|[WebP](../assets/portraits/thumbs/china/shaosiming.webp)|
|4×1|東君|[PNG](../assets/portraits/china/dongjun.png)|[WebP](../assets/portraits/thumbs/china/dongjun.webp)|
|4×2|河伯|[PNG](../assets/portraits/china/hebo_jiuge.png)|[WebP](../assets/portraits/thumbs/china/hebo_jiuge.webp)|
|4×3|山鬼|[PNG](../assets/portraits/china/shangui_jiuge.png)|[WebP](../assets/portraits/thumbs/china/shangui_jiuge.webp)|
|4×4|《國殤》|[PNG](../assets/portraits/china/guoshang_jiuge.png)|[WebP](../assets/portraits/thumbs/china/guoshang_jiuge.webp)|
|4×5|《禮魂》|[PNG](../assets/portraits/china/lihun_jiuge.png)|[WebP](../assets/portraits/thumbs/china/lihun_jiuge.webp)|
|5×1|羿除害|[PNG](../assets/portraits/china/yi_foes_note.png)|[WebP](../assets/portraits/thumbs/china/yi_foes_note.webp)|
|5×2|猰貐|[PNG](../assets/portraits/china/yayu.png)|[WebP](../assets/portraits/thumbs/china/yayu.webp)|
|5×3|鑿齒|[PNG](../assets/portraits/china/zaochi.png)|[WebP](../assets/portraits/thumbs/china/zaochi.webp)|
|5×4|九嬰|[PNG](../assets/portraits/china/jiuying.png)|[WebP](../assets/portraits/thumbs/china/jiuying.webp)|
|5×5|大風|[PNG](../assets/portraits/china/dafeng_monster.png)|[WebP](../assets/portraits/thumbs/china/dafeng_monster.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 哪吒法寶 (Nezha’s treasures, 乾坤圈、混天綾、風火輪等); 中國神話重要典籍 (Key texts, 神話片段、史傳、祭歌與神魔小說); 《山海經》 (Classic of Mountains and Seas, 山川、祭祀、異獸與神話片段); 《淮南子》 (Huainanzi, 西漢思想總集與宇宙神話); 《楚辭》 (Chǔcí, 楚地祭歌與《天問》神話提問)
Row 2: 《尚書》 (Shàngshū, 堯舜禹政治傳說與治水記憶); 《史記》 (Shǐjì, 五帝、夏本紀與歷史化上古敘事); 《封神演義》 (Fēngshén Yǎnyì, 商周易代題材的明代神魔小說); 《西遊記》 (Xīyóu Jì, 取經傳說成熟形態的明代小說); 《楚辭・九歌》祭歌 (Nine Songs, 楚地祭祀文學・十一篇)
Row 3: 雲中君 (Yúnzhōng Jūn, 《九歌》雲中神靈); 湘君 (Xiāng Jūn, 《九歌》湘水相關神靈); 湘夫人 (Xiāng Fūrén, 《九歌》湘水相關神靈); 大司命 (Dà Sīmìng, 《九歌》司命神); 少司命 (Shào Sīmìng, 《九歌》司命神)
Row 4: 東君 (Dōng Jūn, 《九歌》日神形象); 河伯 (Hé Bó, 《九歌》河神); 山鬼 (Shān Guǐ, 《九歌》山中神靈); 《國殤》 (Guó Shāng, 《九歌》悼戰死者之篇); 《禮魂》 (Lǐ Hún, 《九歌》祭儀收束之篇)
Row 5: 羿除害 (Yi defeats the calamities, 《淮南子・本經訓》堯時六害與十日); 猰貐 (Yàyǔ, 《本經訓》羿所殺之害); 鑿齒 (Záochǐ, 羿誅於疇華之野); 九嬰 (Jiǔyīng, 羿殺於凶水之上); 大風 (Dàfēng, 羿繳於青丘之澤)
```

</details>

## 第 74 組

原始圖組 `exec-30d31c20-5064-445c-b101-055d53eca0bf.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|封豨|[PNG](../assets/portraits/china/fengxi_monster.png)|[WebP](../assets/portraits/thumbs/china/fengxi_monster.webp)|
|1×2|修蛇|[PNG](../assets/portraits/china/xiushe.png)|[WebP](../assets/portraits/thumbs/china/xiushe.webp)|
|1×3|夏代王統與失國復國|[PNG](../assets/portraits/china/xia_succession_note.png)|[WebP](../assets/portraits/thumbs/china/xia_succession_note.webp)|
|1×4|益／伯益|[PNG](../assets/portraits/china/boyi_xia.png)|[WebP](../assets/portraits/thumbs/china/boyi_xia.webp)|
|1×5|夏后啟|[PNG](../assets/portraits/china/qi_xia.png)|[WebP](../assets/portraits/thumbs/china/qi_xia.webp)|
|2×1|有扈氏|[PNG](../assets/portraits/china/youhu_xia.png)|[WebP](../assets/portraits/thumbs/china/youhu_xia.webp)|
|2×2|太康|[PNG](../assets/portraits/china/taikang_xia.png)|[WebP](../assets/portraits/thumbs/china/taikang_xia.webp)|
|2×3|仲康|[PNG](../assets/portraits/china/zhongkang_xia.png)|[WebP](../assets/portraits/thumbs/china/zhongkang_xia.webp)|
|2×4|相|[PNG](../assets/portraits/china/xiang_xia.png)|[WebP](../assets/portraits/thumbs/china/xiang_xia.webp)|
|2×5|有窮后羿|[PNG](../assets/portraits/china/yi_youqiong.png)|[WebP](../assets/portraits/thumbs/china/yi_youqiong.webp)|
|3×1|寒浞|[PNG](../assets/portraits/china/hanzhuo.png)|[WebP](../assets/portraits/thumbs/china/hanzhuo.webp)|
|3×2|少康|[PNG](../assets/portraits/china/shaokang_xia.png)|[WebP](../assets/portraits/thumbs/china/shaokang_xia.webp)|
|3×3|夏桀|[PNG](../assets/portraits/china/jie_xia.png)|[WebP](../assets/portraits/thumbs/china/jie_xia.webp)|
|3×4|《西遊記》取經行旅|[PNG](../assets/portraits/china/xiyou_journey_note.png)|[WebP](../assets/portraits/thumbs/china/xiyou_journey_note.webp)|
|3×5|唐三藏／唐僧|[PNG](../assets/portraits/china/tangsanzang_xiyou.png)|[WebP](../assets/portraits/thumbs/china/tangsanzang_xiyou.webp)|
|4×1|豬八戒／豬悟能|[PNG](../assets/portraits/china/bajie_xiyou.png)|[WebP](../assets/portraits/thumbs/china/bajie_xiyou.webp)|
|4×2|沙悟淨／沙僧|[PNG](../assets/portraits/china/wujing_xiyou.png)|[WebP](../assets/portraits/thumbs/china/wujing_xiyou.webp)|
|4×3|白龍馬|[PNG](../assets/portraits/china/bailongma_xiyou.png)|[WebP](../assets/portraits/thumbs/china/bailongma_xiyou.webp)|
|4×4|觀音菩薩（西遊記）|[PNG](../assets/portraits/china/guanyin_xiyou.png)|[WebP](../assets/portraits/thumbs/china/guanyin_xiyou.webp)|
|4×5|如來佛祖（西遊記）|[PNG](../assets/portraits/china/rulai_xiyou.png)|[WebP](../assets/portraits/thumbs/china/rulai_xiyou.webp)|
|5×1|牛魔王|[PNG](../assets/portraits/china/niumo_xiyou.png)|[WebP](../assets/portraits/thumbs/china/niumo_xiyou.webp)|
|5×2|鐵扇公主／羅剎女|[PNG](../assets/portraits/china/tieshan_xiyou.png)|[WebP](../assets/portraits/thumbs/china/tieshan_xiyou.webp)|
|5×3|紅孩兒／聖嬰大王|[PNG](../assets/portraits/china/honghai_xiyou.png)|[WebP](../assets/portraits/thumbs/china/honghai_xiyou.webp)|
|5×4|白骨精／白骨夫人|[PNG](../assets/portraits/china/baigujing_xiyou.png)|[WebP](../assets/portraits/thumbs/china/baigujing_xiyou.webp)|
|5×5|《封神演義》商周人物|[PNG](../assets/portraits/china/fengshen_cast_note.png)|[WebP](../assets/portraits/thumbs/china/fengshen_cast_note.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 封豨 (Fēngxī, 羿禽於桑林); 修蛇 (Xiūshé, 羿斷於洞庭); 夏代王統與失國復國 (Xia succession, 《史記》《左傳》的不同敘事層次); 益／伯益 (Yì / Bóyì, 禹所舉的繼承者); 夏后啟 (Qǐ, 禹之子・夏代繼承傳說)
Row 2: 有扈氏 (Yǒuhù Shì, 不服夏啟的方國); 太康 (Tàikāng, 啟之子・夏初失國傳統); 仲康 (Zhòngkāng, 太康之弟・夏王序列); 相 (Xiàng, 仲康之子・少康之父); 有窮后羿 (Hòu Yì of Youqiong, 《左傳》代夏政的善射首領)
Row 3: 寒浞 (Hán Zhuó, 有窮羿之相・奪政者); 少康 (Shàokāng, 相之子・復夏傳統主角); 夏桀 (Jié, 《史記》夏代末王); 《西遊記》取經行旅 (Journey to the West, 百回本小說的師徒、護持者與關卡); 唐三藏／唐僧 (Táng Sānzàng, 《西遊記》取經師父)
Row 4: 豬八戒／豬悟能 (Zhū Bājiè, 《西遊記》取經弟子); 沙悟淨／沙僧 (Shā Wùjìng, 《西遊記》取經弟子); 白龍馬 (Báilóngmǎ, 西海龍王之子・唐僧坐騎); 觀音菩薩（西遊記） (Guānyīn, 小說中的取經策劃與救援者); 如來佛祖（西遊記） (Rúlái, 小說天竺靈山之主)
Row 5: 牛魔王 (Niú Mówáng, 火焰山篇的妖王); 鐵扇公主／羅剎女 (Tiěshàn Gōngzhǔ, 芭蕉扇持有者); 紅孩兒／聖嬰大王 (Hónghái’ér, 牛魔王與鐵扇公主之子); 白骨精／白骨夫人 (Báigǔ Jīng, 三打白骨精的變化妖怪); 《封神演義》商周人物 (Investiture of the Gods, 明代小說的殷周陣營與仙道師承)
```

</details>

## 第 75 組

原始圖組 `exec-60d40f7a-5e66-4f06-95e0-931c9268aaec.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|紂王／帝辛（封神）|[PNG](../assets/portraits/china/dixin_fengshen.png)|[WebP](../assets/portraits/thumbs/china/dixin_fengshen.webp)|
|1×2|蘇妲己（封神）|[PNG](../assets/portraits/china/daji_fengshen.png)|[WebP](../assets/portraits/thumbs/china/daji_fengshen.webp)|
|1×3|周武王／姬發（封神）|[PNG](../assets/portraits/china/jifa_fengshen.png)|[WebP](../assets/portraits/thumbs/china/jifa_fengshen.webp)|
|1×4|申公豹|[PNG](../assets/portraits/china/shengongbao_fengshen.png)|[WebP](../assets/portraits/thumbs/china/shengongbao_fengshen.webp)|
|1×5|聞仲／聞太師|[PNG](../assets/portraits/china/wenzhong_fengshen.png)|[WebP](../assets/portraits/thumbs/china/wenzhong_fengshen.webp)|
|2×1|李靖／托塔天王（封神）|[PNG](../assets/portraits/china/lijing_fengshen.png)|[WebP](../assets/portraits/thumbs/china/lijing_fengshen.webp)|
|2×2|太乙真人（封神）|[PNG](../assets/portraits/china/taiyi_fengshen.png)|[WebP](../assets/portraits/thumbs/china/taiyi_fengshen.webp)|
|2×3|雷震子|[PNG](../assets/portraits/china/leizhenzi_fengshen.png)|[WebP](../assets/portraits/thumbs/china/leizhenzi_fengshen.webp)|
|2×4|黃飛虎|[PNG](../assets/portraits/china/huangfeihu_fengshen.png)|[WebP](../assets/portraits/thumbs/china/huangfeihu_fengshen.webp)|
|2×5|殷郊|[PNG](../assets/portraits/china/yinjiao_fengshen.png)|[WebP](../assets/portraits/thumbs/china/yinjiao_fengshen.webp)|
|3×1|《山海經・南山經》神物|[PNG](../assets/portraits/china/nanshan_note.png)|[WebP](../assets/portraits/thumbs/china/nanshan_note.webp)|
|3×2|祝餘|[PNG](../assets/portraits/china/zhuyu_plant.png)|[WebP](../assets/portraits/thumbs/china/zhuyu_plant.webp)|
|3×3|迷穀|[PNG](../assets/portraits/china/migu_tree.png)|[WebP](../assets/portraits/thumbs/china/migu_tree.webp)|
|3×4|狌狌|[PNG](../assets/portraits/china/shengsheng_south.png)|[WebP](../assets/portraits/thumbs/china/shengsheng_south.webp)|
|3×5|鹿蜀|[PNG](../assets/portraits/china/lushu_south.png)|[WebP](../assets/portraits/thumbs/china/lushu_south.webp)|
|4×1|鯥|[PNG](../assets/portraits/china/lu_fish_south.png)|[WebP](../assets/portraits/thumbs/china/lu_fish_south.webp)|
|4×2|類|[PNG](../assets/portraits/china/lei_beast_south.png)|[WebP](../assets/portraits/thumbs/china/lei_beast_south.webp)|
|4×3|猼訑|[PNG](../assets/portraits/china/botuo_south.png)|[WebP](../assets/portraits/thumbs/china/botuo_south.webp)|
|4×4|灌灌|[PNG](../assets/portraits/china/guanguan_south.png)|[WebP](../assets/portraits/thumbs/china/guanguan_south.webp)|
|4×5|赤鱬|[PNG](../assets/portraits/china/chiru_south.png)|[WebP](../assets/portraits/thumbs/china/chiru_south.webp)|
|5×1|長右|[PNG](../assets/portraits/china/changyou_south.png)|[WebP](../assets/portraits/thumbs/china/changyou_south.webp)|
|5×2|《山海經・西山經》神物|[PNG](../assets/portraits/china/xishan_note.png)|[WebP](../assets/portraits/thumbs/china/xishan_note.webp)|
|5×3|羬羊|[PNG](../assets/portraits/china/xianyang_west.png)|[WebP](../assets/portraits/thumbs/china/xianyang_west.webp)|
|5×4|谿邊|[PNG](../assets/portraits/china/xibian_west.png)|[WebP](../assets/portraits/thumbs/china/xibian_west.webp)|
|5×5|鸚䳇|[PNG](../assets/portraits/china/yingwu_west.png)|[WebP](../assets/portraits/thumbs/china/yingwu_west.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 紂王／帝辛（封神） (Dì Xīn, 小說中的商末君主); 蘇妲己（封神） (Dájǐ, 小說中被狐妖附身的王妃); 周武王／姬發（封神） (Jī Fā, 小說中伐紂的周王); 申公豹 (Shēn Gōngbào, 與姜子牙對立的小說道士); 聞仲／聞太師 (Wén Zhòng, 小說商朝太師)
Row 2: 李靖／托塔天王（封神） (Lǐ Jìng, 哪吒之父・小說將領與仙真); 太乙真人（封神） (Tàiyǐ Zhēnrén, 哪吒之師・蓮花化身的安排者); 雷震子 (Léi Zhènzǐ, 姬昌義子・雲中子門人); 黃飛虎 (Huáng Fēihǔ, 武成王・由商歸周); 殷郊 (Yīn Jiāo, 紂王之子・小說悲劇人物)
Row 3: 《山海經・南山經》神物 (Southern Mountain Classic, 山川、草木、異獸與占驗); 祝餘 (Zhùyú, 招搖山・食之不飢的草); 迷穀 (Mígǔ, 招搖山・佩之不迷的木); 狌狌 (Shēngshēng, 招搖山・白耳猿形獸); 鹿蜀 (Lùshǔ, 杻陽山・白首虎紋赤尾)
Row 4: 鯥 (Lù, 柢山・陵居的翼魚); 類 (Lèi, 亶爰山・自為牝牡之獸); 猼訑 (Bóyí, 基山・九尾四耳、目在背); 灌灌 (Guànguàn, 青丘山・鳩形鳴鳥); 赤鱬 (Chìrú, 青丘英水・人面魚)
Row 5: 長右 (Chángyòu, 長右山・四耳猿形水災徵兆); 《山海經・西山經》神物 (Western Mountain Classic, 山神、異獸、鳥與奇異功用); 羬羊 (Xiányáng, 錢來山・羊形馬尾); 谿邊 (Xībiān, 天帝山・犬形避蠱之獸); 鸚䳇 (Yīngwǔ, 黃山・能言的異鳥)
```

</details>

## 第 76 組

原始圖組 `exec-52671cfa-3c90-4070-8e16-d4e7bea3f51c.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|鸓|[PNG](../assets/portraits/china/lei_bird_west.png)|[WebP](../assets/portraits/thumbs/china/lei_bird_west.webp)|
|1×2|舉父|[PNG](../assets/portraits/china/jufu_west.png)|[WebP](../assets/portraits/thumbs/china/jufu_west.webp)|
|1×3|蠻蠻|[PNG](../assets/portraits/china/manman_west.png)|[WebP](../assets/portraits/thumbs/china/manman_west.webp)|
|1×4|少昊／白帝（西山經）|[PNG](../assets/portraits/china/shaohao_west.png)|[WebP](../assets/portraits/thumbs/china/shaohao_west.webp)|
|1×5|朱厭|[PNG](../assets/portraits/china/zhuyan_west.png)|[WebP](../assets/portraits/thumbs/china/zhuyan_west.webp)|
|2×1|猙|[PNG](../assets/portraits/china/zheng_west.png)|[WebP](../assets/portraits/thumbs/china/zheng_west.webp)|
|2×2|讙|[PNG](../assets/portraits/china/huan_west.png)|[WebP](../assets/portraits/thumbs/china/huan_west.webp)|
|2×3|《山海經・北山經》神物|[PNG](../assets/portraits/china/beishan_note.png)|[WebP](../assets/portraits/thumbs/china/beishan_note.webp)|
|2×4|何羅魚|[PNG](../assets/portraits/china/heluo_north.png)|[WebP](../assets/portraits/thumbs/china/heluo_north.webp)|
|2×5|孟槐|[PNG](../assets/portraits/china/menghuai_north.png)|[WebP](../assets/portraits/thumbs/china/menghuai_north.webp)|
|3×1|耳鼠|[PNG](../assets/portraits/china/ershu_north.png)|[WebP](../assets/portraits/thumbs/china/ershu_north.webp)|
|3×2|諸懷|[PNG](../assets/portraits/china/zhuhuai_north.png)|[WebP](../assets/portraits/thumbs/china/zhuhuai_north.webp)|
|3×3|鮨魚|[PNG](../assets/portraits/china/yi_fish_north.png)|[WebP](../assets/portraits/thumbs/china/yi_fish_north.webp)|
|3×4|囂（北山鳥）|[PNG](../assets/portraits/china/xiao_bird_north.png)|[WebP](../assets/portraits/thumbs/china/xiao_bird_north.webp)|
|3×5|諸犍|[PNG](../assets/portraits/china/zhujian_north.png)|[WebP](../assets/portraits/thumbs/china/zhujian_north.webp)|
|4×1|足訾|[PNG](../assets/portraits/china/zuzi_north.png)|[WebP](../assets/portraits/thumbs/china/zuzi_north.webp)|
|4×2|孟極|[PNG](../assets/portraits/china/mengji_north.png)|[WebP](../assets/portraits/thumbs/china/mengji_north.webp)|
|4×3|天馬（北山經）|[PNG](../assets/portraits/china/tianma_north.png)|[WebP](../assets/portraits/thumbs/china/tianma_north.webp)|
|4×4|龍生九子|[PNG](../assets/portraits/china/dragon_nine_note.png)|[WebP](../assets/portraits/thumbs/china/dragon_nine_note.webp)|
|4×5|囚牛|[PNG](../assets/portraits/china/qiuniu_dragon.png)|[WebP](../assets/portraits/thumbs/china/qiuniu_dragon.webp)|
|5×1|睚眥|[PNG](../assets/portraits/china/yazi_dragon.png)|[WebP](../assets/portraits/thumbs/china/yazi_dragon.webp)|
|5×2|嘲風|[PNG](../assets/portraits/china/chaofeng_dragon.png)|[WebP](../assets/portraits/thumbs/china/chaofeng_dragon.webp)|
|5×3|蒲牢|[PNG](../assets/portraits/china/pulao_dragon.png)|[WebP](../assets/portraits/thumbs/china/pulao_dragon.webp)|
|5×4|狻猊|[PNG](../assets/portraits/china/suanni_dragon.png)|[WebP](../assets/portraits/thumbs/china/suanni_dragon.webp)|
|5×5|霸下／霸上|[PNG](../assets/portraits/china/baxia_dragon.png)|[WebP](../assets/portraits/thumbs/china/baxia_dragon.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 鸓 (Lěi, 翠山・四足避火鳥); 舉父 (Jǔfù, 崇吾山・善投之獸); 蠻蠻 (Mánmán, 崇吾山・成雙而飛的鳥); 少昊／白帝（西山經） (Shàohào, 長留山・司反景之神); 朱厭 (Zhūyàn, 小次山・白首赤足兵災徵兆)
Row 2: 猙 (Zhēng, 章莪山・赤豹五尾一角); 讙 (Huān, 翼望山・一目三尾); 《山海經・北山經》神物 (Northern Mountain Classic, 北方山川的魚鳥與異獸); 何羅魚 (Héluó Yú, 譙明山・一首十身之魚); 孟槐 (Mènghuái, 譙明山・赤豪辟凶之獸)
Row 3: 耳鼠 (Ěrshǔ, 丹熏山・兔首麋身、以尾飛); 諸懷 (Zhūhuái, 北嶽山・四角人目彘耳); 鮨魚 (Yíyú, 諸懷水・魚身犬首); 囂（北山鳥） (Xiāo, 梁渠山・四翼一目犬尾); 諸犍 (Zhūjiān, 單張山・人首牛耳豹身)
Row 4: 足訾 (Zúzī, 蔓聯山・見人則呼之獸); 孟極 (Mèngjí, 石者山・善伏的豹形獸); 天馬（北山經） (Tiānmǎ, 馬成山・犬形飛獸); 龍生九子 (Nine offspring of the dragon, 明代器物與建築裝飾的九子傳說); 囚牛 (Qiúniú, 好音樂・胡琴琴頭獸飾)
Row 5: 睚眥 (Yázì, 好殺・刀柄吞口裝飾); 嘲風 (Cháofēng, 好險・殿角走獸); 蒲牢 (Púláo, 好鳴・鐘上獸鈕); 狻猊 (Suānní, 好坐・佛座獅子裝飾); 霸下／霸上 (Bàxià, 好負重・石碑龜形座)
```

</details>

## 第 77 組

原始圖組 `exec-cca31a62-0bf0-40b8-9a59-621fe87323a9.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|狴犴|[PNG](../assets/portraits/china/bian_dragon.png)|[WebP](../assets/portraits/thumbs/china/bian_dragon.webp)|
|1×2|負屭／贔㞒|[PNG](../assets/portraits/china/fuxi_dragon.png)|[WebP](../assets/portraits/thumbs/china/fuxi_dragon.webp)|
|1×3|螭吻／蚩吻|[PNG](../assets/portraits/china/chiwen_dragon.png)|[WebP](../assets/portraits/thumbs/china/chiwen_dragon.webp)|
|1×4|《山海經・東山經》神物|[PNG](../assets/portraits/china/dongshan_note.png)|[WebP](../assets/portraits/thumbs/china/dongshan_note.webp)|
|1×5|鱅鱅魚|[PNG](../assets/portraits/china/yongyong_fish_east.png)|[WebP](../assets/portraits/thumbs/china/yongyong_fish_east.webp)|
|2×1|從從|[PNG](../assets/portraits/china/congcong_east.png)|[WebP](../assets/portraits/thumbs/china/congcong_east.webp)|
|2×2|箴魚|[PNG](../assets/portraits/china/zhen_fish_east.png)|[WebP](../assets/portraits/thumbs/china/zhen_fish_east.webp)|
|2×3|軨軨|[PNG](../assets/portraits/china/lingling_east.png)|[WebP](../assets/portraits/thumbs/china/lingling_east.webp)|
|2×4|珠蟞魚|[PNG](../assets/portraits/china/zhubie_fish_east.png)|[WebP](../assets/portraits/thumbs/china/zhubie_fish_east.webp)|
|2×5|犰狳（東山經）|[PNG](../assets/portraits/china/qiuyu_east.png)|[WebP](../assets/portraits/thumbs/china/qiuyu_east.webp)|
|3×1|朱獳|[PNG](../assets/portraits/china/zhuru_east.png)|[WebP](../assets/portraits/thumbs/china/zhuru_east.webp)|
|3×2|獙獙|[PNG](../assets/portraits/china/bibi_east.png)|[WebP](../assets/portraits/thumbs/china/bibi_east.webp)|
|3×3|蠪姪|[PNG](../assets/portraits/china/longzhi_east.png)|[WebP](../assets/portraits/thumbs/china/longzhi_east.webp)|
|3×4|當康|[PNG](../assets/portraits/china/dangkang_east.png)|[WebP](../assets/portraits/thumbs/china/dangkang_east.webp)|
|3×5|《山海經・中山經》神靈與異獸|[PNG](../assets/portraits/china/zhongshan_note.png)|[WebP](../assets/portraits/thumbs/china/zhongshan_note.webp)|
|4×1|朏朏|[PNG](../assets/portraits/china/feifei_central.png)|[WebP](../assets/portraits/thumbs/china/feifei_central.webp)|
|4×2|鳴蛇|[PNG](../assets/portraits/china/mingshe_central.png)|[WebP](../assets/portraits/thumbs/china/mingshe_central.webp)|
|4×3|化蛇|[PNG](../assets/portraits/china/huashe_central.png)|[WebP](../assets/portraits/thumbs/china/huashe_central.webp)|
|4×4|蠪蛭|[PNG](../assets/portraits/china/longzhi_central.png)|[WebP](../assets/portraits/thumbs/china/longzhi_central.webp)|
|4×5|馬腹|[PNG](../assets/portraits/china/mafu_central.png)|[WebP](../assets/portraits/thumbs/china/mafu_central.webp)|
|5×1|夫諸|[PNG](../assets/portraits/china/fuzhu_central.png)|[WebP](../assets/portraits/thumbs/china/fuzhu_central.webp)|
|5×2|武羅|[PNG](../assets/portraits/china/wuluo_central.png)|[WebP](../assets/portraits/thumbs/china/wuluo_central.webp)|
|5×3|泰逢|[PNG](../assets/portraits/china/taifeng_central.png)|[WebP](../assets/portraits/thumbs/china/taifeng_central.webp)|
|5×4|驕蟲|[PNG](../assets/portraits/china/jiaochong_central.png)|[WebP](../assets/portraits/thumbs/china/jiaochong_central.webp)|
|5×5|犀渠|[PNG](../assets/portraits/china/xiqu_central.png)|[WebP](../assets/portraits/thumbs/china/xiqu_central.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 狴犴 (Bì’àn, 好訟・獄門獅子頭); 負屭／贔㞒 (Fùxì, 好文・碑旁龍紋); 螭吻／蚩吻 (Chīwěn, 好吞・殿脊獸頭); 《山海經・東山經》神物 (Eastern Mountain Classic, 東方山川的魚、獸與災異); 鱅鱅魚 (Yōngyōng Yú, 樕𧑤山・犁牛形異魚)
Row 2: 從從 (Cóngcóng, 栒狀山・六足犬形獸); 箴魚 (Zhēn Yú, 栒狀山・針喙之魚); 軨軨 (Línglíng, 空桑山・虎紋牛形水兆); 珠蟞魚 (Zhūbiē Yú, 葛山・六足有珠的水生異物); 犰狳（東山經） (Qiúyú, 餘峩山・兔形鳥喙的蝗災徵兆)
Row 3: 朱獳 (Zhūrú, 耿山・魚翼狐形獸); 獙獙 (Bìbì, 姑逢山・有翼狐形旱兆); 蠪姪 (Lóngzhì, 鳧麗山・九首九尾的食人獸); 當康 (Dāngkāng, 欽山・豐收徵兆); 《山海經・中山經》神靈與異獸 (Central Mountain Classic, 中部山系的守護神與奇獸)
Row 4: 朏朏 (Fěifěi, 霍山・白尾貍形解憂獸); 鳴蛇 (Míngshé, 鮮山・四翼旱兆蛇); 化蛇 (Huàshé, 陽山・人面豺身的水兆); 蠪蛭 (Lóngzhì, 昆吾山・有角豬形獸); 馬腹 (Mǎfù, 蔓渠山・人面虎身食人獸)
Row 5: 夫諸 (Fūzhū, 敖岸山・四角白鹿水兆); 武羅 (Wǔluó, 青要山・帝之密都守護神); 泰逢 (Tàiféng, 和山・出入有光的吉神); 驕蟲 (Jiāochóng, 平逢山・雙首螫蟲之神); 犀渠 (Xīqú, 釐山・牛形蒼身食人獸)
```

</details>

## 第 78 組

原始圖組 `exec-ce610a0a-018d-414f-95de-fabf0f82cfd2.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|《山海經・海內經》族源與神木|[PNG](../assets/portraits/china/hainei_note.png)|[WebP](../assets/portraits/thumbs/china/hainei_note.webp)|
|1×2|昌意|[PNG](../assets/portraits/china/changyi_hainei.png)|[WebP](../assets/portraits/thumbs/china/changyi_hainei.webp)|
|1×3|韓流|[PNG](../assets/portraits/china/hanliu_hainei.png)|[WebP](../assets/portraits/thumbs/china/hanliu_hainei.webp)|
|1×4|阿女（淖子）|[PNG](../assets/portraits/china/anu_hainei.png)|[WebP](../assets/portraits/thumbs/china/anu_hainei.webp)|
|1×5|建木|[PNG](../assets/portraits/china/jianmu_hainei.png)|[WebP](../assets/portraits/thumbs/china/jianmu_hainei.webp)|
|2×1|都廣之野|[PNG](../assets/portraits/china/duguang_hainei.png)|[WebP](../assets/portraits/thumbs/china/duguang_hainei.webp)|
|2×2|巴國（海內經）|[PNG](../assets/portraits/china/ba_hainei.png)|[WebP](../assets/portraits/thumbs/china/ba_hainei.webp)|
|2×3|咸鳥|[PNG](../assets/portraits/china/xianniao_hainei.png)|[WebP](../assets/portraits/thumbs/china/xianniao_hainei.webp)|
|2×4|乘釐|[PNG](../assets/portraits/china/chengli_hainei.png)|[WebP](../assets/portraits/thumbs/china/chengli_hainei.webp)|
|2×5|後照|[PNG](../assets/portraits/china/houzhao_hainei.png)|[WebP](../assets/portraits/thumbs/china/houzhao_hainei.webp)|
|3×1|延維|[PNG](../assets/portraits/china/yanwei_hainei.png)|[WebP](../assets/portraits/thumbs/china/yanwei_hainei.webp)|
|3×2|《山海經・大荒東經》|[PNG](../assets/portraits/china/dahuang_east_note.png)|[WebP](../assets/portraits/thumbs/china/dahuang_east_note.webp)|
|3×3|中容|[PNG](../assets/portraits/china/zhongrong_east.png)|[WebP](../assets/portraits/thumbs/china/zhongrong_east.webp)|
|3×4|司幽|[PNG](../assets/portraits/china/siyou_east.png)|[WebP](../assets/portraits/thumbs/china/siyou_east.webp)|
|3×5|白民|[PNG](../assets/portraits/china/baimin_east.png)|[WebP](../assets/portraits/thumbs/china/baimin_east.webp)|
|4×1|黑齒|[PNG](../assets/portraits/china/heichi_east.png)|[WebP](../assets/portraits/thumbs/china/heichi_east.webp)|
|4×2|天吳|[PNG](../assets/portraits/china/tianwu_east.png)|[WebP](../assets/portraits/thumbs/china/tianwu_east.webp)|
|4×3|折丹|[PNG](../assets/portraits/china/zhedan_east.png)|[WebP](../assets/portraits/thumbs/china/zhedan_east.webp)|
|4×4|禺䝞|[PNG](../assets/portraits/china/yupu_east.png)|[WebP](../assets/portraits/thumbs/china/yupu_east.webp)|
|4×5|王亥|[PNG](../assets/portraits/china/wanghai_east.png)|[WebP](../assets/portraits/thumbs/china/wanghai_east.webp)|
|5×1|奢比屍|[PNG](../assets/portraits/china/shebishi_east.png)|[WebP](../assets/portraits/thumbs/china/shebishi_east.webp)|
|5×2|夔|[PNG](../assets/portraits/china/kui_east.png)|[WebP](../assets/portraits/thumbs/china/kui_east.webp)|
|5×3|《山海經・大荒南經》|[PNG](../assets/portraits/china/dahuang_south_note.png)|[WebP](../assets/portraits/thumbs/china/dahuang_south_note.webp)|
|5×4|羽民之國|[PNG](../assets/portraits/china/yumin_south.png)|[WebP](../assets/portraits/thumbs/china/yumin_south.webp)|
|5×5|卵民之國|[PNG](../assets/portraits/china/luanmin_south.png)|[WebP](../assets/portraits/thumbs/china/luanmin_south.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 《山海經・海內經》族源與神木 (Inner Seas Classic, 帝系、巴人始祖與都廣建木); 昌意 (Chāngyì, 黃帝、嫘祖之子・韓流之父); 韓流 (Hánliú, 昌意之子・顓頊之父); 阿女（淖子） (Ānǚ, 韓流之妻・顓頊之母); 建木 (Jiànmù, 九丘之木・青葉紫莖)
Row 2: 都廣之野 (Dūguǎng, 天地之中・后稷葬處); 巴國（海內經） (Bā Guó, 太皥後裔的傳說族源); 咸鳥 (Xiánniǎo, 大皥之子・乘釐之父); 乘釐 (Chénglí, 咸鳥之子・後照之父); 後照 (Hòuzhào, 始為巴人的傳說祖先)
Row 3: 延維 (Yánwéi, 苗民之旁・雙首蛇身神); 《山海經・大荒東經》 (Great Wilderness East, 日出之地、海神與奇國); 中容 (Zhōngróng, 帝俊之子・中容國); 司幽 (Sīyōu, 晏龍之子・司幽國祖); 白民 (Báimín, 帝鴻後裔・白民國)
Row 4: 黑齒 (Hēichǐ, 帝俊後裔・黑齒國); 天吳 (Tiānwú, 八首人面・虎身十尾); 折丹 (Zhédān, 東極司風者); 禺䝞 (Yúfú, 東海之神・禺京之父); 王亥 (Wánghài, 有易與河伯的僕牛故事)
Row 5: 奢比屍 (Shēbǐshī, 人面犬耳・雙青蛇); 夔 (Kuí, 流波山一足獸・黃帝鼓材); 《山海經・大荒南經》 (Great Wilderness South, 羽民、南海神與異國); 羽民之國 (Yǔmín, 人民身生毛羽); 卵民之國 (Luǎnmín, 人民皆生卵)
```

</details>

## 第 79 組

原始圖組 `exec-36ee5165-6603-4b91-9b5f-dd3ad56b8c0e.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|不死之國|[PNG](../assets/portraits/china/busi_south.png)|[WebP](../assets/portraits/thumbs/china/busi_south.webp)|
|1×2|不廷胡余|[PNG](../assets/portraits/china/buting_south.png)|[WebP](../assets/portraits/thumbs/china/buting_south.webp)|
|1×3|因因乎|[PNG](../assets/portraits/china/yinyinhu_south.png)|[WebP](../assets/portraits/thumbs/china/yinyinhu_south.webp)|
|1×4|季釐|[PNG](../assets/portraits/china/jili_south.png)|[WebP](../assets/portraits/thumbs/china/jili_south.webp)|
|1×5|巫臷民|[PNG](../assets/portraits/china/wuzhi_south.png)|[WebP](../assets/portraits/thumbs/china/wuzhi_south.webp)|
|2×1|楓木|[PNG](../assets/portraits/china/fengmu_south.png)|[WebP](../assets/portraits/thumbs/china/fengmu_south.webp)|
|2×2|焦僥之國|[PNG](../assets/portraits/china/jiaojiao_south.png)|[WebP](../assets/portraits/thumbs/china/jiaojiao_south.webp)|
|2×3|驩頭|[PNG](../assets/portraits/china/huantou_south.png)|[WebP](../assets/portraits/thumbs/china/huantou_south.webp)|
|2×4|《山海經・大荒西經》|[PNG](../assets/portraits/china/dahuang_west_note.png)|[WebP](../assets/portraits/thumbs/china/dahuang_west_note.webp)|
|2×5|淑士之國|[PNG](../assets/portraits/china/shushi_west.png)|[WebP](../assets/portraits/thumbs/china/shushi_west.webp)|
|3×1|女媧之腸|[PNG](../assets/portraits/china/nuwachang_west.png)|[WebP](../assets/portraits/thumbs/china/nuwachang_west.webp)|
|3×2|石夷|[PNG](../assets/portraits/china/shiyi_west.png)|[WebP](../assets/portraits/thumbs/china/shiyi_west.webp)|
|3×3|太子長琴|[PNG](../assets/portraits/china/taizichangqin_west.png)|[WebP](../assets/portraits/thumbs/china/taizichangqin_west.webp)|
|3×4|靈山十巫|[PNG](../assets/portraits/china/shiwus_west.png)|[WebP](../assets/portraits/thumbs/china/shiwus_west.webp)|
|3×5|沃之野|[PNG](../assets/portraits/china/woye_west.png)|[WebP](../assets/portraits/thumbs/china/woye_west.webp)|
|4×1|三青鳥|[PNG](../assets/portraits/china/sanqingniao_west.png)|[WebP](../assets/portraits/thumbs/china/sanqingniao_west.webp)|
|4×2|弇茲|[PNG](../assets/portraits/china/yanzi_west.png)|[WebP](../assets/portraits/thumbs/china/yanzi_west.webp)|
|4×3|女丑之屍|[PNG](../assets/portraits/china/nvchou_west.png)|[WebP](../assets/portraits/thumbs/china/nvchou_west.webp)|
|4×4|夏耕之屍|[PNG](../assets/portraits/china/xiageng_west.png)|[WebP](../assets/portraits/thumbs/china/xiageng_west.webp)|
|4×5|《山海經・大荒北經》|[PNG](../assets/portraits/china/dahuang_north_note.png)|[WebP](../assets/portraits/thumbs/china/dahuang_north_note.webp)|
|5×1|肅慎氏之國|[PNG](../assets/portraits/china/sushen_north.png)|[WebP](../assets/portraits/thumbs/china/sushen_north.webp)|
|5×2|叔歜國|[PNG](../assets/portraits/china/shuzhu_north.png)|[WebP](../assets/portraits/thumbs/china/shuzhu_north.webp)|
|5×3|毛民之國|[PNG](../assets/portraits/china/maomin_north.png)|[WebP](../assets/portraits/thumbs/china/maomin_north.webp)|
|5×4|九鳳|[PNG](../assets/portraits/china/jiufeng_north.png)|[WebP](../assets/portraits/thumbs/china/jiufeng_north.webp)|
|5×5|彊良|[PNG](../assets/portraits/china/qiangliang_north.png)|[WebP](../assets/portraits/thumbs/china/qiangliang_north.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 不死之國 (Bùsǐ, 阿姓・食甘木); 不廷胡余 (Bùtíng Húyú, 南海之神・青赤蛇); 因因乎 (Yīnyīnhū, 南極出入風之神); 季釐 (Jìlí, 帝俊之子・季釐國); 巫臷民 (Wūzhìmín, 無淫後裔・自有衣食之國)
Row 2: 楓木 (Fēngmù, 蚩尤棄桎梏所化之木); 焦僥之國 (Jiāojiǎo, 大荒南方小人國); 驩頭 (Huāntóu, 炎融之子・鳥喙有翼); 《山海經・大荒西經》 (Great Wilderness West, 靈山十巫、西海神與奇境); 淑士之國 (Shūshì, 顓頊之子所居國)
Row 3: 女媧之腸 (Nǚwā zhī cháng, 化為十神); 石夷 (Shíyí, 西北隅司日月長短); 太子長琴 (Tàizǐ Chángqín, 祝融之子・榣山作樂風); 靈山十巫 (Ten shamans of Ling Mountain, 巫咸等十巫・百藥所在); 沃之野 (Wò zhī Yě, 甘露與鳳卵的豐饒之地)
Row 4: 三青鳥 (Sān Qīngniǎo, 大鵹、少鵹、青鳥); 弇茲 (Yǎnzī, 西海人面鳥身之神); 女丑之屍 (Nǚchǒu zhī Shī, 青衣遮面之人); 夏耕之屍 (Xiàgēng zhī Shī, 無首執戈盾者); 《山海經・大荒北經》 (Great Wilderness North, 九鳳、魃與北方異國)
Row 5: 肅慎氏之國 (Sùshèn, 不咸山旁的北方國); 叔歜國 (Shūchù, 顓頊之子・使四鳥); 毛民之國 (Máomín, 《大荒北經》禹後裔傳說); 九鳳 (Jiǔfèng, 九首人面・鳥身神); 彊良 (Qiángliáng, 虎首人身・銜蛇操蛇)
```

</details>

## 第 80 組

原始圖組 `exec-3c8c83e8-6eba-42a7-8c03-019b3e7d0909.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|女魃|[PNG](../assets/portraits/china/nvba_north.png)|[WebP](../assets/portraits/thumbs/china/nvba_north.webp)|
|1×2|若木|[PNG](../assets/portraits/china/ruomu_north.png)|[WebP](../assets/portraits/thumbs/china/ruomu_north.webp)|
|1×3|苗民|[PNG](../assets/portraits/china/miaomin_north.png)|[WebP](../assets/portraits/thumbs/china/miaomin_north.webp)|
|1×4|琴蟲|[PNG](../assets/portraits/china/qinchong_north.png)|[WebP](../assets/portraits/thumbs/china/qinchong_north.webp)|
|1×5|深目民之國|[PNG](../assets/portraits/china/shenmu_north.png)|[WebP](../assets/portraits/thumbs/china/shenmu_north.webp)|
|2×1|《山海經・海外東經》|[PNG](../assets/portraits/china/haiwai_east_note.png)|[WebP](../assets/portraits/thumbs/china/haiwai_east_note.webp)|
|2×2|大人國（海外東經）|[PNG](../assets/portraits/china/daren_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/daren_overseas_east.webp)|
|2×3|君子國|[PNG](../assets/portraits/china/junzi_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/junzi_overseas_east.webp)|
|2×4|薰華草|[PNG](../assets/portraits/china/xunhua_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/xunhua_overseas_east.webp)|
|2×5|豎亥|[PNG](../assets/portraits/china/shuhai_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/shuhai_overseas_east.webp)|
|3×1|雨師妾國|[PNG](../assets/portraits/china/yushiqie_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/yushiqie_overseas_east.webp)|
|3×2|玄股國|[PNG](../assets/portraits/china/xuangu_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/xuangu_overseas_east.webp)|
|3×3|勞民國|[PNG](../assets/portraits/china/laomin_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/laomin_overseas_east.webp)|
|3×4|句芒|[PNG](../assets/portraits/china/gumang_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/gumang_overseas_east.webp)|
|3×5|青丘國（海外東經）|[PNG](../assets/portraits/china/qingqiu_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/qingqiu_overseas_east.webp)|
|4×1|湯谷|[PNG](../assets/portraits/china/tanggu_overseas_east.png)|[WebP](../assets/portraits/thumbs/china/tanggu_overseas_east.webp)|
|4×2|《山海經・海外南經》|[PNG](../assets/portraits/china/haiwai_south_note.png)|[WebP](../assets/portraits/thumbs/china/haiwai_south_note.webp)|
|4×3|結匈國|[PNG](../assets/portraits/china/jiexiong_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/jiexiong_overseas_south.webp)|
|4×4|比翼鳥|[PNG](../assets/portraits/china/biyiniao_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/biyiniao_overseas_south.webp)|
|4×5|二八神人|[PNG](../assets/portraits/china/erbashen_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/erbashen_overseas_south.webp)|
|5×1|厭火國|[PNG](../assets/portraits/china/yanhuo_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/yanhuo_overseas_south.webp)|
|5×2|三株樹|[PNG](../assets/portraits/china/sanzhushu_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/sanzhushu_overseas_south.webp)|
|5×3|三苗國（海外南經）|[PNG](../assets/portraits/china/sanmiao_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/sanmiao_overseas_south.webp)|
|5×4|貫匈國|[PNG](../assets/portraits/china/guanxiong_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/guanxiong_overseas_south.webp)|
|5×5|交脛國|[PNG](../assets/portraits/china/jiaojing_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/jiaojing_overseas_south.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 女魃 (Nǚbá, 黃帝助戰・止風雨); 若木 (Ruòmù, 泂野山赤樹青葉赤華); 苗民 (Miáomín, 驩頭之子・有翼之民); 琴蟲 (Qínchóng, 不咸山獸首蛇身之蟲); 深目民之國 (Shēnmùmín, 昐姓・食魚)
Row 2: 《山海經・海外東經》 (Overseas East, 青丘、扶桑與東方異國); 大人國（海外東經） (Dàrén Guó, 東海大人・坐而削船); 君子國 (Jūnzǐ Guó, 衣冠帶劍・好讓不爭); 薰華草 (Xūnhuá Cǎo, 朝生夕死之草); 豎亥 (Shùhài, 奉命丈量東西極)
Row 3: 雨師妾國 (Yǔshīqiè Guó, 操蛇與龜的異文形象); 玄股國 (Xuángǔ Guó, 股黑・衣魚食䳼); 勞民國 (Láomín Guó, 東方食果草實之國); 句芒 (Gōumáng, 東方鳥身人面之神); 青丘國（海外東經） (Qīngqiū Guó, 食五穀衣絲帛・九尾狐)
Row 4: 湯谷 (Tānggǔ, 扶桑所在・十日所浴); 《山海經・海外南經》 (Overseas South, 比翼鳥、神木與南方異國); 結匈國 (Jiéxiōng Guó, 西南方的異國); 比翼鳥 (Bǐyìniǎo, 青赤兩鳥比翼); 二八神人 (Èrbā Shénrén, 十六神連臂司夜)
Row 5: 厭火國 (Yànhuǒ Guó, 黑色獸身・口中生火); 三株樹 (Sānzhū Shù, 赤水上葉如珠之樹); 三苗國（海外南經） (Sānmiáo Guó, 赤水東方的異國條目); 貫匈國 (Guànxiōng Guó, 胸有孔竅之國); 交脛國 (Jiāojìng Guó, 雙脛相交的異國)
```

</details>

## 第 81 組

原始圖組 `exec-e5d2ece3-11c8-477c-9005-0850ab82fcec.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|反舌國|[PNG](../assets/portraits/china/fanshe_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/fanshe_overseas_south.webp)|
|1×2|長臂國|[PNG](../assets/portraits/china/changbi_overseas_south.png)|[WebP](../assets/portraits/thumbs/china/changbi_overseas_south.webp)|
|1×3|《山海經・海外西經》|[PNG](../assets/portraits/china/haiwai_west_note.png)|[WebP](../assets/portraits/thumbs/china/haiwai_west_note.webp)|
|1×4|滅蒙鳥|[PNG](../assets/portraits/china/miemeng_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/miemeng_overseas_west.webp)|
|1×5|大樂之野|[PNG](../assets/portraits/china/daleye_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/daleye_overseas_west.webp)|
|2×1|三身國|[PNG](../assets/portraits/china/sanshen_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/sanshen_overseas_west.webp)|
|2×2|一臂國|[PNG](../assets/portraits/china/yibi_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/yibi_overseas_west.webp)|
|2×3|奇肱國|[PNG](../assets/portraits/china/qigong_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/qigong_overseas_west.webp)|
|2×4|女祭與女戚|[PNG](../assets/portraits/china/nvjinvqi_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/nvjinvqi_overseas_west.webp)|
|2×5|巫咸國|[PNG](../assets/portraits/china/wuxian_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/wuxian_overseas_west.webp)|
|3×1|並封|[PNG](../assets/portraits/china/bingfeng_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/bingfeng_overseas_west.webp)|
|3×2|乘黃|[PNG](../assets/portraits/china/chenghuang_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/chenghuang_overseas_west.webp)|
|3×3|蓐收|[PNG](../assets/portraits/china/rushou_overseas_west.png)|[WebP](../assets/portraits/thumbs/china/rushou_overseas_west.webp)|
|3×4|《山海經・海外北經》|[PNG](../assets/portraits/china/haiwai_north_note.png)|[WebP](../assets/portraits/thumbs/china/haiwai_north_note.webp)|
|3×5|無啟國|[PNG](../assets/portraits/china/wuqi_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/wuqi_overseas_north.webp)|
|4×1|一目國|[PNG](../assets/portraits/china/yimu_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/yimu_overseas_north.webp)|
|4×2|柔利國|[PNG](../assets/portraits/china/rouli_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/rouli_overseas_north.webp)|
|4×3|無腸國|[PNG](../assets/portraits/china/wuchang_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/wuchang_overseas_north.webp)|
|4×4|聶耳國|[PNG](../assets/portraits/china/nieer_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/nieer_overseas_north.webp)|
|4×5|拘癭國|[PNG](../assets/portraits/china/juying_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/juying_overseas_north.webp)|
|5×1|尋木|[PNG](../assets/portraits/china/xunmu_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/xunmu_overseas_north.webp)|
|5×2|跂踵國|[PNG](../assets/portraits/china/qizhong_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/qizhong_overseas_north.webp)|
|5×3|三桑|[PNG](../assets/portraits/china/sansang_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/sansang_overseas_north.webp)|
|5×4|駮|[PNG](../assets/portraits/china/bo_overseas_north.png)|[WebP](../assets/portraits/thumbs/china/bo_overseas_north.webp)|
|5×5|《山海經・海內南經》|[PNG](../assets/portraits/china/hainei_south_note.png)|[WebP](../assets/portraits/thumbs/china/hainei_south_note.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 反舌國 (Fǎnshé Guó, 反舌・支舌／岐舌異稱); 長臂國 (Chángbì Guó, 長臂捕魚・兩手各持一魚); 《山海經・海外西經》 (Overseas West, 夏啟、巫咸與西方奇國); 滅蒙鳥 (Mièméng Niǎo, 青色赤尾之鳥); 大樂之野 (Dàlè zhī Yě, 夏後啟乘龍舞九代)
Row 2: 三身國 (Sānshēn Guó, 一首三身之人); 一臂國 (Yībì Guó, 一臂、一目、一鼻孔); 奇肱國 (Qígōng Guó, 一臂三目・乘文馬); 女祭與女戚 (Nǚjì · Nǚqī, 兩水間持魚觛與俎); 巫咸國 (Wūxián Guó, 登葆山群巫升降)
Row 3: 並封 (Bìngfēng, 黑色豕形・前後雙首); 乘黃 (Chénghuáng, 狐形背生角・乘之延壽); 蓐收 (Rùshōu, 西方耳蛇乘龍之神); 《山海經・海外北經》 (Overseas North, 北方異國、神木與奇獸); 無啟國 (Wúqǐ Guó, 北海外的異國)
Row 4: 一目國 (Yīmù Guó, 一目居面中央); 柔利國 (Róulì Guó, 一手一足・膝反曲); 無腸國 (Wúcháng Guó, 身長而無腸之人); 聶耳國 (Nièěr Guó, 兩手聶耳・使文虎); 拘癭國 (Jūyǐng Guó, 一手把癭・異寫拘纓)
Row 5: 尋木 (Xúnmù, 長千里・生河上西北); 跂踵國 (Qǐzhǒng Guó, 兩足特異・反踵異說); 三桑 (Sānsāng, 百仞無枝的北方神木); 駮 (Bó, 北海白馬形・鋸牙食虎豹); 《山海經・海內南經》 (Inner South, 孟塗、蒼梧與南方異國)
```

</details>

## 第 82 組

原始圖組 `exec-5dbddcf0-7263-4936-94e0-9896a62606d1.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|桂林八樹|[PNG](../assets/portraits/china/guilin_eight_south.png)|[WebP](../assets/portraits/thumbs/china/guilin_eight_south.webp)|
|1×2|伯慮國|[PNG](../assets/portraits/china/bolu_south.png)|[WebP](../assets/portraits/thumbs/china/bolu_south.webp)|
|1×3|離耳國|[PNG](../assets/portraits/china/lier_south.png)|[WebP](../assets/portraits/thumbs/china/lier_south.webp)|
|1×4|雕題國|[PNG](../assets/portraits/china/diaoti_south.png)|[WebP](../assets/portraits/thumbs/china/diaoti_south.webp)|
|1×5|梟陽國|[PNG](../assets/portraits/china/xiaoyang_south.png)|[WebP](../assets/portraits/thumbs/china/xiaoyang_south.webp)|
|2×1|兕|[PNG](../assets/portraits/china/si_south.png)|[WebP](../assets/portraits/thumbs/china/si_south.webp)|
|2×2|蒼梧之山|[PNG](../assets/portraits/china/cangwu_south.png)|[WebP](../assets/portraits/thumbs/china/cangwu_south.webp)|
|2×3|孟塗|[PNG](../assets/portraits/china/mengtu_south.png)|[WebP](../assets/portraits/thumbs/china/mengtu_south.webp)|
|2×4|氐人國|[PNG](../assets/portraits/china/diren_south.png)|[WebP](../assets/portraits/thumbs/china/diren_south.webp)|
|2×5|旄馬|[PNG](../assets/portraits/china/maoma_south.png)|[WebP](../assets/portraits/thumbs/china/maoma_south.webp)|
|3×1|《山海經・海內西經》|[PNG](../assets/portraits/china/hainei_west_note.png)|[WebP](../assets/portraits/thumbs/china/hainei_west_note.webp)|
|3×2|貳負|[PNG](../assets/portraits/china/erfu_west.png)|[WebP](../assets/portraits/thumbs/china/erfu_west.webp)|
|3×3|危|[PNG](../assets/portraits/china/wei_west.png)|[WebP](../assets/portraits/thumbs/china/wei_west.webp)|
|3×4|流黃酆氏之國|[PNG](../assets/portraits/china/liuhuang_west.png)|[WebP](../assets/portraits/thumbs/china/liuhuang_west.webp)|
|3×5|崑崙之虛|[PNG](../assets/portraits/china/kunlun_inner_west.png)|[WebP](../assets/portraits/thumbs/china/kunlun_inner_west.webp)|
|4×1|木禾|[PNG](../assets/portraits/china/muhe_west.png)|[WebP](../assets/portraits/thumbs/china/muhe_west.webp)|
|4×2|不死樹|[PNG](../assets/portraits/china/busishu_west.png)|[WebP](../assets/portraits/thumbs/china/busishu_west.webp)|
|4×3|珠樹|[PNG](../assets/portraits/china/zhushu_west.png)|[WebP](../assets/portraits/thumbs/china/zhushu_west.webp)|
|4×4|巫彭等六巫|[PNG](../assets/portraits/china/six_wu_west.png)|[WebP](../assets/portraits/thumbs/china/six_wu_west.webp)|
|4×5|服常樹|[PNG](../assets/portraits/china/fuchang_west.png)|[WebP](../assets/portraits/thumbs/china/fuchang_west.webp)|
|5×1|崑崙九井九門|[PNG](../assets/portraits/china/nine_gates_west.png)|[WebP](../assets/portraits/thumbs/china/nine_gates_west.webp)|
|5×2|《山海經・海內北經》|[PNG](../assets/portraits/china/hainei_north_note.png)|[WebP](../assets/portraits/thumbs/china/hainei_north_note.webp)|
|5×3|大行伯|[PNG](../assets/portraits/china/daxingbo_north.png)|[WebP](../assets/portraits/thumbs/china/daxingbo_north.webp)|
|5×4|吉量|[PNG](../assets/portraits/china/jiliang_north.png)|[WebP](../assets/portraits/thumbs/china/jiliang_north.webp)|
|5×5|鬼國|[PNG](../assets/portraits/china/guiguo_north.png)|[WebP](../assets/portraits/thumbs/china/guiguo_north.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 桂林八樹 (Guìlín Bā Shù, 番隅東的八株桂樹); 伯慮國 (Bólǜ Guó, 鬱水南的異國); 離耳國 (Líěr Guó, 鬱水南諸國之一); 雕題國 (Diāotí Guó, 鬱水南諸國之一); 梟陽國 (Xiāoyáng Guó, 人面長脣・反踵而笑)
Row 2: 兕 (Sì, 蒼黑一角的牛形獸); 蒼梧之山 (Cāngwú Shān, 舜與丹朱分葬的神話山); 孟塗 (Mèngtú, 夏後啟之臣・巴地司神); 氐人國 (Dīrén Guó, 人面魚身・無足); 旄馬 (Máomǎ, 四節有毛的馬形獸)
Row 3: 《山海經・海內西經》 (Inner West, 崑崙下都、神樹與窫窳故事); 貳負 (Èrfù, 與臣危殺窫窳的神); 危 (Wēi, 貳負之臣・同殺窫窳); 流黃酆氏之國 (Liúhuáng Fēngshì, 后稷葬地之西的異國); 崑崙之虛 (Kūnlún zhī Xū, 帝之下都・百神所在)
Row 4: 木禾 (Mùhé, 崑崙上五尋高之木); 不死樹 (Bùsǐ Shù, 開明獸北的神木); 珠樹 (Zhū Shù, 崑崙神木之一); 巫彭等六巫 (Six shamans by Yayu, 持不死藥守窫窳之屍); 服常樹 (Fúcháng Shù, 三頭人伺琅玕樹)
Row 5: 崑崙九井九門 (Nine wells and gates, 玉欄之井・開明守門); 《山海經・海內北經》 (Inner North, 吉量、冰夷與北方異人); 大行伯 (Dàxíngbó, 持戈立於犬封國西); 吉量 (Jíliàng, 白身赤鬣・乘之延壽的文馬); 鬼國 (Guǐ Guó, 貳負之屍北的一目國)
```

</details>

## 第 83 組

原始圖組 `exec-a1efa9e3-90d7-4907-95e3-2cfe698e792d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|蜪犬|[PNG](../assets/portraits/china/taoquan_north.png)|[WebP](../assets/portraits/thumbs/china/taoquan_north.webp)|
|1×2|堯嚳丹朱舜之臺|[PNG](../assets/portraits/china/four_terraces_north.png)|[WebP](../assets/portraits/thumbs/china/four_terraces_north.webp)|
|1×3|闒非|[PNG](../assets/portraits/china/tafei_north.png)|[WebP](../assets/portraits/thumbs/china/tafei_north.webp)|
|1×4|據比之屍|[PNG](../assets/portraits/china/jubi_north.png)|[WebP](../assets/portraits/thumbs/china/jubi_north.webp)|
|1×5|騶吾|[PNG](../assets/portraits/china/zouwu_north.png)|[WebP](../assets/portraits/thumbs/china/zouwu_north.webp)|
|2×1|冰夷|[PNG](../assets/portraits/china/bingyi_north.png)|[WebP](../assets/portraits/thumbs/china/bingyi_north.webp)|
|2×2|宵明與燭光|[PNG](../assets/portraits/china/xiaoming_zhuguang_north.png)|[WebP](../assets/portraits/thumbs/china/xiaoming_zhuguang_north.webp)|
|2×3|《山海經・海內東經》|[PNG](../assets/portraits/china/hainei_east_note.png)|[WebP](../assets/portraits/thumbs/china/hainei_east_note.webp)|
|2×4|雷澤|[PNG](../assets/portraits/china/leize_east.png)|[WebP](../assets/portraits/thumbs/china/leize_east.webp)|
|2×5|雷澤雷神|[PNG](../assets/portraits/china/leishen_east.png)|[WebP](../assets/portraits/thumbs/china/leishen_east.webp)|
|3×1|列姑射|[PNG](../assets/portraits/china/liegushe_east.png)|[WebP](../assets/portraits/thumbs/china/liegushe_east.webp)|
|3×2|姑射國|[PNG](../assets/portraits/china/gusheguo_east.png)|[WebP](../assets/portraits/thumbs/china/gusheguo_east.webp)|
|3×3|大蟹|[PNG](../assets/portraits/china/daxie_east.png)|[WebP](../assets/portraits/thumbs/china/daxie_east.webp)|
|3×4|陵魚|[PNG](../assets/portraits/china/lingyu_east.png)|[WebP](../assets/portraits/thumbs/china/lingyu_east.webp)|
|3×5|大鯾|[PNG](../assets/portraits/china/dabian_east.png)|[WebP](../assets/portraits/thumbs/china/dabian_east.webp)|
|4×1|蓬萊山|[PNG](../assets/portraits/china/penglai_east.png)|[WebP](../assets/portraits/thumbs/china/penglai_east.webp)|
|4×2|大人之市|[PNG](../assets/portraits/china/darenmarket_east.png)|[WebP](../assets/portraits/thumbs/china/darenmarket_east.webp)|
|4×3|都州|[PNG](../assets/portraits/china/douzhou_east.png)|[WebP](../assets/portraits/thumbs/china/douzhou_east.webp)|
|4×4|《淮南子・天文訓》九野|[PNG](../assets/portraits/china/nine_skies_note.png)|[WebP](../assets/portraits/thumbs/china/nine_skies_note.webp)|
|4×5|鈞天|[PNG](../assets/portraits/china/juntian_nine.png)|[WebP](../assets/portraits/thumbs/china/juntian_nine.webp)|
|5×1|蒼天|[PNG](../assets/portraits/china/cangtian_nine.png)|[WebP](../assets/portraits/thumbs/china/cangtian_nine.webp)|
|5×2|變天|[PNG](../assets/portraits/china/biantian_nine.png)|[WebP](../assets/portraits/thumbs/china/biantian_nine.webp)|
|5×3|玄天|[PNG](../assets/portraits/china/xuantian_nine.png)|[WebP](../assets/portraits/thumbs/china/xuantian_nine.webp)|
|5×4|幽天|[PNG](../assets/portraits/china/youtian_nine.png)|[WebP](../assets/portraits/thumbs/china/youtian_nine.webp)|
|5×5|顥天|[PNG](../assets/portraits/china/haotian_nine.png)|[WebP](../assets/portraits/thumbs/china/haotian_nine.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 蜪犬 (Táoquǎn, 青色食人犬形獸); 堯嚳丹朱舜之臺 (Four rulers’ terraces, 崑崙東北各二方臺); 闒非 (Tàfēi, 人面獸身・青色); 據比之屍 (Jùbǐ zhī Shī, 折頸披髮・缺一手); 騶吾 (Zōuwú, 五采長尾・日行千里)
Row 2: 冰夷 (Bīngyí, 從極之淵・人面乘雙龍); 宵明與燭光 (Xiāomíng · Zhúguāng, 登比氏所生・二女照澤); 《山海經・海內東經》 (Inner East, 雷澤、海中異物與東方水道); 雷澤 (Léizé, 雷神居住的水澤); 雷澤雷神 (Léishén, 龍身人頭・鼓腹作雷)
Row 3: 列姑射 (Liègūshè, 海河洲中的神話地景); 姑射國 (Gūshè Guó, 海中諸國之一); 大蟹 (Dàxiè, 海中巨蟹); 陵魚 (Língyú, 人面手足・魚身); 大鯾 (Dàbiān, 海中大型魚)
Row 4: 蓬萊山 (Pénglái Shān, 《海內東經》海中之山); 大人之市 (Dàrén zhī Shì, 海中大人集市); 都州 (Dūzhōu, 海中之洲・一作郁州); 《淮南子・天文訓》九野 (Nine regions of sky, 中央與八方的天區); 鈞天 (Jūntiān, 中央天區・角亢氐)
Row 5: 蒼天 (Cāngtiān, 東方天區・房心尾); 變天 (Biàntiān, 東北天區・箕斗牽牛); 玄天 (Xuántiān, 北方天區・須女虛危營室); 幽天 (Yōutiān, 西北天區・東壁奎婁); 顥天 (Hàotiān, 西方天區・胃昴畢)
```

</details>

## 第 84 組

原始圖組 `exec-a5c83da1-b079-4e23-a660-88ca053c22dc.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|朱天|[PNG](../assets/portraits/china/zhutian_nine.png)|[WebP](../assets/portraits/thumbs/china/zhutian_nine.webp)|
|1×2|炎天|[PNG](../assets/portraits/china/yantian_nine.png)|[WebP](../assets/portraits/thumbs/china/yantian_nine.webp)|
|1×3|陽天|[PNG](../assets/portraits/china/yangtian_nine.png)|[WebP](../assets/portraits/thumbs/china/yangtian_nine.webp)|
|1×4|《列子・湯問》歸墟五山|[PNG](../assets/portraits/china/liezi_ocean_note.png)|[WebP](../assets/portraits/thumbs/china/liezi_ocean_note.webp)|
|1×5|歸墟|[PNG](../assets/portraits/china/guixu_liezi.png)|[WebP](../assets/portraits/thumbs/china/guixu_liezi.webp)|
|2×1|岱輿|[PNG](../assets/portraits/china/dayu_liezi.png)|[WebP](../assets/portraits/thumbs/china/dayu_liezi.webp)|
|2×2|員嶠|[PNG](../assets/portraits/china/yuanqiao_liezi.png)|[WebP](../assets/portraits/thumbs/china/yuanqiao_liezi.webp)|
|2×3|方壺|[PNG](../assets/portraits/china/fanghu_liezi.png)|[WebP](../assets/portraits/thumbs/china/fanghu_liezi.webp)|
|2×4|瀛洲|[PNG](../assets/portraits/china/yingzhou_liezi.png)|[WebP](../assets/portraits/thumbs/china/yingzhou_liezi.webp)|
|2×5|珠玕之樹|[PNG](../assets/portraits/china/zhugan_liezi.png)|[WebP](../assets/portraits/thumbs/china/zhugan_liezi.webp)|
|3×1|負山巨鰲十五|[PNG](../assets/portraits/china/ao_fifteen_liezi.png)|[WebP](../assets/portraits/thumbs/china/ao_fifteen_liezi.webp)|
|3×2|龍伯之國巨人|[PNG](../assets/portraits/china/longbo_liezi.png)|[WebP](../assets/portraits/thumbs/china/longbo_liezi.webp)|
|3×3|五山仙聖|[PNG](../assets/portraits/china/immortals_liezi.png)|[WebP](../assets/portraits/thumbs/china/immortals_liezi.webp)|
|3×4|《列子・湯問》愚公移山|[PNG](../assets/portraits/china/yugong_note.png)|[WebP](../assets/portraits/thumbs/china/yugong_note.webp)|
|3×5|北山愚公|[PNG](../assets/portraits/china/yugong_liezi.png)|[WebP](../assets/portraits/thumbs/china/yugong_liezi.webp)|
|4×1|太行山（湯問篇）|[PNG](../assets/portraits/china/taihang_liezi.png)|[WebP](../assets/portraits/thumbs/china/taihang_liezi.webp)|
|4×2|王屋山（湯問篇）|[PNG](../assets/portraits/china/wangwu_liezi.png)|[WebP](../assets/portraits/thumbs/china/wangwu_liezi.webp)|
|4×3|愚公之妻|[PNG](../assets/portraits/china/yugong_wife_liezi.png)|[WebP](../assets/portraits/thumbs/china/yugong_wife_liezi.webp)|
|4×4|京城氏遺男|[PNG](../assets/portraits/china/orphan_liezi.png)|[WebP](../assets/portraits/thumbs/china/orphan_liezi.webp)|
|4×5|河曲智叟|[PNG](../assets/portraits/china/zhisou_liezi.png)|[WebP](../assets/portraits/thumbs/china/zhisou_liezi.webp)|
|5×1|操蛇之神|[PNG](../assets/portraits/china/snake_god_liezi.png)|[WebP](../assets/portraits/thumbs/china/snake_god_liezi.webp)|
|5×2|夸蛾氏二子|[PNG](../assets/portraits/china/kuae_sons_liezi.png)|[WebP](../assets/portraits/thumbs/china/kuae_sons_liezi.webp)|
|5×3|愚公移山|[PNG](../assets/portraits/china/yugong_event_liezi.png)|[WebP](../assets/portraits/thumbs/china/yugong_event_liezi.webp)|
|5×4|《列子・湯問》終北國|[PNG](../assets/portraits/china/zhongbei_note.png)|[WebP](../assets/portraits/thumbs/china/zhongbei_note.webp)|
|5×5|終北國|[PNG](../assets/portraits/china/zhongbei_liezi.png)|[WebP](../assets/portraits/thumbs/china/zhongbei_liezi.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 朱天 (Zhūtiān, 西南天區・觜嶲參東井); 炎天 (Yántiān, 南方天區・輿鬼柳七星); 陽天 (Yángtiān, 東南天區・張翼軫); 《列子・湯問》歸墟五山 (Five mountains of Guixu, 巨鰲負山與龍伯釣鰲); 歸墟 (Guīxū, 東海無底大壑・眾水所歸)
Row 2: 岱輿 (Dàiyú, 五山之一・後沉海); 員嶠 (Yuánqiáo, 五山之一・與岱輿同沉); 方壺 (Fānghú, 歸墟五山之一); 瀛洲 (Yíngzhōu, 歸墟五山之一); 珠玕之樹 (Zhūgān tree, 五山上的不老果樹)
Row 3: 負山巨鰲十五 (Fifteen giant ao, 三組輪替・負載五山); 龍伯之國巨人 (Giant of Longbo, 一釣得六鰲); 五山仙聖 (Immortals of the five mountains, 飛行往來的仙聖群體); 《列子・湯問》愚公移山 (The Old Man Who Moved Mountains, 太行王屋、智叟與操蛇之神); 北山愚公 (Yúgōng, 率子孫移山的老人)
Row 4: 太行山（湯問篇） (Tàiháng Shān, 愚公門前二山之一); 王屋山（湯問篇） (Wángwū Shān, 愚公門前二山之一); 愚公之妻 (Wife of Yugong, 詢問土石去處); 京城氏遺男 (Orphan of the Jingcheng clan, 跳來協助移山的孩子); 河曲智叟 (Zhìsǒu, 譏笑愚公不能移山)
Row 5: 操蛇之神 (Snake-holding deity, 向帝稟告移山); 夸蛾氏二子 (Sons of Kuae, 奉帝命移走太行王屋); 愚公移山 (Moving the mountains, 子孫不盡與帝命移山); 《列子・湯問》終北國 (The land of Zhongbei, 神瀵之水與無君長的國度); 終北國 (Zhōngběi Guó, 禹誤入的北海以北之國)
```

</details>

## 第 85 組

原始圖組 `exec-2c08da19-4462-407e-8874-9e43fe580729.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|壺領山|[PNG](../assets/portraits/china/huling_liezi.png)|[WebP](../assets/portraits/thumbs/china/huling_liezi.webp)|
|1×2|滋穴|[PNG](../assets/portraits/china/zixue_liezi.png)|[WebP](../assets/portraits/thumbs/china/zixue_liezi.webp)|
|1×3|神瀵|[PNG](../assets/portraits/china/shenfen_liezi.png)|[WebP](../assets/portraits/thumbs/china/shenfen_liezi.webp)|
|1×4|終北國之民|[PNG](../assets/portraits/china/zhongbei_people_liezi.png)|[WebP](../assets/portraits/thumbs/china/zhongbei_people_liezi.webp)|
|1×5|周穆王（終北國）|[PNG](../assets/portraits/china/kingmu_liezi.png)|[WebP](../assets/portraits/thumbs/china/kingmu_liezi.webp)|
|2×1|管仲（終北國）|[PNG](../assets/portraits/china/guanzhong_liezi.png)|[WebP](../assets/portraits/thumbs/china/guanzhong_liezi.webp)|
|2×2|隰朋|[PNG](../assets/portraits/china/xipeng_liezi.png)|[WebP](../assets/portraits/thumbs/china/xipeng_liezi.webp)|
|2×3|齊桓公（終北國）|[PNG](../assets/portraits/china/huanggong_liezi.png)|[WebP](../assets/portraits/thumbs/china/huanggong_liezi.webp)|
|2×4|《淮南子・天文訓》五方星象|[PNG](../assets/portraits/china/five_phases_note.png)|[WebP](../assets/portraits/thumbs/china/five_phases_note.webp)|
|2×5|朱明|[PNG](../assets/portraits/china/zhuming_tianwen.png)|[WebP](../assets/portraits/thumbs/china/zhuming_tianwen.webp)|
|3×1|玄冥|[PNG](../assets/portraits/china/xuanming_tianwen.png)|[WebP](../assets/portraits/thumbs/china/xuanming_tianwen.webp)|
|3×2|歲星|[PNG](../assets/portraits/china/suixing_tianwen.png)|[WebP](../assets/portraits/thumbs/china/suixing_tianwen.webp)|
|3×3|熒惑|[PNG](../assets/portraits/china/yinghuo_tianwen.png)|[WebP](../assets/portraits/thumbs/china/yinghuo_tianwen.webp)|
|3×4|鎮星|[PNG](../assets/portraits/china/zhenxing_tianwen.png)|[WebP](../assets/portraits/thumbs/china/zhenxing_tianwen.webp)|
|3×5|太白|[PNG](../assets/portraits/china/taibai_tianwen.png)|[WebP](../assets/portraits/thumbs/china/taibai_tianwen.webp)|
|4×1|辰星|[PNG](../assets/portraits/china/chenxing_tianwen.png)|[WebP](../assets/portraits/thumbs/china/chenxing_tianwen.webp)|
|4×2|太微|[PNG](../assets/portraits/china/taiwei_tianwen.png)|[WebP](../assets/portraits/thumbs/china/taiwei_tianwen.webp)|
|4×3|紫宮|[PNG](../assets/portraits/china/zigong_tianwen.png)|[WebP](../assets/portraits/thumbs/china/zigong_tianwen.webp)|
|4×4|《淮南子・天文訓》八風|[PNG](../assets/portraits/china/eight_winds_note.png)|[WebP](../assets/portraits/thumbs/china/eight_winds_note.webp)|
|4×5|條風|[PNG](../assets/portraits/china/tiaofeng_tianwen.png)|[WebP](../assets/portraits/thumbs/china/tiaofeng_tianwen.webp)|
|5×1|明庶風|[PNG](../assets/portraits/china/mingshufeng_tianwen.png)|[WebP](../assets/portraits/thumbs/china/mingshufeng_tianwen.webp)|
|5×2|清明風|[PNG](../assets/portraits/china/qingmingfeng_tianwen.png)|[WebP](../assets/portraits/thumbs/china/qingmingfeng_tianwen.webp)|
|5×3|景風|[PNG](../assets/portraits/china/jingfeng_tianwen.png)|[WebP](../assets/portraits/thumbs/china/jingfeng_tianwen.webp)|
|5×4|涼風|[PNG](../assets/portraits/china/liangfeng_tianwen.png)|[WebP](../assets/portraits/thumbs/china/liangfeng_tianwen.webp)|
|5×5|閶闔風|[PNG](../assets/portraits/china/changhefeng_tianwen.png)|[WebP](../assets/portraits/thumbs/china/changhefeng_tianwen.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 壺領山 (Húlǐng Shān, 終北國中央的山); 滋穴 (Zīxué, 壺領山頂的圓口); 神瀵 (Shénfèn, 終北國分四流的神水); 終北國之民 (People of Zhongbei, 無君臣、不競爭的居民); 周穆王（終北國） (King Mu in Zhongbei, 北遊三年忘歸)
Row 2: 管仲（終北國） (Guǎn Zhòng, 勸齊桓公遊終北); 隰朋 (Xí Péng, 勸桓公留齊); 齊桓公（終北國） (Duke Huan in Zhongbei, 聽隰朋勸而止步); 《淮南子・天文訓》五方星象 (Five directions and planets, 五方帝佐、五星與天宮); 朱明 (Zhūmíng, 炎帝之佐・執衡治夏)
Row 3: 玄冥 (Xuánmíng, 顓頊之佐・執權治冬); 歲星 (Suìxīng, 東方木德之星); 熒惑 (Yínghuò, 南方火德之星); 鎮星 (Zhènxīng, 中央土德之星); 太白 (Tàibái, 西方金德之星)
Row 4: 辰星 (Chénxīng, 北方水德之星); 太微 (Tàiwēi, 太一之庭); 紫宮 (Zǐgōng, 太一之居・執斗左旋); 《淮南子・天文訓》八風 (Eight seasonal winds, 自冬至每四十五日依序而至); 條風 (Tiáofēng, 冬至後四十五日之風)
Row 5: 明庶風 (Míngshù Fēng, 條風後四十五日); 清明風 (Qīngmíng Fēng, 明庶風後四十五日); 景風 (Jǐngfēng, 清明風後四十五日); 涼風 (Liángfēng, 景風後四十五日); 閶闔風 (Chānghé Fēng, 涼風後四十五日)
```

</details>

## 第 86 組

原始圖組 `exec-9b6a1a74-c093-40eb-8d4c-c03e5860da67.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|不周風|[PNG](../assets/portraits/china/buzhoufeng_tianwen.png)|[WebP](../assets/portraits/thumbs/china/buzhoufeng_tianwen.webp)|
|1×2|廣莫風|[PNG](../assets/portraits/china/guangmofeng_tianwen.png)|[WebP](../assets/portraits/thumbs/china/guangmofeng_tianwen.webp)|
|1×3|《淮南子・墜形訓》九州土|[PNG](../assets/portraits/china/nine_lands_note.png)|[WebP](../assets/portraits/thumbs/china/nine_lands_note.webp)|
|1×4|神州農土|[PNG](../assets/portraits/china/shenzhou_land.png)|[WebP](../assets/portraits/thumbs/china/shenzhou_land.webp)|
|1×5|次州沃土|[PNG](../assets/portraits/china/cizhou_land.png)|[WebP](../assets/portraits/thumbs/china/cizhou_land.webp)|
|2×1|戎州滔土|[PNG](../assets/portraits/china/rongzhou_land.png)|[WebP](../assets/portraits/thumbs/china/rongzhou_land.webp)|
|2×2|弇州並土|[PNG](../assets/portraits/china/yanzhou_land.png)|[WebP](../assets/portraits/thumbs/china/yanzhou_land.webp)|
|2×3|冀州中土|[PNG](../assets/portraits/china/jizhou_land.png)|[WebP](../assets/portraits/thumbs/china/jizhou_land.webp)|
|2×4|台州肥土|[PNG](../assets/portraits/china/taizhou_land.png)|[WebP](../assets/portraits/thumbs/china/taizhou_land.webp)|
|2×5|泲州成土|[PNG](../assets/portraits/china/jizhou_north_land.png)|[WebP](../assets/portraits/thumbs/china/jizhou_north_land.webp)|
|3×1|薄州隱土|[PNG](../assets/portraits/china/bozhou_land.png)|[WebP](../assets/portraits/thumbs/china/bozhou_land.webp)|
|3×2|陽州申土|[PNG](../assets/portraits/china/yangzhou_land.png)|[WebP](../assets/portraits/thumbs/china/yangzhou_land.webp)|
|3×3|《列子・湯問》巨細與長壽|[PNG](../assets/portraits/china/liezi_scale_note.png)|[WebP](../assets/portraits/thumbs/china/liezi_scale_note.webp)|
|3×4|僬僥國（湯問篇）|[PNG](../assets/portraits/china/jiaojiao_liezi.png)|[WebP](../assets/portraits/thumbs/china/jiaojiao_liezi.webp)|
|3×5|諍人|[PNG](../assets/portraits/china/zhengren_liezi.png)|[WebP](../assets/portraits/thumbs/china/zhengren_liezi.webp)|
|4×1|冥靈|[PNG](../assets/portraits/china/mingling_liezi.png)|[WebP](../assets/portraits/thumbs/china/mingling_liezi.webp)|
|4×2|大椿|[PNG](../assets/portraits/china/dachun_liezi.png)|[WebP](../assets/portraits/thumbs/china/dachun_liezi.webp)|
|4×3|菌芝|[PNG](../assets/portraits/china/junzhi_liezi.png)|[WebP](../assets/portraits/thumbs/china/junzhi_liezi.webp)|
|4×4|焦螟|[PNG](../assets/portraits/china/jiaoming_liezi.png)|[WebP](../assets/portraits/thumbs/china/jiaoming_liezi.webp)|
|4×5|離朱（湯問篇）|[PNG](../assets/portraits/china/lizhu_liezi.png)|[WebP](../assets/portraits/thumbs/china/lizhu_liezi.webp)|
|5×1|師曠（湯問篇）|[PNG](../assets/portraits/china/shikuang_liezi.png)|[WebP](../assets/portraits/thumbs/china/shikuang_liezi.webp)|
|5×2|容成子|[PNG](../assets/portraits/china/rongcheng_liezi.png)|[WebP](../assets/portraits/thumbs/china/rongcheng_liezi.webp)|
|5×3|《墜形訓》崑崙神域|[PNG](../assets/portraits/china/kunlun_dixing_note.png)|[WebP](../assets/portraits/thumbs/china/kunlun_dixing_note.webp)|
|5×4|增城九重|[PNG](../assets/portraits/china/zengcheng_dixing.png)|[WebP](../assets/portraits/thumbs/china/zengcheng_dixing.webp)|
|5×5|沙棠|[PNG](../assets/portraits/china/shatang_dixing.png)|[WebP](../assets/portraits/thumbs/china/shatang_dixing.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 不周風 (Bùzhōu Fēng, 閶闔風後四十五日); 廣莫風 (Guǎngmò Fēng, 八風之末・閉關梁決刑罰); 《淮南子・墜形訓》九州土 (Nine lands and soils, 九個方位與土名的宇宙地理); 神州農土 (Shénzhōu · Nóngtǔ, 東南方之州土); 次州沃土 (Cìzhōu · Wòtǔ, 正南方之州土)
Row 2: 戎州滔土 (Róngzhōu · Tāotǔ, 西南方之州土); 弇州並土 (Yǎnzhōu · Bìngtǔ, 正西方之州土); 冀州中土 (Jìzhōu · Zhōngtǔ, 中央之州土); 台州肥土 (Táizhōu · Féitǔ, 西北方之州土); 泲州成土 (Jǐzhōu · Chéngtǔ, 正北方之州土)
Row 3: 薄州隱土 (Bózhōu · Yǐntǔ, 東北方之州土); 陽州申土 (Yángzhōu · Shēntǔ, 正東方之州土); 《列子・湯問》巨細與長壽 (Scale and longevity, 僬僥、諍人、大椿與焦螟); 僬僥國（湯問篇） (Jiāojiǎo Guó, 人長一尺五寸); 諍人 (Zhèngrén, 東北極九寸高之人)
Row 4: 冥靈 (Mínglíng, 五百歲為一春秋); 大椿 (Dàchūn, 八千歲為一春秋); 菌芝 (Jūnzhī, 朝生暮死的微小生命); 焦螟 (Jiāomíng, 聚於蚊睫的微蟲); 離朱（湯問篇） (Lízhū, 極目仍不見焦螟)
Row 5: 師曠（湯問篇） (Shī Kuàng, 傾耳仍不聞焦螟); 容成子 (Róngchéng Zǐ, 與黃帝齋居感知焦螟); 《墜形訓》崑崙神域 (Kūnlún, 層層上升的神話山域); 增城九重 (Zēngchéng, 崑崙虛上九重之城); 沙棠 (Shātáng, 崑崙所列之木)
```

</details>

## 第 87 組

原始圖組 `exec-869d1e99-b926-4147-97ec-0d8540aca63d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|琅玕|[PNG](../assets/portraits/china/langgan_dixing.png)|[WebP](../assets/portraits/thumbs/china/langgan_dixing.webp)|
|1×2|黃水與丹水|[PNG](../assets/portraits/china/huangdan_dixing.png)|[WebP](../assets/portraits/thumbs/china/huangdan_dixing.webp)|
|1×3|疏圃之池|[PNG](../assets/portraits/china/shupu_dixing.png)|[WebP](../assets/portraits/thumbs/china/shupu_dixing.webp)|
|1×4|涼風之山|[PNG](../assets/portraits/china/liangfeng_mountain_dixing.png)|[WebP](../assets/portraits/thumbs/china/liangfeng_mountain_dixing.webp)|
|1×5|懸圃|[PNG](../assets/portraits/china/xuanpu_dixing.png)|[WebP](../assets/portraits/thumbs/china/xuanpu_dixing.webp)|
|2×1|太帝之居|[PNG](../assets/portraits/china/taidi_residence_dixing.png)|[WebP](../assets/portraits/thumbs/china/taidi_residence_dixing.webp)|
|2×2|崑崙四百四十門|[PNG](../assets/portraits/china/kunlun_gates_dixing.png)|[WebP](../assets/portraits/thumbs/china/kunlun_gates_dixing.webp)|
|2×3|《墜形訓》八殥八澤|[PNG](../assets/portraits/china/eight_marshes_note.png)|[WebP](../assets/portraits/thumbs/china/eight_marshes_note.webp)|
|2×4|大澤・無通|[PNG](../assets/portraits/china/marsh_ne.png)|[WebP](../assets/portraits/thumbs/china/marsh_ne.webp)|
|2×5|大渚・少海|[PNG](../assets/portraits/china/marsh_e.png)|[WebP](../assets/portraits/thumbs/china/marsh_e.webp)|
|3×1|具區・元澤|[PNG](../assets/portraits/china/marsh_se.png)|[WebP](../assets/portraits/thumbs/china/marsh_se.webp)|
|3×2|大夢・浩澤|[PNG](../assets/portraits/china/marsh_s.png)|[WebP](../assets/portraits/thumbs/china/marsh_s.webp)|
|3×3|渚資・丹澤|[PNG](../assets/portraits/china/marsh_sw.png)|[WebP](../assets/portraits/thumbs/china/marsh_sw.webp)|
|3×4|九區・泉澤|[PNG](../assets/portraits/china/marsh_w.png)|[WebP](../assets/portraits/thumbs/china/marsh_w.webp)|
|3×5|大夏・海澤|[PNG](../assets/portraits/china/marsh_nw.png)|[WebP](../assets/portraits/thumbs/china/marsh_nw.webp)|
|4×1|大冥・寒澤|[PNG](../assets/portraits/china/marsh_n.png)|[WebP](../assets/portraits/thumbs/china/marsh_n.webp)|
|4×2|《墜形訓》八極八門|[PNG](../assets/portraits/china/eight_gates_note.png)|[WebP](../assets/portraits/thumbs/china/eight_gates_note.webp)|
|4×3|方土之山・蒼門|[PNG](../assets/portraits/china/gate_ne.png)|[WebP](../assets/portraits/thumbs/china/gate_ne.webp)|
|4×4|東極之山・開明之門|[PNG](../assets/portraits/china/gate_e.png)|[WebP](../assets/portraits/thumbs/china/gate_e.webp)|
|4×5|波母之山・陽門|[PNG](../assets/portraits/china/gate_se.png)|[WebP](../assets/portraits/thumbs/china/gate_se.webp)|
|5×1|南極之山・暑門|[PNG](../assets/portraits/china/gate_s.png)|[WebP](../assets/portraits/thumbs/china/gate_s.webp)|
|5×2|編駒之山・白門|[PNG](../assets/portraits/china/gate_sw.png)|[WebP](../assets/portraits/thumbs/china/gate_sw.webp)|
|5×3|西極之山・閶闔之門|[PNG](../assets/portraits/china/gate_w.png)|[WebP](../assets/portraits/thumbs/china/gate_w.webp)|
|5×4|不周之山・幽都之門|[PNG](../assets/portraits/china/gate_nw.png)|[WebP](../assets/portraits/thumbs/china/gate_nw.webp)|
|5×5|北極之山・寒門|[PNG](../assets/portraits/china/gate_n.png)|[WebP](../assets/portraits/thumbs/china/gate_n.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 琅玕 (Lánggān, 崑崙所列之樹); 黃水與丹水 (Huángshuǐ · Dānshuǐ, 三周復成丹水); 疏圃之池 (Shūpǔ, 崑崙神域的水域); 涼風之山 (Liángfēng, 登之而不死); 懸圃 (Xuánpǔ, 登之能使風雨)
Row 2: 太帝之居 (Tàidì, 登之乃神); 崑崙四百四十門 (Kūnlún gates, 不同於《海內西經》九門); 《墜形訓》八殥八澤 (Eight marshes, 九州外八方澤域); 大澤・無通 (Dàzé · Wútōng, 東北方之澤); 大渚・少海 (Dàzhǔ · Shàohǎi, 東方之澤)
Row 3: 具區・元澤 (Jùqū · Yuánzé, 東南方之澤); 大夢・浩澤 (Dàmèng · Hàozé, 南方之澤); 渚資・丹澤 (Zhǔzī · Dānzé, 西南方之澤); 九區・泉澤 (Jiǔqū · Quánzé, 西方之澤); 大夏・海澤 (Dàxià · Hǎizé, 西北方之澤)
Row 4: 大冥・寒澤 (Dàmíng · Hánzé, 北方之澤); 《墜形訓》八極八門 (Eight gates, 八方極山、門與風); 方土之山・蒼門 (Fāngtǔ · Cāngmén, 東北方八極之門); 東極之山・開明之門 (Dōngjí · Kāimíng, 東方八極之門); 波母之山・陽門 (Bōmǔ · Yángmén, 東南方八極之門)
Row 5: 南極之山・暑門 (Nánjí · Shǔmén, 南方八極之門); 編駒之山・白門 (Biānjū · Báimén, 西南方八極之門); 西極之山・閶闔之門 (Xījí · Chānghé, 西方八極之門); 不周之山・幽都之門 (Bùzhōu · Yōudū, 西北方八極之門); 北極之山・寒門 (Běijí · Hánmén, 北方八極之門)
```

</details>

## 第 88 組

原始圖組 `exec-5b52389f-35d9-454c-8876-7671f72c52bc.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|《墜形訓》羽毛鱗類生化|[PNG](../assets/portraits/china/creature_chain_note.png)|[WebP](../assets/portraits/thumbs/china/creature_chain_note.webp)|
|1×2|羽嘉|[PNG](../assets/portraits/china/yujia_dixing.png)|[WebP](../assets/portraits/thumbs/china/yujia_dixing.webp)|
|1×3|飛龍（墜形訓）|[PNG](../assets/portraits/china/feilong_dixing.png)|[WebP](../assets/portraits/thumbs/china/feilong_dixing.webp)|
|1×4|鸞鳥（墜形訓）|[PNG](../assets/portraits/china/luanniao_dixing.png)|[WebP](../assets/portraits/thumbs/china/luanniao_dixing.webp)|
|1×5|庶鳥|[PNG](../assets/portraits/china/shuniao_dixing.png)|[WebP](../assets/portraits/thumbs/china/shuniao_dixing.webp)|
|2×1|毛犢|[PNG](../assets/portraits/china/maodu_dixing.png)|[WebP](../assets/portraits/thumbs/china/maodu_dixing.webp)|
|2×2|建馬|[PNG](../assets/portraits/china/jianma_dixing.png)|[WebP](../assets/portraits/thumbs/china/jianma_dixing.webp)|
|2×3|庶獸|[PNG](../assets/portraits/china/shushou_dixing.png)|[WebP](../assets/portraits/thumbs/china/shushou_dixing.webp)|
|2×4|介鱗|[PNG](../assets/portraits/china/jielin_dixing.png)|[WebP](../assets/portraits/thumbs/china/jielin_dixing.webp)|
|2×5|蛟龍（墜形訓）|[PNG](../assets/portraits/china/jiaolong_dixing.png)|[WebP](../assets/portraits/thumbs/china/jiaolong_dixing.webp)|
|3×1|《墜形訓》八紘|[PNG](../assets/portraits/china/eight_hong_note.png)|[WebP](../assets/portraits/thumbs/china/eight_hong_note.webp)|
|3×2|和丘・荒土|[PNG](../assets/portraits/china/hong_ne.png)|[WebP](../assets/portraits/thumbs/china/hong_ne.webp)|
|3×3|棘林・桑野|[PNG](../assets/portraits/china/hong_e.png)|[WebP](../assets/portraits/thumbs/china/hong_e.webp)|
|3×4|大窮・眾女|[PNG](../assets/portraits/china/hong_se.png)|[WebP](../assets/portraits/thumbs/china/hong_se.webp)|
|3×5|都廣・反戶|[PNG](../assets/portraits/china/hong_s.png)|[WebP](../assets/portraits/thumbs/china/hong_s.webp)|
|4×1|焦僥・炎土|[PNG](../assets/portraits/china/hong_sw.png)|[WebP](../assets/portraits/thumbs/china/hong_sw.webp)|
|4×2|金丘・沃野|[PNG](../assets/portraits/china/hong_w.png)|[WebP](../assets/portraits/thumbs/china/hong_w.webp)|
|4×3|一目・沙所|[PNG](../assets/portraits/china/hong_nw.png)|[WebP](../assets/portraits/thumbs/china/hong_nw.webp)|
|4×4|積冰・委羽|[PNG](../assets/portraits/china/hong_n.png)|[WebP](../assets/portraits/thumbs/china/hong_n.webp)|
|4×5|《墜形訓》九山|[PNG](../assets/portraits/china/nine_mountains_note.png)|[WebP](../assets/portraits/thumbs/china/nine_mountains_note.webp)|
|5×1|會稽山（墜形訓）|[PNG](../assets/portraits/china/mount_kuaiji.png)|[WebP](../assets/portraits/thumbs/china/mount_kuaiji.webp)|
|5×2|泰山（墜形訓）|[PNG](../assets/portraits/china/mount_taishan.png)|[WebP](../assets/portraits/thumbs/china/mount_taishan.webp)|
|5×3|王屋山（墜形訓）|[PNG](../assets/portraits/china/mount_wangwu.png)|[WebP](../assets/portraits/thumbs/china/mount_wangwu.webp)|
|5×4|首山|[PNG](../assets/portraits/china/mount_shoushan.png)|[WebP](../assets/portraits/thumbs/china/mount_shoushan.webp)|
|5×5|太華山|[PNG](../assets/portraits/china/mount_taihua.png)|[WebP](../assets/portraits/thumbs/china/mount_taihua.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 《墜形訓》羽毛鱗類生化 (Creature chains, 三條文本分類鏈); 羽嘉 (Yǔjiā, 飛龍之前的羽類始名); 飛龍（墜形訓） (Fēilóng, 羽類生化鏈中的一環); 鸞鳥（墜形訓） (Luánniǎo, 鳳皇後的羽類一環); 庶鳥 (Shùniǎo, 羽類鏈的泛稱)
Row 2: 毛犢 (Máodú, 應龍之前的毛類始名); 建馬 (Jiànmǎ, 應龍與麒麟間的毛類); 庶獸 (Shùshòu, 毛類鏈的泛稱); 介鱗 (Jièlín, 蛟龍之前的鱗類始名); 蛟龍（墜形訓） (Jiāolóng, 介鱗生化鏈中的一環)
Row 3: 《墜形訓》八紘 (Eight outer regions, 八殥以外、八極以內); 和丘・荒土 (Héqiū · Huāngtǔ, 東北方八紘); 棘林・桑野 (Jílín · Sāngyě, 東方八紘); 大窮・眾女 (Dàqióng · Zhòngnǚ, 東南方八紘); 都廣・反戶 (Dūguǎng · Fǎnhù, 南方八紘)
Row 4: 焦僥・炎土 (Jiāojiǎo · Yántǔ, 西南方八紘); 金丘・沃野 (Jīnqiū · Wòyě, 西方八紘); 一目・沙所 (Yīmù · Shāsuǒ, 西北方八紘); 積冰・委羽 (Jībīng · Wěiyǔ, 北方八紘); 《墜形訓》九山 (Nine mountains, 會稽至孟門的九個山名)
Row 5: 會稽山（墜形訓） (Kuàijī, 九山之一); 泰山（墜形訓） (Tàishān, 九山之一); 王屋山（墜形訓） (Wángwū, 九山之一); 首山 (Shǒushān, 九山之一); 太華山 (Tàihuá, 九山之一)
```

</details>

## 第 89 組

原始圖組 `exec-83fa77d5-3fb4-4c14-87d4-553f0ee1fb1c.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|岐山|[PNG](../assets/portraits/china/mount_qishan.png)|[WebP](../assets/portraits/thumbs/china/mount_qishan.webp)|
|1×2|太行山（墜形訓）|[PNG](../assets/portraits/china/mount_taihang.png)|[WebP](../assets/portraits/thumbs/china/mount_taihang.webp)|
|1×3|羊腸山|[PNG](../assets/portraits/china/mount_yangchang.png)|[WebP](../assets/portraits/thumbs/china/mount_yangchang.webp)|
|1×4|孟門山|[PNG](../assets/portraits/china/mount_mengmen.png)|[WebP](../assets/portraits/thumbs/china/mount_mengmen.webp)|
|1×5|《墜形訓》九塞|[PNG](../assets/portraits/china/nine_passes_note.png)|[WebP](../assets/portraits/thumbs/china/nine_passes_note.webp)|
|2×1|太汾|[PNG](../assets/portraits/china/pass_taifen.png)|[WebP](../assets/portraits/thumbs/china/pass_taifen.webp)|
|2×2|澠厄|[PNG](../assets/portraits/china/pass_miene.png)|[WebP](../assets/portraits/thumbs/china/pass_miene.webp)|
|2×3|荊阮|[PNG](../assets/portraits/china/pass_jingruan.png)|[WebP](../assets/portraits/thumbs/china/pass_jingruan.webp)|
|2×4|方城|[PNG](../assets/portraits/china/pass_fangcheng.png)|[WebP](../assets/portraits/thumbs/china/pass_fangcheng.webp)|
|2×5|肴阪|[PNG](../assets/portraits/china/pass_yaoban.png)|[WebP](../assets/portraits/thumbs/china/pass_yaoban.webp)|
|3×1|井陘|[PNG](../assets/portraits/china/pass_jingxing.png)|[WebP](../assets/portraits/thumbs/china/pass_jingxing.webp)|
|3×2|令疵|[PNG](../assets/portraits/china/pass_lingci.png)|[WebP](../assets/portraits/thumbs/china/pass_lingci.webp)|
|3×3|句注|[PNG](../assets/portraits/china/pass_juzhu.png)|[WebP](../assets/portraits/thumbs/china/pass_juzhu.webp)|
|3×4|居庸|[PNG](../assets/portraits/china/pass_juyong.png)|[WebP](../assets/portraits/thumbs/china/pass_juyong.webp)|
|3×5|《墜形訓》九藪|[PNG](../assets/portraits/china/nine_marshes_note.png)|[WebP](../assets/portraits/thumbs/china/nine_marshes_note.webp)|
|4×1|越之具區|[PNG](../assets/portraits/china/fen_juqu.png)|[WebP](../assets/portraits/thumbs/china/fen_juqu.webp)|
|4×2|楚之雲夢澤|[PNG](../assets/portraits/china/fen_yunmeng.png)|[WebP](../assets/portraits/thumbs/china/fen_yunmeng.webp)|
|4×3|秦之陽紆|[PNG](../assets/portraits/china/fen_yangyu.png)|[WebP](../assets/portraits/thumbs/china/fen_yangyu.webp)|
|4×4|晉之大陸|[PNG](../assets/portraits/china/fen_dalu.png)|[WebP](../assets/portraits/thumbs/china/fen_dalu.webp)|
|4×5|鄭之圃田|[PNG](../assets/portraits/china/fen_putian.png)|[WebP](../assets/portraits/thumbs/china/fen_putian.webp)|
|5×1|宋之孟諸|[PNG](../assets/portraits/china/fen_mengzhu.png)|[WebP](../assets/portraits/thumbs/china/fen_mengzhu.webp)|
|5×2|齊之海隅|[PNG](../assets/portraits/china/fen_haiyu.png)|[WebP](../assets/portraits/thumbs/china/fen_haiyu.webp)|
|5×3|趙之鉅鹿|[PNG](../assets/portraits/china/fen_julu.png)|[WebP](../assets/portraits/thumbs/china/fen_julu.webp)|
|5×4|燕之昭餘|[PNG](../assets/portraits/china/fen_zhaoyu.png)|[WebP](../assets/portraits/thumbs/china/fen_zhaoyu.webp)|
|5×5|《墜形訓》鱗介生化續篇|[PNG](../assets/portraits/china/aquatic_chain_note.png)|[WebP](../assets/portraits/thumbs/china/aquatic_chain_note.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 岐山 (Qíshān, 九山之一); 太行山（墜形訓） (Tàiháng, 九山之一); 羊腸山 (Yángcháng, 九山之一); 孟門山 (Mèngmén, 九山之一); 《墜形訓》九塞 (Nine passes, 太汾至居庸的九個險塞)
Row 2: 太汾 (Tàifén, 九塞之一); 澠厄 (Miǎn’è, 九塞之一); 荊阮 (Jīngruǎn, 九塞之一); 方城 (Fāngchéng, 九塞之一); 肴阪 (Yáobǎn, 九塞之一)
Row 3: 井陘 (Jǐngxíng, 九塞之一); 令疵 (Lìngcī, 九塞之一); 句注 (Gōuzhù, 九塞之一); 居庸 (Jūyōng, 九塞之一); 《墜形訓》九藪 (Nine marshes, 越之具區至燕之昭餘)
Row 4: 越之具區 (Yuè · Jùqū, 九藪之一); 楚之雲夢澤 (Chǔ · Yúnmèng, 九藪之一); 秦之陽紆 (Qín · Yángyū, 九藪之一); 晉之大陸 (Jìn · Dàlù, 九藪之一); 鄭之圃田 (Zhèng · Pǔtián, 九藪之一)
Row 5: 宋之孟諸 (Sòng · Mèngzhū, 九藪之一); 齊之海隅 (Qí · Hǎiyú, 九藪之一); 趙之鉅鹿 (Zhào · Jùlù, 九藪之一); 燕之昭餘 (Yān · Zhāoyú, 九藪之一); 《墜形訓》鱗介生化續篇 (Aquatic chains, 庶魚與庶龜兩條分類鏈)
```

</details>

## 第 90 組

原始圖組 `exec-401d9994-fc6e-4cd1-bdf3-ecb05164bf83.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|鯤鯁|[PNG](../assets/portraits/china/kungeng_dixing.png)|[WebP](../assets/portraits/thumbs/china/kungeng_dixing.webp)|
|1×2|建邪|[PNG](../assets/portraits/china/jianxie_dixing.png)|[WebP](../assets/portraits/thumbs/china/jianxie_dixing.webp)|
|1×3|庶魚|[PNG](../assets/portraits/china/shuyu_dixing.png)|[WebP](../assets/portraits/thumbs/china/shuyu_dixing.webp)|
|1×4|介潭|[PNG](../assets/portraits/china/jietan_dixing.png)|[WebP](../assets/portraits/thumbs/china/jietan_dixing.webp)|
|1×5|先龍|[PNG](../assets/portraits/china/xianlong_dixing.png)|[WebP](../assets/portraits/thumbs/china/xianlong_dixing.webp)|
|2×1|玄黿|[PNG](../assets/portraits/china/xuanyuan_dixing.png)|[WebP](../assets/portraits/thumbs/china/xuanyuan_dixing.webp)|
|2×2|靈龜（墜形訓）|[PNG](../assets/portraits/china/linggui_dixing.png)|[WebP](../assets/portraits/thumbs/china/linggui_dixing.webp)|
|2×3|庶龜|[PNG](../assets/portraits/china/shugui_dixing.png)|[WebP](../assets/portraits/thumbs/china/shugui_dixing.webp)|
|2×4|《覽冥訓》女媧補天|[PNG](../assets/portraits/china/nuwa_lanming_note.png)|[WebP](../assets/portraits/thumbs/china/nuwa_lanming_note.webp)|
|2×5|四極廢・九州裂|[PNG](../assets/portraits/china/four_poles_break.png)|[WebP](../assets/portraits/thumbs/china/four_poles_break.webp)|
|3×1|煉五色石|[PNG](../assets/portraits/china/five_stones_lanming.png)|[WebP](../assets/portraits/thumbs/china/five_stones_lanming.webp)|
|3×2|斷鼇足立四極|[PNG](../assets/portraits/china/ao_feet_lanming.png)|[WebP](../assets/portraits/thumbs/china/ao_feet_lanming.webp)|
|3×3|黑龍（覽冥訓）|[PNG](../assets/portraits/china/black_dragon_lanming.png)|[WebP](../assets/portraits/thumbs/china/black_dragon_lanming.webp)|
|3×4|積蘆灰止水|[PNG](../assets/portraits/china/reed_ash_lanming.png)|[WebP](../assets/portraits/thumbs/china/reed_ash_lanming.webp)|
|3×5|蒼天補・四極正|[PNG](../assets/portraits/china/nuwa_restored_lanming.png)|[WebP](../assets/portraits/thumbs/china/nuwa_restored_lanming.webp)|
|4×1|女媧雷車巡天|[PNG](../assets/portraits/china/nuwa_thunder_chariot.png)|[WebP](../assets/portraits/thumbs/china/nuwa_thunder_chariot.webp)|
|4×2|青虯（女媧儀仗）|[PNG](../assets/portraits/china/green_qiu_lanming.png)|[WebP](../assets/portraits/thumbs/china/green_qiu_lanming.webp)|
|4×3|靈門朝帝|[PNG](../assets/portraits/china/lingmen_lanming.png)|[WebP](../assets/portraits/thumbs/china/lingmen_lanming.webp)|
|4×4|《覽冥訓》武王與魯陽|[PNG](../assets/portraits/china/heroic_response_note.png)|[WebP](../assets/portraits/thumbs/china/heroic_response_note.webp)|
|4×5|孟津渡河|[PNG](../assets/portraits/china/mengjin_lanming.png)|[WebP](../assets/portraits/thumbs/china/mengjin_lanming.webp)|
|5×1|陽侯之波|[PNG](../assets/portraits/china/yanghou_wave_lanming.png)|[WebP](../assets/portraits/thumbs/china/yanghou_wave_lanming.webp)|
|5×2|黃鉞|[PNG](../assets/portraits/china/yellow_axe_lanming.png)|[WebP](../assets/portraits/thumbs/china/yellow_axe_lanming.webp)|
|5×3|白旄|[PNG](../assets/portraits/china/white_mao_lanming.png)|[WebP](../assets/portraits/thumbs/china/white_mao_lanming.webp)|
|5×4|風濟波罷|[PNG](../assets/portraits/china/wind_wave_stop_lanming.png)|[WebP](../assets/portraits/thumbs/china/wind_wave_stop_lanming.webp)|
|5×5|魯陽公|[PNG](../assets/portraits/china/luyang_lanming.png)|[WebP](../assets/portraits/thumbs/china/luyang_lanming.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 鯤鯁 (Kūngěng, 蛟龍後、建邪前); 建邪 (Jiànxié, 鯤鯁後、庶魚前); 庶魚 (Shùyú, 鱗類鏈之泛稱); 介潭 (Jiètán, 介類鏈的起點); 先龍 (Xiānlóng, 介潭後、玄黿前)
Row 2: 玄黿 (Xuányuán, 先龍後、靈龜前); 靈龜（墜形訓） (Língguī, 玄黿後、庶龜前); 庶龜 (Shùguī, 介類鏈之泛稱); 《覽冥訓》女媧補天 (Nǚwā mends heaven, 四極廢、九州裂後重整天地); 四極廢・九州裂 (Four poles fail, 女媧補天的災變背景)
Row 3: 煉五色石 (Five-colored stones, 女媧補蒼天的材料); 斷鼇足立四極 (Ao legs, 以鼇足立四極); 黑龍（覽冥訓） (Black dragon, 女媧殺之以濟冀州); 積蘆灰止水 (Reed ashes, 阻止漫溢洪水); 蒼天補・四極正 (Restored order, 洪水涸、冀州平、人民得生)
Row 4: 女媧雷車巡天 (Thunder chariot, 應龍駕車、青虯為驂); 青虯（女媧儀仗） (Qīngqiú, 雷車旁的青色虯龍); 靈門朝帝 (Língmén, 女媧登九天後的場景); 《覽冥訓》武王與魯陽 (Response to adversity, 孟津平波與援戈返日); 孟津渡河 (Mèngjīn, 武王伐紂時的渡口)
Row 5: 陽侯之波 (Yánghóu waves, 逆流擊武王渡軍); 黃鉞 (Yellow axe, 武王左手持之); 白旄 (White banner, 武王右手持之); 風濟波罷 (Wind and waves cease, 武王宣言後渡河復平); 魯陽公 (Lǔyáng Gōng, 與韓構交戰時援戈)
```

</details>

## 第 91 組

原始圖組 `exec-91b2fd76-04a0-44de-9af5-6330c61d9bea.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|韓構|[PNG](../assets/portraits/china/hangou_lanming.png)|[WebP](../assets/portraits/thumbs/china/hangou_lanming.webp)|
|1×2|援戈返日三舍|[PNG](../assets/portraits/china/sun_retreat_lanming.png)|[WebP](../assets/portraits/thumbs/china/sun_retreat_lanming.webp)|
|1×3|《覽冥訓》黃帝治世|[PNG](../assets/portraits/china/huangdi_peace_note.png)|[WebP](../assets/portraits/thumbs/china/huangdi_peace_note.webp)|
|1×4|力牧|[PNG](../assets/portraits/china/limu_lanming.png)|[WebP](../assets/portraits/thumbs/china/limu_lanming.webp)|
|1×5|太山稽|[PNG](../assets/portraits/china/taishanji_lanming.png)|[WebP](../assets/portraits/thumbs/china/taishanji_lanming.webp)|
|2×1|日月四時與律曆|[PNG](../assets/portraits/china/calendar_lanming.png)|[WebP](../assets/portraits/thumbs/china/calendar_lanming.webp)|
|2×2|黃帝治世之治|[PNG](../assets/portraits/china/just_rule_lanming.png)|[WebP](../assets/portraits/thumbs/china/just_rule_lanming.webp)|
|2×3|鳳凰麒麟至庭郊|[PNG](../assets/portraits/china/phoenix_qilin_lanming.png)|[WebP](../assets/portraits/thumbs/china/phoenix_qilin_lanming.webp)|
|2×4|飛黃|[PNG](../assets/portraits/china/flying_yellow_lanming.png)|[WebP](../assets/portraits/thumbs/china/flying_yellow_lanming.webp)|
|2×5|猶未及伏羲之道|[PNG](../assets/portraits/china/fuside_lanming.png)|[WebP](../assets/portraits/thumbs/china/fuside_lanming.webp)|
|3×1|青龍進駕|[PNG](../assets/portraits/china/huangdi_auspices_lanming.png)|[WebP](../assets/portraits/thumbs/china/huangdi_auspices_lanming.webp)|
|3×2|《墜形訓》崑崙四神泉|[PNG](../assets/portraits/china/kunlun_springs_note.png)|[WebP](../assets/portraits/thumbs/china/kunlun_springs_note.webp)|
|3×3|河水（崑崙）|[PNG](../assets/portraits/china/river_kunlun_dixing.png)|[WebP](../assets/portraits/thumbs/china/river_kunlun_dixing.webp)|
|3×4|赤水（崑崙）|[PNG](../assets/portraits/china/red_river_dixing.png)|[WebP](../assets/portraits/thumbs/china/red_river_dixing.webp)|
|3×5|弱水（崑崙）|[PNG](../assets/portraits/china/weak_river_dixing.png)|[WebP](../assets/portraits/thumbs/china/weak_river_dixing.webp)|
|4×1|洋水（崑崙）|[PNG](../assets/portraits/china/yang_river_dixing.png)|[WebP](../assets/portraits/thumbs/china/yang_river_dixing.webp)|
|4×2|積石山（禹所導）|[PNG](../assets/portraits/china/jishi_dixing.png)|[WebP](../assets/portraits/thumbs/china/jishi_dixing.webp)|
|4×3|窮石|[PNG](../assets/portraits/china/qiongshi_dixing.png)|[WebP](../assets/portraits/thumbs/china/qiongshi_dixing.webp)|
|4×4|合黎與流沙|[PNG](../assets/portraits/china/heli_dixing.png)|[WebP](../assets/portraits/thumbs/china/heli_dixing.webp)|
|4×5|《墜形訓》方位八風|[PNG](../assets/portraits/china/directional_winds_note.png)|[WebP](../assets/portraits/thumbs/china/directional_winds_note.webp)|
|5×1|炎風（東北）|[PNG](../assets/portraits/china/wind_yan_dixing.png)|[WebP](../assets/portraits/thumbs/china/wind_yan_dixing.webp)|
|5×2|條風（東方）|[PNG](../assets/portraits/china/wind_tiao_dixing.png)|[WebP](../assets/portraits/thumbs/china/wind_tiao_dixing.webp)|
|5×3|景風（東南）|[PNG](../assets/portraits/china/wind_jing_dixing.png)|[WebP](../assets/portraits/thumbs/china/wind_jing_dixing.webp)|
|5×4|巨風（南方）|[PNG](../assets/portraits/china/wind_ju_dixing.png)|[WebP](../assets/portraits/thumbs/china/wind_ju_dixing.webp)|
|5×5|涼風（西南）|[PNG](../assets/portraits/china/wind_liang_dixing.png)|[WebP](../assets/portraits/thumbs/china/wind_liang_dixing.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 韓構 (Hán Gòu, 魯陽公交戰對手); 援戈返日三舍 (Sun retreats, 魯陽公暮戰的神話情節); 《覽冥訓》黃帝治世 (Huángdì’s rule, 力牧與太山稽輔政); 力牧 (Lìmù, 黃帝輔佐者); 太山稽 (Tàishānjī, 黃帝輔佐者)
Row 2: 日月四時與律曆 (Calendar order, 黃帝治世的天時制度); 黃帝治世之治 (Just rule, 強不掩弱、百官無私); 鳳凰麒麟至庭郊 (Auspicious beings, 德治祥瑞的描寫); 飛黃 (Fēihuáng, 黃帝治世的祥瑞之一); 猶未及伏羲之道 (Fúxī’s way, 黃帝理想治世的對照)
Row 3: 青龍進駕 (Azure dragon, 治世祥瑞儀仗); 《墜形訓》崑崙四神泉 (Kunlun springs, 河、赤、弱、洋四水); 河水（崑崙） (Héshuǐ, 出崑崙東北陬); 赤水（崑崙） (Chìshuǐ, 出崑崙東南陬); 弱水（崑崙） (Ruòshuǐ, 窮石至合黎、流沙)
Row 4: 洋水（崑崙） (Yángshuǐ, 出崑崙西北陬); 積石山（禹所導） (Jīshí Shān, 河水經禹導之處); 窮石 (Qióngshí, 本篇弱水出處); 合黎與流沙 (Hélí · Liúshā, 弱水路線所經); 《墜形訓》方位八風 (Eight directional winds, 東北至北方的八個風名)
Row 5: 炎風（東北） (Yánfēng, 《墜形訓》東北風); 條風（東方） (Tiáofēng, 《墜形訓》東方風); 景風（東南） (Jǐngfēng, 《墜形訓》東南風); 巨風（南方） (Jùfēng, 《墜形訓》南方風); 涼風（西南） (Liángfēng, 《墜形訓》西南風)
```

</details>

## 第 92 組

原始圖組 `exec-ebc77785-f5d0-42fe-a00b-f5812cce63e2.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|飂風（西方）|[PNG](../assets/portraits/china/wind_liu_dixing.png)|[WebP](../assets/portraits/thumbs/china/wind_liu_dixing.webp)|
|1×2|麗風（西北）|[PNG](../assets/portraits/china/wind_li_dixing.png)|[WebP](../assets/portraits/thumbs/china/wind_li_dixing.webp)|
|1×3|寒風（北方）|[PNG](../assets/portraits/china/wind_han_dixing.png)|[WebP](../assets/portraits/thumbs/china/wind_han_dixing.webp)|
|1×4|九天玄女與涿鹿戰事|[PNG](../assets/portraits/china/xuannv_note.png)|[WebP](../assets/portraits/thumbs/china/xuannv_note.webp)|
|1×5|九天玄女|[PNG](../assets/portraits/china/jiutian_xuannv.png)|[WebP](../assets/portraits/thumbs/china/jiutian_xuannv.webp)|
|2×1|聖母元君|[PNG](../assets/portraits/china/shengmu_yuanjun_xuannv.png)|[WebP](../assets/portraits/thumbs/china/shengmu_yuanjun_xuannv.webp)|
|2×2|涿鹿三日大霧|[PNG](../assets/portraits/china/xuannv_mist.png)|[WebP](../assets/portraits/thumbs/china/xuannv_mist.webp)|
|2×3|六甲六壬兵信之符|[PNG](../assets/portraits/china/xuannv_bingfu.png)|[WebP](../assets/portraits/thumbs/china/xuannv_bingfu.webp)|
|2×4|《靈寶五符》|[PNG](../assets/portraits/china/xuannv_five_talismans.png)|[WebP](../assets/portraits/thumbs/china/xuannv_five_talismans.webp)|
|2×5|五陰五陽遁甲之式|[PNG](../assets/portraits/china/xuannv_dunjia.png)|[WebP](../assets/portraits/thumbs/china/xuannv_dunjia.webp)|
|3×1|五色幡與九天之節|[PNG](../assets/portraits/china/xuannv_five_banners.png)|[WebP](../assets/portraits/thumbs/china/xuannv_five_banners.webp)|
|3×2|絕轡之野再戰|[PNG](../assets/portraits/china/xuannv_juepei.png)|[WebP](../assets/portraits/thumbs/china/xuannv_juepei.webp)|
|3×3|《龍魚河圖》玄女授符|[PNG](../assets/portraits/china/xuannv_earlier.png)|[WebP](../assets/portraits/thumbs/china/xuannv_earlier.webp)|
|3×4|《雲笈七籤》黃帝佐臣|[PNG](../assets/portraits/china/huangdi_aides_note.png)|[WebP](../assets/portraits/thumbs/china/huangdi_aides_note.webp)|
|3×5|風後|[PNG](../assets/portraits/china/fenghou_yunji.png)|[WebP](../assets/portraits/thumbs/china/fenghou_yunji.webp)|
|4×1|大鴻|[PNG](../assets/portraits/china/dahong_yunji.png)|[WebP](../assets/portraits/thumbs/china/dahong_yunji.webp)|
|4×2|天老|[PNG](../assets/portraits/china/tianlao_yunji.png)|[WebP](../assets/portraits/thumbs/china/tianlao_yunji.webp)|
|4×3|五聖|[PNG](../assets/portraits/china/wusheng_yunji.png)|[WebP](../assets/portraits/thumbs/china/wusheng_yunji.webp)|
|4×4|封胡／風胡|[PNG](../assets/portraits/china/fenghu_yunji.png)|[WebP](../assets/portraits/thumbs/china/fenghu_yunji.webp)|
|4×5|張若|[PNG](../assets/portraits/china/zhangruo_yunji.png)|[WebP](../assets/portraits/thumbs/china/zhangruo_yunji.webp)|
|5×1|容光|[PNG](../assets/portraits/china/rongguang_yunji.png)|[WebP](../assets/portraits/thumbs/china/rongguang_yunji.webp)|
|5×2|大撓|[PNG](../assets/portraits/china/danao_yunji.png)|[WebP](../assets/portraits/thumbs/china/danao_yunji.webp)|
|5×3|風後指南車|[PNG](../assets/portraits/china/zhinan_yunji.png)|[WebP](../assets/portraits/thumbs/china/zhinan_yunji.webp)|
|5×4|《穆天子傳》西行與瑤池|[PNG](../assets/portraits/china/mutianzi_note.png)|[WebP](../assets/portraits/thumbs/china/mutianzi_note.webp)|
|5×5|周穆王西行|[PNG](../assets/portraits/china/mu_west_journey.png)|[WebP](../assets/portraits/thumbs/china/mu_west_journey.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 飂風（西方） (Liùfēng, 《墜形訓》西方風); 麗風（西北） (Lìfēng, 《墜形訓》西北風); 寒風（北方） (Hánfēng, 《墜形訓》北方風); 九天玄女與涿鹿戰事 (Xuánnǚ · Zhuōlù, 《雲笈七籤》道教傳說); 九天玄女 (Jiǔtiān Xuánnǚ, 黃帝戰蚩尤傳說的授法者)
Row 2: 聖母元君 (Shèngmǔ Yuánjūn, 玄女之師（本傳所載）); 涿鹿三日大霧 (Zhuōlù mist, 黃帝軍隊受困的起因); 六甲六壬兵信之符 (Liùjiǎ Liùrén, 玄女授黃帝的兵信符); 《靈寶五符》 (Língbǎo Wǔfú, 玄女所授的符書); 五陰五陽遁甲之式 (Dùnjiǎ, 玄女授黃帝的術式)
Row 3: 五色幡與九天之節 (Five-colored banners, 辨方與兵信的道具); 絕轡之野再戰 (Jué pèi zhī yě, 玄女授法後的戰事結局); 《龍魚河圖》玄女授符 (Lóngyú Hétú, 《太平御覽》所引較簡敘法); 《雲笈七籤》黃帝佐臣 (Huángdì’s aides, 涿鹿敘事中的師、佐與將); 風後 (Fēnghòu, 黃帝之相・指南車傳說)
Row 4: 大鴻 (Dàhóng, 黃帝的佐理之臣); 天老 (Tiānlǎo, 黃帝之師・三臺中臺); 五聖 (Wǔshèng, 三臺下臺的群稱); 封胡／風胡 (Fēnghú, 黃帝所用將領); 張若 (Zhāng Ruò, 黃帝問策的佐臣)
Row 5: 容光 (Róngguāng, 黃帝大司馬的傳說); 大撓 (Dànáo, 黃帝的輔翼名單人物); 風後指南車 (Zhǐnán chē, 大霧中辨方的器具); 《穆天子傳》西行與瑤池 (Mù Tiānzǐ Zhuàn, 西行敘事・非可考行程); 周穆王西行 (King Mu’s western journey, 河宗至西王母的敘事主軸)
```

</details>

## 第 93 組

原始圖組 `exec-c7d2b3c4-b130-4df8-b0e2-58fa3547cf09.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|河宗伯天|[PNG](../assets/portraits/china/hezong_botian.png)|[WebP](../assets/portraits/thumbs/china/hezong_botian.webp)|
|1×2|穆王八駿|[PNG](../assets/portraits/china/mu_eight_steeds.png)|[WebP](../assets/portraits/thumbs/china/mu_eight_steeds.webp)|
|1×3|造父|[PNG](../assets/portraits/china/zaofu_mutianzi.png)|[WebP](../assets/portraits/thumbs/china/zaofu_mutianzi.webp)|
|1×4|瑤池之宴|[PNG](../assets/portraits/china/yaochi_banquet.png)|[WebP](../assets/portraits/thumbs/china/yaochi_banquet.webp)|
|1×5|白圭與玄璧|[PNG](../assets/portraits/china/mu_jade_gifts.png)|[WebP](../assets/portraits/thumbs/china/mu_jade_gifts.webp)|
|2×1|西王母白雲之謠|[PNG](../assets/portraits/china/xiwangmu_song.png)|[WebP](../assets/portraits/thumbs/china/xiwangmu_song.webp)|
|2×2|弇山刻石|[PNG](../assets/portraits/china/yanshan_mu.png)|[WebP](../assets/portraits/thumbs/china/yanshan_mu.webp)|
|2×3|七萃之士|[PNG](../assets/portraits/china/qiqiu_mu.png)|[WebP](../assets/portraits/thumbs/china/qiqiu_mu.webp)|
|2×4|牽牛織女與七夕|[PNG](../assets/portraits/china/qixi_note.png)|[WebP](../assets/portraits/thumbs/china/qixi_note.webp)|
|2×5|牽牛／河鼓|[PNG](../assets/portraits/china/niulang_star.png)|[WebP](../assets/portraits/thumbs/china/niulang_star.webp)|
|3×1|織女|[PNG](../assets/portraits/china/zhinü_star.png)|[WebP](../assets/portraits/thumbs/china/zhinü_star.webp)|
|3×2|河漢／天河|[PNG](../assets/portraits/china/hehan_qixi.png)|[WebP](../assets/portraits/thumbs/china/hehan_qixi.webp)|
|3×3|《迢迢牽牛星》|[PNG](../assets/portraits/china/tiaotiao_poem.png)|[WebP](../assets/portraits/thumbs/china/tiaotiao_poem.webp)|
|3×4|七月七日相會|[PNG](../assets/portraits/china/qixi_meeting.png)|[WebP](../assets/portraits/thumbs/china/qixi_meeting.webp)|
|3×5|七孔針乞巧|[PNG](../assets/portraits/china/seven_eye_needle.png)|[WebP](../assets/portraits/thumbs/china/seven_eye_needle.webp)|
|4×1|喜子結網|[PNG](../assets/portraits/china/xizi_spider.png)|[WebP](../assets/portraits/thumbs/china/xizi_spider.webp)|
|4×2|浮槎訪天河|[PNG](../assets/portraits/china/floating_raft_qixi.png)|[WebP](../assets/portraits/thumbs/china/floating_raft_qixi.webp)|
|4×3|嚴君平|[PNG](../assets/portraits/china/yanjunping_qixi.png)|[WebP](../assets/portraits/thumbs/china/yanjunping_qixi.webp)|
|4×4|白蛇傳：雷峰塔兩版本|[PNG](../assets/portraits/china/white_snake_note.png)|[WebP](../assets/portraits/thumbs/china/white_snake_note.webp)|
|4×5|白娘子|[PNG](../assets/portraits/china/bainiangzi_huaben.png)|[WebP](../assets/portraits/thumbs/china/bainiangzi_huaben.webp)|
|5×1|許宣|[PNG](../assets/portraits/china/xuxuan_huaben.png)|[WebP](../assets/portraits/thumbs/china/xuxuan_huaben.webp)|
|5×2|青青（青魚）|[PNG](../assets/portraits/china/qingyu_qingqing.png)|[WebP](../assets/portraits/thumbs/china/qingyu_qingqing.webp)|
|5×3|法海禪師|[PNG](../assets/portraits/china/fahai_huaben.png)|[WebP](../assets/portraits/thumbs/china/fahai_huaben.webp)|
|5×4|法海缽盂|[PNG](../assets/portraits/china/bowl_white_snake.png)|[WebP](../assets/portraits/thumbs/china/bowl_white_snake.webp)|
|5×5|雷峰塔（白蛇傳）|[PNG](../assets/portraits/china/leifeng_tower_story.png)|[WebP](../assets/portraits/thumbs/china/leifeng_tower_story.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 河宗伯天 (Hézōng Bótiān, 卷一迎穆王的河宗); 穆王八駿 (Eight steeds, 卷一列名的車乘); 造父 (Zàofù, 穆王御者); 瑤池之宴 (Yáochí feast, 穆王與西王母互歌); 白圭與玄璧 (White gui · dark bi, 穆王謁西王母所執之贄)
Row 2: 西王母白雲之謠 (Song of the Western Queen Mother, 瑤池離別與盼重逢); 弇山刻石 (Yǎn Shān, 穆王標記西王母之山); 七萃之士 (Seven retinues, 穆王西行的隨從群稱); 牽牛織女與七夕 (Qiūxī tradition, 星象、詩歌、節俗多層傳統); 牽牛／河鼓 (Qiānniú · Hégǔ, 隔河相望的星宿人物)
Row 3: 織女 (Zhīnǚ, 河漢女・七夕乞巧所祀); 河漢／天河 (Héhàn, 牛女相隔的天上水道); 《迢迢牽牛星》 (Faraway Cowherd Star, 《古詩十九首》相望詩); 七月七日相會 (Seventh-night meeting, 《荊楚歲時記》的節令記事); 七孔針乞巧 (Seven-eye needle, 七夕婦女穿針的習俗)
Row 4: 喜子結網 (Xǐzǐ, 瓜果上的乞巧徵兆); 浮槎訪天河 (Floating raft, 《荊楚歲時記》所錄異聞); 嚴君平 (Yán Jūnpíng, 浮槎異聞中的解說者); 白蛇傳：雷峰塔兩版本 (White Snake legend, 明代話本與清代小說分層); 白娘子 (Lady White, 《警世通言》白蛇化人)
Row 5: 許宣 (Xǔ Xuān, 明代話本的丈夫); 青青（青魚） (Qīngqīng · fish, 明代話本的白娘子女伴); 法海禪師 (Fǎhǎi, 明代話本的收妖僧); 法海缽盂 (Fǎhǎi’s alms bowl, 鎮白蛇與青魚的容器); 雷峰塔（白蛇傳） (Leifeng Pagoda, 明代話本的鎮壓終場)
```

</details>

## 第 94 組

原始圖組 `exec-d77991e5-7907-4c98-977f-dbad5278d1e5.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|小青（青蛇）|[PNG](../assets/portraits/china/qing_she_later.png)|[WebP](../assets/portraits/thumbs/china/qing_she_later.webp)|
|1×2|白蛇現形|[PNG](../assets/portraits/china/white_snake_shape.png)|[WebP](../assets/portraits/thumbs/china/white_snake_shape.webp)|
|1×3|許宣剃度|[PNG](../assets/portraits/china/xuxuan_monk.png)|[WebP](../assets/portraits/thumbs/china/xuxuan_monk.webp)|
|1×4|董永遇仙與孝感|[PNG](../assets/portraits/china/dongyong_note.png)|[WebP](../assets/portraits/thumbs/china/dongyong_note.webp)|
|1×5|董永|[PNG](../assets/portraits/china/dongyong_soushen.png)|[WebP](../assets/portraits/thumbs/china/dongyong_soushen.webp)|
|2×1|董永之父|[PNG](../assets/portraits/china/dongyong_father.png)|[WebP](../assets/portraits/thumbs/china/dongyong_father.webp)|
|2×2|董永的主人|[PNG](../assets/portraits/china/dongyong_master.png)|[WebP](../assets/portraits/thumbs/china/dongyong_master.webp)|
|2×3|董永妻／天之織女|[PNG](../assets/portraits/china/dongyong_heavenly_weaver.png)|[WebP](../assets/portraits/thumbs/china/dongyong_heavenly_weaver.webp)|
|2×4|賣身葬父|[PNG](../assets/portraits/china/dongyong_selfsale.png)|[WebP](../assets/portraits/thumbs/china/dongyong_selfsale.webp)|
|2×5|三年守喪與還主|[PNG](../assets/portraits/china/dongyong_mourning.png)|[WebP](../assets/portraits/thumbs/china/dongyong_mourning.webp)|
|3×1|十日織縑百匹|[PNG](../assets/portraits/china/dongyong_hundred_bolts.png)|[WebP](../assets/portraits/thumbs/china/dongyong_hundred_bolts.webp)|
|3×2|天帝遣織女助債|[PNG](../assets/portraits/china/dongyong_heavenly_order.png)|[WebP](../assets/portraits/thumbs/china/dongyong_heavenly_order.webp)|
|3×3|天女凌空辭別|[PNG](../assets/portraits/china/dongyong_farewell.png)|[WebP](../assets/portraits/thumbs/china/dongyong_farewell.webp)|
|3×4|謝端與白水素女|[PNG](../assets/portraits/china/snail_maiden_note.png)|[WebP](../assets/portraits/thumbs/china/snail_maiden_note.webp)|
|3×5|謝端|[PNG](../assets/portraits/china/xieduan_snail.png)|[WebP](../assets/portraits/thumbs/china/xieduan_snail.webp)|
|4×1|白水素女|[PNG](../assets/portraits/china/whitewater_maiden.png)|[WebP](../assets/portraits/thumbs/china/whitewater_maiden.webp)|
|4×2|三升大螺與螺殼|[PNG](../assets/portraits/china/great_snail_shell.png)|[WebP](../assets/portraits/thumbs/china/great_snail_shell.webp)|
|4×3|螺女暗中炊飯|[PNG](../assets/portraits/china/snail_hidden_meals.png)|[WebP](../assets/portraits/thumbs/china/snail_hidden_meals.webp)|
|4×4|窺見素女現身|[PNG](../assets/portraits/china/snail_revealed.png)|[WebP](../assets/portraits/thumbs/china/snail_revealed.webp)|
|4×5|留殼貯米|[PNG](../assets/portraits/china/snail_grain_gift.png)|[WebP](../assets/portraits/thumbs/china/snail_grain_gift.webp)|
|5×1|素女祠|[PNG](../assets/portraits/china/snail_shrine.png)|[WebP](../assets/portraits/thumbs/china/snail_shrine.webp)|
|5×2|謝端後來娶妻|[PNG](../assets/portraits/china/snail_later_wife.png)|[WebP](../assets/portraits/thumbs/china/snail_later_wife.webp)|
|5×3|杞梁妻與孟姜女|[PNG](../assets/portraits/china/mengjiang_note.png)|[WebP](../assets/portraits/thumbs/china/mengjiang_note.webp)|
|5×4|杞梁／杞殖|[PNG](../assets/portraits/china/qiliang_zuozhuan.png)|[WebP](../assets/portraits/thumbs/china/qiliang_zuozhuan.webp)|
|5×5|杞梁妻|[PNG](../assets/portraits/china/qiliang_wife.png)|[WebP](../assets/portraits/thumbs/china/qiliang_wife.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 小青（青蛇） (Xiǎoqīng · snake, 清代《雷峰塔奇傳》的異版); 白蛇現形 (White snake revealed, 話本現巨蟒・清代敘事另演化); 許宣剃度 (Xǔ Xuān takes vows, 《警世通言》的收束); 董永遇仙與孝感 (Dǒng Yǒng, 《搜神記》董永妻傳); 董永 (Dǒng Yǒng, 賣身葬父的孝子)
Row 2: 董永之父 (Dǒng Yǒng’s father, 賣身葬父的緣由); 董永的主人 (Dǒng Yǒng’s patron, 買奴而助喪者); 董永妻／天之織女 (Heavenly weaver, 天帝遣來償債的女子); 賣身葬父 (Self-sale for burial, 董永故事的起因); 三年守喪與還主 (Three-year mourning, 董永履約的轉折)
Row 3: 十日織縑百匹 (Hundred bolts in ten days, 《搜神記》的償債方式); 天帝遣織女助債 (Heavenly command, 天女自述的身分來源); 天女凌空辭別 (Heavenly farewell, 《搜神記》結尾); 謝端與白水素女 (Whitewater Maiden, 《搜神後記》卷五的螺女); 謝端 (Xiè Duān, 卷五的勤耕孤兒)
Row 4: 白水素女 (Báishuǐ Sùnǚ, 天漢中受命相助者); 三升大螺與螺殼 (Great river snail, 素女出入、留米的器物); 螺女暗中炊飯 (Unseen meals, 謝端察覺異事的起點); 窺見素女現身 (Maiden revealed, 神助任務被迫中斷); 留殼貯米 (Shell for grain, 素女離別時的贈遺)
Row 5: 素女祠 (Shrine to the maiden, 謝端設座、後人奉祀); 謝端後來娶妻 (Xiè Duān’s later marriage, 素女之外的人間婚姻); 杞梁妻與孟姜女 (Lady Qi Liang · Meng Jiangnü, 早期史傳至敦煌變文的層累); 杞梁／杞殖 (Qǐ Liáng, 《左傳》伐莒戰死的齊人); 杞梁妻 (Qǐ Liáng’s wife, 拒郊弔的早期主角)
```

</details>

## 第 95 組

原始圖組 `exec-80bbf85d-9d07-4084-a06a-6e398e4db9b2.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|杞梁妻辭郊弔|[PNG](../assets/portraits/china/mourning_at_home.png)|[WebP](../assets/portraits/thumbs/china/mourning_at_home.webp)|
|1×2|哭崩城牆|[PNG](../assets/portraits/china/weeping_city_wall.png)|[WebP](../assets/portraits/thumbs/china/weeping_city_wall.webp)|
|1×3|孟姜女（敦煌變文）|[PNG](../assets/portraits/china/mengjiang_dunhuang.png)|[WebP](../assets/portraits/thumbs/china/mengjiang_dunhuang.webp)|
|1×4|杞梁（變文）|[PNG](../assets/portraits/china/qiliang_dunhuang.png)|[WebP](../assets/portraits/thumbs/china/qiliang_dunhuang.webp)|
|1×5|千里送寒衣|[PNG](../assets/portraits/china/winter_clothes_mengjiang.png)|[WebP](../assets/portraits/thumbs/china/winter_clothes_mengjiang.webp)|
|2×1|滴血認夫骨|[PNG](../assets/portraits/china/blood_bone_mengjiang.png)|[WebP](../assets/portraits/thumbs/china/blood_bone_mengjiang.webp)|
|2×2|築城亡魂|[PNG](../assets/portraits/china/other_wall_dead.png)|[WebP](../assets/portraits/thumbs/china/other_wall_dead.webp)|
|2×3|梁山伯與祝英臺|[PNG](../assets/portraits/china/liangzhu_note.png)|[WebP](../assets/portraits/thumbs/china/liangzhu_note.webp)|
|2×4|祝英臺|[PNG](../assets/portraits/china/zhu_yingtai_story.png)|[WebP](../assets/portraits/thumbs/china/zhu_yingtai_story.webp)|
|2×5|梁山伯|[PNG](../assets/portraits/china/liang_shanbo_story.png)|[WebP](../assets/portraits/thumbs/china/liang_shanbo_story.webp)|
|3×1|馬氏婚約|[PNG](../assets/portraits/china/ma_family_liangzhu.png)|[WebP](../assets/portraits/thumbs/china/ma_family_liangzhu.webp)|
|3×2|祝九舍人|[PNG](../assets/portraits/china/zhu_ninth_scholar.png)|[WebP](../assets/portraits/thumbs/china/zhu_ninth_scholar.webp)|
|3×3|梁祝同館三年|[PNG](../assets/portraits/china/liangzhu_study.png)|[WebP](../assets/portraits/thumbs/china/liangzhu_study.webp)|
|3×4|梁山伯之墓|[PNG](../assets/portraits/china/liangzhu_grave.png)|[WebP](../assets/portraits/thumbs/china/liangzhu_grave.webp)|
|3×5|梁祝化蝶|[PNG](../assets/portraits/china/liangzhu_butterflies.png)|[WebP](../assets/portraits/thumbs/china/liangzhu_butterflies.webp)|
|4×1|《耳談》梁祝異文|[PNG](../assets/portraits/china/liangzhu_ertan.png)|[WebP](../assets/portraits/thumbs/china/liangzhu_ertan.webp)|
|4×2|榴枝驗節|[PNG](../assets/portraits/china/liangzhu_pomegranate.png)|[WebP](../assets/portraits/thumbs/china/liangzhu_pomegranate.webp)|
|4×3|盤瓠傳說|[PNG](../assets/portraits/china/panhu_note.png)|[WebP](../assets/portraits/thumbs/china/panhu_note.webp)|
|4×4|盤瓠|[PNG](../assets/portraits/china/panhu_dog.png)|[WebP](../assets/portraits/thumbs/china/panhu_dog.webp)|
|4×5|高辛氏（盤瓠篇）|[PNG](../assets/portraits/china/gaoxin_panhu.png)|[WebP](../assets/portraits/thumbs/china/gaoxin_panhu.webp)|
|5×1|高辛氏少女|[PNG](../assets/portraits/china/panhu_princess.png)|[WebP](../assets/portraits/thumbs/china/panhu_princess.webp)|
|5×2|戎吳將軍|[PNG](../assets/portraits/china/rongwu_general.png)|[WebP](../assets/portraits/thumbs/china/rongwu_general.webp)|
|5×3|盤瓠取首與守諾|[PNG](../assets/portraits/china/panhu_promise.png)|[WebP](../assets/portraits/thumbs/china/panhu_promise.webp)|
|5×4|南山石室|[PNG](../assets/portraits/china/panhu_southern_mountain.png)|[WebP](../assets/portraits/thumbs/china/panhu_southern_mountain.webp)|
|5×5|六男六女|[PNG](../assets/portraits/china/panhu_twelve_children.png)|[WebP](../assets/portraits/thumbs/china/panhu_twelve_children.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 杞梁妻辭郊弔 (Declined roadside condolence, 《左傳》的禮節場面); 哭崩城牆 (Wall collapse by lament, 《列女傳》的故事增層); 孟姜女（敦煌變文） (Mèng Jiāngnǚ, 秦長城傳說的敘事主角); 杞梁（變文） (Qǐ Liáng · Dunhuang, 敦煌變文中的築城亡夫); 千里送寒衣 (Winter clothes journey, 變文中的思念與遠行)
Row 2: 滴血認夫骨 (Blood test for bones, 變文的尋骨段落); 築城亡魂 (Wall laborers’ spirits, 敦煌變文的集體哀悼); 梁山伯與祝英臺 (Liáng–Zhù legend, 女扮男裝、殉情及化蝶異文); 祝英臺 (Zhù Yīngtái, 女扮男裝遊學的主角); 梁山伯 (Liáng Shānbó, 與祝英臺同窗者)
Row 3: 馬氏婚約 (Mǎ-family betrothal, 阻隔梁祝結合的婚事); 祝九舍人 (Zhù Jiǔ Shèrén, 祝英臺求學的男裝身分); 梁祝同館三年 (Three years of study, 《喻世明言》的相識段落); 梁山伯之墓 (Liáng’s grave, 送嫁路上的裂墓); 梁祝化蝶 (Butterflies of Liáng and Zhù, 《喻世明言》的後出意象)
Row 4: 《耳談》梁祝異文 (Ertan account, 鄞令、風濤與義婦); 榴枝驗節 (Pomegranate branch, 《喻世明言》祝英臺出行前的祈願); 盤瓠傳說 (Pánhù, 《搜神記》卷十四的神犬故事); 盤瓠 (Pánhù, 銜敵首的五色犬); 高辛氏（盤瓠篇） (Gāoxīn Shì, 懸賞並終守諾的帝王)
Row 5: 高辛氏少女 (Gāoxīn’s daughter, 堅持君王履約的帝女); 戎吳將軍 (Róngwú general, 懸賞征討的對手); 盤瓠取首與守諾 (Promise to Pánhù, 帝女援信義勸王); 南山石室 (Southern mountain cave, 盤瓠與帝女居處); 六男六女 (Twelve children, 盤瓠篇的子女群稱)
```

</details>

## 第 96 組

原始圖組 `exec-7ed28f0b-55ba-4b78-ac0f-bdade70c7ee0.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|五色衣與尾形|[PNG](../assets/portraits/china/panhu_five_colors.png)|[WebP](../assets/portraits/thumbs/china/panhu_five_colors.webp)|
|1×2|祭盤瓠|[PNG](../assets/portraits/china/panhu_ritual.png)|[WebP](../assets/portraits/thumbs/china/panhu_ritual.webp)|
|1×3|柳毅傳書|[PNG](../assets/portraits/china/liuyi_note.png)|[WebP](../assets/portraits/thumbs/china/liuyi_note.webp)|
|1×4|柳毅|[PNG](../assets/portraits/china/liuyi_scholar.png)|[WebP](../assets/portraits/thumbs/china/liuyi_scholar.webp)|
|1×5|洞庭龍女|[PNG](../assets/portraits/china/dongting_dragon_daughter.png)|[WebP](../assets/portraits/thumbs/china/dongting_dragon_daughter.webp)|
|2×1|洞庭君|[PNG](../assets/portraits/china/dongting_dragon_lord.png)|[WebP](../assets/portraits/thumbs/china/dongting_dragon_lord.webp)|
|2×2|錢塘君|[PNG](../assets/portraits/china/qian_tang_dragon.png)|[WebP](../assets/portraits/thumbs/china/qian_tang_dragon.webp)|
|2×3|涇川次子|[PNG](../assets/portraits/china/jingchuan_dragon_son.png)|[WebP](../assets/portraits/thumbs/china/jingchuan_dragon_son.webp)|
|2×4|雨工（牧羊）|[PNG](../assets/portraits/china/rain_workers_liuyi.png)|[WebP](../assets/portraits/thumbs/china/rain_workers_liuyi.webp)|
|2×5|洞庭社橘|[PNG](../assets/portraits/china/society_orange_liuyi.png)|[WebP](../assets/portraits/thumbs/china/society_orange_liuyi.webp)|
|3×1|龍女尺書|[PNG](../assets/portraits/china/dragon_letter_liuyi.png)|[WebP](../assets/portraits/thumbs/china/dragon_letter_liuyi.webp)|
|3×2|盧氏即龍女|[PNG](../assets/portraits/china/liuyi_lushi_marriage.png)|[WebP](../assets/portraits/thumbs/china/liuyi_lushi_marriage.webp)|
|3×3|葉限與金履|[PNG](../assets/portraits/china/yexian_note.png)|[WebP](../assets/portraits/thumbs/china/yexian_note.webp)|
|3×4|葉限|[PNG](../assets/portraits/china/yexian_girl.png)|[WebP](../assets/portraits/thumbs/china/yexian_girl.webp)|
|3×5|葉限後母|[PNG](../assets/portraits/china/yexian_stepmother.png)|[WebP](../assets/portraits/thumbs/china/yexian_stepmother.webp)|
|4×1|赬鬐金目魚|[PNG](../assets/portraits/china/yexian_fish.png)|[WebP](../assets/portraits/thumbs/china/yexian_fish.webp)|
|4×2|葉限魚骨|[PNG](../assets/portraits/china/yexian_fishbones.png)|[WebP](../assets/portraits/thumbs/china/yexian_fishbones.webp)|
|4×3|披髮天降者|[PNG](../assets/portraits/china/yexian_heavenly_visitor.png)|[WebP](../assets/portraits/thumbs/china/yexian_heavenly_visitor.webp)|
|4×4|葉限金履|[PNG](../assets/portraits/china/yexian_gold_shoe.png)|[WebP](../assets/portraits/thumbs/china/yexian_gold_shoe.webp)|
|4×5|洞節|[PNG](../assets/portraits/china/yexian_festival.png)|[WebP](../assets/portraits/thumbs/china/yexian_festival.webp)|
|5×1|陀汗國王|[PNG](../assets/portraits/china/tuohan_king.png)|[WebP](../assets/portraits/thumbs/china/tuohan_king.webp)|
|5×2|海潮淹魚骨藏寶|[PNG](../assets/portraits/china/yexian_flooded_treasure.png)|[WebP](../assets/portraits/thumbs/china/yexian_flooded_treasure.webp)|
|5×3|平頂山金角銀角|[PNG](../assets/portraits/china/pingding_note.png)|[WebP](../assets/portraits/thumbs/china/pingding_note.webp)|
|5×4|金角大王|[PNG](../assets/portraits/china/gold_horn_xiyou.png)|[WebP](../assets/portraits/thumbs/china/gold_horn_xiyou.webp)|
|5×5|銀角大王|[PNG](../assets/portraits/china/silver_horn_xiyou.png)|[WebP](../assets/portraits/thumbs/china/silver_horn_xiyou.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 五色衣與尾形 (Five-colored dress, 卷十四的服飾起源說); 祭盤瓠 (Pánhù rites, 故事末段的祭祀記述); 柳毅傳書 (Liǔ Yì, 唐傳奇：洞庭龍女與水府); 柳毅 (Liǔ Yì, 替洞庭龍女傳書的儒生); 洞庭龍女 (Dòngtíng dragon daughter, 受涇川家虐待的龍君之女)
Row 2: 洞庭君 (Lord of Dòngtíng, 龍女之父・水府之主); 錢塘君 (Lord of Qiántáng, 赤龍・洞庭君之弟); 涇川次子 (Jīngchuān’s second son, 龍女前夫・虐待者); 雨工（牧羊） (Rain workers, 龍女所牧的雷霆之類); 洞庭社橘 (Sacred orange tree, 三擊可入水府的入口)
Row 3: 龍女尺書 (Dragon daughter’s letter, 柳毅遠送洞庭的信物); 盧氏即龍女 (Lú identity revealed, 柳毅婚後才知妻的真身); 葉限與金履 (Yèxiàn, 《酉陽雜俎》的南方異聞); 葉限 (Yèxiàn, 受後母役使的少女); 葉限後母 (Yèxiàn’s stepmother, 殺金目魚的對手)
Row 4: 赬鬐金目魚 (Golden-eyed fish, 葉限祕密飼養的魚); 葉限魚骨 (Fish bones of Yèxiàn, 祈求衣食寶物的遺骨); 披髮天降者 (Heaven-descended helper, 告知魚骨所在); 葉限金履 (Golden slipper, 洞節遺失的辨認物); 洞節 (Dòng festival, 葉限出行與遺履的場合)
Row 5: 陀汗國王 (King of Tuóhàn, 尋金履者與後來貪求者); 海潮淹魚骨藏寶 (Tide swallows treasure, 《酉陽雜俎》的貪欲結局); 平頂山金角銀角 (Píngdǐng Mountain, 《西遊記》三十二至三十五回); 金角大王 (Golden Horn, 老君看金爐童子下凡); 銀角大王 (Silver Horn, 老君看銀爐童子下凡)
```

</details>

## 第 97 組

原始圖組 `exec-cf337f3f-eba5-4bf9-b591-a8aeef89deb9.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|蓮花洞|[PNG](../assets/portraits/china/lotus_cave_xiyou.png)|[WebP](../assets/portraits/thumbs/china/lotus_cave_xiyou.webp)|
|1×2|紫金紅葫蘆|[PNG](../assets/portraits/china/purple_gourd_xiyou.png)|[WebP](../assets/portraits/thumbs/china/purple_gourd_xiyou.webp)|
|1×3|羊脂玉淨瓶|[PNG](../assets/portraits/china/jade_pure_bottle_xiyou.png)|[WebP](../assets/portraits/thumbs/china/jade_pure_bottle_xiyou.webp)|
|1×4|七星寶劍|[PNG](../assets/portraits/china/seven_star_sword_xiyou.png)|[WebP](../assets/portraits/thumbs/china/seven_star_sword_xiyou.webp)|
|1×5|芭蕉扇（平頂山）|[PNG](../assets/portraits/china/banana_fan_pingding.png)|[WebP](../assets/portraits/thumbs/china/banana_fan_pingding.webp)|
|2×1|幌金繩|[PNG](../assets/portraits/china/golden_rope_xiyou.png)|[WebP](../assets/portraits/thumbs/china/golden_rope_xiyou.webp)|
|2×2|老君收回二童五寶|[PNG](../assets/portraits/china/laojun_reclaims_twins.png)|[WebP](../assets/portraits/thumbs/china/laojun_reclaims_twins.webp)|
|2×3|獅駝嶺三魔|[PNG](../assets/portraits/china/shituo_note.png)|[WebP](../assets/portraits/thumbs/china/shituo_note.webp)|
|2×4|青獅（獅駝嶺）|[PNG](../assets/portraits/china/green_lion_shituo.png)|[WebP](../assets/portraits/thumbs/china/green_lion_shituo.webp)|
|2×5|白象（獅駝嶺）|[PNG](../assets/portraits/china/white_elephant_shituo.png)|[WebP](../assets/portraits/thumbs/china/white_elephant_shituo.webp)|
|3×1|金翅大鵬鵰（獅駝）|[PNG](../assets/portraits/china/golden_roc_shituo.png)|[WebP](../assets/portraits/thumbs/china/golden_roc_shituo.webp)|
|3×2|陰陽二氣瓶|[PNG](../assets/portraits/china/yin_yang_bottle_shituo.png)|[WebP](../assets/portraits/thumbs/china/yin_yang_bottle_shituo.webp)|
|3×3|獅駝城|[PNG](../assets/portraits/china/shituo_city.png)|[WebP](../assets/portraits/thumbs/china/shituo_city.webp)|
|3×4|文殊（獅駝回）|[PNG](../assets/portraits/china/manjusri_shituo.png)|[WebP](../assets/portraits/thumbs/china/manjusri_shituo.webp)|
|3×5|普賢（獅駝回）|[PNG](../assets/portraits/china/samantabhadra_shituo.png)|[WebP](../assets/portraits/thumbs/china/samantabhadra_shituo.webp)|
|4×1|孔雀與大鵬同源說|[PNG](../assets/portraits/china/peacock_roc_genealogy.png)|[WebP](../assets/portraits/thumbs/china/peacock_roc_genealogy.webp)|
|4×2|三魔分別收伏|[PNG](../assets/portraits/china/shituo_subdued.png)|[WebP](../assets/portraits/thumbs/china/shituo_subdued.webp)|
|4×3|真假美猴王|[PNG](../assets/portraits/china/false_monkey_note.png)|[WebP](../assets/portraits/thumbs/china/false_monkey_note.webp)|
|4×4|六耳獼猴|[PNG](../assets/portraits/china/six_ear_macaque.png)|[WebP](../assets/portraits/thumbs/china/six_ear_macaque.webp)|
|4×5|假行者|[PNG](../assets/portraits/china/false_pilgrim_monkey.png)|[WebP](../assets/portraits/thumbs/china/false_pilgrim_monkey.webp)|
|5×1|諦聽|[PNG](../assets/portraits/china/diting_xiyou.png)|[WebP](../assets/portraits/thumbs/china/diting_xiyou.webp)|
|5×2|混世四猴|[PNG](../assets/portraits/china/four_mixed_monkeys.png)|[WebP](../assets/portraits/thumbs/china/four_mixed_monkeys.webp)|
|5×3|如來金缽（六耳）|[PNG](../assets/portraits/china/rulai_bowl_macaque.png)|[WebP](../assets/portraits/thumbs/china/rulai_bowl_macaque.webp)|
|5×4|兩悟空遍求辨真|[PNG](../assets/portraits/china/monkey_dispute.png)|[WebP](../assets/portraits/thumbs/china/monkey_dispute.webp)|
|5×5|悟空擊殺六耳|[PNG](../assets/portraits/china/six_ear_end.png)|[WebP](../assets/portraits/thumbs/china/six_ear_end.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 蓮花洞 (Lotus Cave, 平頂山二魔據點); 紫金紅葫蘆 (Purple-gold gourd, 喚名應聲可收人的器物); 羊脂玉淨瓶 (Jade cleansing bottle, 二魔持有的老君水器); 七星寶劍 (Seven-star sword, 老君煉魔用劍); 芭蕉扇（平頂山） (Banana-leaf fan, 老君搧火的器具)
Row 2: 幌金繩 (Golden rope, 老君束袍帶化為法器); 老君收回二童五寶 (Lǎojūn reclaims the pair, 平頂山關卡結尾); 獅駝嶺三魔 (Shītuó Ridge, 《西遊記》七十五至七十七回); 青獅（獅駝嶺） (Green lion, 文殊菩薩坐騎的小說版本); 白象（獅駝嶺） (White elephant, 普賢菩薩坐騎的小說版本)
Row 3: 金翅大鵬鵰（獅駝） (Golden-winged roc, 獅駝三魔之末); 陰陽二氣瓶 (Yin-yang bottle, 獅駝魔王困悟空之器); 獅駝城 (Shītuó City, 三魔造成災禍的小說舞台); 文殊（獅駝回） (Mañjuśrī in the novel, 如來召來收青獅); 普賢（獅駝回） (Samantabhadra in the novel, 如來召來收白象)
Row 4: 孔雀與大鵬同源說 (Peacock–roc lineage, 如來在小說中的系譜解說); 三魔分別收伏 (Three demons subdued, 文殊、普賢與如來同行); 真假美猴王 (Two Monkey Kings, 《西遊記》五十七至五十八回); 六耳獼猴 (Six-eared macaque, 假悟空的真形); 假行者 (False pilgrim, 奪取經行身分者)
Row 5: 諦聽 (Dìtīng, 地藏案下識別獸); 混世四猴 (Four extraordinary monkeys, 如來分類的小說名單); 如來金缽（六耳） (Buddha’s bowl, 罩住化蜂逃離的六耳); 兩悟空遍求辨真 (Dispute over the true pilgrim, 天庭、地府到靈山); 悟空擊殺六耳 (Macaque slain, 第五十八回的結局)
```

</details>

## 第 98 組

原始圖組 `exec-9542c761-526b-4f57-9822-23bb8c30adc5.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|西梁女國與子母河|[PNG](../assets/portraits/china/women_kingdom_note.png)|[WebP](../assets/portraits/thumbs/china/women_kingdom_note.webp)|
|1×2|西梁女國國王|[PNG](../assets/portraits/china/queen_women_kingdom.png)|[WebP](../assets/portraits/thumbs/china/queen_women_kingdom.webp)|
|1×3|子母河|[PNG](../assets/portraits/china/mother_child_river.png)|[WebP](../assets/portraits/thumbs/china/mother_child_river.webp)|
|1×4|落胎泉|[PNG](../assets/portraits/china/miscarriage_spring.png)|[WebP](../assets/portraits/thumbs/china/miscarriage_spring.webp)|
|1×5|如意真仙|[PNG](../assets/portraits/china/ruyi_immortal_xiyou.png)|[WebP](../assets/portraits/thumbs/china/ruyi_immortal_xiyou.webp)|
|2×1|照胎泉|[PNG](../assets/portraits/china/fetus_reflection_spring.png)|[WebP](../assets/portraits/thumbs/china/fetus_reflection_spring.webp)|
|2×2|蠍子精|[PNG](../assets/portraits/china/scorpion_spirit_xiyou.png)|[WebP](../assets/portraits/thumbs/china/scorpion_spirit_xiyou.webp)|
|2×3|昴日星官|[PNG](../assets/portraits/china/mao_sun_official.png)|[WebP](../assets/portraits/thumbs/china/mao_sun_official.webp)|
|2×4|女國通關文牒|[PNG](../assets/portraits/china/women_kingdom_pass.png)|[WebP](../assets/portraits/thumbs/china/women_kingdom_pass.webp)|
|2×5|八仙過海與龍宮爭端|[PNG](../assets/portraits/china/eight_sea_note.png)|[WebP](../assets/portraits/thumbs/china/eight_sea_note.webp)|
|3×1|鐵拐渡海之拐|[PNG](../assets/portraits/china/iron_crutch_sea.png)|[WebP](../assets/portraits/thumbs/china/iron_crutch_sea.webp)|
|3×2|鍾離渡海拂塵|[PNG](../assets/portraits/china/zhongli_brush_sea.png)|[WebP](../assets/portraits/thumbs/china/zhongli_brush_sea.webp)|
|3×3|張果紙驢|[PNG](../assets/portraits/china/zhangguo_paper_donkey.png)|[WebP](../assets/portraits/thumbs/china/zhangguo_paper_donkey.webp)|
|3×4|洞賓蕭管|[PNG](../assets/portraits/china/ludongbin_flute_sea.png)|[WebP](../assets/portraits/thumbs/china/ludongbin_flute_sea.webp)|
|3×5|韓湘子花籃|[PNG](../assets/portraits/china/hanxiang_basket_sea.png)|[WebP](../assets/portraits/thumbs/china/hanxiang_basket_sea.webp)|
|4×1|何仙姑竹罩|[PNG](../assets/portraits/china/hexiangu_bamboo_sea.png)|[WebP](../assets/portraits/thumbs/china/hexiangu_bamboo_sea.webp)|
|4×2|藍采和拍板|[PNG](../assets/portraits/china/lancaihe_clapper_sea.png)|[WebP](../assets/portraits/thumbs/china/lancaihe_clapper_sea.webp)|
|4×3|曹國舅玉版|[PNG](../assets/portraits/china/caoguojiu_jade_sea.png)|[WebP](../assets/portraits/thumbs/china/caoguojiu_jade_sea.webp)|
|4×4|摩揭太子|[PNG](../assets/portraits/china/mojie_prince_east.png)|[WebP](../assets/portraits/thumbs/china/mojie_prince_east.webp)|
|4×5|藍采和被囚|[PNG](../assets/portraits/china/lancaihe_captured.png)|[WebP](../assets/portraits/thumbs/china/lancaihe_captured.webp)|
|5×1|呂洞賓火葫蘆|[PNG](../assets/portraits/china/ludongbin_fire_gourd.png)|[WebP](../assets/portraits/thumbs/china/ludongbin_fire_gourd.webp)|
|5×2|龍王放還采和|[PNG](../assets/portraits/china/dragon_king_releases_caihe.png)|[WebP](../assets/portraits/thumbs/china/dragon_king_releases_caihe.webp)|
|5×3|觀音調停八仙龍王|[PNG](../assets/portraits/china/guanyin_settles_east_sea.png)|[WebP](../assets/portraits/thumbs/china/guanyin_settles_east_sea.webp)|
|5×4|趙公明與定海珠|[PNG](../assets/portraits/china/zhao_fengshen_note.png)|[WebP](../assets/portraits/thumbs/china/zhao_fengshen_note.webp)|
|5×5|趙公明（小說）|[PNG](../assets/portraits/china/zhao_gongming_novel.png)|[WebP](../assets/portraits/thumbs/china/zhao_gongming_novel.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 西梁女國與子母河 (Kingdom of Women, 《西遊記》五十三至五十五回); 西梁女國國王 (Queen of Western Liang, 欲招唐僧為夫的女王); 子母河 (Mother–Child River, 飲水即結胎的小說河流); 落胎泉 (Spring of release, 解除子母河胎氣); 如意真仙 (Rúyì Zhēnxiān, 把持落胎泉的道人)
Row 2: 照胎泉 (Reflection spring, 女國驗胎之水); 蠍子精 (Scorpion spirit, 女國後毒敵山琵琶洞之妖); 昴日星官 (Mǎorì Xīngguān, 降蠍子精的星官); 女國通關文牒 (Passage through the kingdom, 假婚議後取得放行); 八仙過海與龍宮爭端 (Eight Immortals cross the sea, 《東遊記》四十八至五十六回)
Row 3: 鐵拐渡海之拐 (Iron crutch at sea, 李鐵拐乘拐渡海); 鍾離渡海拂塵 (Zhōnglí’s whisk, 漢鍾離所投水面之物); 張果紙驢 (Zhāng Guǒ’s paper donkey, 小說渡海法器); 洞賓蕭管 (Lǚ Dòngbīn’s flute, 渡海時乘水之物); 韓湘子花籃 (Hán Xiāngzǐ’s basket, 渡海時所投水面之物)
Row 4: 何仙姑竹罩 (Hé Xiāngū’s bamboo cover, 本回渡海器具); 藍采和拍板 (Lán Cǎihé’s clapper, 渡海名單所記); 曹國舅玉版 (Cáo Guójiù’s jade tablet, 渡海名單所記); 摩揭太子 (Prince Mójié, 《東遊記》的奪板龍子); 藍采和被囚 (Lán Cǎihé captured, 八仙龍宮衝突的導火線)
Row 5: 呂洞賓火葫蘆 (Fiery gourd, 索采和時燒海之器); 龍王放還采和 (Dragon King releases Cǎihé, 奪物卻不應囚人); 觀音調停八仙龍王 (Guānyīn’s settlement, 《東遊記》第五十六回結局); 趙公明與定海珠 (Zhào Gōngmíng, 《封神演義》四十七至四十九回); 趙公明（小說） (Zhào Gōngmíng, 峨嵋山羅浮洞截教門人)
```

</details>

## 第 99 組

原始圖組 `exec-3c64b5a2-e366-49c9-ac48-6711ada9c1ef.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|二十四顆定海珠|[PNG](../assets/portraits/china/dinghai_pearls_zhao.png)|[WebP](../assets/portraits/thumbs/china/dinghai_pearls_zhao.webp)|
|1×2|落寶金錢|[PNG](../assets/portraits/china/falling_treasure_coin.png)|[WebP](../assets/portraits/thumbs/china/falling_treasure_coin.webp)|
|1×3|蕭升|[PNG](../assets/portraits/china/xiao_sheng_novel.png)|[WebP](../assets/portraits/thumbs/china/xiao_sheng_novel.webp)|
|1×4|曹寶|[PNG](../assets/portraits/china/cao_bao_novel.png)|[WebP](../assets/portraits/thumbs/china/cao_bao_novel.webp)|
|1×5|陸壓散人|[PNG](../assets/portraits/china/lu_ya_novel.png)|[WebP](../assets/portraits/thumbs/china/lu_ya_novel.webp)|
|2×1|釘頭七箭書|[PNG](../assets/portraits/china/seven_arrows_book.png)|[WebP](../assets/portraits/thumbs/china/seven_arrows_book.webp)|
|2×2|趙公明黑虎|[PNG](../assets/portraits/china/black_tiger_zhao.png)|[WebP](../assets/portraits/thumbs/china/black_tiger_zhao.webp)|
|2×3|公明之死傳三仙島|[PNG](../assets/portraits/china/zhao_sisters_message.png)|[WebP](../assets/portraits/thumbs/china/zhao_sisters_message.webp)|
|2×4|三霄與九曲黃河陣|[PNG](../assets/portraits/china/sanxiao_note.png)|[WebP](../assets/portraits/thumbs/china/sanxiao_note.webp)|
|2×5|雲霄娘娘|[PNG](../assets/portraits/china/yunxiao_novel.png)|[WebP](../assets/portraits/thumbs/china/yunxiao_novel.webp)|
|3×1|瓊霄娘娘|[PNG](../assets/portraits/china/qiongxiao_novel.png)|[WebP](../assets/portraits/thumbs/china/qiongxiao_novel.webp)|
|3×2|碧霄娘娘|[PNG](../assets/portraits/china/bixiao_novel.png)|[WebP](../assets/portraits/thumbs/china/bixiao_novel.webp)|
|3×3|三仙島|[PNG](../assets/portraits/china/sanxian_island.png)|[WebP](../assets/portraits/thumbs/china/sanxian_island.webp)|
|3×4|混元金斗|[PNG](../assets/portraits/china/hunyuan_gold_bucket.png)|[WebP](../assets/portraits/thumbs/china/hunyuan_gold_bucket.webp)|
|3×5|金蛟剪|[PNG](../assets/portraits/china/golden_dragon_scissors.png)|[WebP](../assets/portraits/thumbs/china/golden_dragon_scissors.webp)|
|4×1|九曲黃河陣|[PNG](../assets/portraits/china/nine_turns_yellow_river.png)|[WebP](../assets/portraits/thumbs/china/nine_turns_yellow_river.webp)|
|4×2|菡芝仙|[PNG](../assets/portraits/china/hanzhi_fairy_novel.png)|[WebP](../assets/portraits/thumbs/china/hanzhi_fairy_novel.webp)|
|4×3|彩雲仙子|[PNG](../assets/portraits/china/caiyun_fairy_novel.png)|[WebP](../assets/portraits/thumbs/china/caiyun_fairy_novel.webp)|
|4×4|戳目珠|[PNG](../assets/portraits/china/eye_piercing_pearl.png)|[WebP](../assets/portraits/thumbs/china/eye_piercing_pearl.webp)|
|4×5|十絕陣與十天君|[PNG](../assets/portraits/china/ten_formations_note.png)|[WebP](../assets/portraits/thumbs/china/ten_formations_note.webp)|
|5×1|秦完・天絕陣|[PNG](../assets/portraits/china/qinwan_tianjue.png)|[WebP](../assets/portraits/thumbs/china/qinwan_tianjue.webp)|
|5×2|趙江・地烈陣|[PNG](../assets/portraits/china/zhaojiang_dilie.png)|[WebP](../assets/portraits/thumbs/china/zhaojiang_dilie.webp)|
|5×3|董全・風吼陣|[PNG](../assets/portraits/china/dongquan_fenghou.png)|[WebP](../assets/portraits/thumbs/china/dongquan_fenghou.webp)|
|5×4|袁角・寒冰陣|[PNG](../assets/portraits/china/yuanjiao_hanbing.png)|[WebP](../assets/portraits/thumbs/china/yuanjiao_hanbing.webp)|
|5×5|金光聖母・金光陣|[PNG](../assets/portraits/china/jin_guang_mother.png)|[WebP](../assets/portraits/thumbs/china/jin_guang_mother.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 二十四顆定海珠 (Twenty-four sea-calming pearls, 趙公明施用的法寶); 落寶金錢 (Luòbǎo Jīnqián, 蕭升使縛龍索與定海珠落地); 蕭升 (Xiāo Shēng, 五夷山散人・落寶金錢主人); 曹寶 (Cáo Bǎo, 五夷山散人・將珠交燃燈); 陸壓散人 (Lù Yā, 西崑崙來助周營的道人)
Row 2: 釘頭七箭書 (Seven Arrows Book, 暗害趙公明的書術); 趙公明黑虎 (Black tiger mount, 趙公明的坐騎); 公明之死傳三仙島 (News reaches Three Immortals Island, 申公豹勸動三姊妹); 三霄與九曲黃河陣 (Sānxiāo, 《封神演義》四十九至五十一回); 雲霄娘娘 (Yúnxiāo, 三霄長姊・掌混元金斗)
Row 3: 瓊霄娘娘 (Qióngxiāo, 三霄之一・為兄復仇); 碧霄娘娘 (Bìxiāo, 三霄之一・黃河陣共主); 三仙島 (Three Immortals Island, 三霄修行的島居); 混元金斗 (Primordial golden bucket, 三霄黃河陣所用法器); 金蛟剪 (Golden dragon scissors, 三霄借與趙公明之寶)
Row 4: 九曲黃河陣 (Nine-Bend Yellow River Formation, 困住闡教仙人的陣法); 菡芝仙 (Hànzhī Xiān, 同行助三霄的女仙); 彩雲仙子 (Cǎiyún Xiānzǐ, 持戳目珠助陣的女仙); 戳目珠 (Eye-piercing pearl, 彩雲仙子所用暗器); 十絕陣與十天君 (Ten Deadly Formations, 《封神演義》四十三至四十九回)
Row 5: 秦完・天絕陣 (Qín Wán, 金鰲島十天君首陣); 趙江・地烈陣 (Zhào Jiāng, 十天君第二陣); 董全・風吼陣 (Dǒng Quán, 十天君第三陣); 袁角・寒冰陣 (Yuán Jiǎo, 十天君第四陣); 金光聖母・金光陣 (Jīnguāng Shèngmǔ, 十天君第五陣)
```

</details>

## 第 100 組

原始圖組 `exec-2420b8a9-d4f4-4d96-b9cd-5a15be3a3197.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|孫良・化血陣|[PNG](../assets/portraits/china/sunli_huaxue.png)|[WebP](../assets/portraits/thumbs/china/sunli_huaxue.webp)|
|1×2|白禮・烈焰陣|[PNG](../assets/portraits/china/bailei_lieyan.png)|[WebP](../assets/portraits/thumbs/china/bailei_lieyan.webp)|
|1×3|姚賓・落魂陣|[PNG](../assets/portraits/china/yaobin_luohun.png)|[WebP](../assets/portraits/thumbs/china/yaobin_luohun.webp)|
|1×4|王變・紅水陣|[PNG](../assets/portraits/china/wangbian_hongshui.png)|[WebP](../assets/portraits/thumbs/china/wangbian_hongshui.webp)|
|1×5|張紹・紅沙陣|[PNG](../assets/portraits/china/zhangshao_hongsha.png)|[WebP](../assets/portraits/thumbs/china/zhangshao_hongsha.webp)|
|2×1|通天教主與誅仙陣|[PNG](../assets/portraits/china/zhuxian_note.png)|[WebP](../assets/portraits/thumbs/china/zhuxian_note.webp)|
|2×2|通天教主|[PNG](../assets/portraits/china/tongtian_novel.png)|[WebP](../assets/portraits/thumbs/china/tongtian_novel.webp)|
|2×3|多寶道人|[PNG](../assets/portraits/china/duobao_novel.png)|[WebP](../assets/portraits/thumbs/china/duobao_novel.webp)|
|2×4|誅仙四劍|[PNG](../assets/portraits/china/zhuxian_four_swords.png)|[WebP](../assets/portraits/thumbs/china/zhuxian_four_swords.webp)|
|2×5|誅仙陣|[PNG](../assets/portraits/china/zhuxian_formation.png)|[WebP](../assets/portraits/thumbs/china/zhuxian_formation.webp)|
|3×1|接引道人|[PNG](../assets/portraits/china/jieyin_novel.png)|[WebP](../assets/portraits/thumbs/china/jieyin_novel.webp)|
|3×2|準提道人|[PNG](../assets/portraits/china/zhunti_novel.png)|[WebP](../assets/portraits/thumbs/china/zhunti_novel.webp)|
|3×3|七寶妙樹|[PNG](../assets/portraits/china/seven_treasure_tree_novel.png)|[WebP](../assets/portraits/thumbs/china/seven_treasure_tree_novel.webp)|
|3×4|四位教主分門破陣|[PNG](../assets/portraits/china/four_sages_break_array.png)|[WebP](../assets/portraits/thumbs/china/four_sages_break_array.webp)|
|3×5|廣成子等四人摘劍|[PNG](../assets/portraits/china/sword_removal_four.png)|[WebP](../assets/portraits/thumbs/china/sword_removal_four.webp)|
|4×1|燃燈定海珠截通天|[PNG](../assets/portraits/china/dinghai_vs_tongtian.png)|[WebP](../assets/portraits/thumbs/china/dinghai_vs_tongtian.webp)|
|4×2|花果山與大鬧天宮|[PNG](../assets/portraits/china/monkey_origin_note.png)|[WebP](../assets/portraits/thumbs/china/monkey_origin_note.webp)|
|4×3|仙石孕石猴|[PNG](../assets/portraits/china/stone_monkey_birth.png)|[WebP](../assets/portraits/thumbs/china/stone_monkey_birth.webp)|
|4×4|花果山|[PNG](../assets/portraits/china/huaguo_mountain.png)|[WebP](../assets/portraits/thumbs/china/huaguo_mountain.webp)|
|4×5|水簾洞|[PNG](../assets/portraits/china/water_curtain_cave.png)|[WebP](../assets/portraits/thumbs/china/water_curtain_cave.webp)|
|5×1|須菩提祖師|[PNG](../assets/portraits/china/subhuti_xiyou.png)|[WebP](../assets/portraits/thumbs/china/subhuti_xiyou.webp)|
|5×2|七十二般變化|[PNG](../assets/portraits/china/seventy_two_changes.png)|[WebP](../assets/portraits/thumbs/china/seventy_two_changes.webp)|
|5×3|觔斗雲|[PNG](../assets/portraits/china/somersault_cloud.png)|[WebP](../assets/portraits/thumbs/china/somersault_cloud.webp)|
|5×4|弼馬溫|[PNG](../assets/portraits/china/bimawen_office.png)|[WebP](../assets/portraits/thumbs/china/bimawen_office.webp)|
|5×5|蟠桃會與偷丹|[PNG](../assets/portraits/china/peach_banquet_disorder.png)|[WebP](../assets/portraits/thumbs/china/peach_banquet_disorder.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 孫良・化血陣 (Sūn Liáng, 十天君第六陣); 白禮・烈焰陣 (Bái Lǐ, 十天君第七陣); 姚賓・落魂陣 (Yáo Bīn, 十天君第八陣); 王變・紅水陣 (Wáng Biàn, 十天君第九陣); 張紹・紅沙陣 (Zhāng Shào, 十天君第十陣)
Row 2: 通天教主與誅仙陣 (Zhūxiān Formation, 《封神演義》七十七至七十八回); 通天教主 (Tōngtiān Jiàozhǔ, 碧遊宮截教師尊); 多寶道人 (Duōbǎo Dàorén, 通天門人・先守誅仙陣); 誅仙四劍 (Four swords of Zhūxiān, 誅・戮・陷・絕四門); 誅仙陣 (Zhūxiān Formation, 通天教主主持的四門殺陣)
Row 3: 接引道人 (Jiēyǐn Dàorén, 小說西方教主・破戮仙門); 準提道人 (Zhǔntí Dàorén, 小說西方道人・破絕仙門); 七寶妙樹 (Seven-Treasure Tree, 準提在絕仙門使用); 四位教主分門破陣 (Four masters break the array, 元始、老子、接引、準提); 廣成子等四人摘劍 (Four disciples remove swords, 破陣的最後步驟)
Row 4: 燃燈定海珠截通天 (Dìnghǎi pearls in the battle, 取自趙公明的珠再出場); 花果山與大鬧天宮 (Monkey King’s origins, 《西遊記》第一至七回); 仙石孕石猴 (Stone monkey is born, 花果山開篇); 花果山 (Huāguǒ Shān, 石猴故鄉); 水簾洞 (Water Curtain Cave, 眾猴推王的居所)
Row 5: 須菩提祖師 (Patriarch Subhūti, 授悟空姓名與術法的師父); 七十二般變化 (Seventy-two transformations, 菩提祖師傳悟空之術); 觔斗雲 (Somersault Cloud, 悟空一觔斗十萬八千里); 弼馬溫 (Bìmǎwēn, 悟空初受天庭官職); 蟠桃會與偷丹 (Peach feast and elixir, 悟空與天庭決裂)
```

</details>

## 第 101 組

原始圖組 `exec-e8dfb727-c739-41a8-bfe8-5136298782ec.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|五行山壓悟空|[PNG](../assets/portraits/china/five_elements_mountain.png)|[WebP](../assets/portraits/thumbs/china/five_elements_mountain.webp)|
|1×2|火焰山與三調芭蕉扇|[PNG](../assets/portraits/china/flaming_mountain_note.png)|[WebP](../assets/portraits/thumbs/china/flaming_mountain_note.webp)|
|1×3|火焰山|[PNG](../assets/portraits/china/flaming_mountain_place.png)|[WebP](../assets/portraits/thumbs/china/flaming_mountain_place.webp)|
|1×4|鐵扇公主真芭蕉扇|[PNG](../assets/portraits/china/true_banana_fan.png)|[WebP](../assets/portraits/thumbs/china/true_banana_fan.webp)|
|1×5|羅剎女拒借扇|[PNG](../assets/portraits/china/iron_fan_refusal.png)|[WebP](../assets/portraits/thumbs/china/iron_fan_refusal.webp)|
|2×1|定風丹|[PNG](../assets/portraits/china/wind_stabilizing_pill.png)|[WebP](../assets/portraits/thumbs/china/wind_stabilizing_pill.webp)|
|2×2|靈吉菩薩（借扇）|[PNG](../assets/portraits/china/lingji_fan.png)|[WebP](../assets/portraits/thumbs/china/lingji_fan.webp)|
|2×3|假芭蕉扇|[PNG](../assets/portraits/china/fake_banana_fan.png)|[WebP](../assets/portraits/thumbs/china/fake_banana_fan.webp)|
|2×4|玉面公主|[PNG](../assets/portraits/china/jade_faced_fox.png)|[WebP](../assets/portraits/thumbs/china/jade_faced_fox.webp)|
|2×5|悟空與牛王相互騙扇|[PNG](../assets/portraits/china/fan_deception_cycle.png)|[WebP](../assets/portraits/thumbs/china/fan_deception_cycle.webp)|
|3×1|真扇熄火與地方得救|[PNG](../assets/portraits/china/flames_extinguished.png)|[WebP](../assets/portraits/thumbs/china/flames_extinguished.webp)|
|3×2|哪吒出世與蓮花化身|[PNG](../assets/portraits/china/nezha_birth_note.png)|[WebP](../assets/portraits/thumbs/china/nezha_birth_note.webp)|
|3×3|殷夫人（哪吒母）|[PNG](../assets/portraits/china/yin_lady_nezha.png)|[WebP](../assets/portraits/thumbs/china/yin_lady_nezha.webp)|
|3×4|哪吒肉毬出世|[PNG](../assets/portraits/china/nezha_meatball_birth.png)|[WebP](../assets/portraits/thumbs/china/nezha_meatball_birth.webp)|
|3×5|敖丙|[PNG](../assets/portraits/china/ao_bing_fengshen.png)|[WebP](../assets/portraits/thumbs/china/ao_bing_fengshen.webp)|
|4×1|李艮|[PNG](../assets/portraits/china/li_gen_nightyaksha.png)|[WebP](../assets/portraits/thumbs/china/li_gen_nightyaksha.webp)|
|4×2|乾坤圈|[PNG](../assets/portraits/china/qian_kun_ring_nezha.png)|[WebP](../assets/portraits/thumbs/china/qian_kun_ring_nezha.webp)|
|4×3|混天綾|[PNG](../assets/portraits/china/hun_tian_sash_nezha.png)|[WebP](../assets/portraits/thumbs/china/hun_tian_sash_nezha.webp)|
|4×4|哪吒剔骨還親|[PNG](../assets/portraits/china/nezha_self_sacrifice.png)|[WebP](../assets/portraits/thumbs/china/nezha_self_sacrifice.webp)|
|4×5|翠屏山哪吒行宮|[PNG](../assets/portraits/china/cuiping_palace.png)|[WebP](../assets/portraits/thumbs/china/cuiping_palace.webp)|
|5×1|太乙蓮花化哪吒|[PNG](../assets/portraits/china/nezha_lotus_body.png)|[WebP](../assets/portraits/thumbs/china/nezha_lotus_body.webp)|
|5×2|白骨精三戲與悟空被逐|[PNG](../assets/portraits/china/white_bone_episode_note.png)|[WebP](../assets/portraits/thumbs/china/white_bone_episode_note.webp)|
|5×3|白虎嶺|[PNG](../assets/portraits/china/white_tiger_ridge.png)|[WebP](../assets/portraits/thumbs/china/white_tiger_ridge.webp)|
|5×4|白骨精幻少女|[PNG](../assets/portraits/china/white_bone_maiden.png)|[WebP](../assets/portraits/thumbs/china/white_bone_maiden.webp)|
|5×5|白骨精幻老婦|[PNG](../assets/portraits/china/white_bone_oldwoman.png)|[WebP](../assets/portraits/thumbs/china/white_bone_oldwoman.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 五行山壓悟空 (Five-Elements Mountain, 如來制止天宮亂事); 火焰山與三調芭蕉扇 (Flaming Mountain, 《西遊記》五十九至六十一回); 火焰山 (Huǒyàn Shān, 扇火不息的西行路障); 鐵扇公主真芭蕉扇 (True plantain fan, 能熄火焰山之火); 羅剎女拒借扇 (Princess Iron Fan refuses, 因紅孩兒歸觀音而怨悟空)
Row 2: 定風丹 (Wind-stabilizing pill, 靈吉贈悟空抵芭蕉扇); 靈吉菩薩（借扇） (Lingji in fan episode, 贈定風丹的幫助者); 假芭蕉扇 (False plantain fan, 扇火反更烈); 玉面公主 (Jade-Faced Princess, 牛魔王在摩雲洞另娶之女); 悟空與牛王相互騙扇 (Mutual deception over fan, 二調三調的轉折)
Row 3: 真扇熄火與地方得救 (Extinguishing the flames, 火焰山篇結局); 哪吒出世與蓮花化身 (Nézhā, 《封神演義》第十二至十四回); 殷夫人（哪吒母） (Lady Yīn, 懷胎與建行宮者); 哪吒肉毬出世 (Birth from a flesh ball, 靈珠子化身); 敖丙 (Áo Bǐng, 東海龍王三太子)
Row 4: 李艮 (Lǐ Gèn, 巡海夜叉); 乾坤圈 (Cosmic Ring, 哪吒出生時腕上法器); 混天綾 (Red Armillary Sash, 哪吒出生時所圍紅綾); 哪吒剔骨還親 (Self-sacrifice to save parents, 四海龍王控告後); 翠屏山哪吒行宮 (Cuìpíng Mountain shrine, 魂魄求母建的祠)
Row 5: 太乙蓮花化哪吒 (Lotus incarnation, 毀祠後重新成形); 白骨精三戲與悟空被逐 (White Bone Demon, 《西遊記》第二十七回); 白虎嶺 (White Tiger Ridge, 白骨精設伏之山); 白骨精幻少女 (First disguise: maiden, 提罐瓶近唐僧); 白骨精幻老婦 (Second disguise: old woman, 自稱前次女子母親)
```

</details>

## 第 102 組

原始圖組 `exec-1c07c233-9121-4446-ab0d-b9cc64b3181b.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|白骨精幻老翁|[PNG](../assets/portraits/china/white_bone_oldman.png)|[WebP](../assets/portraits/thumbs/china/white_bone_oldman.webp)|
|1×2|解屍法與遺留假象|[PNG](../assets/portraits/china/corpse_escape_whitebone.png)|[WebP](../assets/portraits/thumbs/china/corpse_escape_whitebone.webp)|
|1×3|八戒進讒|[PNG](../assets/portraits/china/bajie_instigation_whitebone.png)|[WebP](../assets/portraits/thumbs/china/bajie_instigation_whitebone.webp)|
|1×4|唐僧逐悟空|[PNG](../assets/portraits/china/tang_expels_monkey.png)|[WebP](../assets/portraits/thumbs/china/tang_expels_monkey.webp)|
|1×5|吳剛伐桂|[PNG](../assets/portraits/china/wugang_note.png)|[WebP](../assets/portraits/thumbs/china/wugang_note.webp)|
|2×1|吳剛|[PNG](../assets/portraits/china/wugang_lunar.png)|[WebP](../assets/portraits/thumbs/china/wugang_lunar.webp)|
|2×2|月中桂樹|[PNG](../assets/portraits/china/moon_osmanthus.png)|[WebP](../assets/portraits/thumbs/china/moon_osmanthus.webp)|
|2×3|樹創隨合|[PNG](../assets/portraits/china/self_healing_cassia.png)|[WebP](../assets/portraits/thumbs/china/self_healing_cassia.webp)|
|2×4|學仙有過受謫|[PNG](../assets/portraits/china/wugang_offense.png)|[WebP](../assets/portraits/thumbs/china/wugang_offense.webp)|
|2×5|月桂與蟾蜍舊說|[PNG](../assets/portraits/china/moon_cassia_context.png)|[WebP](../assets/portraits/thumbs/china/moon_cassia_context.webp)|
|3×1|鍾馗捉鬼與歲暮畫像|[PNG](../assets/portraits/china/zhongkui_note.png)|[WebP](../assets/portraits/thumbs/china/zhongkui_note.webp)|
|3×2|鍾馗（夢中大鬼）|[PNG](../assets/portraits/china/zhongkui_dream.png)|[WebP](../assets/portraits/thumbs/china/zhongkui_dream.webp)|
|3×3|偷香囊玉笛的小鬼|[PNG](../assets/portraits/china/xuhao_small_ghost.png)|[WebP](../assets/portraits/thumbs/china/xuhao_small_ghost.webp)|
|3×4|太真紫香囊與玉笛|[PNG](../assets/portraits/china/taizhen_bag.png)|[WebP](../assets/portraits/thumbs/china/taizhen_bag.webp)|
|3×5|吳道子畫鍾馗|[PNG](../assets/portraits/china/wudaozi_zhongkui.png)|[WebP](../assets/portraits/thumbs/china/wudaozi_zhongkui.webp)|
|4×1|歲暮頒鍾馗像|[PNG](../assets/portraits/china/year_end_zhongkui.png)|[WebP](../assets/portraits/thumbs/china/year_end_zhongkui.webp)|
|4×2|《唐逸史》進士異說|[PNG](../assets/portraits/china/tangyishi_zhongkui.png)|[WebP](../assets/portraits/thumbs/china/tangyishi_zhongkui.webp)|
|4×3|鍾馗／鍾葵舊人名|[PNG](../assets/portraits/china/zhongkui_name_earlier.png)|[WebP](../assets/portraits/thumbs/china/zhongkui_name_earlier.webp)|
|4×4|五莊觀與人參果|[PNG](../assets/portraits/china/ginseng_fruit_note.png)|[WebP](../assets/portraits/thumbs/china/ginseng_fruit_note.webp)|
|4×5|鎮元大仙|[PNG](../assets/portraits/china/zhenyuan_xiyou.png)|[WebP](../assets/portraits/thumbs/china/zhenyuan_xiyou.webp)|
|5×1|萬壽山五莊觀|[PNG](../assets/portraits/china/wuzhuang_temple.png)|[WebP](../assets/portraits/thumbs/china/wuzhuang_temple.webp)|
|5×2|人參果樹|[PNG](../assets/portraits/china/ginseng_fruit_tree.png)|[WebP](../assets/portraits/thumbs/china/ginseng_fruit_tree.webp)|
|5×3|清風童子|[PNG](../assets/portraits/china/qingfeng_xiyou.png)|[WebP](../assets/portraits/thumbs/china/qingfeng_xiyou.webp)|
|5×4|明月童子|[PNG](../assets/portraits/china/mingyue_xiyou.png)|[WebP](../assets/portraits/thumbs/china/mingyue_xiyou.webp)|
|5×5|金擊子|[PNG](../assets/portraits/china/golden_fruit_striker.png)|[WebP](../assets/portraits/thumbs/china/golden_fruit_striker.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 白骨精幻老翁 (Third disguise: old man, 自稱尋妻女的父親); 解屍法與遺留假象 (Corpse escape, 唐僧無法辨妖的關鍵); 八戒進讒 (Bājiè’s instigation, 促使唐僧誤判); 唐僧逐悟空 (Pilgrim dismissed, 屍魔篇的師徒決裂); 吳剛伐桂 (Wú Gāng, 《酉陽雜俎・天咫》的月中異聞)
Row 2: 吳剛 (Wú Gāng, 西河學仙有過的斫桂人); 月中桂樹 (Lunar cassia tree, 高五百丈的傳說樹); 樹創隨合 (Instantly-healing tree, 伐桂無法完成之因); 學仙有過受謫 (Punishment for a fault, 原文未敘明具體罪狀); 月桂與蟾蜍舊說 (Moon imagery, 《天咫》引述的背景)
Row 3: 鍾馗捉鬼與歲暮畫像 (Zhōng Kuí, 《補筆談》所引唐畫題記); 鍾馗（夢中大鬼） (Zhōng Kuí, 自誓除天下妖孽); 偷香囊玉笛的小鬼 (Little thieving demon, 玄宗夢中的被捉者); 太真紫香囊與玉笛 (Stolen pouch and flute, 小鬼所竊之物); 吳道子畫鍾馗 (Wú Dàozǐ paints Zhōng Kuí, 玄宗夢醒後令畫的傳說)
Row 4: 歲暮頒鍾馗像 (Year-end apotropaic image, 驅邪畫像的用途); 《唐逸史》進士異說 (Later examination tale, 僅後出引文可見); 鍾馗／鍾葵舊人名 (Older name attestations, 沈括對起源的提醒); 五莊觀與人參果 (Wǔzhuāng Guàn, 《西遊記》第二十四至二十六回); 鎮元大仙 (Zhènyuán Dàxiān, 五莊觀主人・地仙之祖)
Row 5: 萬壽山五莊觀 (Five Villages Abbey, 人參果樹所在道觀); 人參果樹 (Ginseng-fruit tree, 五莊觀靈根); 清風童子 (Qīngfēng, 鎮元留下守觀的童子); 明月童子 (Míngyuè, 與清風共同看守果樹); 金擊子 (Golden fruit striker, 採人參果的工具)
```

</details>

## 第 103 組

原始圖組 `exec-c5b88467-cbe6-4a6c-a18a-22c7cd222cab.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|悟空推倒人參果樹|[PNG](../assets/portraits/china/wukong_topples_tree.png)|[WebP](../assets/portraits/thumbs/china/wukong_topples_tree.webp)|
|1×2|觀音甘露活樹|[PNG](../assets/portraits/china/guanyin_revives_tree.png)|[WebP](../assets/portraits/thumbs/china/guanyin_revives_tree.webp)|
|1×3|紅孩兒與火雲洞|[PNG](../assets/portraits/china/redboy_note.png)|[WebP](../assets/portraits/thumbs/china/redboy_note.webp)|
|1×4|號山枯松澗火雲洞|[PNG](../assets/portraits/china/fire_cloud_cave.png)|[WebP](../assets/portraits/thumbs/china/fire_cloud_cave.webp)|
|1×5|假作受難孩童|[PNG](../assets/portraits/china/redboy_trick.png)|[WebP](../assets/portraits/thumbs/china/redboy_trick.webp)|
|2×1|五行車與三昧真火|[PNG](../assets/portraits/china/five_fire_carts.png)|[WebP](../assets/portraits/thumbs/china/five_fire_carts.webp)|
|2×2|四海龍王雨不滅火|[PNG](../assets/portraits/china/four_sea_rain_redboy.png)|[WebP](../assets/portraits/thumbs/china/four_sea_rain_redboy.webp)|
|2×3|悟空被煙火所傷|[PNG](../assets/portraits/china/wukong_smoke_redboy.png)|[WebP](../assets/portraits/thumbs/china/wukong_smoke_redboy.webp)|
|2×4|紅孩兒假扮觀音|[PNG](../assets/portraits/china/false_guanyin_redboy.png)|[WebP](../assets/portraits/thumbs/china/false_guanyin_redboy.webp)|
|2×5|淨瓶甘露制火|[PNG](../assets/portraits/china/guanyin_dew_redboy.png)|[WebP](../assets/portraits/thumbs/china/guanyin_dew_redboy.webp)|
|3×1|三十六天罡刀蓮臺|[PNG](../assets/portraits/china/blade_lotus_redboy.png)|[WebP](../assets/portraits/thumbs/china/blade_lotus_redboy.webp)|
|3×2|紅孩兒受戒為善財童子|[PNG](../assets/portraits/china/shancai_redboy.png)|[WebP](../assets/portraits/thumbs/china/shancai_redboy.webp)|
|3×3|車遲國三國師鬥法|[PNG](../assets/portraits/china/chechi_note.png)|[WebP](../assets/portraits/thumbs/china/chechi_note.webp)|
|3×4|車遲國王|[PNG](../assets/portraits/china/chechi_king.png)|[WebP](../assets/portraits/thumbs/china/chechi_king.webp)|
|3×5|虎力大仙|[PNG](../assets/portraits/china/tiger_power_chechi.png)|[WebP](../assets/portraits/thumbs/china/tiger_power_chechi.webp)|
|4×1|鹿力大仙|[PNG](../assets/portraits/china/deer_power_chechi.png)|[WebP](../assets/portraits/thumbs/china/deer_power_chechi.webp)|
|4×2|羊力大仙|[PNG](../assets/portraits/china/goat_power_chechi.png)|[WebP](../assets/portraits/thumbs/china/goat_power_chechi.webp)|
|4×3|拉車服役的僧人|[PNG](../assets/portraits/china/enslaved_monks_chechi.png)|[WebP](../assets/portraits/thumbs/china/enslaved_monks_chechi.webp)|
|4×4|車遲國祈雨之爭|[PNG](../assets/portraits/china/rain_contest_chechi.png)|[WebP](../assets/portraits/thumbs/china/rain_contest_chechi.webp)|
|4×5|隔板猜物|[PNG](../assets/portraits/china/hidden_guess_chechi.png)|[WebP](../assets/portraits/thumbs/china/hidden_guess_chechi.webp)|
|5×1|砍頭・剖腹・油鍋|[PNG](../assets/portraits/china/three_death_trials_chechi.png)|[WebP](../assets/portraits/thumbs/china/three_death_trials_chechi.webp)|
|5×2|油鍋下的冷龍|[PNG](../assets/portraits/china/cold_dragon_chechi.png)|[WebP](../assets/portraits/thumbs/china/cold_dragon_chechi.webp)|
|5×3|比干剖心與狐妖報復|[PNG](../assets/portraits/china/bigan_novel_note.png)|[WebP](../assets/portraits/thumbs/china/bigan_novel_note.webp)|
|5×4|比干（《封神演義》）|[PNG](../assets/portraits/china/bigan_novel.png)|[WebP](../assets/portraits/thumbs/china/bigan_novel.webp)|
|5×5|胡喜媚|[PNG](../assets/portraits/china/hu_ximei_bigan.png)|[WebP](../assets/portraits/thumbs/china/hu_ximei_bigan.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 悟空推倒人參果樹 (Monkey topples the tree, 與童子爭執後的報復); 觀音甘露活樹 (Guānyīn restores the tree, 悟空求方的收束); 紅孩兒與火雲洞 (Red Boy episode, 《西遊記》第四十至四十二回); 號山枯松澗火雲洞 (Huǒyún Dòng, 紅孩兒盤踞的洞府); 假作受難孩童 (Red Boy’s ruse, 引唐僧離開戒備的陷阱)
Row 2: 五行車與三昧真火 (Five carts and samādhi fire, 紅孩兒所施火陣); 四海龍王雨不滅火 (Rain fails against the fire, 悟空求水制火失敗); 悟空被煙火所傷 (Smoke harms Wukong, 三昧火之後的危機); 紅孩兒假扮觀音 (False Guanyin, 誘擒豬八戒); 淨瓶甘露制火 (Guanyin’s vase water, 與龍王雨不同的法水)
Row 3: 三十六天罡刀蓮臺 (Thirty-six heavenly blades, 觀音誘紅孩兒就坐之陣); 紅孩兒受戒為善財童子 (Red Boy becomes Shancai, 小說中的降伏結局); 車遲國三國師鬥法 (Chechi Kingdom contest, 《西遊記》第四十四至四十六回); 車遲國王 (King of Chechi, 偏信三國師的君主); 虎力大仙 (Hǔlì Dàxiān, 車遲國第一國師・虎精)
Row 4: 鹿力大仙 (Lùlì Dàxiān, 車遲國第二國師・鹿精); 羊力大仙 (Yánglì Dàxiān, 車遲國第三國師・羊精); 拉車服役的僧人 (Monks forced into labor, 車遲國迫害的受難者); 車遲國祈雨之爭 (Rainmaking contest, 虎力施法與悟空截住天將); 隔板猜物 (Divining hidden objects, 悟空變蟭蟟蟲暗改物件)
Row 5: 砍頭・剖腹・油鍋 (Three life-and-death contests, 三國師最後的賭法); 油鍋下的冷龍 (Cold dragon in the oil, 羊力暫時避熱的法術); 比干剖心與狐妖報復 (Bigan’s heart, 《封神演義》第二十五至二十七回); 比干（《封神演義》） (Bǐ Gān, 小說中的商王皇叔與亞相); 胡喜媚 (Hú Xǐmèi, 九頭雉雞精・妲己義妹)
```

</details>

## 第 104 組

原始圖組 `exec-56fa06fa-6d7d-4f81-9492-55c306c74047.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|狐皮袍與鹿臺|[PNG](../assets/portraits/china/fox_robe_bigan.png)|[WebP](../assets/portraits/thumbs/china/fox_robe_bigan.webp)|
|1×2|七竅玲瓏心|[PNG](../assets/portraits/china/seven_orifice_heart.png)|[WebP](../assets/portraits/thumbs/china/seven_orifice_heart.webp)|
|1×3|妲己假病索心|[PNG](../assets/portraits/china/feigned_illness_bigan.png)|[WebP](../assets/portraits/thumbs/china/feigned_illness_bigan.webp)|
|1×4|比干自剖摘心|[PNG](../assets/portraits/china/bigan_removes_heart.png)|[WebP](../assets/portraits/thumbs/china/bigan_removes_heart.webp)|
|1×5|無心菜與路旁婦人|[PNG](../assets/portraits/china/heartless_vegetables.png)|[WebP](../assets/portraits/thumbs/china/heartless_vegetables.webp)|
|2×1|商史與封神小說之別|[PNG](../assets/portraits/china/bigan_sources_note.png)|[WebP](../assets/portraits/thumbs/china/bigan_sources_note.webp)|
|2×2|寶蓮燈與沉香救母|[PNG](../assets/portraits/china/baolian_note.png)|[WebP](../assets/portraits/thumbs/china/baolian_note.webp)|
|2×3|華山三聖母／楊三娘|[PNG](../assets/portraits/china/huashan_sanshengmu.png)|[WebP](../assets/portraits/thumbs/china/huashan_sanshengmu.webp)|
|2×4|劉彥昌|[PNG](../assets/portraits/china/liu_yanchang_baolian.png)|[WebP](../assets/portraits/thumbs/china/liu_yanchang_baolian.webp)|
|2×5|劉沉香|[PNG](../assets/portraits/china/chenxiang_baolian.png)|[WebP](../assets/portraits/thumbs/china/chenxiang_baolian.webp)|
|3×1|寶蓮燈|[PNG](../assets/portraits/china/lotus_lamp_baolian.png)|[WebP](../assets/portraits/thumbs/china/lotus_lamp_baolian.webp)|
|3×2|華山蓮花峰|[PNG](../assets/portraits/china/lotus_peak_huashan.png)|[WebP](../assets/portraits/thumbs/china/lotus_peak_huashan.webp)|
|3×3|霹靂大仙|[PNG](../assets/portraits/china/pilidaxian_baolian.png)|[WebP](../assets/portraits/thumbs/china/pilidaxian_baolian.webp)|
|3×4|金龍神斧|[PNG](../assets/portraits/china/golden_axe_baolian.png)|[WebP](../assets/portraits/thumbs/china/golden_axe_baolian.webp)|
|3×5|沉香劈山救母|[PNG](../assets/portraits/china/chenxiang_rescue.png)|[WebP](../assets/portraits/thumbs/china/chenxiang_rescue.webp)|
|4×1|《寶蓮燈》版本提醒|[PNG](../assets/portraits/china/baolian_versions.png)|[WebP](../assets/portraits/thumbs/china/baolian_versions.webp)|
|4×2|《聊齋志異》聶小倩|[PNG](../assets/portraits/china/xiaoqian_note.png)|[WebP](../assets/portraits/thumbs/china/xiaoqian_note.webp)|
|4×3|聶小倩|[PNG](../assets/portraits/china/nie_xiaoqian.png)|[WebP](../assets/portraits/thumbs/china/nie_xiaoqian.webp)|
|4×4|甯采臣|[PNG](../assets/portraits/china/ning_caichen.png)|[WebP](../assets/portraits/thumbs/china/ning_caichen.webp)|
|4×5|燕赤霞|[PNG](../assets/portraits/china/yan_chixia.png)|[WebP](../assets/portraits/thumbs/china/yan_chixia.webp)|
|5×1|金華北郭蘭若|[PNG](../assets/portraits/china/lanruo_jinhua.png)|[WebP](../assets/portraits/thumbs/china/lanruo_jinhua.webp)|
|5×2|脅迫小倩的妖物|[PNG](../assets/portraits/china/xiaoqian_coercing_spirit.png)|[WebP](../assets/portraits/thumbs/china/xiaoqian_coercing_spirit.webp)|
|5×3|羅剎鬼骨假金與刺足|[PNG](../assets/portraits/china/xiaoqian_false_gold.png)|[WebP](../assets/portraits/thumbs/china/xiaoqian_false_gold.webp)|
|5×4|遷葬小倩遺骨|[PNG](../assets/portraits/china/xiaoqian_reburial.png)|[WebP](../assets/portraits/thumbs/china/xiaoqian_reburial.webp)|
|5×5|燕赤霞的劍囊|[PNG](../assets/portraits/china/xiaoqian_sword_bag.png)|[WebP](../assets/portraits/thumbs/china/xiaoqian_sword_bag.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: Daji viewing an elegant white fur cloak on a stand in a palace; 七竅玲瓏心: faceted heart-shaped jade pendant with seven brilliant stars; Daji reclining on a silk divan beside her maid in the royal palace; 比干: dignified elderly minister in court cap holding a tablet, melancholy sunset over the palace, hands at rest; woman selling leafy greens at a roadside stall
Row 2: 商史與封神小說之別 (History and novel, 比干故事的文本層次); 寶蓮燈與沉香救母 (Lotus Lantern, 華山三聖母傳說・戲曲版本); 華山三聖母／楊三娘 (Huàshān Sānshèngmǔ, 《寶蓮燈》沉香之母); 劉彥昌 (Liú Yànchāng, 三聖母的人間配偶・沉香之父); 劉沉香 (Liú Chénxiāng, 劈華山救母的少年)
Row 3: 寶蓮燈 (Lotus Lantern, 戲曲與舞劇中的護持法器); 華山蓮花峰 (Lotus Peak, Hua Shan, 三聖母受壓與沉香救母之處); 霹靂大仙 (Pīlì Dàxiān, 部分《寶蓮燈》戲曲的授藝者); 金龍神斧 (Golden Dragon axe, 京劇版沉香劈山之器); 沉香劈山救母 (Chénxiāng rescues his mother, 華山傳說的核心行動)
Row 4: 《寶蓮燈》版本提醒 (Version note, 民間傳說、京劇與舞劇分層); 《聊齋志異》聶小倩 (Nie Xiaoqian, 清代小說卷二・鬼魂與劍客); 聶小倩 (Niè Xiǎoqiàn, 受妖物脅迫的年輕女鬼); 甯采臣 (Níng Cǎichén, 拒色拒金並助小倩脫困的書生); 燕赤霞 (Yàn Chìxiá, 借劍囊防妖的劍客)
Row 5: 金華北郭蘭若 (Jīnhuá Lánruò, 甯采臣寄宿的荒寺); ghostly silhouette in fog among ancient pine branches; lustrous golden ingot on a silk pillow in a moonlit room; Ning Caichen placing white flowers at a quiet hillside memorial; 燕赤霞的劍囊 (Yan’s sword bag, 抵禦夜叉的器物)
```

</details>

## 第 105 組

原始圖組 `exec-e6215096-064d-4657-a2a1-b2e505ab4899.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|甯與小倩成婚|[PNG](../assets/portraits/china/xiaoqian_marriage.png)|[WebP](../assets/portraits/thumbs/china/xiaoqian_marriage.webp)|
|1×2|《聊齋志異》畫皮|[PNG](../assets/portraits/china/painted_skin_note.png)|[WebP](../assets/portraits/thumbs/china/painted_skin_note.webp)|
|1×3|王生|[PNG](../assets/portraits/china/wangsheng_painted.png)|[WebP](../assets/portraits/thumbs/china/wangsheng_painted.webp)|
|1×4|陳氏|[PNG](../assets/portraits/china/chenwife_painted.png)|[WebP](../assets/portraits/thumbs/china/chenwife_painted.webp)|
|1×5|披人皮的綠面鬼|[PNG](../assets/portraits/china/painted_skin_ghost.png)|[WebP](../assets/portraits/thumbs/china/painted_skin_ghost.webp)|
|2×1|彩繪人皮|[PNG](../assets/portraits/china/painted_human_skin.png)|[WebP](../assets/portraits/thumbs/china/painted_human_skin.webp)|
|2×2|識妖道士|[PNG](../assets/portraits/china/taoist_painted.png)|[WebP](../assets/portraits/thumbs/china/taoist_painted.webp)|
|2×3|道士蠅拂|[PNG](../assets/portraits/china/fly_whisk_painted.png)|[WebP](../assets/portraits/thumbs/china/fly_whisk_painted.webp)|
|2×4|瘋乞丐|[PNG](../assets/portraits/china/mad_beggar_painted.png)|[WebP](../assets/portraits/thumbs/china/mad_beggar_painted.webp)|
|2×5|唾化新心使王生復活|[PNG](../assets/portraits/china/restored_heart_painted.png)|[WebP](../assets/portraits/thumbs/china/restored_heart_painted.webp)|
|3×1|瑪雅／基切神話|[PNG](../assets/portraits/maya/maya_note.png)|[WebP](../assets/portraits/thumbs/maya/maya_note.webp)|
|3×2|創世者的議事|[PNG](../assets/portraits/maya/my_creators.png)|[WebP](../assets/portraits/thumbs/maya/my_creators.webp)|
|3×3|天之心／胡拉坎|[PNG](../assets/portraits/maya/my_heart_sky.png)|[WebP](../assets/portraits/thumbs/maya/my_heart_sky.webp)|
|3×4|古庫馬茲／羽蛇神|[PNG](../assets/portraits/maya/my_plumed_serpent.png)|[WebP](../assets/portraits/thumbs/maya/my_plumed_serpent.webp)|
|3×5|特佩烏／主宰者|[PNG](../assets/portraits/maya/my_tepeu.png)|[WebP](../assets/portraits/thumbs/maya/my_tepeu.webp)|
|4×1|小雷霆|[PNG](../assets/portraits/maya/my_young_thunder.png)|[WebP](../assets/portraits/thumbs/maya/my_young_thunder.webp)|
|4×2|突發雷霆|[PNG](../assets/portraits/maya/my_sudden_thunder.png)|[WebP](../assets/portraits/thumbs/maya/my_sudden_thunder.webp)|
|4×3|地之心|[PNG](../assets/portraits/maya/my_heart_earth.png)|[WebP](../assets/portraits/thumbs/maya/my_heart_earth.webp)|
|4×4|言語使大地顯現|[PNG](../assets/portraits/maya/my_earth_word.png)|[WebP](../assets/portraits/thumbs/maya/my_earth_word.webp)|
|4×5|受造生命與失敗的人形|[PNG](../assets/portraits/maya/my_first_tries.png)|[WebP](../assets/portraits/thumbs/maya/my_first_tries.webp)|
|5×1|山林動物|[PNG](../assets/portraits/maya/my_animals.png)|[WebP](../assets/portraits/thumbs/maya/my_animals.webp)|
|5×2|動物未能說出神名|[PNG](../assets/portraits/maya/my_animal_speech.png)|[WebP](../assets/portraits/thumbs/maya/my_animal_speech.webp)|
|5×3|泥土造人|[PNG](../assets/portraits/maya/my_mud_people.png)|[WebP](../assets/portraits/thumbs/maya/my_mud_people.webp)|
|5×4|木偶人|[PNG](../assets/portraits/maya/my_wood_people.png)|[WebP](../assets/portraits/thumbs/maya/my_wood_people.webp)|
|5×5|洪水毀滅木偶|[PNG](../assets/portraits/maya/my_wood_flood.png)|[WebP](../assets/portraits/thumbs/maya/my_wood_flood.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. china: ancient Chinese mythology, traditional Hanfu, embroidered jade and gold, colorful xianxia painting, Chinese faces, no lettering. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 甯與小倩成婚 (Later marriage, 原文在甯妻病故之後); 《聊齋志異》畫皮 (The Painted Skin, 清代小說卷一・鬼魅披人皮); 王生 (Wáng Shēng, 《畫皮》收留妖女的太原男子); 陳氏 (Chén Shì, 王生之妻・奔走求救者); 披人皮的綠面鬼 (Green-faced painted-skin ghost, 《畫皮》中的妖物)
Row 2: 彩繪人皮 (Painted human skin, 妖鬼偽裝成人的道具); 識妖道士 (Unnamed Daoist, 警告王生並收服鬼魅); 道士蠅拂 (Daoist fly whisk, 未能護住王生的護門器物); 瘋乞丐 (Unnamed mad beggar, 陳氏求得復生之術的人物); 唾化新心使王生復活 (Restored heart, 《畫皮》的結局轉折)
Row 3: 瑪雅／基切神話 (Popol Wuj, 基切《議事之書》導覽); 創世者的議事 (Creation council, 水與天空之間的起始); 天之心／胡拉坎 (Heart of Sky / Huracan, 創世議事中的天之心); 古庫馬茲／羽蛇神 (Q’ukumatz / Gukumatz, 基切創世議事、人類的創造者之一); 特佩烏／主宰者 (Tepew / Sovereign, 與羽蛇並列的創世議事者)
Row 4: 小雷霆 (Youngest Thunderbolt, 天之心的雷電名號之一); 突發雷霆 (Sudden Thunderbolt, 天之心的雷電名號之一); 地之心 (Heart of Earth, 與天之心並稱的世界根源); 言語使大地顯現 (Earth called into being, 山與平原從水中浮出); 受造生命與失敗的人形 (First creations, 動物、泥土與木偶的嘗試)
Row 5: 山林動物 (Forest animals, 鹿、鳥、豹與蛇等); 動物未能說出神名 (Animals cannot speak, 第一次創造的限制); 泥土造人 (People of mud, 鬆軟而不能持久的人形); 木偶人 (People of wood, 會繁衍卻無心記念創造者); 洪水毀滅木偶 (Flood against wooden people, 失敗創造的終結)
```

</details>

## 第 106 組

原始圖組 `exec-84aa10e5-9765-4e7b-86fa-655ca5b08a0d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|器具與家畜反擊|[PNG](../assets/portraits/maya/my_wood_revolt.png)|[WebP](../assets/portraits/thumbs/maya/my_wood_revolt.webp)|
|1×2|猴子與木偶遺痕|[PNG](../assets/portraits/maya/my_monkey_remnant.png)|[WebP](../assets/portraits/thumbs/maya/my_monkey_remnant.webp)|
|1×3|七鸚鵡僭稱日月|[PNG](../assets/portraits/maya/my_false_sun.png)|[WebP](../assets/portraits/thumbs/maya/my_false_sun.webp)|
|1×4|七鸚鵡|[PNG](../assets/portraits/maya/my_seven_macaw.png)|[WebP](../assets/portraits/thumbs/maya/my_seven_macaw.webp)|
|1×5|奇瑪爾瑪特|[PNG](../assets/portraits/maya/my_chimalmat.png)|[WebP](../assets/portraits/thumbs/maya/my_chimalmat.webp)|
|2×1|西帕克納|[PNG](../assets/portraits/maya/my_zipacna.png)|[WebP](../assets/portraits/thumbs/maya/my_zipacna.webp)|
|2×2|卡布拉坎|[PNG](../assets/portraits/maya/my_cabrakan.png)|[WebP](../assets/portraits/thumbs/maya/my_cabrakan.webp)|
|2×3|四百少年|[PNG](../assets/portraits/maya/my_four_hundred.png)|[WebP](../assets/portraits/thumbs/maya/my_four_hundred.webp)|
|2×4|七鸚鵡的寶石牙齒|[PNG](../assets/portraits/maya/my_macaw_teeth.png)|[WebP](../assets/portraits/thumbs/maya/my_macaw_teeth.webp)|
|2×5|扮醫者的白髮長者|[PNG](../assets/portraits/maya/my_white_elders.png)|[WebP](../assets/portraits/thumbs/maya/my_white_elders.webp)|
|3×1|山隙假螃蟹|[PNG](../assets/portraits/maya/my_crab_trap.png)|[WebP](../assets/portraits/thumbs/maya/my_crab_trap.webp)|
|3×2|卡布拉坎的鳥肉|[PNG](../assets/portraits/maya/my_cabrakan_food.png)|[WebP](../assets/portraits/thumbs/maya/my_cabrakan_food.webp)|
|3×3|球賽、葫蘆樹與雙子家系|[PNG](../assets/portraits/maya/my_ancestors.png)|[WebP](../assets/portraits/thumbs/maya/my_ancestors.webp)|
|3×4|西皮亞科克|[PNG](../assets/portraits/maya/my_xpiyacoc.png)|[WebP](../assets/portraits/thumbs/maya/my_xpiyacoc.webp)|
|3×5|斯穆卡內|[PNG](../assets/portraits/maya/my_xmucane.png)|[WebP](../assets/portraits/thumbs/maya/my_xmucane.webp)|
|4×1|一胡納普|[PNG](../assets/portraits/maya/my_one_hunahpu.png)|[WebP](../assets/portraits/thumbs/maya/my_one_hunahpu.webp)|
|4×2|七胡納普|[PNG](../assets/portraits/maya/my_seven_hunahpu.png)|[WebP](../assets/portraits/thumbs/maya/my_seven_hunahpu.webp)|
|4×3|夏巴基亞洛|[PNG](../assets/portraits/maya/my_xbaquiyalo.png)|[WebP](../assets/portraits/thumbs/maya/my_xbaquiyalo.webp)|
|4×4|血女|[PNG](../assets/portraits/maya/my_xkik.png)|[WebP](../assets/portraits/thumbs/maya/my_xkik.webp)|
|4×5|葫蘆樹上的頭骨|[PNG](../assets/portraits/maya/my_calabash_head.png)|[WebP](../assets/portraits/thumbs/maya/my_calabash_head.webp)|
|5×1|一巴茨|[PNG](../assets/portraits/maya/my_hun_batz.png)|[WebP](../assets/portraits/thumbs/maya/my_hun_batz.webp)|
|5×2|一喬文|[PNG](../assets/portraits/maya/my_hun_chouen.png)|[WebP](../assets/portraits/thumbs/maya/my_hun_chouen.webp)|
|5×3|聚血|[PNG](../assets/portraits/maya/my_gathered_blood.png)|[WebP](../assets/portraits/thumbs/maya/my_gathered_blood.webp)|
|5×4|英雄雙子|[PNG](../assets/portraits/maya/my_twins.png)|[WebP](../assets/portraits/thumbs/maya/my_twins.webp)|
|5×5|胡納普|[PNG](../assets/portraits/maya/my_hunahpu.png)|[WebP](../assets/portraits/thumbs/maya/my_hunahpu.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 器具與家畜反擊 (Tools and animals revolt, 受忽視者向木偶人訴苦); 猴子與木偶遺痕 (Monkey descendants, 文本對失敗人形的收束); 七鸚鵡僭稱日月 (Seven Macaw episode, 真正日月升起前的傲慢); 七鸚鵡 (Seven Macaw / Vucub Caquix, 以羽毛、牙齒冒充太陽與月亮); 奇瑪爾瑪特 (Chimalmat, 七鸚鵡的配偶)
Row 2: 西帕克納 (Zipacna, 七鸚鵡之子・搬山者); 卡布拉坎 (Cabracan, 七鸚鵡之子・搖山者); 四百少年 (Four Hundred Boys, 曾向西帕克納設下陷阱); 七鸚鵡的寶石牙齒 (Jeweled teeth, 假光與驕傲的象徵); 扮醫者的白髮長者 (Great White Peccary and Coati, 雙子降七鸚鵡的盟友)
Row 3: 山隙假螃蟹 (Crab decoy, 誘捕西帕克納的計策); 卡布拉坎的鳥肉 (Bird prepared with earth, 使搖山者失力的食物); 球賽、葫蘆樹與雙子家系 (Hero Twins ancestry, 上一代入冥府後的再生); 西皮亞科克 (Xpiyacoc, 創世祖父・一胡納普之父); 斯穆卡內 (Xmucane, 創世祖母・雙子的祖母)
Row 4: 一胡納普 (One Hunahpu / Hun Hunahpu, 英雄雙子的父親); 七胡納普 (Seven Hunahpu / Vucub Hunahpu, 一胡納普之弟); 夏巴基亞洛 (Xbaquiyalo, 一胡納普先前的妻子); 血女 (Lady Blood / Xkik’, 冥府少女・英雄雙子之母); 葫蘆樹上的頭骨 (Calabash tree and skull, 死亡中再生的情節轉折)
Row 5: 一巴茨 (One Batz / Hun Batz, 雙子的異母兄長之一); 一喬文 (One Chouen / Hun Chouen, 雙子的異母兄長之一); 聚血 (Gathered Blood, 血女之父・冥府領主); 英雄雙子 (Hunahpu and Xbalanque, 自地上試煉走向冥府的兄弟); 胡納普 (Hunahpu, 英雄雙子之一)
```

</details>

## 第 107 組

原始圖組 `exec-e5e7b173-9b33-4972-a8b4-53661b68949a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|修巴蘭奎|[PNG](../assets/portraits/maya/my_xbalanque.png)|[WebP](../assets/portraits/thumbs/maya/my_xbalanque.webp)|
|1×2|西巴爾巴冥府|[PNG](../assets/portraits/maya/my_xibalba.png)|[WebP](../assets/portraits/thumbs/maya/my_xibalba.webp)|
|1×3|一死|[PNG](../assets/portraits/maya/my_one_death.png)|[WebP](../assets/portraits/thumbs/maya/my_one_death.webp)|
|1×4|七死|[PNG](../assets/portraits/maya/my_seven_death.png)|[WebP](../assets/portraits/thumbs/maya/my_seven_death.webp)|
|1×5|四名貓頭鷹使者|[PNG](../assets/portraits/maya/my_owl_messengers.png)|[WebP](../assets/portraits/thumbs/maya/my_owl_messengers.webp)|
|2×1|地上與冥府的球賽|[PNG](../assets/portraits/maya/my_ballcourt.png)|[WebP](../assets/portraits/thumbs/maya/my_ballcourt.webp)|
|2×2|冥府四條道路|[PNG](../assets/portraits/maya/my_four_roads.png)|[WebP](../assets/portraits/thumbs/maya/my_four_roads.webp)|
|2×3|木偶領主與燙椅|[PNG](../assets/portraits/maya/my_dummy_lords.png)|[WebP](../assets/portraits/thumbs/maya/my_dummy_lords.webp)|
|2×4|黑暗屋|[PNG](../assets/portraits/maya/my_dark_house.png)|[WebP](../assets/portraits/thumbs/maya/my_dark_house.webp)|
|2×5|刀刃屋|[PNG](../assets/portraits/maya/my_blade_house.png)|[WebP](../assets/portraits/thumbs/maya/my_blade_house.webp)|
|3×1|寒冷屋|[PNG](../assets/portraits/maya/my_cold_house.png)|[WebP](../assets/portraits/thumbs/maya/my_cold_house.webp)|
|3×2|美洲豹屋|[PNG](../assets/portraits/maya/my_jaguar_house.png)|[WebP](../assets/portraits/thumbs/maya/my_jaguar_house.webp)|
|3×3|火屋|[PNG](../assets/portraits/maya/my_fire_house.png)|[WebP](../assets/portraits/thumbs/maya/my_fire_house.webp)|
|3×4|蝙蝠屋|[PNG](../assets/portraits/maya/my_bat_house.png)|[WebP](../assets/portraits/thumbs/maya/my_bat_house.webp)|
|3×5|卡馬索茨|[PNG](../assets/portraits/maya/my_camazotz.png)|[WebP](../assets/portraits/thumbs/maya/my_camazotz.webp)|
|4×1|雙子死而復生|[PNG](../assets/portraits/maya/my_twin_revival.png)|[WebP](../assets/portraits/thumbs/maya/my_twin_revival.webp)|
|4×2|一死與七死敗亡|[PNG](../assets/portraits/maya/my_death_defeat.png)|[WebP](../assets/portraits/thumbs/maya/my_death_defeat.webp)|
|4×3|玉米人與真正的曙光|[PNG](../assets/portraits/maya/my_maize_creation.png)|[WebP](../assets/portraits/thumbs/maya/my_maize_creation.webp)|
|4×4|帕希爾／卡亞拉|[PNG](../assets/portraits/maya/my_paxil.png)|[WebP](../assets/portraits/thumbs/maya/my_paxil.webp)|
|4×5|黃玉米與白玉米|[PNG](../assets/portraits/maya/my_maize_grains.png)|[WebP](../assets/portraits/thumbs/maya/my_maize_grains.webp)|
|5×1|斯穆卡內磨玉米|[PNG](../assets/portraits/maya/my_xmucane_grinding.png)|[WebP](../assets/portraits/thumbs/maya/my_xmucane_grinding.webp)|
|5×2|首批四位玉米人|[PNG](../assets/portraits/maya/my_four_men_note.png)|[WebP](../assets/portraits/thumbs/maya/my_four_men_note.webp)|
|5×3|初人眼界受限制|[PNG](../assets/portraits/maya/my_vision_limit.png)|[WebP](../assets/portraits/thumbs/maya/my_vision_limit.webp)|
|5×4|巴蘭・基采|[PNG](../assets/portraits/maya/my_balam_quitze.png)|[WebP](../assets/portraits/thumbs/maya/my_balam_quitze.webp)|
|5×5|巴蘭・阿卡布|[PNG](../assets/portraits/maya/my_balam_acab.png)|[WebP](../assets/portraits/thumbs/maya/my_balam_acab.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 修巴蘭奎 (Xbalanque, 英雄雙子之一); 西巴爾巴冥府 (Xibalba, 死亡領主、球賽與考驗之家); 一死 (One Death / Hun Came, 冥府首領之一); 七死 (Seven Death / Vucub Came, 與一死並列的冥府領主); 四名貓頭鷹使者 (Four owl messengers, 向地上球手傳召)
Row 2: 地上與冥府的球賽 (Ballgame, 兩代衝突的引線); 冥府四條道路 (Four roads to Xibalba, 辨路與誘導的陷阱); 木偶領主與燙椅 (Effigies and heated bench, 初見冥府領主的詭計); 黑暗屋 (Dark House, 火炬與雪茄不得燒盡的考驗); 刀刃屋 (Blade House, 雙子與刀鋒談判)
Row 3: 寒冷屋 (Cold House, 冥府夜間試煉之一); 美洲豹屋 (Jaguar House, 猛獸環伺的冥府考驗); 火屋 (Fire House, 遍布烈火的考驗); 蝙蝠屋 (Bat House, 胡納普失首的地方); Camazotz bat lord spreading his wings inside a moonlit cave
Row 4: 雙子死而復生 (Twins’ death and return, 以表演反制死亡領主); 一死與七死敗亡 (Defeat of Xibalba lords, 冥府統治者失去原有尊榮); 玉米人與真正的曙光 (Maize humanity, 以黃、白玉米造出先民); 帕希爾／卡亞拉 (Paxil and Cayala, 找到玉米的地方); 黃玉米與白玉米 (Yellow and white maize, 最初四人的肉身材料)
Row 5: 斯穆卡內磨玉米 (Xmucane grinds maize, 造人行動中的祖母); 首批四位玉米人 (First four men, 基切祖先敘事的起點); 初人眼界受限制 (Limitation of first sight, 創造者收斂人的全知視力); 巴蘭・基采 (Balam Quitze, 首批玉米人之一); 巴蘭・阿卡布 (Balam Acab, 首批玉米人之一)
```

</details>

## 第 108 組

原始圖組 `exec-02f93cdd-9b18-41c6-8bdf-2aa124b69ffa.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|馬胡庫塔|[PNG](../assets/portraits/maya/my_mahucutah.png)|[WebP](../assets/portraits/thumbs/maya/my_mahucutah.webp)|
|1×2|伊基・巴蘭|[PNG](../assets/portraits/maya/my_iqui_balam.png)|[WebP](../assets/portraits/thumbs/maya/my_iqui_balam.webp)|
|1×3|卡哈帕盧納|[PNG](../assets/portraits/maya/my_cahapaluna.png)|[WebP](../assets/portraits/thumbs/maya/my_cahapaluna.webp)|
|1×4|喬米哈|[PNG](../assets/portraits/maya/my_chomiha.png)|[WebP](../assets/portraits/thumbs/maya/my_chomiha.webp)|
|1×5|楚努尼哈|[PNG](../assets/portraits/maya/my_tzununiha.png)|[WebP](../assets/portraits/thumbs/maya/my_tzununiha.webp)|
|2×1|卡奎沙哈|[PNG](../assets/portraits/maya/my_caquizaha.png)|[WebP](../assets/portraits/thumbs/maya/my_caquizaha.webp)|
|2×2|圖蘭與守護神|[PNG](../assets/portraits/maya/my_tulan.png)|[WebP](../assets/portraits/thumbs/maya/my_tulan.webp)|
|2×3|托希爾|[PNG](../assets/portraits/maya/my_tohil.png)|[WebP](../assets/portraits/thumbs/maya/my_tohil.webp)|
|2×4|阿維利什|[PNG](../assets/portraits/maya/my_avilix.png)|[WebP](../assets/portraits/thumbs/maya/my_avilix.webp)|
|2×5|哈卡維茨|[PNG](../assets/portraits/maya/my_hacavitz.png)|[WebP](../assets/portraits/thumbs/maya/my_hacavitz.webp)|
|3×1|尼卡卡・塔卡|[PNG](../assets/portraits/maya/my_nicacah_tacah.png)|[WebP](../assets/portraits/thumbs/maya/my_nicacah_tacah.webp)|
|3×2|托希爾賜火|[PNG](../assets/portraits/maya/my_fire_tohil.png)|[WebP](../assets/portraits/thumbs/maya/my_fire_tohil.webp)|
|3×3|哈卡維茨山候曙|[PNG](../assets/portraits/maya/my_hacavitz_dawn.png)|[WebP](../assets/portraits/thumbs/maya/my_hacavitz_dawn.webp)|
|3×4|真正的第一次日出|[PNG](../assets/portraits/maya/my_first_sunrise.png)|[WebP](../assets/portraits/thumbs/maya/my_first_sunrise.webp)|
|3×5|基切家系與文本界線|[PNG](../assets/portraits/maya/my_lineages_note.png)|[WebP](../assets/portraits/thumbs/maya/my_lineages_note.webp)|
|4×1|先民訓示與第二代|[PNG](../assets/portraits/maya/my_legacy_note.png)|[WebP](../assets/portraits/thumbs/maya/my_legacy_note.webp)|
|4×2|包裹的榮耀|[PNG](../assets/portraits/maya/my_bundled_glory.png)|[WebP](../assets/portraits/thumbs/maya/my_bundled_glory.webp)|
|4×3|科・凱卜|[PNG](../assets/portraits/maya/my_co_caib.png)|[WebP](../assets/portraits/thumbs/maya/my_co_caib.webp)|
|4×4|科・卡維卜|[PNG](../assets/portraits/maya/my_co_cavib.png)|[WebP](../assets/portraits/thumbs/maya/my_co_cavib.webp)|
|4×5|科・阿庫爾|[PNG](../assets/portraits/maya/my_co_acul.png)|[WebP](../assets/portraits/thumbs/maya/my_co_acul.webp)|
|5×1|科・阿庫特克|[PNG](../assets/portraits/maya/my_co_acutec.png)|[WebP](../assets/portraits/thumbs/maya/my_co_acutec.webp)|
|5×2|科・阿豪|[PNG](../assets/portraits/maya/my_co_ahau.png)|[WebP](../assets/portraits/thumbs/maya/my_co_ahau.webp)|
|5×3|四先民的臨終訓示|[PNG](../assets/portraits/maya/my_final_counsel.png)|[WebP](../assets/portraits/thumbs/maya/my_final_counsel.webp)|
|5×4|伊基・巴蘭無子|[PNG](../assets/portraits/maya/my_no_son_note.png)|[WebP](../assets/portraits/thumbs/maya/my_no_son_note.webp)|
|5×5|第二代東行求王權|[PNG](../assets/portraits/maya/my_authority_note.png)|[WebP](../assets/portraits/thumbs/maya/my_authority_note.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 馬胡庫塔 (Mahucutah, 首批玉米人之一); 伊基・巴蘭 (Iqui Balam, 首批玉米人之一); 卡哈帕盧納 (Cahapaluna, 巴蘭・基采之妻); 喬米哈 (Chomiha, 巴蘭・阿卡布之妻); 楚努尼哈 (Tzununiha, 馬胡庫塔之妻)
Row 2: 卡奎沙哈 (Caquixaha, 伊基・巴蘭之妻); 圖蘭與守護神 (Tulan and lineage gods, 先民遷徙、取神與尋火); 托希爾 (Tohil, 基切先民的守護神・帶來火); 阿維利什 (Auilix / Avilix, 與托希爾並列的守護神); 哈卡維茨 (Hacavitz / Jaqawitz, 守護神與山名相關)
Row 3: 尼卡卡・塔卡 (Nicacah Tacah, 伊基・巴蘭所得神名); 托希爾賜火 (Fire from Tohil, 寒冷與交換的起點); 哈卡維茨山候曙 (Waiting for dawn, 先民攜神上山等待日出); 真正的第一次日出 (First sunrise, 先民時代的曙光); 基切家系與文本界線 (K’iche’ lineages, 四位先民後代不完全對稱)
Row 4: 先民訓示與第二代 (Progenitors’ sons, 四位先民臨終前的家系); 包裹的榮耀 (Bundled Glory, 四位先民留給後代的信物); 科・凱卜 (Co Caib, 巴蘭・基采長子); 科・卡維卜 (Co Cavib, 巴蘭・基采次子); 科・阿庫爾 (Co Acul, 巴蘭・阿卡布長子)
Row 5: 科・阿庫特克 (Co Acutec, 巴蘭・阿卡布次子); 科・阿豪 (Co Ahau, 馬胡庫塔之子); 四先民的臨終訓示 (Last counsel, 記住山地、家園與神靈); 伊基・巴蘭無子 (Iqui Balam has no sons, 不作對稱假家系); 第二代東行求王權 (Journey for lordship, 科・凱卜等三人到東方)
```

</details>

## 第 109 組

原始圖組 `exec-3282aae0-e9b7-4415-9761-378abc08fde7.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|東行三位代表|[PNG](../assets/portraits/maya/my_three_journey.png)|[WebP](../assets/portraits/thumbs/maya/my_three_journey.webp)|
|1×2|納克希特|[PNG](../assets/portraits/maya/my_nacxit.png)|[WebP](../assets/portraits/thumbs/maya/my_nacxit.webp)|
|1×3|帷蓋與席位|[PNG](../assets/portraits/maya/my_mat_throne.png)|[WebP](../assets/portraits/thumbs/maya/my_mat_throne.webp)|
|1×4|骨笛與鼓|[PNG](../assets/portraits/maya/my_bone_flute.png)|[WebP](../assets/portraits/thumbs/maya/my_bone_flute.webp)|
|1×5|圖蘭文書|[PNG](../assets/portraits/maya/my_tulan_records.png)|[WebP](../assets/portraits/thumbs/maya/my_tulan_records.webp)|
|2×1|帶信物歸來|[PNG](../assets/portraits/maya/my_return_tokens.png)|[WebP](../assets/portraits/thumbs/maya/my_return_tokens.webp)|
|2×2|阿・波普|[PNG](../assets/portraits/maya/my_ah_pop.png)|[WebP](../assets/portraits/thumbs/maya/my_ah_pop.webp)|
|2×3|聚落、支系與都城|[PNG](../assets/portraits/maya/my_cities_note.png)|[WebP](../assets/portraits/thumbs/maya/my_cities_note.webp)|
|2×4|奇・伊茲馬奇|[PNG](../assets/portraits/maya/my_chi_izmachi.png)|[WebP](../assets/portraits/thumbs/maya/my_chi_izmachi.webp)|
|2×5|庫馬爾卡赫|[PNG](../assets/portraits/maya/my_q_umar_kaj.png)|[WebP](../assets/portraits/thumbs/maya/my_q_umar_kaj.webp)|
|3×1|卡維克|[PNG](../assets/portraits/maya/my_cavec.png)|[WebP](../assets/portraits/thumbs/maya/my_cavec.webp)|
|3×2|尼哈伊卜|[PNG](../assets/portraits/maya/my_nihaib.png)|[WebP](../assets/portraits/thumbs/maya/my_nihaib.webp)|
|3×3|阿豪・基切|[PNG](../assets/portraits/maya/my_ahau_quiche.png)|[WebP](../assets/portraits/thumbs/maya/my_ahau_quiche.webp)|
|3×4|塔穆布|[PNG](../assets/portraits/maya/my_tamub.png)|[WebP](../assets/portraits/thumbs/maya/my_tamub.webp)|
|3×5|伊洛卡布|[PNG](../assets/portraits/maya/my_ilocab.png)|[WebP](../assets/portraits/thumbs/maya/my_ilocab.webp)|
|4×1|血女逃出冥府|[PNG](../assets/portraits/maya/my_blood_escape.png)|[WebP](../assets/portraits/thumbs/maya/my_blood_escape.webp)|
|4×2|白色匕首|[PNG](../assets/portraits/maya/my_white_dagger.png)|[WebP](../assets/portraits/thumbs/maya/my_white_dagger.webp)|
|4×3|祭祀紅樹|[PNG](../assets/portraits/maya/my_red_tree.png)|[WebP](../assets/portraits/thumbs/maya/my_red_tree.webp)|
|4×4|貓頭鷹帶路|[PNG](../assets/portraits/maya/my_owl_escape.png)|[WebP](../assets/portraits/thumbs/maya/my_owl_escape.webp)|
|4×5|祖母的玉米考驗|[PNG](../assets/portraits/maya/my_xmucane_test.png)|[WebP](../assets/portraits/thumbs/maya/my_xmucane_test.webp)|
|5×1|一穗玉米滿網|[PNG](../assets/portraits/maya/my_one_ear_maize.png)|[WebP](../assets/portraits/thumbs/maya/my_one_ear_maize.webp)|
|5×2|雙子在地上出生|[PNG](../assets/portraits/maya/my_blood_birth.png)|[WebP](../assets/portraits/thumbs/maya/my_blood_birth.webp)|
|5×3|雙子童年與球具|[PNG](../assets/portraits/maya/my_twin_childhood.png)|[WebP](../assets/portraits/thumbs/maya/my_twin_childhood.webp)|
|5×4|兄長的藝術技藝|[PNG](../assets/portraits/maya/my_older_arts.png)|[WebP](../assets/portraits/thumbs/maya/my_older_arts.webp)|
|5×5|兄長變猴|[PNG](../assets/portraits/maya/my_monkey_change.png)|[WebP](../assets/portraits/thumbs/maya/my_monkey_change.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 東行三位代表 (Three sons journey east, 不是所有五名兒子皆同行); 納克希特 (Nacxit, 授予領主權象徵的東方統治者); 帷蓋與席位 (Canopy and throne, 阿・波普職權標記); 骨笛與鼓 (Bone flute and drum, 王權與儀式標記); 圖蘭文書 (Writings of Tulan, 授權的記錄)
Row 2: 帶信物歸來 (Return with tokens, 家系權力的轉折); 阿・波普 (Ah Pop, 基切最高領主職銜); 聚落、支系與都城 (Settlements and lineages, 文本後段的政治地理); 奇・伊茲馬奇 (Chi Izmachi, 前期聚居與領主中心); 庫馬爾卡赫 (Q’umarkaj / Cumarcah, 基切後期都城)
Row 3: 卡維克 (Cavec, 巴蘭・基采一系的家族支脈); 尼哈伊卜 (Nihaib, 巴蘭・阿卡布一系); 阿豪・基切 (Ahau Quiché, 馬胡庫塔一系); 塔穆布 (Tamub, 與基切大支並列的群體); 伊洛卡布 (Ilocab, 與塔穆布並列的群體)
Row 4: 血女逃出冥府 (Lady Blood escapes Xibalba, 從死者世界走向雙子降生); 白色匕首 (White Dagger, 冥府原欲處死血女的器具); Maya sacred red tree shedding amber drops of resin; 貓頭鷹帶路 (Owl guides, 使血女回到地面); 祖母的玉米考驗 (Xmucane tests Lady Blood, 由不信任走向家族接納)
Row 5: 一穗玉米滿網 (One ear fills the net, 血女證明自己身分); 雙子在地上出生 (Birth of the Hero Twins, 血女的冥府逃亡有了後續); 雙子童年與球具 (Twins’ childhood and ball gear, 從家中衝突到重拾父輩球賽); 兄長的藝術技藝 (Arts of One Batz and One Chouen, 笛樂、歌唱、書寫與雕刻); 兄長變猴 (Brothers become monkeys, 黃樹頂端的懲戒)
```

</details>

## 第 110 組

原始圖組 `exec-bacbf2a5-dd97-48af-b280-e40cb49feb9e.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|祖母笑見猴孫|[PNG](../assets/portraits/maya/my_grandmother_laugh.png)|[WebP](../assets/portraits/thumbs/maya/my_grandmother_laugh.webp)|
|1×2|自己耕作的鋤與斧|[PNG](../assets/portraits/maya/my_self_working_tools.png)|[WebP](../assets/portraits/thumbs/maya/my_self_working_tools.webp)|
|1×3|復起田地的動物|[PNG](../assets/portraits/maya/my_field_animals.png)|[WebP](../assets/portraits/thumbs/maya/my_field_animals.webp)|
|1×4|老鼠與父親球具|[PNG](../assets/portraits/maya/my_rat_ballgear.png)|[WebP](../assets/portraits/thumbs/maya/my_rat_ballgear.webp)|
|1×5|冥府領主席次|[PNG](../assets/portraits/maya/my_xibalba_court.png)|[WebP](../assets/portraits/thumbs/maya/my_xibalba_court.webp)|
|2×1|飛瘡|[PNG](../assets/portraits/maya/my_flying_scab.png)|[WebP](../assets/portraits/thumbs/maya/my_flying_scab.webp)|
|2×2|膿魔|[PNG](../assets/portraits/maya/my_pus_demon.png)|[WebP](../assets/portraits/thumbs/maya/my_pus_demon.webp)|
|2×3|黃疸魔|[PNG](../assets/portraits/maya/my_jaundice_demon.png)|[WebP](../assets/portraits/thumbs/maya/my_jaundice_demon.webp)|
|2×4|骨杖|[PNG](../assets/portraits/maya/my_bone_staff.png)|[WebP](../assets/portraits/thumbs/maya/my_bone_staff.webp)|
|2×5|骷髏杖|[PNG](../assets/portraits/maya/my_skull_staff.png)|[WebP](../assets/portraits/thumbs/maya/my_skull_staff.webp)|
|3×1|翼|[PNG](../assets/portraits/maya/my_wing.png)|[WebP](../assets/portraits/thumbs/maya/my_wing.webp)|
|3×2|背帶|[PNG](../assets/portraits/maya/my_packstrap.png)|[WebP](../assets/portraits/thumbs/maya/my_packstrap.webp)|
|3×3|血牙|[PNG](../assets/portraits/maya/my_bloody_teeth.png)|[WebP](../assets/portraits/thumbs/maya/my_bloody_teeth.webp)|
|3×4|血爪|[PNG](../assets/portraits/maya/my_bloody_claws.png)|[WebP](../assets/portraits/thumbs/maya/my_bloody_claws.webp)|
|3×5|雙子升天與先祖追念|[PNG](../assets/portraits/maya/my_celestial_end.png)|[WebP](../assets/portraits/thumbs/maya/my_celestial_end.webp)|
|4×1|祖母見玉米復生|[PNG](../assets/portraits/maya/my_grandmother_maize_sign.png)|[WebP](../assets/portraits/thumbs/maya/my_grandmother_maize_sign.webp)|
|4×2|父親未完整復生|[PNG](../assets/portraits/maya/my_father_unrestored.png)|[WebP](../assets/portraits/thumbs/maya/my_father_unrestored.webp)|
|4×3|英雄雙子成日月|[PNG](../assets/portraits/maya/my_sun_moon_twins.png)|[WebP](../assets/portraits/thumbs/maya/my_sun_moon_twins.webp)|
|4×4|四百少年成星群|[PNG](../assets/portraits/maya/my_four_hundred_stars.png)|[WebP](../assets/portraits/thumbs/maya/my_four_hundred_stars.webp)|
|4×5|哈卡維茨山的人群衝突|[PNG](../assets/portraits/maya/my_hacavitz_conflict.png)|[WebP](../assets/portraits/thumbs/maya/my_hacavitz_conflict.webp)|
|5×1|日出後神像成石|[PNG](../assets/portraits/maya/my_stone_gods.png)|[WebP](../assets/portraits/thumbs/maya/my_stone_gods.webp)|
|5×2|耳肘放血與獻祭|[PNG](../assets/portraits/maya/my_blood_rites.png)|[WebP](../assets/portraits/thumbs/maya/my_blood_rites.webp)|
|5×3|被擄的人群|[PNG](../assets/portraits/maya/my_abducted_nations.png)|[WebP](../assets/portraits/thumbs/maya/my_abducted_nations.webp)|
|5×4|托希爾浴河|[PNG](../assets/portraits/maya/my_bath_of_tohil.png)|[WebP](../assets/portraits/thumbs/maya/my_bath_of_tohil.webp)|
|5×5|慾女|[PNG](../assets/portraits/maya/my_lady_lust.png)|[WebP](../assets/portraits/thumbs/maya/my_lady_lust.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 祖母笑見猴孫 (Grandmother laughs, 變猴兄長未能回家); 自己耕作的鋤與斧 (Self-working hoe and axe, 雙子在田裡的奇特勞動); 復起田地的動物 (Animals restore the field, 種植與山林之間的拉扯); 老鼠與父親球具 (Rat reveals the ball gear, 屋頂藏著護臂、腰具與橡膠球); 冥府領主席次 (The lords of Xibalba, 從蚊子刺咬得知的十二個名字)
Row 2: 飛瘡 (Flying Scab, 冥府領主席次之一); 膿魔 (Pus Demon, 冥府領主席次之一); 黃疸魔 (Jaundice Demon, 冥府領主席次之一); 骨杖 (Bone Staff, 冥府領主席次之一); 骷髏杖 (Skull Staff, 冥府領主席次之一)
Row 3: 翼 (Wing, 冥府領主席次之一); 背帶 (Packstrap, 冥府領主席次之一); 血牙 (Bloody Teeth, 冥府領主席次之一); 血爪 (Bloody Claws, 冥府領主席次之一); 雙子升天與先祖追念 (Twins become celestial lights, 冥府勝利後的日月星辰)
Row 4: 祖母見玉米復生 (Xmucane sees maize return, 兩株玉米標記雙子命運); 父親未完整復生 (Father is not fully restored, 復仇不等於抹去一切死亡); 英雄雙子成日月 (Twins rise as sun and moon, 書中未逐一指定哪位為日); 四百少年成星群 (Four Hundred Boys become stars, 西帕克納故事的天上收束); 哈卡維茨山的人群衝突 (Conflict at Hacavitz, 日出後守護神、儀式與權力的競爭)
Row 5: 日出後神像成石 (Gods become stone, 托希爾、阿維利什與哈卡維茨); Maya offering of incense, vivid flowers and precious cloth beside a carved stone censer; 被擄的人群 (Abducted people of other nations, 非基切一方的受害者); 托希爾浴河 (Bath of Tohil, 其他人群試圖追尋神靈); 慾女 (Lady Lust, 受派接近守護神的女子之一)
```

</details>

## 第 111 組

原始圖組 `exec-361e5538-698c-4ddc-9472-21361606e944.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|泣女|[PNG](../assets/portraits/maya/my_lady_weeping.png)|[WebP](../assets/portraits/thumbs/maya/my_lady_weeping.webp)|
|1×2|三件彩繪衣|[PNG](../assets/portraits/maya/my_painted_robes.png)|[WebP](../assets/portraits/thumbs/maya/my_painted_robes.webp)|
|1×3|四個胡蜂葫蘆|[PNG](../assets/portraits/maya/my_hornet_gourds.png)|[WebP](../assets/portraits/thumbs/maya/my_hornet_gourds.webp)|
|1×4|寨牆上的木製假兵|[PNG](../assets/portraits/maya/my_wooden_defenders.png)|[WebP](../assets/portraits/thumbs/maya/my_wooden_defenders.webp)|
|1×5|托希爾的火與代價|[PNG](../assets/portraits/maya/my_fire_bargain.png)|[WebP](../assets/portraits/thumbs/maya/my_fire_bargain.webp)|
|2×1|冰雹熄滅各族的火|[PNG](../assets/portraits/maya/my_hail_extinguishes.png)|[WebP](../assets/portraits/thumbs/maya/my_hail_extinguishes.webp)|
|2×2|托希爾鑽木生火|[PNG](../assets/portraits/maya/my_tohil_fire_drill.png)|[WebP](../assets/portraits/thumbs/maya/my_tohil_fire_drill.webp)|
|2×3|蝙蝠翼使者|[PNG](../assets/portraits/maya/my_batwing_messenger.png)|[WebP](../assets/portraits/thumbs/maya/my_batwing_messenger.webp)|
|2×4|「獻胸」的雙關|[PNG](../assets/portraits/maya/my_chest_wordplay.png)|[WebP](../assets/portraits/thumbs/maya/my_chest_wordplay.webp)|
|2×5|索齊拉哈|[PNG](../assets/portraits/maya/my_zotzilaha.png)|[WebP](../assets/portraits/thumbs/maya/my_zotzilaha.webp)|
|3×1|查馬爾・坎|[PNG](../assets/portraits/maya/my_chamal_can.png)|[WebP](../assets/portraits/thumbs/maya/my_chamal_can.webp)|
|3×2|從哈卡維茨到設防聚落|[PNG](../assets/portraits/maya/my_settlement_path.png)|[WebP](../assets/portraits/thumbs/maya/my_settlement_path.webp)|
|3×3|奇・基什|[PNG](../assets/portraits/maya/my_chi_quix.png)|[WebP](../assets/portraits/thumbs/maya/my_chi_quix.webp)|
|3×4|奇・基什四處山地|[PNG](../assets/portraits/maya/my_four_hills.png)|[WebP](../assets/portraits/thumbs/maya/my_four_hills.webp)|
|3×5|科・圖哈|[PNG](../assets/portraits/maya/my_co_tuha.png)|[WebP](../assets/portraits/thumbs/maya/my_co_tuha.webp)|
|4×1|伊茲塔尤爾|[PNG](../assets/portraits/maya/my_iztayul_early.png)|[WebP](../assets/portraits/thumbs/maya/my_iztayul_early.webp)|
|4×2|伊洛卡布攻城|[PNG](../assets/portraits/maya/my_ilocab_assault.png)|[WebP](../assets/portraits/thumbs/maya/my_ilocab_assault.webp)|
|4×3|三支大房|[PNG](../assets/portraits/maya/my_three_houses.png)|[WebP](../assets/portraits/thumbs/maya/my_three_houses.webp)|
|4×4|庫馬爾卡赫王統|[PNG](../assets/portraits/maya/my_dynasty.png)|[WebP](../assets/portraits/thumbs/maya/my_dynasty.webp)|
|4×5|巴蘭・科・納切|[PNG](../assets/portraits/maya/my_balam_co_nache.png)|[WebP](../assets/portraits/thumbs/maya/my_balam_co_nache.webp)|
|5×1|庫庫馬茨領主|[PNG](../assets/portraits/maya/my_cucumatz_lord.png)|[WebP](../assets/portraits/thumbs/maya/my_cucumatz_lord.webp)|
|5×2|特佩普爾（前期）|[PNG](../assets/portraits/maya/my_tepepul_early.png)|[WebP](../assets/portraits/thumbs/maya/my_tepepul_early.webp)|
|5×3|基卡卜|[PNG](../assets/portraits/maya/my_quicab.png)|[WebP](../assets/portraits/thumbs/maya/my_quicab.webp)|
|5×4|考維齊瑪|[PNG](../assets/portraits/maya/my_cauizimah.png)|[WebP](../assets/portraits/thumbs/maya/my_cauizimah.webp)|
|5×5|二十四座大房與領主|[PNG](../assets/portraits/maya/my_twenty_four_houses.png)|[WebP](../assets/portraits/thumbs/maya/my_twenty_four_houses.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 泣女 (Lady Weeping, 受派接近守護神的女子之一); 三件彩繪衣 (Three painted robes, 反制河邊誘惑的信物); 四個胡蜂葫蘆 (Four gourds of wasps and hornets, 守護哈卡維茨寨的武器); 寨牆上的木製假兵 (Effigy defenders, 迷惑來襲人群的布置); 托希爾的火與代價 (Tohil’s fire bargain, 寒冷、交易與祭祀的源頭)
Row 2: 冰雹熄滅各族的火 (Hail extinguishes fires, 其他人群因寒冷前來求助); 托希爾鑽木生火 (Tohil drills fire, 在鞋中旋鑽重得火); 蝙蝠翼使者 (Bat-winged messenger, 勸先民不要無條件給火); 「獻胸」的雙關 (Offer the breast, 語義歧義帶來的陷阱); 索齊拉哈 (Zotzilaha / Bat House lineage, 趁煙霧取火的卡克奇克爾支系)
Row 3: 查馬爾・坎 (Chamal Can, 索齊拉哈相關的蝙蝠形神名); 從哈卡維茨到設防聚落 (Highland settlement path, 先民後裔離山、建城與衝突); 奇・基什 (Chi Quix, 離哈卡維茨後的新堡寨); 奇・基什四處山地 (Four hills of Chi Quix, 奇・查克等聚居地); 科・圖哈 (Co Tuha, 奇・伊茲馬奇時期領主)
Row 4: 伊茲塔尤爾 (Iztayul, 與科・圖哈並列領主); 伊洛卡布攻城 (Ilocab attack, 奇・伊茲馬奇的戰事); 三支大房 (Three Great Houses, 卡維克、尼哈伊卜、阿豪・基切); 庫馬爾卡赫王統 (Q’umarkaj lordship, 文本後段的統治世代); 巴蘭・科・納切 (Balam Co Nache, 卡維克第三代領主)
Row 5: 庫庫馬茨領主 (Lord Cucumatz, 後期卡維克的變形領主); 特佩普爾（前期） (Tepepul (earlier), 庫庫馬茨後的領主名); 基卡卜 (Quicab / K’iq’ab’, 擴張基切權勢的領主); 考維齊瑪 (Cauizimah, 與基卡卜並列的領主); 二十四座大房與領主 (Twenty-four great houses, 庫馬爾卡赫的官職編排)
```

</details>

## 第 112 組

原始圖組 `exec-7d3c3bff-7b27-4ced-9781-f3cb0a7a5e7c.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|基卡卜的守望者|[PNG](../assets/portraits/maya/my_quicab_watchmen.png)|[WebP](../assets/portraits/thumbs/maya/my_quicab_watchmen.webp)|
|1×2|征服時期與文本抄錄|[PNG](../assets/portraits/maya/my_colonial_transition.png)|[WebP](../assets/portraits/thumbs/maya/my_colonial_transition.webp)|
|1×3|冥府召令的傳遞|[PNG](../assets/portraits/maya/my_summons_chain.png)|[WebP](../assets/portraits/thumbs/maya/my_summons_chain.webp)|
|1×4|傳話的虱|[PNG](../assets/portraits/maya/my_louse.png)|[WebP](../assets/portraits/thumbs/maya/my_louse.webp)|
|1×5|塔馬祖爾蟾蜍|[PNG](../assets/portraits/maya/my_tamazul.png)|[WebP](../assets/portraits/thumbs/maya/my_tamazul.webp)|
|2×1|白生命蛇|[PNG](../assets/portraits/maya/my_white_life.png)|[WebP](../assets/portraits/thumbs/maya/my_white_life.webp)|
|2×2|傳訊獵隼|[PNG](../assets/portraits/maya/my_falcon_messenger.png)|[WebP](../assets/portraits/thumbs/maya/my_falcon_messenger.webp)|
|2×3|七日後赴冥府|[PNG](../assets/portraits/maya/my_seven_day_call.png)|[WebP](../assets/portraits/thumbs/maya/my_seven_day_call.webp)|
|2×4|出發前種玉米|[PNG](../assets/portraits/maya/my_maize_before_descent.png)|[WebP](../assets/portraits/thumbs/maya/my_maize_before_descent.webp)|
|2×5|雙子預備死而復生|[PNG](../assets/portraits/maya/my_rebirth_plot.png)|[WebP](../assets/portraits/thumbs/maya/my_rebirth_plot.webp)|
|3×1|修盧|[PNG](../assets/portraits/maya/my_xulu.png)|[WebP](../assets/portraits/thumbs/maya/my_xulu.webp)|
|3×2|帕卡姆|[PNG](../assets/portraits/maya/my_pacam.png)|[WebP](../assets/portraits/thumbs/maya/my_pacam.webp)|
|3×3|研骨撒河|[PNG](../assets/portraits/maya/my_ground_bones.png)|[WebP](../assets/portraits/thumbs/maya/my_ground_bones.webp)|
|3×4|河中的魚人|[PNG](../assets/portraits/maya/my_fish_people.png)|[WebP](../assets/portraits/thumbs/maya/my_fish_people.webp)|
|3×5|貧童舞者|[PNG](../assets/portraits/maya/my_poor_performers.png)|[WebP](../assets/portraits/thumbs/maya/my_poor_performers.webp)|
|4×1|古典瑪雅圖像對照|[PNG](../assets/portraits/maya/my_classic_parallel.png)|[WebP](../assets/portraits/thumbs/maya/my_classic_parallel.webp)|
|4×2|查克雨神|[PNG](../assets/portraits/maya/my_chahk.png)|[WebP](../assets/portraits/thumbs/maya/my_chahk.webp)|
|4×3|卡維爾|[PNG](../assets/portraits/maya/my_kawiil.png)|[WebP](../assets/portraits/thumbs/maya/my_kawiil.webp)|
|4×4|古典瑪雅玉米神|[PNG](../assets/portraits/maya/my_classic_maize.png)|[WebP](../assets/portraits/thumbs/maya/my_classic_maize.webp)|
|4×5|伊察姆納赫（存疑稱名）|[PNG](../assets/portraits/maya/my_itzamnaaj.png)|[WebP](../assets/portraits/thumbs/maya/my_itzamnaaj.webp)|
|5×1|基尼奇太陽神|[PNG](../assets/portraits/maya/my_kinich.png)|[WebP](../assets/portraits/thumbs/maya/my_kinich.webp)|
|5×2|古典主鳥神|[PNG](../assets/portraits/maya/my_principal_bird.png)|[WebP](../assets/portraits/thumbs/maya/my_principal_bird.webp)|
|5×3|四方與中央世界樹|[PNG](../assets/portraits/maya/my_classic_world_tree.png)|[WebP](../assets/portraits/thumbs/maya/my_classic_world_tree.webp)|
|5×4|古典銘文的創世曆日|[PNG](../assets/portraits/maya/my_classic_creation_date.png)|[WebP](../assets/portraits/thumbs/maya/my_classic_creation_date.webp)|
|5×5|古典冥府美洲豹神|[PNG](../assets/portraits/maya/my_classic_jaguar.png)|[WebP](../assets/portraits/thumbs/maya/my_classic_jaguar.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. Transparent alpha in all spaces between the medallions is essential. Absolutely no checkerboard, no texture, no paper behind the circles. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 基卡卜的守望者 (Quicab’s watchmen, 征服地的山地警戒); 征服時期與文本抄錄 (Conquest and manuscript, 王統記憶進入殖民時代); 冥府召令的傳遞 (Message of Xibalba, 祖母、虱、蟾、蛇與隼); 傳話的虱 (Louse messenger, 斯穆卡內的第一個使者); 塔馬祖爾蟾蜍 (Tamazul, 吞下虱的第二個傳訊者)
Row 2: 白生命蛇 (White Life / Saqiq’as, 吞蟾蜍傳令的蛇); 傳訊獵隼 (Falcon messenger, 把整串訊息送到球場); 七日後赴冥府 (Seven-day summons, 球賽再次引來一死與七死); 出發前種玉米 (Maize planted before descent, 祖母後來看見的生命標記); 雙子預備死而復生 (Twins plan their return, 冥府末段的關鍵計策)
Row 3: 修盧 (Xulu / Descended, 協助雙子佈局的預言者); 帕卡姆 (Pacam / Ascended, 與修盧成對的預言者); 研骨撒河 (Ground bones in the river, 看似毀滅卻成復生途徑); 河中的魚人 (People-fish in the river, 第五日復現的形態); 貧童舞者 (Poor orphan performers, 以奇技吸引冥府領主)
Row 4: 古典瑪雅圖像對照 (Classic Maya visual traditions, 與基切文本分開閱讀的器物證據); 查克雨神 (Chahk, 古典瑪雅圖像的雨與暴風神); 卡維爾 (K’awiil, 古典圖像中的閃電與豐饒神); 古典瑪雅玉米神 (Classic Maya Maize God, 玉米死亡、萌生與王權意象); 伊察姆納赫（存疑稱名） (Itzamnaaj?, 古典天界老神的可能讀名)
Row 5: 基尼奇太陽神 (K’inich, 古典藝術中有日字額紋的神); 古典主鳥神 (Principal Bird Deity, 創世與王權藝術中的巨鳥); 四方與中央世界樹 (Four directions and world trees, 古典宇宙圖像而非單一神譜); 古典銘文的創世曆日 (Classic creation date, 與基切敘事不同的紀年形式); 古典冥府美洲豹神 (Jaguar God of the Underworld, 銘文與王權圖像中的夜與冥府)
```

</details>

## 第 113 組

原始圖組 `exec-a39d513c-4ffe-4bff-8f06-00c8e67ae69d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|楚文：藝匠守護意象|[PNG](../assets/portraits/maya/my_chuwen_classic.png)|[WebP](../assets/portraits/thumbs/maya/my_chuwen_classic.webp)|
|1×2|月與夜：古典圖像及猶加敦後說|[PNG](../assets/portraits/maya/my_moon_traditions.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_traditions.webp)|
|1×3|古典月女神|[PNG](../assets/portraits/maya/my_classic_moon.png)|[WebP](../assets/portraits/thumbs/maya/my_classic_moon.webp)|
|1×4|夜土中的復生種子|[PNG](../assets/portraits/maya/my_night_seed.png)|[WebP](../assets/portraits/thumbs/maya/my_night_seed.webp)|
|1×5|月神與紡織|[PNG](../assets/portraits/maya/my_moon_weaving.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_weaving.webp)|
|2×1|王后與月神形像|[PNG](../assets/portraits/maya/my_moon_royal.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_royal.webp)|
|2×2|伊什切爾：後期猶加敦傳統|[PNG](../assets/portraits/maya/my_ixchel_yucatan.png)|[WebP](../assets/portraits/thumbs/maya/my_ixchel_yucatan.webp)|
|2×3|古典瑪雅王權與宇宙象徵|[PNG](../assets/portraits/maya/my_classic_kingship.png)|[WebP](../assets/portraits/thumbs/maya/my_classic_kingship.webp)|
|2×4|烏什・約普・洪|[PNG](../assets/portraits/maya/my_ux_yop_hun.png)|[WebP](../assets/portraits/thumbs/maya/my_ux_yop_hun.webp)|
|2×5|登基紙頭帶|[PNG](../assets/portraits/maya/my_paper_headband.png)|[WebP](../assets/portraits/thumbs/maya/my_paper_headband.webp)|
|3×1|玉製耳飾|[PNG](../assets/portraits/maya/my_jade_earflare.png)|[WebP](../assets/portraits/thumbs/maya/my_jade_earflare.webp)|
|3×2|四方與中央|[PNG](../assets/portraits/maya/my_four_corners_center.png)|[WebP](../assets/portraits/thumbs/maya/my_four_corners_center.webp)|
|3×3|玉與生命氣息|[PNG](../assets/portraits/maya/my_jade_breath.png)|[WebP](../assets/portraits/thumbs/maya/my_jade_breath.webp)|
|3×4|倖存的瑪雅抄本|[PNG](../assets/portraits/maya/my_codex_traditions.png)|[WebP](../assets/portraits/thumbs/maya/my_codex_traditions.webp)|
|3×5|德勒斯登抄本|[PNG](../assets/portraits/maya/my_dresden_codex.png)|[WebP](../assets/portraits/thumbs/maya/my_dresden_codex.webp)|
|4×1|馬德里抄本|[PNG](../assets/portraits/maya/my_madrid_codex.png)|[WebP](../assets/portraits/thumbs/maya/my_madrid_codex.webp)|
|4×2|巴黎抄本|[PNG](../assets/portraits/maya/my_paris_codex.png)|[WebP](../assets/portraits/thumbs/maya/my_paris_codex.webp)|
|4×3|墨西哥瑪雅抄本|[PNG](../assets/portraits/maya/my_mexico_codex.png)|[WebP](../assets/portraits/thumbs/maya/my_mexico_codex.webp)|
|4×4|德勒斯登金星表|[PNG](../assets/portraits/maya/my_venus_tables.png)|[WebP](../assets/portraits/thumbs/maya/my_venus_tables.webp)|
|4×5|日月食表|[PNG](../assets/portraits/maya/my_eclipse_tables.png)|[WebP](../assets/portraits/thumbs/maya/my_eclipse_tables.webp)|
|5×1|抄本中的查克雨神|[PNG](../assets/portraits/maya/my_codex_chaak.png)|[WebP](../assets/portraits/thumbs/maya/my_codex_chaak.webp)|
|5×2|德勒斯登洪水圖|[PNG](../assets/portraits/maya/my_dresden_flood.png)|[WebP](../assets/portraits/thumbs/maya/my_dresden_flood.webp)|
|5×3|抄本存世與斷裂|[PNG](../assets/portraits/maya/my_codices_survival.png)|[WebP](../assets/portraits/thumbs/maya/my_codices_survival.webp)|
|5×4|查克與玉米神的陶杯|[PNG](../assets/portraits/maya/my_rain_maize_vessel.png)|[WebP](../assets/portraits/thumbs/maya/my_rain_maize_vessel.webp)|
|5×5|查克劈開石造建物|[PNG](../assets/portraits/maya/my_chaak_stone_vessel.png)|[WebP](../assets/portraits/thumbs/maya/my_chaak_stone_vessel.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 楚文：藝匠守護意象 (Chuwen, 古典書吏與藝匠的吼猴字形); 月與夜：古典圖像及猶加敦後說 (Moon and night across sources, 不同時代的月神傳統對照); 古典月女神 (Classic Maya Moon Goddess, 年輕女子、繁衍與月相); 夜土中的復生種子 (Seeds and rebirth at night, 死亡與新生並存的夜間意象); 月神與紡織 (Moon Goddess and textile arts, 圖像傳統中的女神職能)
Row 2: 王后與月神形像 (Royal women and Moon Goddesses, 人間統治者借神聖形像); 伊什切爾：後期猶加敦傳統 (Ixchel in later Yucatán, 孕產與生育守護的地方崇拜); 古典瑪雅王權與宇宙象徵 (Classic Maya sacred kingship, 器物中的登基、神聖中心與長生); 烏什・約普・洪 (Ux Yop Hu’n, 紙頭帶的人格化王權形像); 登基紙頭帶 (Royal paper headband, 人間君王承接神話先例的標誌)
Row 3: 玉製耳飾 (Jade earflare, 珍貴材料與身體通道); 四方與中央 (Four directions and center, 佩戴者位於第五點的宇宙比喻); 玉與生命氣息 (Jade and living breath, 水、植物生長與長久不朽的聯想); 倖存的瑪雅抄本 (Surviving Maya codices, 曆占、天象、雨神與儀式記錄); 德勒斯登抄本 (Dresden Codex, 儀式曆、金星、食象與雨神)
Row 4: 馬德里抄本 (Madrid Codex, 農事、養蜂與儀式圖像); 巴黎抄本 (Paris Codex, 卡頓週期與守護神圖像); 墨西哥瑪雅抄本 (Maya Codex of Mexico, 舊稱 Grolier 的金星曆); 德勒斯登金星表 (Venus tables, 金星循環與不祥的晨星意象); 日月食表 (Eclipse tables, 觀測天象與凶兆解讀)
Row 5: 抄本中的查克雨神 (Chahk in Dresden Codex, 雨季、所在方位與供奉); 德勒斯登洪水圖 (Dresden Codex flood page, 天鱷、老女神與傾瀉的水); 抄本存世與斷裂 (Codices and colonial loss, 殘存記錄不是文化全貌); 查克與玉米神的陶杯 (Chahk and Maize God vessel, 古典器物上的雨與復生場景); 查克劈開石造建物 (Chahk opens a stone structure, 陶杯上持儀式斧的老雨神)
```

</details>

## 第 114 組

原始圖組 `exec-3ff42c7f-d3f2-482d-8206-77d8eb099d1d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|雨前起舞的玉米神|[PNG](../assets/portraits/maya/my_maize_dance_vessel.png)|[WebP](../assets/portraits/thumbs/maya/my_maize_dance_vessel.webp)|
|1×2|蛇口中的年長神|[PNG](../assets/portraits/maya/my_serpent_aged_vessel.png)|[WebP](../assets/portraits/thumbs/maya/my_serpent_aged_vessel.webp)|
|1×3|陶杯上的被縛者|[PNG](../assets/portraits/maya/my_bound_figure_vessel.png)|[WebP](../assets/portraits/thumbs/maya/my_bound_figure_vessel.webp)|
|1×4|聖巴托洛創世壁畫|[PNG](../assets/portraits/maya/my_san_bartolo.png)|[WebP](../assets/portraits/thumbs/maya/my_san_bartolo.webp)|
|1×5|北壁洞口與玉米神|[PNG](../assets/portraits/maya/my_san_bartolo_cave.png)|[WebP](../assets/portraits/thumbs/maya/my_san_bartolo_cave.webp)|
|2×1|西壁龜殼鼓與玉米神|[PNG](../assets/portraits/maya/my_san_bartolo_dance.png)|[WebP](../assets/portraits/thumbs/maya/my_san_bartolo_dance.webp)|
|2×2|世界樹與主鳥神|[PNG](../assets/portraits/maya/my_san_bartolo_trees.png)|[WebP](../assets/portraits/thumbs/maya/my_san_bartolo_trees.webp)|
|2×3|壁畫中的登基場面|[PNG](../assets/portraits/maya/my_san_bartolo_kingship.png)|[WebP](../assets/portraits/thumbs/maya/my_san_bartolo_kingship.webp)|
|2×4|德勒斯登抄本神像|[PNG](../assets/portraits/maya/my_dresden_deities.png)|[WebP](../assets/portraits/thumbs/maya/my_dresden_deities.webp)|
|2×5|抄本洪水的天鱷|[PNG](../assets/portraits/maya/my_dresden_sky_croc.png)|[WebP](../assets/portraits/thumbs/maya/my_dresden_sky_croc.webp)|
|3×1|查克・切爾：洪水老女神|[PNG](../assets/portraits/maya/my_chak_chel.png)|[WebP](../assets/portraits/thumbs/maya/my_chak_chel.webp)|
|3×2|抄本的日神基因・阿豪|[PNG](../assets/portraits/maya/my_kin_ajaw.png)|[WebP](../assets/portraits/thumbs/maya/my_kin_ajaw.webp)|
|3×3|抄本的骷髏死神基米|[PNG](../assets/portraits/maya/my_kimi_codex.png)|[WebP](../assets/portraits/thumbs/maya/my_kimi_codex.webp)|
|3×4|猶加敦羽蛇信仰與奇琴伊察|[PNG](../assets/portraits/maya/my_yucatec_chichen.png)|[WebP](../assets/portraits/thumbs/maya/my_yucatec_chichen.webp)|
|3×5|庫庫爾坎|[PNG](../assets/portraits/maya/my_kukulkan.png)|[WebP](../assets/portraits/thumbs/maya/my_kukulkan.webp)|
|4×1|奇琴伊察|[PNG](../assets/portraits/maya/my_chichen_itza.png)|[WebP](../assets/portraits/thumbs/maya/my_chichen_itza.webp)|
|4×2|庫庫爾坎神殿／卡斯蒂略|[PNG](../assets/portraits/maya/my_castillo_kukulkan.png)|[WebP](../assets/portraits/thumbs/maya/my_castillo_kukulkan.webp)|
|4×3|階梯的羽蛇光影|[PNG](../assets/portraits/maya/my_chichen_serpent_shadow.png)|[WebP](../assets/portraits/thumbs/maya/my_chichen_serpent_shadow.webp)|
|4×4|奇琴伊察金星臺|[PNG](../assets/portraits/maya/my_chichen_venus.png)|[WebP](../assets/portraits/thumbs/maya/my_chichen_venus.webp)|
|4×5|查克穆爾雕像|[PNG](../assets/portraits/maya/my_chichen_chac_mool.png)|[WebP](../assets/portraits/thumbs/maya/my_chichen_chac_mool.webp)|
|5×1|奇琴伊察的查克雨神像|[PNG](../assets/portraits/maya/my_chichen_chaac.png)|[WebP](../assets/portraits/thumbs/maya/my_chichen_chaac.webp)|
|5×2|猶加敦地方聖地|[PNG](../assets/portraits/maya/my_yucatec_sites.png)|[WebP](../assets/portraits/thumbs/maya/my_yucatec_sites.webp)|
|5×3|烏斯馬爾|[PNG](../assets/portraits/maya/my_uxmal.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal.webp)|
|5×4|烏斯馬爾侏儒傳說|[PNG](../assets/portraits/maya/my_uxmal_dwarf.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_dwarf.webp)|
|5×5|占卜師金字塔|[PNG](../assets/portraits/maya/my_uxmal_adivino.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_adivino.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 雨前起舞的玉米神 (Maize God dances before rain, 陶杯畫面中的年輕神祇); 蛇口中的年長神 (Aged deity emerging from serpent, 陶杯另一側的難解人物); 陶杯上的被縛者 (Bound figure on vessel, 身分仍不確定的夜間形像); 聖巴托洛創世壁畫 (San Bartolo murals, 約西元前百年的多彩神話圖像); 北壁洞口與玉米神 (North wall cave and Maize God, 洞穴前的食物供奉)
Row 2: 西壁龜殼鼓與玉米神 (West wall turtle-shell dance, 早期玉米神出現的舞蹈圖像); 世界樹與主鳥神 (World trees and Principal Bird Deity, 四方加中央的早期創世意象); 壁畫中的登基場面 (Enthronement in murals, 創世敘事與人間王權同畫); 德勒斯登抄本神像 (Deities in Dresden Codex, 不同神格與頁面圖像); 抄本洪水的天鱷 (Sky Crocodile in flood image, 從天界吐出毀滅洪水)
Row 3: 查克・切爾：洪水老女神 (Chak Chel / old goddess, 第74頁以罐傾水的人物); 抄本的日神基因・阿豪 (K’in Ajaw, 德勒斯登畫面的有鬚太陽神); 抄本的骷髏死神基米 (Kimi, 骨骼與腐敗斑點的形像); 猶加敦羽蛇信仰與奇琴伊察 (Yucatec Kukulkan at Chichén Itzá, 與基切文本分開的後期地方傳統); 庫庫爾坎 (Kukulcán / Kukulkan, 奇琴伊察的羽蛇神與王權傳統)
Row 4: 奇琴伊察 (Chichén Itzá, 猶加敦多種神聖圖像交會的城市); 庫庫爾坎神殿／卡斯蒂略 (El Castillo, 羽蛇頭階梯與曆法象徵); 階梯的羽蛇光影 (Serpent light and shadow, 與農耕循環相關的解讀); 奇琴伊察金星臺 (Platform of Venus, 晨星、羽蛇與蛇首飾帶); 查克穆爾雕像 (Chac Mool sculpture, 神殿中的仰臥人像類型)
Row 5: 奇琴伊察的查克雨神像 (Chaac at Chichén Itzá, 勇士神殿與建築裝飾中的雨神); 猶加敦地方聖地 (Yucatec sacred sites, 奇琴伊察、烏斯馬爾與圖盧姆的不同時代); 烏斯馬爾 (Uxmal, 普克地區的雨神面具與傳說); 烏斯馬爾侏儒傳說 (Legend of the Dwarf of Uxmal, 石路、築塔與堅果較力的三次試煉); 占卜師金字塔 (Pyramid of the Soothsayer, 傳說名稱與多期建造的實物)
```

</details>

## 第 115 組

原始圖組 `exec-761b8c7a-8d47-44f0-9426-54179986ba5f.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|烏斯馬爾查克面具|[PNG](../assets/portraits/maya/my_uxmal_chaac_masks.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_chaac_masks.webp)|
|1×2|鳥群四方院|[PNG](../assets/portraits/maya/my_uxmal_birds.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_birds.webp)|
|1×3|烏斯馬爾的查克領主|[PNG](../assets/portraits/maya/my_uxmal_lord_chaak.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_lord_chaak.webp)|
|1×4|傳說中的養母老婦|[PNG](../assets/portraits/maya/my_uxmal_old_woman.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_old_woman.webp)|
|1×5|蛋中出生的矮人|[PNG](../assets/portraits/maya/my_uxmal_egg.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_egg.webp)|
|2×1|第一試：通往卡巴的白石路|[PNG](../assets/portraits/maya/my_uxmal_white_road.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_white_road.webp)|
|2×2|第二試：日出前築最高塔|[PNG](../assets/portraits/maya/my_uxmal_night_tower.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_night_tower.webp)|
|2×3|第三試：科科約硬果較力|[PNG](../assets/portraits/maya/my_uxmal_cocoyol.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_cocoyol.webp)|
|2×4|老婦與地下水蛇|[PNG](../assets/portraits/maya/my_uxmal_underwater_serpent.png)|[WebP](../assets/portraits/thumbs/maya/my_uxmal_underwater_serpent.webp)|
|2×5|圖盧姆|[PNG](../assets/portraits/maya/my_tulum.png)|[WebP](../assets/portraits/thumbs/maya/my_tulum.webp)|
|3×1|圖盧姆下降神|[PNG](../assets/portraits/maya/my_tulum_descending.png)|[WebP](../assets/portraits/thumbs/maya/my_tulum_descending.webp)|
|3×2|下降神殿|[PNG](../assets/portraits/maya/my_tulum_temple.png)|[WebP](../assets/portraits/thumbs/maya/my_tulum_temple.webp)|
|3×3|圖盧姆壁畫的天象帶|[PNG](../assets/portraits/maya/my_tulum_celestial_band.png)|[WebP](../assets/portraits/thumbs/maya/my_tulum_celestial_band.webp)|
|3×4|圖盧姆壁畫中的伊什切爾|[PNG](../assets/portraits/maya/my_tulum_ixchel.png)|[WebP](../assets/portraits/thumbs/maya/my_tulum_ixchel.webp)|
|3×5|圖盧姆壁畫中的日神|[PNG](../assets/portraits/maya/my_tulum_sun.png)|[WebP](../assets/portraits/thumbs/maya/my_tulum_sun.webp)|
|4×1|圖盧姆的金星與再生意象|[PNG](../assets/portraits/maya/my_tulum_venus.png)|[WebP](../assets/portraits/thumbs/maya/my_tulum_venus.webp)|
|4×2|黑水中的查克陶盤|[PNG](../assets/portraits/maya/my_black_water_plate.png)|[WebP](../assets/portraits/thumbs/maya/my_black_water_plate.webp)|
|4×3|黑色天然井與黑水|[PNG](../assets/portraits/maya/my_black_cenote.png)|[WebP](../assets/portraits/thumbs/maya/my_black_cenote.webp)|
|4×4|赤色查克|[PNG](../assets/portraits/maya/my_red_chaak.png)|[WebP](../assets/portraits/thumbs/maya/my_red_chaak.webp)|
|4×5|查克枝蔓中的美洲豹|[PNG](../assets/portraits/maya/my_plate_jaguar.png)|[WebP](../assets/portraits/thumbs/maya/my_plate_jaguar.webp)|
|5×1|陶盤下方的玉米神|[PNG](../assets/portraits/maya/my_plate_maize.png)|[WebP](../assets/portraits/thumbs/maya/my_plate_maize.webp)|
|5×2|星斑鹿鱷|[PNG](../assets/portraits/maya/my_starry_deer_croc.png)|[WebP](../assets/portraits/thumbs/maya/my_starry_deer_croc.webp)|
|5×3|黑曜石擬人形|[PNG](../assets/portraits/maya/my_plate_obsidian.png)|[WebP](../assets/portraits/thumbs/maya/my_plate_obsidian.webp)|
|5×4|瑪雅神聖曆與今日傳承|[PNG](../assets/portraits/maya/my_living_time.png)|[WebP](../assets/portraits/thumbs/maya/my_living_time.webp)|
|5×5|神聖的260日曆|[PNG](../assets/portraits/maya/my_chol_qij.png)|[WebP](../assets/portraits/thumbs/maya/my_chol_qij.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 烏斯馬爾查克面具 (Chaac masks at Uxmal, 雨神、山形建築與天空層次); 鳥群四方院 (Quadrangle of the Birds, 地面方形與金字塔山形的對照); 烏斯馬爾的查克領主 (Lord Chaac of Uxmal, 人間君主與雨神同名須區分); 傳說中的養母老婦 (Old woman in Uxmal legend, 孵育矮人並助其通過考驗); 蛋中出生的矮人 (Dwarf born from an egg, 地方傳說的非常出身)
Row 2: 第一試：通往卡巴的白石路 (First trial: white road to Kabah, 總督先放石、矮人續築); 第二試：日出前築最高塔 (Second trial: tallest tower, 占卜師金字塔的傳說命名); 第三試：科科約硬果較力 (Third trial: cocoyol contest, 老婦以玉米餅護其頭); 老婦與地下水蛇 (Old woman and subterranean serpent, 故事末段的水域守護意象); 圖盧姆 (Tulum, 晚期猶加敦海岸神殿的圖像)
Row 3: 圖盧姆下降神 (Descending God at Tulum, 門楣上頭朝下的神靈形像); 下降神殿 (Temple of the Descending God, 圖盧姆五號建築); 圖盧姆壁畫的天象帶 (Celestial band at Tulum, 太陽、星辰、金星與長喙鳥); 圖盧姆壁畫中的伊什切爾 (Ix Chel in Tulum murals, 女性神像的地方辨認); 圖盧姆壁畫中的日神 (Sun God in Tulum murals, 與女性神像成對出現)
Row 4: 圖盧姆的金星與再生意象 (Venus and renewal at Tulum, 海岸壁畫的宇宙層次); 黑水中的查克陶盤 (Chahk in black water plate, 古典陶盤的原初雨水與新生命); 黑色天然井與黑水 (Black cenote and black water, 雨神現身的原初場景); 赤色查克 (Chak-Xib-Chahk, 陶盤銘文點名的雨神); 查克枝蔓中的美洲豹 (Jaguar from Chahk branches, 夜與冥府意象)
Row 5: 陶盤下方的玉米神 (Maize God below black water, 從枯骨與水蓮旁現身); 星斑鹿鱷 (Starry Deer Crocodile, 陶盤天空帶的神話生物); 黑曜石擬人形 (Personified obsidian, 雨神左手末端的神聖材料); 瑪雅神聖曆與今日傳承 (Living Maya sacred calendar, 玉米、日名與守日人的連續實踐); 神聖的260日曆 (Chol Q’ij / Tzolk’in, 二十日名與十三數的循環)
```

</details>

## 第 116 組

原始圖組 `exec-33135c86-75fc-4e7a-96c4-bc44d821439c.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|365日農事曆|[PNG](../assets/portraits/maya/my_haab.png)|[WebP](../assets/portraits/thumbs/maya/my_haab.webp)|
|1×2|52年曆輪|[PNG](../assets/portraits/maya/my_calendar_round.png)|[WebP](../assets/portraits/thumbs/maya/my_calendar_round.webp)|
|1×3|守日人／阿赫基赫|[PNG](../assets/portraits/maya/my_daykeeper.png)|[WebP](../assets/portraits/thumbs/maya/my_daykeeper.webp)|
|1×4|瓦赫沙基布・巴茨儀式|[PNG](../assets/portraits/maya/my_wajxaqib_batz.png)|[WebP](../assets/portraits/thumbs/maya/my_wajxaqib_batz.webp)|
|1×5|阿盧什／田地小靈|[PNG](../assets/portraits/maya/my_alux.png)|[WebP](../assets/portraits/thumbs/maya/my_alux.webp)|
|2×1|基切神聖曆二十日名|[PNG](../assets/portraits/maya/my_day_names.png)|[WebP](../assets/portraits/thumbs/maya/my_day_names.webp)|
|2×2|日名一至五|[PNG](../assets/portraits/maya/my_days_1_5.png)|[WebP](../assets/portraits/thumbs/maya/my_days_1_5.webp)|
|2×3|巴茨日|[PNG](../assets/portraits/maya/my_day_batz.png)|[WebP](../assets/portraits/thumbs/maya/my_day_batz.webp)|
|2×4|埃日|[PNG](../assets/portraits/maya/my_day_e.png)|[WebP](../assets/portraits/thumbs/maya/my_day_e.webp)|
|2×5|阿赫日|[PNG](../assets/portraits/maya/my_day_aj.png)|[WebP](../assets/portraits/thumbs/maya/my_day_aj.webp)|
|3×1|伊什日|[PNG](../assets/portraits/maya/my_day_ix.png)|[WebP](../assets/portraits/thumbs/maya/my_day_ix.webp)|
|3×2|齊金日|[PNG](../assets/portraits/maya/my_day_tzikin.png)|[WebP](../assets/portraits/thumbs/maya/my_day_tzikin.webp)|
|3×3|日名六至十|[PNG](../assets/portraits/maya/my_days_6_10.png)|[WebP](../assets/portraits/thumbs/maya/my_days_6_10.webp)|
|3×4|阿赫馬克日|[PNG](../assets/portraits/maya/my_day_ajmaq.png)|[WebP](../assets/portraits/thumbs/maya/my_day_ajmaq.webp)|
|3×5|諾赫日|[PNG](../assets/portraits/maya/my_day_noj.png)|[WebP](../assets/portraits/thumbs/maya/my_day_noj.webp)|
|4×1|提哈什日|[PNG](../assets/portraits/maya/my_day_tijax.png)|[WebP](../assets/portraits/thumbs/maya/my_day_tijax.webp)|
|4×2|卡沃克日|[PNG](../assets/portraits/maya/my_day_kawoq.png)|[WebP](../assets/portraits/thumbs/maya/my_day_kawoq.webp)|
|4×3|阿赫普日|[PNG](../assets/portraits/maya/my_day_ajpu.png)|[WebP](../assets/portraits/thumbs/maya/my_day_ajpu.webp)|
|4×4|日名十一至十五|[PNG](../assets/portraits/maya/my_days_11_15.png)|[WebP](../assets/portraits/thumbs/maya/my_days_11_15.webp)|
|4×5|伊莫什日|[PNG](../assets/portraits/maya/my_day_imox.png)|[WebP](../assets/portraits/thumbs/maya/my_day_imox.webp)|
|5×1|伊克日|[PNG](../assets/portraits/maya/my_day_iq.png)|[WebP](../assets/portraits/thumbs/maya/my_day_iq.webp)|
|5×2|阿卡巴爾日|[PNG](../assets/portraits/maya/my_day_aqabal.png)|[WebP](../assets/portraits/thumbs/maya/my_day_aqabal.webp)|
|5×3|卡特日|[PNG](../assets/portraits/maya/my_day_kat.png)|[WebP](../assets/portraits/thumbs/maya/my_day_kat.webp)|
|5×4|坎日|[PNG](../assets/portraits/maya/my_day_kan.png)|[WebP](../assets/portraits/thumbs/maya/my_day_kan.webp)|
|5×5|日名十六至二十|[PNG](../assets/portraits/maya/my_days_16_20.png)|[WebP](../assets/portraits/thumbs/maya/my_days_16_20.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 365日農事曆 (Haab, 十八個二十日月與五日 Wayeb); 52年曆輪 (Calendar Round, 兩種日曆再次重合); 守日人／阿赫基赫 (Ajq’ij day keeper, 以日名引導社群的傳承者); 瓦赫沙基布・巴茨儀式 (Wajxaqib’ B’atz’, 260日循環的新年與守日人入門); 阿盧什／田地小靈 (Alux / aluxo’ob, 猶加敦地方傳統中的田野守護者)
Row 2: 基切神聖曆二十日名 (Twenty Chol Q’ij day names, 守日人記錄的象徵，不是二十位神); 日名一至五 (Days 1–5, 巴茨、埃、阿赫、伊什、齊金); 巴茨日 (B’atz’ / Chuwen, 線與時間延續；新循環); 埃日 (E / Eb’, 道路與祖先聆聽); 阿赫日 (Aj / B’en, 玉米田、杖與勝利)
Row 3: 伊什日 (I’x / Ix, 豹、活力與地上聖壇); 齊金日 (Tz’ikin / Men, 鳥與商旅活動); 日名六至十 (Days 6–10, 阿赫馬克、諾赫、提哈什、卡沃克、阿赫普); 阿赫馬克日 (Ajmaq / K’ib’, 省察錯誤與感謝); 諾赫日 (No’j / Kab’an, 智慧、思辨與商議)
Row 4: 提哈什日 (Tijax / Etz’nab’, 黑曜石刀與求保護); 卡沃克日 (Kawoq / Kawak, 雷聲、繁榮與療癒); 阿赫普日 (Ajpu’ / Ajaw, 日光、生命與狩獵); 日名十一至十五 (Days 11–15, 伊莫什、伊克、阿卡巴爾、卡特、坎); 伊莫什日 (Imox / Imix’, 海河湖泊與求雨)
Row 5: 伊克日 (Iq’ / Ik’, 風、氣息與天之心); 阿卡巴爾日 (Aq’ab’al / Ak’b’al, 黑暗與晨光交替); 卡特日 (K’at / K’an, 網、纏結與護穗); 坎日 (Kan / Chikchan, 羽蛇、真實與平和); 日名十六至二十 (Days 16–20, 卡梅、凱赫、卡尼爾、托赫、齊伊)
```

</details>

## 第 117 組

原始圖組 `exec-e4d07ed1-24c1-4388-ac0b-00a0d45a244d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|卡梅日|[PNG](../assets/portraits/maya/my_day_kame.png)|[WebP](../assets/portraits/thumbs/maya/my_day_kame.webp)|
|1×2|凱赫日|[PNG](../assets/portraits/maya/my_day_kej.png)|[WebP](../assets/portraits/thumbs/maya/my_day_kej.webp)|
|1×3|卡尼爾日|[PNG](../assets/portraits/maya/my_day_qanil.png)|[WebP](../assets/portraits/thumbs/maya/my_day_qanil.webp)|
|1×4|托赫日|[PNG](../assets/portraits/maya/my_day_toj.png)|[WebP](../assets/portraits/thumbs/maya/my_day_toj.webp)|
|1×5|齊伊日|[PNG](../assets/portraits/maya/my_day_tzi.png)|[WebP](../assets/portraits/thumbs/maya/my_day_tzi.webp)|
|2×1|阿蒂特蘭湖畔的楚圖希爾傳統|[PNG](../assets/portraits/maya/my_atitlan_tradition.png)|[WebP](../assets/portraits/thumbs/maya/my_atitlan_tradition.webp)|
|2×2|阿蒂特蘭湖|[PNG](../assets/portraits/maya/my_atitlan_lake.png)|[WebP](../assets/portraits/thumbs/maya/my_atitlan_lake.webp)|
|2×3|從湖中升起的三座火山|[PNG](../assets/portraits/maya/my_atitlan_volcanoes.png)|[WebP](../assets/portraits/thumbs/maya/my_atitlan_volcanoes.webp)|
|2×4|閃電破開玉米種子|[PNG](../assets/portraits/maya/my_atitlan_lightning.png)|[WebP](../assets/portraits/thumbs/maya/my_atitlan_lightning.webp)|
|2×5|世界肚臍與祖先通道|[PNG](../assets/portraits/maya/my_atitlan_navel.png)|[WebP](../assets/portraits/thumbs/maya/my_atitlan_navel.webp)|
|3×1|帕卡利巴爾聖洞|[PNG](../assets/portraits/maya/my_paqalibal.png)|[WebP](../assets/portraits/thumbs/maya/my_paqalibal.webp)|
|3×2|雅克斯佩爾|[PNG](../assets/portraits/maya/my_yaxper.png)|[WebP](../assets/portraits/thumbs/maya/my_yaxper.webp)|
|3×3|《奇蘭・巴蘭書》|[PNG](../assets/portraits/maya/my_chilam_books.png)|[WebP](../assets/portraits/thumbs/maya/my_chilam_books.webp)|
|3×4|《奇蘭・巴蘭書》的儀式與曆法|[PNG](../assets/portraits/maya/my_chilam_ritual.png)|[WebP](../assets/portraits/thumbs/maya/my_chilam_ritual.webp)|
|3×5|《奇蘭・巴蘭書》的預言|[PNG](../assets/portraits/maya/my_chilam_prophecy.png)|[WebP](../assets/portraits/thumbs/maya/my_chilam_prophecy.webp)|
|4×1|伊希爾本《奇蘭・巴蘭書》|[PNG](../assets/portraits/maya/my_chilam_ixil.png)|[WebP](../assets/portraits/thumbs/maya/my_chilam_ixil.webp)|
|4×2|瑪雅宇宙的天地冥界|[PNG](../assets/portraits/maya/my_cosmic_levels.png)|[WebP](../assets/portraits/thumbs/maya/my_cosmic_levels.webp)|
|4×3|木棉世界樹|[PNG](../assets/portraits/maya/my_ceiba.png)|[WebP](../assets/portraits/thumbs/maya/my_ceiba.webp)|
|4×4|四方與中央|[PNG](../assets/portraits/maya/my_four_directions.png)|[WebP](../assets/portraits/thumbs/maya/my_four_directions.webp)|
|4×5|四位巴卡布承天者|[PNG](../assets/portraits/maya/my_bacabs.png)|[WebP](../assets/portraits/thumbs/maya/my_bacabs.webp)|
|5×1|帕瓦赫通群|[PNG](../assets/portraits/maya/my_pawahtuns.png)|[WebP](../assets/portraits/thumbs/maya/my_pawahtuns.webp)|
|5×2|十三重天的地方圖式|[PNG](../assets/portraits/maya/my_thirteen_heavens.png)|[WebP](../assets/portraits/thumbs/maya/my_thirteen_heavens.webp)|
|5×3|九層地下的地方圖式|[PNG](../assets/portraits/maya/my_nine_underworld.png)|[WebP](../assets/portraits/thumbs/maya/my_nine_underworld.webp)|
|5×4|猶加敦玉米與求雨儀式|[PNG](../assets/portraits/maya/my_yucatec_rain_rites.png)|[WebP](../assets/portraits/thumbs/maya/my_yucatec_rain_rites.webp)|
|5×5|白水儀式|[PNG](../assets/portraits/maya/my_sac_ha.png)|[WebP](../assets/portraits/thumbs/maya/my_sac_ha.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 卡梅日 (Kame / Kimi, 死亡與貓頭鷹預示); 凱赫日 (Kej / Manik’, 鹿與四方支撐); 卡尼爾日 (Q’anil / Lamat, 種子、黃色與季節); 托赫日 (Toj / Muluk, 供奉、償還與火); 齊伊日 (Tz’i’ / Ok, 犬與社群正義)
Row 2: 阿蒂特蘭湖畔的楚圖希爾傳統 (Tz’utujil Lake Atitlán tradition, 以水、火山與祖先聖地敘說創世); 阿蒂特蘭湖 (Lake Atitlán, 地方敘事的最初水域); 從湖中升起的三座火山 (Three volcanoes of Atitlán, 把天空托起的山); 閃電破開玉米種子 (Lightning and germinating maize, 死亡與再生的地方比喻); 世界肚臍與祖先通道 (R’muxux Ruchiliew, 教堂中的地方聖心)
Row 3: 帕卡利巴爾聖洞 (Paq’alib’al, 祖靈與聖者居住的山中洞穴); 雅克斯佩爾 (Yaxper, 地方月、織造與生育守護者); 《奇蘭・巴蘭書》 (Books of Chilam Balam, 殖民期猶加敦瑪雅語地方文書群); 《奇蘭・巴蘭書》的儀式與曆法 (Ritual and calendar in Chilam Balam, 多種地方知識的書面保存); 《奇蘭・巴蘭書》的預言 (Prophecies in Chilam Balam, 地方預言與殖民史脈絡)
Row 4: 伊希爾本《奇蘭・巴蘭書》 (Ixil Chilam Balam, 十八世紀猶加敦地區的存本文書); 瑪雅宇宙的天地冥界 (Maya cosmic planes, 四方中央、天空與地下的圖像對照); 木棉世界樹 (Ceiba world tree, 天地與祖先領域的垂直連結); 四方與中央 (Four directions and center, 空間方位的宇宙秩序); 四位巴卡布承天者 (Four Bacabs, 猶加敦文獻中的四方支撐群)
Row 5: 帕瓦赫通群 (Pawahtuns, 與巴卡布相關而不強制同一); 十三重天的地方圖式 (Thirteen sky levels, INAH 展廳所示的天空層次); 九層地下的地方圖式 (Nine underworld levels, 勿與基切西巴爾巴試煉屋混同); 猶加敦玉米與求雨儀式 (Yucatec corn and rain rites, 當代農耕季節的供奉); 白水儀式 (Sac Ha’, 玉米生長階段的猶加敦供奉)
```

</details>

## 第 118 組

原始圖組 `exec-08c3f83e-8ab9-4a29-8c7e-5216aa22f49c.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|碎陶求雨節|[PNG](../assets/portraits/maya/my_pa_puul.png)|[WebP](../assets/portraits/thumbs/maya/my_pa_puul.webp)|
|1×2|瓦希科爾收穫儀式|[PNG](../assets/portraits/maya/my_wajikol.png)|[WebP](../assets/portraits/thumbs/maya/my_wajikol.webp)|
|1×3|十三天與九地的神靈稱群|[PNG](../assets/portraits/maya/my_cosmic_guardians.png)|[WebP](../assets/portraits/thumbs/maya/my_cosmic_guardians.webp)|
|1×4|奧什拉洪提庫|[PNG](../assets/portraits/maya/my_oxlahuntiku.png)|[WebP](../assets/portraits/thumbs/maya/my_oxlahuntiku.webp)|
|1×5|博隆提庫|[PNG](../assets/portraits/maya/my_bolontiku.png)|[WebP](../assets/portraits/thumbs/maya/my_bolontiku.webp)|
|2×1|阿・普奇／尤姆・基米爾|[PNG](../assets/portraits/maya/my_ah_puch.png)|[WebP](../assets/portraits/thumbs/maya/my_ah_puch.webp)|
|2×2|帕倫克三神與十字神殿群|[PNG](../assets/portraits/maya/my_palenque_triad.png)|[WebP](../assets/portraits/thumbs/maya/my_palenque_triad.webp)|
|2×3|三神始祖女神（推定）|[PNG](../assets/portraits/maya/my_triad_progenitor.png)|[WebP](../assets/portraits/thumbs/maya/my_triad_progenitor.webp)|
|2×4|帕倫克第一神 GI|[PNG](../assets/portraits/maya/my_palenque_gi.png)|[WebP](../assets/portraits/thumbs/maya/my_palenque_gi.webp)|
|2×5|帕倫克第二神 GII|[PNG](../assets/portraits/maya/my_palenque_gii.png)|[WebP](../assets/portraits/thumbs/maya/my_palenque_gii.webp)|
|3×1|帕倫克第三神 GIII|[PNG](../assets/portraits/maya/my_palenque_giii.png)|[WebP](../assets/portraits/thumbs/maya/my_palenque_giii.webp)|
|3×2|十字神殿|[PNG](../assets/portraits/maya/my_temple_cross.png)|[WebP](../assets/portraits/thumbs/maya/my_temple_cross.webp)|
|3×3|十字葉神殿|[PNG](../assets/portraits/maya/my_temple_foliated.png)|[WebP](../assets/portraits/thumbs/maya/my_temple_foliated.webp)|
|3×4|太陽神殿|[PNG](../assets/portraits/maya/my_temple_sun.png)|[WebP](../assets/portraits/thumbs/maya/my_temple_sun.webp)|
|3×5|猶加敦與金塔納羅奧口述異靈|[PNG](../assets/portraits/maya/my_yucatec_oral.png)|[WebP](../assets/portraits/thumbs/maya/my_yucatec_oral.webp)|
|4×1|什塔拜|[PNG](../assets/portraits/maya/my_xtabay.png)|[WebP](../assets/portraits/thumbs/maya/my_xtabay.webp)|
|4×2|化獸者／瓦伊|[PNG](../assets/portraits/maya/my_huay.png)|[WebP](../assets/portraits/thumbs/maya/my_huay.webp)|
|4×3|尤姆・巴蘭守護者|[PNG](../assets/portraits/maya/my_yum_balam.png)|[WebP](../assets/portraits/thumbs/maya/my_yum_balam.webp)|
|4×4|什克班|[PNG](../assets/portraits/maya/my_xkeban.png)|[WebP](../assets/portraits/thumbs/maya/my_xkeban.webp)|
|4×5|烏茨・科萊爾|[PNG](../assets/portraits/maya/my_utz_colel.png)|[WebP](../assets/portraits/thumbs/maya/my_utz_colel.webp)|
|5×1|什塔本通花|[PNG](../assets/portraits/maya/my_xtabentun_flower.png)|[WebP](../assets/portraits/thumbs/maya/my_xtabentun_flower.webp)|
|5×2|查卡姆多刺仙人掌|[PNG](../assets/portraits/maya/my_tzacam.png)|[WebP](../assets/portraits/thumbs/maya/my_tzacam.webp)|
|5×3|化獸山羊|[PNG](../assets/portraits/maya/my_huay_chivo.png)|[WebP](../assets/portraits/thumbs/maya/my_huay_chivo.webp)|
|5×4|埃克・楚亞與可可商路|[PNG](../assets/portraits/maya/my_ek_chuah_branch.png)|[WebP](../assets/portraits/thumbs/maya/my_ek_chuah_branch.webp)|
|5×5|埃克・楚亞|[PNG](../assets/portraits/maya/my_ek_chuah.png)|[WebP](../assets/portraits/thumbs/maya/my_ek_chuah.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 碎陶求雨節 (Pa Puul, 猶加敦地方的求雨活動); 瓦希科爾收穫儀式 (Wajikol, 玉米收成時的地方感謝); 十三天與九地的神靈稱群 (Sky and underworld groups, INAH 博物館展廳中的地方概述); 奧什拉洪提庫 (Oxlahuntikú, 十三重天的神靈稱群); 博隆提庫 (Bolontikú, 九層地下的神靈稱群)
Row 2: 阿・普奇／尤姆・基米爾 (Ah Puch / Yum Kimil, 猶加敦死亡領主的異名); 帕倫克三神與十字神殿群 (Palenque Triad and Cross Group, 古典王權銘文中的地方守護神); 三神始祖女神（推定） (Triad Progenitor, 十字神殿銘文的研究讀法); 帕倫克第一神 GI (Palenque GI, 十字神殿的天界守護神); 帕倫克第二神 GII (Unen-K’awiil / GII, 嫩玉米與王統的守護)
Row 3: 帕倫克第三神 GIII (Palenque GIII, 夜行豹形太陽與冥府); 十字神殿 (Temple of the Cross, 帕倫克 GI 的祭所); 十字葉神殿 (Temple of the Foliated Cross, 帕倫克 GII 的祭所); 太陽神殿 (Temple of the Sun, 帕倫克 GIII 的祭所); 猶加敦與金塔納羅奧口述異靈 (Yucatec oral supernatural beings, 當代地方傳說與山林空間)
Row 4: 什塔拜 (Xtabay, 夜間在木棉樹旁現身的女靈); 化獸者／瓦伊 (Huaay / Huay, 地方口述的變形人物); 尤姆・巴蘭守護者 (Yum Balam, 地方村落與田野的守護群); 什克班 (Xkeban, 什塔拜起源傳說中的善心女子); 烏茨・科萊爾 (Utz-Colel, 同一版本中外表端正而冷酷的女子)
Row 5: 什塔本通花 (Xtabentún flower, 什克班故事中的香花); 查卡姆多刺仙人掌 (Tzacam cactus, 烏茨・科萊爾故事的反襯); 化獸山羊 (Huay Chivo, 化獸者常見的山羊形態); 埃克・楚亞與可可商路 (Ek Chuah and cacao trade, 猶加敦地方的商旅守護信仰); 埃克・楚亞 (Ek Chuah / Ek’ Chuwaah, 商人與可可的守護神)
```

</details>

## 第 119 組

原始圖組 `exec-e9e5fce3-4294-4943-8b77-1f3907d3c582.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|可可與商路|[PNG](../assets/portraits/maya/my_cacao_trade.png)|[WebP](../assets/portraits/thumbs/maya/my_cacao_trade.webp)|
|1×2|雙面神像香爐|[PNG](../assets/portraits/maya/my_chen_mul.png)|[WebP](../assets/portraits/thumbs/maya/my_chen_mul.webp)|
|1×3|商旅啟程前的祈願|[PNG](../assets/portraits/maya/my_trade_prayer.png)|[WebP](../assets/portraits/thumbs/maya/my_trade_prayer.webp)|
|1×4|基里瓜 C 石碑的創世立石|[PNG](../assets/portraits/maya/my_quirigua_creation.png)|[WebP](../assets/portraits/thumbs/maya/my_quirigua_creation.webp)|
|1×5|四阿豪／八庫姆庫日|[PNG](../assets/portraits/maya/my_4_ajaw_date.png)|[WebP](../assets/portraits/thumbs/maya/my_4_ajaw_date.webp)|
|2×1|原初三石火塘|[PNG](../assets/portraits/maya/my_three_hearthstones.png)|[WebP](../assets/portraits/thumbs/maya/my_three_hearthstones.webp)|
|2×2|兩位划舟神|[PNG](../assets/portraits/maya/my_paddler_gods.png)|[WebP](../assets/portraits/thumbs/maya/my_paddler_gods.webp)|
|2×3|美洲豹石座|[PNG](../assets/portraits/maya/my_jaguar_throne.png)|[WebP](../assets/portraits/thumbs/maya/my_jaguar_throne.webp)|
|2×4|鯊魚石座|[PNG](../assets/portraits/maya/my_shark_throne.png)|[WebP](../assets/portraits/thumbs/maya/my_shark_throne.webp)|
|2×5|伊察姆納赫的水石座|[PNG](../assets/portraits/maya/my_water_throne.png)|[WebP](../assets/portraits/thumbs/maya/my_water_throne.webp)|
|3×1|瓦克・昌・阿豪|[PNG](../assets/portraits/maya/my_wak_chan_ajaw.png)|[WebP](../assets/portraits/thumbs/maya/my_wak_chan_ajaw.webp)|
|3×2|古典 L 神與兔子圖像故事|[PNG](../assets/portraits/maya/my_god_l_story.png)|[WebP](../assets/portraits/thumbs/maya/my_god_l_story.webp)|
|3×3|古典 L 神|[PNG](../assets/portraits/maya/my_god_l.png)|[WebP](../assets/portraits/thumbs/maya/my_god_l.webp)|
|3×4|博隆・約克特|[PNG](../assets/portraits/maya/my_bolon_yokte.png)|[WebP](../assets/portraits/thumbs/maya/my_bolon_yokte.webp)|
|3×5|兔子圖爾|[PNG](../assets/portraits/maya/my_tul_rabbit.png)|[WebP](../assets/portraits/thumbs/maya/my_tul_rabbit.webp)|
|4×1|向太陽神申訴|[PNG](../assets/portraits/maya/my_god_l_sungod.png)|[WebP](../assets/portraits/thumbs/maya/my_god_l_sungod.webp)|
|4×2|L 神的商旅圖像|[PNG](../assets/portraits/maya/my_god_l_merchants.png)|[WebP](../assets/portraits/thumbs/maya/my_god_l_merchants.webp)|
|4×3|雨季神話彩繪杯|[PNG](../assets/portraits/maya/my_rain_vessel.png)|[WebP](../assets/portraits/thumbs/maya/my_rain_vessel.webp)|
|4×4|水蓮美洲豹|[PNG](../assets/portraits/maya/my_water_lily_jaguar.png)|[WebP](../assets/portraits/thumbs/maya/my_water_lily_jaguar.webp)|
|4×5|初雨查克|[PNG](../assets/portraits/maya/my_first_rain_chahk.png)|[WebP](../assets/portraits/thumbs/maya/my_first_rain_chahk.webp)|
|5×1|有靈山體|[PNG](../assets/portraits/maya/my_animate_witz.png)|[WebP](../assets/portraits/thumbs/maya/my_animate_witz.webp)|
|5×2|舞蹈死神與瓦伊|[PNG](../assets/portraits/maya/my_dancing_death.png)|[WebP](../assets/portraits/thumbs/maya/my_dancing_death.webp)|
|5×3|山中出現的靈蛇|[PNG](../assets/portraits/maya/my_mountain_serpent.png)|[WebP](../assets/portraits/thumbs/maya/my_mountain_serpent.webp)|
|5×4|抄本式陶器|[PNG](../assets/portraits/maya/my_codex_style.png)|[WebP](../assets/portraits/thumbs/maya/my_codex_style.webp)|
|5×5|卡維爾的王權權杖|[PNG](../assets/portraits/maya/my_kawiil_scepter_story.png)|[WebP](../assets/portraits/thumbs/maya/my_kawiil_scepter_story.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 可可與商路 (Cacao and Maya trade, 食物、儀式與交換的材料); 雙面神像香爐 (Chen Mul incense burner, 查克與商旅神圖像的可能並置); 商旅啟程前的祈願 (Merchants’ prayer, 求行路安全與買賣順利); 基里瓜 C 石碑的創世立石 (Quiriguá Stela C creation account, 古典銘文中的三石火塘); 四阿豪／八庫姆庫日 (4 Ajaw 8 Kumk’u, 創世銘文的神話紀年)
Row 2: 原初三石火塘 (Primordial three-stone hearth, 宇宙中心的立石象徵); 兩位划舟神 (Paddler Gods, 銘文中設立石座的神靈群); 美洲豹石座 (Jaguar stone throne, 第一處神話立石場所); 鯊魚石座 (Shark stone throne, 另一神靈立石地景); 伊察姆納赫的水石座 (Itzamnaah water stone throne, 三石銘文第三處神話座所)
Row 3: 瓦克・昌・阿豪 (Wak Chan Ajaw, 銘文中的監督者名號); 古典 L 神與兔子圖像故事 (God L and the rabbit, 博物館依彩繪器物重建的敘事); 古典 L 神 (God L, 老年、貓頭鷹帽與冥府權勢); 博隆・約克特 (B’olon Yokte’ k’uk, 博物館重建的反抗領頭者); 兔子圖爾 (T’ul the rabbit, 奪走 L 神物件的機敏幫手)
Row 4: 向太陽神申訴 (God L appeals to Sun God, 山中庇護兔子的爭執); L 神的商旅圖像 (God L and merchants, 圖像上的負貨、可可和豹飾); 雨季神話彩繪杯 (Rainy-season myth vessel, 大都會博物館古典瑪雅陶杯); 水蓮美洲豹 (Water Lily Jaguar, 蹲伏於有靈山體上的斑點豹); 初雨查克 (Chahk of First Rain, 帶斧與骷髏石的雨神形像)
Row 5: 有靈山體 (Animate witz mountain, 水蓮美洲豹所處的神話地景); 舞蹈死神與瓦伊 (Dancing death deity and wahy, 蜈蚣節與外突眼的圖像角色); 山中出現的靈蛇 (Serpent emerging from mountain, 與死神互動的圖像靈物); 抄本式陶器 (Codex-style vessel, 黑線乳白底的古典敘事陶器); 卡維爾的王權權杖 (K’awiil scepter and accession, 古典王權圖像與翡翠柄殘件)
```

</details>

## 第 120 組

原始圖組 `exec-448b54cb-e6c7-4d3a-a52b-671caf804f37.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|翡翠蛇首柄殘件|[PNG](../assets/portraits/maya/my_kawiil_jade_handle.png)|[WebP](../assets/portraits/thumbs/maya/my_kawiil_jade_handle.webp)|
|1×2|卡維爾額上的煙與火|[PNG](../assets/portraits/maya/my_kawiil_smoke.png)|[WebP](../assets/portraits/thumbs/maya/my_kawiil_smoke.webp)|
|1×3|化蛇之腿|[PNG](../assets/portraits/maya/my_kawiil_serpent_leg.png)|[WebP](../assets/portraits/thumbs/maya/my_kawiil_serpent_leg.webp)|
|1×4|有生命的權杖神|[PNG](../assets/portraits/maya/my_kawiil_animate.png)|[WebP](../assets/portraits/thumbs/maya/my_kawiil_animate.webp)|
|1×5|登基時「召現」卡維爾|[PNG](../assets/portraits/maya/my_kawiil_accession.png)|[WebP](../assets/portraits/thumbs/maya/my_kawiil_accession.webp)|
|2×1|哈伊納織女與月女傳說|[PNG](../assets/portraits/maya/my_jaina_moon_story.png)|[WebP](../assets/portraits/thumbs/maya/my_jaina_moon_story.webp)|
|2×2|哈伊納島織女陶偶|[PNG](../assets/portraits/maya/my_jaina_weaver.png)|[WebP](../assets/portraits/thumbs/maya/my_jaina_weaver.webp)|
|2×3|伊什切爾的織造與生育|[PNG](../assets/portraits/maya/my_ixchel_weaving.png)|[WebP](../assets/portraits/thumbs/maya/my_ixchel_weaving.webp)|
|2×4|月女|[PNG](../assets/portraits/maya/my_moon_maiden.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_maiden.webp)|
|2×5|大地之主|[PNG](../assets/portraits/maya/my_earth_grandfather.png)|[WebP](../assets/portraits/thumbs/maya/my_earth_grandfather.webp)|
|3×1|隱日|[PNG](../assets/portraits/maya/my_hidden_sun.png)|[WebP](../assets/portraits/thumbs/maya/my_hidden_sun.webp)|
|3×2|蜂鳥與菸草花|[PNG](../assets/portraits/maya/my_hummingbird_lure.png)|[WebP](../assets/portraits/thumbs/maya/my_hummingbird_lure.webp)|
|3×3|黑曜石占視鏡|[PNG](../assets/portraits/maya/my_obsidian_mirror.png)|[WebP](../assets/portraits/thumbs/maya/my_obsidian_mirror.webp)|
|3×4|雷之主|[PNG](../assets/portraits/maya/my_lord_lightning.png)|[WebP](../assets/portraits/thumbs/maya/my_lord_lightning.webp)|
|3×5|龜與蟹的逃亡變形|[PNG](../assets/portraits/maya/my_turtle_crab_escape.png)|[WebP](../assets/portraits/thumbs/maya/my_turtle_crab_escape.webp)|
|4×1|蜻蜓與十三木段|[PNG](../assets/portraits/maya/my_dragonfly_thirteen.png)|[WebP](../assets/portraits/thumbs/maya/my_dragonfly_thirteen.webp)|
|4×2|月女的再現|[PNG](../assets/portraits/maya/my_moon_return.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_return.webp)|
|4×3|背帶織機與宇宙連結|[PNG](../assets/portraits/maya/my_loom_cosmos.png)|[WebP](../assets/portraits/thumbs/maya/my_loom_cosmos.webp)|
|4×4|幼豹與查克的誕生圖景|[PNG](../assets/portraits/maya/my_baby_jaguar_vessel.png)|[WebP](../assets/portraits/thumbs/maya/my_baby_jaguar_vessel.webp)|
|4×5|神性幼豹|[PNG](../assets/portraits/maya/my_baby_jaguar.png)|[WebP](../assets/portraits/thumbs/maya/my_baby_jaguar.webp)|
|5×1|舞動的年輕查克|[PNG](../assets/portraits/maya/my_young_chahk.png)|[WebP](../assets/portraits/thumbs/maya/my_young_chahk.webp)|
|5×2|生機山體|[PNG](../assets/portraits/maya/my_baby_mountain.png)|[WebP](../assets/portraits/thumbs/maya/my_baby_mountain.webp)|
|5×3|靠近幼豹的死神|[PNG](../assets/portraits/maya/my_baby_deathgod.png)|[WebP](../assets/portraits/thumbs/maya/my_baby_deathgod.webp)|
|5×4|夜螢|[PNG](../assets/portraits/maya/my_baby_firefly.png)|[WebP](../assets/portraits/thumbs/maya/my_baby_firefly.webp)|
|5×5|斑尾小狗|[PNG](../assets/portraits/maya/my_baby_dog.png)|[WebP](../assets/portraits/thumbs/maya/my_baby_dog.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 翡翠蛇首柄殘件 (Jade serpent-head handle, 博物館藏可能的權杖下部); 卡維爾額上的煙與火 (K’awiil smoking forehead, 玉斧、火炬或菸卷的額飾); 化蛇之腿 (K’awiil serpent leg, 閃電神的一腿蛇形圖像); 有生命的權杖神 (Animate scepter deity, 王權儀式中的神靈參與者); 登基時「召現」卡維爾 (Conjuring K’awiil, 王與女王握杖的即位隱喻)
Row 2: 哈伊納織女與月女傳說 (Jaina weaver and Moon Maiden, 館藏陶偶引出的地方起源故事); 哈伊納島織女陶偶 (Jaina weaver figurine, 背帶織機與蜂鳥的墓葬供品); 伊什切爾的織造與生育 (Ixchel, weaving and childbirth, 月神的後期地方職能); 月女 (Moon Maiden, 住在洞穴、從事織造的少女); 大地之主 (Lord of Earth, 月女的祖父與禁令制定者)
Row 3: 隱日 (Hidden Sun, 能化蜂鳥的青年獵鹿者); 蜂鳥與菸草花 (Hummingbird and tobacco flowers, 隱日接近月女的化身情節); 黑曜石占視鏡 (Obsidian divination mirror, 祖父尋找逃亡者的器物); 雷之主 (Lord Lightning, 大地之主的兄弟); 龜與蟹的逃亡變形 (Turtle and crab escape, 雷擊時隱日與月女的變身)
Row 4: 蜻蜓與十三木段 (Dragonflies and thirteen logs, 尋回月女遺骸的復生準備); 月女的再現 (Moon Maiden returns, 第十三木段中的重生); 背帶織機與宇宙連結 (Backstrap loom and cosmos, 織線、祖先與持續活傳統); 幼豹與查克的誕生圖景 (Baby Jaguar myth vessel, 古典陶杯上的雨、腐朽與新生); 神性幼豹 (Supernatural Baby Jaguar, 臥在山體上的新生命角色)
Row 5: 舞動的年輕查克 (Young Chahk in motion, 持斧、活石的雨神形像); 生機山體 (Living mountain / witz, 幼豹臥處的山靈); 靠近幼豹的死神 (Death deity near infant jaguar, 腐朽與再生的夜間角色); 夜螢 (Firefly companion, 持炬或煙卷的暗夜昆蟲); 斑尾小狗 (Spotted-tail dog, 死神旁的夜間伴獸)
```

</details>

## 第 121 組

原始圖組 `exec-1caff2e4-3265-4ac8-a831-a426de2cfb91.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|主鳥神雙腔哨笛陶器|[PNG](../assets/portraits/maya/my_bird_whistle.png)|[WebP](../assets/portraits/thumbs/maya/my_bird_whistle.webp)|
|1×2|跪獻者與包裹|[PNG](../assets/portraits/maya/my_bird_offering.png)|[WebP](../assets/portraits/thumbs/maya/my_bird_offering.webp)|
|1×3|雙腔間攀爬獸|[PNG](../assets/portraits/maya/my_bird_middle_beast.png)|[WebP](../assets/portraits/thumbs/maya/my_bird_middle_beast.webp)|
|1×4|蛇翼與雙頭蛇|[PNG](../assets/portraits/maya/my_bird_serpent_wings.png)|[WebP](../assets/portraits/thumbs/maya/my_bird_serpent_wings.webp)|
|1×5|注水後的鳥鳴|[PNG](../assets/portraits/maya/my_bird_water_sound.png)|[WebP](../assets/portraits/thumbs/maya/my_bird_water_sound.webp)|
|2×1|主鳥神與伊察姆納赫|[PNG](../assets/portraits/maya/my_bird_itzamnaaj.png)|[WebP](../assets/portraits/thumbs/maya/my_bird_itzamnaaj.webp)|
|2×2|拉坎東納哈創世口述|[PNG](../assets/portraits/maya/my_lacandon_creation.png)|[WebP](../assets/portraits/thumbs/maya/my_lacandon_creation.webp)|
|2×3|卡科奇|[PNG](../assets/portraits/maya/my_kakoch.png)|[WebP](../assets/portraits/thumbs/maya/my_kakoch.webp)|
|2×4|蘇昆基尤姆|[PNG](../assets/portraits/maya/my_sukunkyum.png)|[WebP](../assets/portraits/thumbs/maya/my_sukunkyum.webp)|
|2×5|阿・基揚托|[PNG](../assets/portraits/maya/my_ah_kyantho.png)|[WebP](../assets/portraits/thumbs/maya/my_ah_kyantho.webp)|
|3×1|哈查基尤姆|[PNG](../assets/portraits/maya/my_hachakyum.png)|[WebP](../assets/portraits/thumbs/maya/my_hachakyum.webp)|
|3×2|花中誕生的三神|[PNG](../assets/portraits/maya/my_flower_birth.png)|[WebP](../assets/portraits/thumbs/maya/my_flower_birth.webp)|
|3×3|哈伊納花中老者陶偶|[PNG](../assets/portraits/maya/my_jaina_flower_oldgod.png)|[WebP](../assets/portraits/thumbs/maya/my_jaina_flower_oldgod.webp)|
|3×4|哈查基尤姆的七層世界|[PNG](../assets/portraits/maya/my_lacandon_realms.png)|[WebP](../assets/portraits/thumbs/maya/my_lacandon_realms.webp)|
|3×5|拉坎東五層天空|[PNG](../assets/portraits/maya/my_lacandon_five_heavens.png)|[WebP](../assets/portraits/thumbs/maya/my_lacandon_five_heavens.webp)|
|4×1|伊察納|[PNG](../assets/portraits/maya/my_itsana.png)|[WebP](../assets/portraits/thumbs/maya/my_itsana.webp)|
|4×2|基因|[PNG](../assets/portraits/maya/my_lacandon_kin.png)|[WebP](../assets/portraits/thumbs/maya/my_lacandon_kin.webp)|
|4×3|阿・基因・喬布|[PNG](../assets/portraits/maya/my_ah_kin_chob.png)|[WebP](../assets/portraits/thumbs/maya/my_ah_kin_chob.webp)|
|4×4|地面與洞穴神靈|[PNG](../assets/portraits/maya/my_lacandon_earth_caves.png)|[WebP](../assets/portraits/thumbs/maya/my_lacandon_earth_caves.webp)|
|4×5|曼薩貝克|[PNG](../assets/portraits/maya/my_mensabak.png)|[WebP](../assets/portraits/thumbs/maya/my_mensabak.webp)|
|5×1|伊察・諾・庫赫|[PNG](../assets/portraits/maya/my_itza_noh_kuh.png)|[WebP](../assets/portraits/thumbs/maya/my_itza_noh_kuh.webp)|
|5×2|卡南・卡什|[PNG](../assets/portraits/maya/my_kanan_kax.png)|[WebP](../assets/portraits/thumbs/maya/my_kanan_kax.webp)|
|5×3|基辛|[PNG](../assets/portraits/maya/my_kisin.png)|[WebP](../assets/portraits/thumbs/maya/my_kisin.webp)|
|5×4|古典球戲的冥界與再生|[PNG](../assets/portraits/maya/my_classic_ball_cosmos.png)|[WebP](../assets/portraits/thumbs/maya/my_classic_ball_cosmos.webp)|
|5×5|皮茨球戲|[PNG](../assets/portraits/maya/my_pitz.png)|[WebP](../assets/portraits/thumbs/maya/my_pitz.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 主鳥神雙腔哨笛陶器 (Principal Bird Deity whistling vessel, 西元四至五世紀的儀式器物); 跪獻者與包裹 (Kneeling figure with offering bundle, 主鳥神前的敬獻姿態); 雙腔間攀爬獸 (Climbing feline or simian, 身分難定的第三個角色); 蛇翼與雙頭蛇 (Serpent wings and two-headed snake, 主鳥神的古典圖像特徵); 注水後的鳥鳴 (Water-activated whistle, 鳥首內藏的球形氣室)
Row 2: 主鳥神與伊察姆納赫 (PBD and Itzamnaaj, 可能的鳥形顯現或共靈); 拉坎東納哈創世口述 (Nahá Lacandon creation account, 與基切《Popol Wuj》分開的活傳統); 卡科奇 (Ka’k’och, 納哈口述中的至高創造者); 蘇昆基尤姆 (Sukunkyum, 花中三兄弟之一); 阿・基揚托 (Ah Kyantho’, 花中三兄弟之一)
Row 3: 哈查基尤姆 (Hachakyum, 最小兄弟、我們真正的父親); 花中誕生的三神 (Three deities born from a flower, 拉坎東創世意象); 哈伊納花中老者陶偶 (Jaina elder emerging from flower, 館藏出土古典器物); 哈查基尤姆的七層世界 (Seven levels in Nahá cosmology, 五天、一人界、一冥界); 拉坎東五層天空 (Five heavens, 七層中的上五層)
Row 4: 伊察納 (Itsana, 納哈天空神名); 基因 (K’in, 納哈天空中的神名); 阿・基因・喬布 (Ah K’in Chob, 玉米神、哈查基尤姆的女婿); 地面與洞穴神靈 (Earth and cave deities, 人群及地方神共處的一層); 曼薩貝克 (Mensabäk, 納哈洞穴神名)
Row 5: 伊察・諾・庫赫 (Itza Noh K’uh, 納哈洞穴神名); 卡南・卡什 (Känän K’ax, 納哈洞穴神名); 基辛 (Kisin, 納哈口述的地下界領主); 古典球戲的冥界與再生 (Classic ballgame and cosmic renewal, 銘文、石階與玉米神復生); 皮茨球戲 (Pitz ballgame, 古典銘文的球戲名稱)
```

</details>

## 第 122 組

原始圖組 `exec-9755ea0e-4d73-4512-98c8-8ad3eb13391f.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|伊克・瓦伊納爾|[PNG](../assets/portraits/maya/my_ik_waynal.png)|[WebP](../assets/portraits/thumbs/maya/my_ik_waynal.webp)|
|1×2|雅什哈爾・維茨納爾|[PNG](../assets/portraits/maya/my_yaxhaal_witznal.png)|[WebP](../assets/portraits/thumbs/maya/my_yaxhaal_witznal.webp)|
|1×3|三次神話黎明|[PNG](../assets/portraits/maya/my_three_dawns.png)|[WebP](../assets/portraits/thumbs/maya/my_three_dawns.webp)|
|1×4|斬首而甦醒的三神|[PNG](../assets/portraits/maya/my_three_beheaded.png)|[WebP](../assets/portraits/thumbs/maya/my_three_beheaded.webp)|
|1×5|淡水蓮蛇神|[PNG](../assets/portraits/maya/my_waterlily_serpent.png)|[WebP](../assets/portraits/thumbs/maya/my_waterlily_serpent.webp)|
|2×1|拉卡姆通領主之球|[PNG](../assets/portraits/maya/my_lakamtuun_ball.png)|[WebP](../assets/portraits/thumbs/maya/my_lakamtuun_ball.webp)|
|2×2|托尼納 727 年球戲石板|[PNG](../assets/portraits/maya/my_tonina_panel.png)|[WebP](../assets/portraits/thumbs/maya/my_tonina_panel.webp)|
|2×3|尤克努姆・托克・卡維爾|[PNG](../assets/portraits/maya/my_yuknoom_took.png)|[WebP](../assets/portraits/thumbs/maya/my_yuknoom_took.webp)|
|2×4|基尼奇・巴克納爾・查克|[PNG](../assets/portraits/maya/my_kinich_baaknal.png)|[WebP](../assets/portraits/thumbs/maya/my_kinich_baaknal.webp)|
|2×5|基尼奇・伊恰克・查帕特|[PNG](../assets/portraits/maya/my_kinich_ichaak.png)|[WebP](../assets/portraits/thumbs/maya/my_kinich_ichaak.webp)|
|3×1|橡膠球與開球奉獻|[PNG](../assets/portraits/maya/my_rubber_ball.png)|[WebP](../assets/portraits/thumbs/maya/my_rubber_ball.webp)|
|3×2|球戲與政治結盟|[PNG](../assets/portraits/maya/my_ball_alliance.png)|[WebP](../assets/portraits/thumbs/maya/my_ball_alliance.webp)|
|3×3|胡納布・庫|[PNG](../assets/portraits/maya/my_hunab_ku.png)|[WebP](../assets/portraits/thumbs/maya/my_hunab_ku.webp)|
|3×4|殖民傳教文本的語境|[PNG](../assets/portraits/maya/my_hunab_colonial.png)|[WebP](../assets/portraits/thumbs/maya/my_hunab_colonial.webp)|
|3×5|前殖民起源仍有爭論|[PNG](../assets/portraits/maya/my_hunab_uncertain.png)|[WebP](../assets/portraits/thumbs/maya/my_hunab_uncertain.webp)|
|4×1|德勒斯登金星圖像三層|[PNG](../assets/portraits/maya/my_dresden_venus_scene.png)|[WebP](../assets/portraits/thumbs/maya/my_dresden_venus_scene.webp)|
|4×2|金星五百八十四日週期|[PNG](../assets/portraits/maya/my_venus_584.png)|[WebP](../assets/portraits/thumbs/maya/my_venus_584.webp)|
|4×3|晨星的凶兆|[PNG](../assets/portraits/maya/my_venus_morning.png)|[WebP](../assets/portraits/thumbs/maya/my_venus_morning.webp)|
|4×4|上層傾器金星神|[PNG](../assets/portraits/maya/my_venus_pour.png)|[WebP](../assets/portraits/thumbs/maya/my_venus_pour.webp)|
|4×5|卡克・圖納爾|[PNG](../assets/portraits/maya/my_kak_tunal.png)|[WebP](../assets/portraits/thumbs/maya/my_kak_tunal.webp)|
|5×1|金星圖的受擊者|[PNG](../assets/portraits/maya/my_venus_victim.png)|[WebP](../assets/portraits/thumbs/maya/my_venus_victim.webp)|
|5×2|德勒斯登月女神曆|[PNG](../assets/portraits/maya/my_dresden_moon.png)|[WebP](../assets/portraits/thumbs/maya/my_dresden_moon.webp)|
|5×3|「白色夫人」字形|[PNG](../assets/portraits/maya/my_moon_white_lady.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_white_lady.webp)|
|5×4|月女神的醫治面|[PNG](../assets/portraits/maya/my_moon_healing.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_healing.webp)|
|5×5|頸上的疾病鳥|[PNG](../assets/portraits/maya/my_moon_illness_birds.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_illness_birds.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. Transparent alpha in all spaces between the medallions is essential. Absolutely no checkerboard, no texture, no paper behind the circles. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:

Each numbered cell is a separate illustration. Keep exactly in that order. Row one ends at the blue serpent. Row two ends with the young king in gold. No characters or labels outside or inside icons except for the subjects themselves.
Row 1: Cell 1 Ik Waynal dark jade cave pool, scenery only; Cell 2 Yaxhaal Witznal a maize stalk sprouting on a holy mountain; Cell 3 Three suns rising over pyramid; Cell 4 Three divine ballplayers together; Cell 5 Blue water-lily serpent holding a white lily alone
Row 2: Cell 1 Solemn Lakamtuun Lord's face on rubber ball; Cell 2 ancient stone carving of two ballplayers in profile; Cell 3 King Yuknoom with turquoise feathers; Cell 4 King K'inich with red feathers and ball; Cell 5 Young K'inich Ich'aak Chapat with gold headdress
Row 3: Cell 1 Incense rises from a sacred game ball on altar, no people; Cell 2 two chiefs joining hands in alliance; Cell 3 Hunab Ku, golden divine radiance above jungle; Cell 4 Spanish colonial mission church and book; Cell 5 Elder Maya scholar studying two different ancient stone panels
Row 4: Cell 1 Mayan Dresden astronomical codex opened with three painted registers; Cell 2 Venus astronomical orbital cycle over a pyramid; Cell 3 foreboding brilliant star in dark red dawn sky; Cell 4 Venus deity pours a jar of water; Cell 5 Kak Tunal, regal warrior deity with fiery stone
Row 5: Cell 1 Maya nobleman holding a shield reflecting a brilliant star; Cell 2 Moon goddess surrounded by phases of moon; Cell 3 White Lady, ivory carved female head with crescent; Cell 4 Maya healing goddess holding green medicinal herbs; Cell 5 Maya lady in jade necklace with dark bird on shoulder
```

</details>

## 第 123 組

原始圖組 `exec-8b5c8f74-caa0-4c54-86b8-e48059a8eb81.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|背負死神的月女神|[PNG](../assets/portraits/maya/my_moon_death_burden.png)|[WebP](../assets/portraits/thumbs/maya/my_moon_death_burden.webp)|
|1×2|基尼奇・哈納布・帕卡爾|[PNG](../assets/portraits/maya/my_pakal.png)|[WebP](../assets/portraits/thumbs/maya/my_pakal.webp)|
|1×3|銘文神殿與石棺|[PNG](../assets/portraits/maya/my_temple_inscriptions.png)|[WebP](../assets/portraits/thumbs/maya/my_temple_inscriptions.webp)|
|1×4|帕卡爾石棺世界樹|[PNG](../assets/portraits/maya/my_pakal_worldtree.png)|[WebP](../assets/portraits/thumbs/maya/my_pakal_worldtree.webp)|
|1×5|帕卡爾化為玉米神的再生|[PNG](../assets/portraits/maya/my_pakal_maize_rebirth.png)|[WebP](../assets/portraits/thumbs/maya/my_pakal_maize_rebirth.webp)|
|2×1|帕卡爾玉製喪葬面具|[PNG](../assets/portraits/maya/my_pakal_jade_mask.png)|[WebP](../assets/portraits/thumbs/maya/my_pakal_jade_mask.webp)|
|2×2|紅后察克布・阿豪|[PNG](../assets/portraits/maya/my_red_queen.png)|[WebP](../assets/portraits/thumbs/maya/my_red_queen.webp)|
|2×3|基尼奇・坎・巴拉姆二世|[PNG](../assets/portraits/maya/my_kan_bahlam_ii.png)|[WebP](../assets/portraits/thumbs/maya/my_kan_bahlam_ii.webp)|
|2×4|瑪雅無螫蜂與阿・穆森・卡布|[PNG](../assets/portraits/maya/my_bee_tradition.png)|[WebP](../assets/portraits/thumbs/maya/my_bee_tradition.webp)|
|2×5|阿・穆森・卡布|[PNG](../assets/portraits/maya/my_ah_muzen_cab.png)|[WebP](../assets/portraits/thumbs/maya/my_ah_muzen_cab.webp)|
|3×1|瑪雅無螫蜂|[PNG](../assets/portraits/maya/my_melipona.png)|[WebP](../assets/portraits/thumbs/maya/my_melipona.webp)|
|3×2|霍邦蜂巢木筒|[PNG](../assets/portraits/maya/my_jobon.png)|[WebP](../assets/portraits/thumbs/maya/my_jobon.webp)|
|3×3|馬德里抄本的蜂蜜記載|[PNG](../assets/portraits/maya/my_madrid_bees.png)|[WebP](../assets/portraits/thumbs/maya/my_madrid_bees.webp)|
|3×4|蜂蜜的祭儀用途|[PNG](../assets/portraits/maya/my_honey_offerings.png)|[WebP](../assets/portraits/thumbs/maya/my_honey_offerings.webp)|
|3×5|墨西哥瑪雅抄本金星四相|[PNG](../assets/portraits/maya/my_mexico_venus_cycle.png)|[WebP](../assets/portraits/thumbs/maya/my_mexico_venus_cycle.webp)|
|4×1|殘存十葉|[PNG](../assets/portraits/maya/my_mexico_ten_leaves.png)|[WebP](../assets/portraits/thumbs/maya/my_mexico_ten_leaves.webp)|
|4×2|金星四相|[PNG](../assets/portraits/maya/my_mexico_four_phases.png)|[WebP](../assets/portraits/thumbs/maya/my_mexico_four_phases.webp)|
|4×3|金星神與受擊對象|[PNG](../assets/portraits/maya/my_mexico_victim.png)|[WebP](../assets/portraits/thumbs/maya/my_mexico_victim.webp)|
|4×4|日期字形與距離數|[PNG](../assets/portraits/maya/my_mexico_day_column.png)|[WebP](../assets/portraits/thumbs/maya/my_mexico_day_column.webp)|
|4×5|《巴卡布儀式書》|[PNG](../assets/portraits/maya/my_bacabs_ritual.png)|[WebP](../assets/portraits/thumbs/maya/my_bacabs_ritual.webp)|
|5×1|四方巴卡布與療病呼喚|[PNG](../assets/portraits/maya/my_bacabs_four_invocation.png)|[WebP](../assets/portraits/thumbs/maya/my_bacabs_four_invocation.webp)|
|5×2|伊什・洪・阿豪|[PNG](../assets/portraits/maya/my_ix_hun_ahau.png)|[WebP](../assets/portraits/thumbs/maya/my_ix_hun_ahau.webp)|
|5×3|疾病與淨化咒文|[PNG](../assets/portraits/maya/my_bacabs_medicine.png)|[WebP](../assets/portraits/thumbs/maya/my_bacabs_medicine.webp)|
|5×4|普林斯頓館藏手稿|[PNG](../assets/portraits/maya/my_bacabs_manuscript.png)|[WebP](../assets/portraits/thumbs/maya/my_bacabs_manuscript.webp)|
|5×5|書名不等於全部巴卡布神話|[PNG](../assets/portraits/maya/my_bacabs_not_cosmology.png)|[WebP](../assets/portraits/thumbs/maya/my_bacabs_not_cosmology.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 背負死神的月女神 (Moon Goddess carrying death, 醫治與病死並置); 基尼奇・哈納布・帕卡爾 (K’inich Janaab’ Pakal, 帕倫克王、石棺圖像的核心人物); 銘文神殿與石棺 (Temple of the Inscriptions, 帕卡爾墓室的考古場所); 帕卡爾石棺世界樹 (World Tree on Pakal lid, 連接天、地、地下的圖像軸); 帕卡爾化為玉米神的再生 (Pakal as Maize God reborn, 亡王下冥界又升回神域的象徵)
Row 2: 帕卡爾玉製喪葬面具 (Pakal funerary jade mask, 王室葬儀的神聖化物件); 紅后察克布・阿豪 (Lady Tz’akbu Ajaw / Red Queen, 帕卡爾的王后); 基尼奇・坎・巴拉姆二世 (K’inich Kan Bahlam II, 帕卡爾之子、十字神殿群興建者); 瑪雅無螫蜂與阿・穆森・卡布 (Maya stingless bees and Ah Muzen Cab, 抄本、沿海神像與今日養蜂); 阿・穆森・卡布 (Ah Muzen Cab, 東海岸下降蜂神圖像)
Row 3: 瑪雅無螫蜂 (Melipona stingless bees, 蜂蜜與蠟的活傳統); 霍邦蜂巢木筒 (Jobón hive, 石蓋可見於考古出土); 馬德里抄本的蜂蜜記載 (Madrid Codex bee passages, 食物、交易與儀式材料); 蜂蜜的祭儀用途 (Honey in ritual life, 社群供奉與交換); 墨西哥瑪雅抄本金星四相 (Maya Codex of Mexico Venus phases, 圖像占候與祭儀時序)
Row 4: 殘存十葉 (Ten surviving folios, 首八頁與末兩頁已失); 金星四相 (Four phases of Venus, 每相有不同擬人神); 金星神與受擊對象 (Venus deity and victim, 凶兆影響的群體或自然對象); 日期字形與距離數 (Date glyphs and interval numerals, 相位持續日數的抄本記法); 《巴卡布儀式書》 (Ritual of the Bacabs, 猶加敦瑪雅語治病咒文手稿)
Row 5: 四方巴卡布與療病呼喚 (Four Bacabs in healing invocations, 天地方位進入療病場景); 伊什・洪・阿豪 (Ix Hun Ahau, 療病文獻中的女性神格); 疾病與淨化咒文 (Illness and purification incantations, 祭儀語言與醫療知識交疊); 普林斯頓館藏手稿 (Princeton Ritual manuscript, 殖民時期的傳承載體); 書名不等於全部巴卡布神話 (Text title versus deity system, 療病資料與承天傳統分層)
```

</details>

## 第 124 組

原始圖組 `exec-3708f830-21b6-4071-98bd-7c481f258202.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|猶加敦林主與米爾帕供奉|[PNG](../assets/portraits/maya/my_yum_kaax_tradition.png)|[WebP](../assets/portraits/thumbs/maya/my_yum_kaax_tradition.webp)|
|1×2|尤姆・卡什／林主|[PNG](../assets/portraits/maya/my_yum_kaax.png)|[WebP](../assets/portraits/thumbs/maya/my_yum_kaax.webp)|
|1×3|尤姆・伊克／風主|[PNG](../assets/portraits/maya/my_yum_ik.png)|[WebP](../assets/portraits/thumbs/maya/my_yum_ik.webp)|
|1×4|尤姆・查克／雨主|[PNG](../assets/portraits/maya/my_yum_chaak.png)|[WebP](../assets/portraits/thumbs/maya/my_yum_chaak.webp)|
|1×5|米爾帕麵餅供奉|[PNG](../assets/portraits/maya/my_waajil_kool.png)|[WebP](../assets/portraits/thumbs/maya/my_waajil_kool.webp)|
|2×1|林主與玉米神的辨名差異|[PNG](../assets/portraits/maya/my_yum_kaax_caution.png)|[WebP](../assets/portraits/thumbs/maya/my_yum_kaax_caution.webp)|
|2×2|伊什塔布「自殺女神」之辨|[PNG](../assets/portraits/maya/my_ixtab_question.png)|[WebP](../assets/portraits/thumbs/maya/my_ixtab_question.webp)|
|2×3|早期「吊繩女神」讀法|[PNG](../assets/portraits/maya/my_ixtab_old_reading.png)|[WebP](../assets/portraits/thumbs/maya/my_ixtab_old_reading.webp)|
|2×4|近年史料重審|[PNG](../assets/portraits/maya/my_ixtab_review.png)|[WebP](../assets/portraits/thumbs/maya/my_ixtab_review.webp)|
|2×5|伊什塔布與什塔拜不可混名|[PNG](../assets/portraits/maya/my_ixtab_not_xtabay.png)|[WebP](../assets/portraits/thumbs/maya/my_ixtab_not_xtabay.webp)|
|3×1|雅克斯奇蘭門楣三聯敘事|[PNG](../assets/portraits/maya/my_yaxchilan_ritual.png)|[WebP](../assets/portraits/thumbs/maya/my_yaxchilan_ritual.webp)|
|3×2|卡巴爾・朔克夫人|[PNG](../assets/portraits/maya/my_lady_xook.png)|[WebP](../assets/portraits/thumbs/maya/my_lady_xook.webp)|
|3×3|伊察姆納赫・巴拉姆二世|[PNG](../assets/portraits/maya/my_shield_jaguar.png)|[WebP](../assets/portraits/thumbs/maya/my_shield_jaguar.webp)|
|3×4|門楣 24：穿舌放血|[PNG](../assets/portraits/maya/my_lintel24_blood.png)|[WebP](../assets/portraits/thumbs/maya/my_lintel24_blood.webp)|
|3×5|門楣 25：幻視之蛇|[PNG](../assets/portraits/maya/my_lintel25_serpent.png)|[WebP](../assets/portraits/thumbs/maya/my_lintel25_serpent.webp)|
|4×1|蛇口所現人物的身分問題|[PNG](../assets/portraits/maya/my_lintel25_ancestor.png)|[WebP](../assets/portraits/thumbs/maya/my_lintel25_ancestor.webp)|
|4×2|門楣 26：豹盔與王權|[PNG](../assets/portraits/maya/my_lintel26_helmet.png)|[WebP](../assets/portraits/thumbs/maya/my_lintel26_helmet.webp)|
|4×3|《拉比納爾勇士》舞劇|[PNG](../assets/portraits/maya/my_rabinal_achi.png)|[WebP](../assets/portraits/thumbs/maya/my_rabinal_achi.webp)|
|4×4|拉比納爾勇士|[PNG](../assets/portraits/maya/my_rabinal_prince.png)|[WebP](../assets/portraits/thumbs/maya/my_rabinal_prince.webp)|
|4×5|基切勇士|[PNG](../assets/portraits/maya/my_kiche_prince.png)|[WebP](../assets/portraits/thumbs/maya/my_kiche_prince.webp)|
|5×1|霍卜・托赫王|[PNG](../assets/portraits/maya/my_job_toj.png)|[WebP](../assets/portraits/thumbs/maya/my_job_toj.webp)|
|5×2|阿奇・蒙侍者|[PNG](../assets/portraits/maya/my_achij_mun.png)|[WebP](../assets/portraits/thumbs/maya/my_achij_mun.webp)|
|5×3|綠羽母親|[PNG](../assets/portraits/maya/my_green_feather_mother.png)|[WebP](../assets/portraits/thumbs/maya/my_green_feather_mother.webp)|
|5×4|卡胡尤布要塞|[PNG](../assets/portraits/maya/my_kajyub.png)|[WebP](../assets/portraits/thumbs/maya/my_kajyub.webp)|
|5×5|十三鷹與十三豹|[PNG](../assets/portraits/maya/my_rabinal_warriors.png)|[WebP](../assets/portraits/thumbs/maya/my_rabinal_warriors.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 猶加敦林主與米爾帕供奉 (Yum Kaax and milpa offerings, 地方地主、風主與雨主的並列); 尤姆・卡什／林主 (Yumil Kaax / Yum Kaax, 林地或米爾帕地主); 尤姆・伊克／風主 (Yumil Ik’, 米爾帕儀式呼請的風之主人); 尤姆・查克／雨主 (Yumil Chaak, 求雨儀式中的雨之主人); 米爾帕麵餅供奉 (Waajil kool, 田作與地主的互惠儀式)
Row 2: 林主與玉米神的辨名差異 (Forest lord versus Maize God, 不同研究年代的稱呼分歧); 伊什塔布「自殺女神」之辨 (Ixtab identification debated, 舊式圖像辨讀與近年修訂); 早期「吊繩女神」讀法 (Earlier hanging-goddess reading, Schellhas 等舊說); 近年史料重審 (Modern reassessment, 圖像與文獻都不足以確證神格); 伊什塔布與什塔拜不可混名 (Ixtab versus Xtabay, 近代口述異靈另有來源)
Row 3: 雅克斯奇蘭門楣三聯敘事 (Yaxchilán Lintels 24–26, 王室放血、幻視與統治權); 卡巴爾・朔克夫人 (Lady K’ab’al Xook / Lady Xoc, 雅克斯奇蘭王后與祭儀主角); 伊察姆納赫・巴拉姆二世 (Itzamnaaj B’ahlam II / Shield Jaguar II, 雅克斯奇蘭統治者); 門楣 24：穿舌放血 (Lintel 24 bloodletting, 棘繩、血與樹皮紙); 門楣 25：幻視之蛇 (Lintel 25 vision serpent, 焚紙煙霧與祖靈顯現)
Row 4: 蛇口所現人物的身分問題 (Figure emerging from serpent, 祖靈或王室顯靈的未定辨讀); 門楣 26：豹盔與王權 (Lintel 26 jaguar helmet, 王后為統治者整裝); 《拉比納爾勇士》舞劇 (Rabinal Achí, 王族衝突與祖靈面具的活傳統); 拉比納爾勇士 (Rabinal Achí, 劇中拉比納爾王子); 基切勇士 (K’iche’ Achí, 被捕與受審的劇中王子)
Row 5: 霍卜・托赫王 (Job’ Toj, 拉比納爾劇中王者); 阿奇・蒙侍者 (Achij Mun / Ixoq Mun, 兼具男性與女性特徵的劇中角色); 綠羽母親 (Uchuch Q’uq’ Uchuch Raxon, 舞劇中的母親角色); 卡胡尤布要塞 (Kajyub’, 拉比納爾人的區域都城); 十三鷹與十三豹 (Thirteen eagles and thirteen jaguars, 卡胡尤布戰士的舞台象徵)
```

</details>

## 第 125 組

原始圖組 `exec-751a71a5-31f8-49eb-9bd0-e66c3497dffd.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|祖靈拉哈瓦萊斯與面具|[PNG](../assets/portraits/maya/my_rabinal_masks.png)|[WebP](../assets/portraits/thumbs/maya/my_rabinal_masks.webp)|
|1×2|一月二十五日聖保祿節演出|[PNG](../assets/portraits/maya/my_rabinal_festival.png)|[WebP](../assets/portraits/thumbs/maya/my_rabinal_festival.webp)|
|1×3|《卡克奇克爾編年史》起源敘事|[PNG](../assets/portraits/maya/my_kaqchikel_annals.png)|[WebP](../assets/portraits/thumbs/maya/my_kaqchikel_annals.webp)|
|1×4|卡卡維茨|[PNG](../assets/portraits/maya/my_gagavitz.png)|[WebP](../assets/portraits/thumbs/maya/my_gagavitz.webp)|
|1×5|薩克特卡烏|[PNG](../assets/portraits/maya/my_zactecauh.png)|[WebP](../assets/portraits/thumbs/maya/my_zactecauh.webp)|
|2×1|四個圖蘭|[PNG](../assets/portraits/maya/my_four_tulans.png)|[WebP](../assets/portraits/thumbs/maya/my_four_tulans.webp)|
|2×2|黑曜石初人|[PNG](../assets/portraits/maya/my_annals_obsidian.png)|[WebP](../assets/portraits/thumbs/maya/my_annals_obsidian.webp)|
|2×3|帕希爾的郊狼與烏鴉|[PNG](../assets/portraits/maya/my_annals_coyote_crow.png)|[WebP](../assets/portraits/thumbs/maya/my_annals_coyote_crow.webp)|
|2×4|蒂烏・蒂烏|[PNG](../assets/portraits/maya/my_annals_tiuh.png)|[WebP](../assets/portraits/thumbs/maya/my_annals_tiuh.webp)|
|2×5|紅樹杖分開海砂|[PNG](../assets/portraits/maya/my_annals_red_tree.png)|[WebP](../assets/portraits/thumbs/maya/my_annals_red_tree.webp)|
|3×1|薩基・科索爾／森林之心|[PNG](../assets/portraits/maya/my_zakiqoxol.png)|[WebP](../assets/portraits/thumbs/maya/my_zakiqoxol.webp)|
|3×2|科薩希爾與科巴基爾|[PNG](../assets/portraits/maya/my_qoxahil_qobakil.png)|[WebP](../assets/portraits/thumbs/maya/my_qoxahil_qobakil.webp)|
|3×3|不安之地：說話的樹與鳥|[PNG](../assets/portraits/maya/my_annals_forest_voice.png)|[WebP](../assets/portraits/thumbs/maya/my_annals_forest_voice.webp)|
|3×4|南・帕奇玉米感恩儀式|[PNG](../assets/portraits/maya/my_nan_pach.png)|[WebP](../assets/portraits/thumbs/maya/my_nan_pach.webp)|
|3×5|四位祈禱者與四位助手|[PNG](../assets/portraits/maya/my_pach_prayers.png)|[WebP](../assets/portraits/thumbs/maya/my_pach_prayers.webp)|
|4×1|四位玉米教母|[PNG](../assets/portraits/maya/my_pach_godmothers.png)|[WebP](../assets/portraits/thumbs/maya/my_pach_godmothers.webp)|
|4×2|穿傳統服裝的玉米穗|[PNG](../assets/portraits/maya/my_pach_cob.png)|[WebP](../assets/portraits/thumbs/maya/my_pach_cob.webp)|
|4×3|帕奇舞與馬林巴樂|[PNG](../assets/portraits/maya/my_pach_dance.png)|[WebP](../assets/portraits/thumbs/maya/my_pach_dance.webp)|
|4×4|祈禱者的木杖|[PNG](../assets/portraits/maya/my_pach_wooden_staff.png)|[WebP](../assets/portraits/thumbs/maya/my_pach_wooden_staff.webp)|
|4×5|四處十字架的謝恩祈禱|[PNG](../assets/portraits/maya/my_pach_four_crosses.png)|[WebP](../assets/portraits/thumbs/maya/my_pach_four_crosses.webp)|
|5×1|活傳承與保護困境|[PNG](../assets/portraits/maya/my_pach_safeguarding.png)|[WebP](../assets/portraits/thumbs/maya/my_pach_safeguarding.webp)|
|5×2|瑪雅長紀曆|[PNG](../assets/portraits/maya/my_long_count.png)|[WebP](../assets/portraits/thumbs/maya/my_long_count.webp)|
|5×3|金、維納爾、屯、卡屯、巴克屯|[PNG](../assets/portraits/maya/my_long_count_units.png)|[WebP](../assets/portraits/thumbs/maya/my_long_count_units.webp)|
|5×4|十三巴克屯大週期|[PNG](../assets/portraits/maya/my_thirteen_baktun.png)|[WebP](../assets/portraits/thumbs/maya/my_thirteen_baktun.webp)|
|5×5|基里瓜 C 石碑的 4 阿豪 8 庫姆庫|[PNG](../assets/portraits/maya/my_quirigua_date.png)|[WebP](../assets/portraits/thumbs/maya/my_quirigua_date.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 祖靈拉哈瓦萊斯與面具 (Rajawales and masks, 表演中的亡者接觸觀念); 一月二十五日聖保祿節演出 (Saint Paul feast performance, 殖民以後的祭典時序); 《卡克奇克爾編年史》起源敘事 (Annals of the Kaqchikels, 沙希爾家族記錄的平行傳統); 卡卡維茨 (Gagavitz / Qaqawitz, 編年史記述的先祖之一); 薩克特卡烏 (Zactecauh / Saqtekaw, 編年史記述的另一先祖)
Row 2: 四個圖蘭 (Four Tulans, 日出、冥府、日落及神所在的圖蘭); 黑曜石初人 (Obsidian Stone and first people, 造人嘗試中的石與未成人形); 帕希爾的郊狼與烏鴉 (Coyote and Crow at Paxil, 知道玉米所在的動物); 蒂烏・蒂烏 (Tiuh Tiuh, 取來蛇與貘血的動物角色); 紅樹杖分開海砂 (Red-tree staff crossing, 祖先渡海的神話道具)
Row 3: 薩基・科索爾／森林之心 (Zakiqoxol / heart of the forest, 遷徙途中守路的森林靈); 科薩希爾與科巴基爾 (Qoxahil and Qobakil, 先祖途中相遇的異能二人); 不安之地：說話的樹與鳥 (Place of Disquiet, 森林之心退入林後的聲響); 南・帕奇玉米感恩儀式 (Nan Pa’ch ceremony, 馬姆社群豐收後的玉米敬禮); 四位祈禱者與四位助手 (Four prayer sayers and assistants, 以馬姆語獻祈願)
Row 4: 四位玉米教母 (Four ceremonial godmothers, 穿衣玉米穗與安排祭餐); 穿傳統服裝的玉米穗 (Dressed ceremonial corncobs, 收成與繁榮的象徵物); 帕奇舞與馬林巴樂 (Pachitas dance and marimba, 玉米收成的集體表演); 祈禱者的木杖 (Ritual wooden wands, 社群服務與儀式權威象徵); 四處十字架的謝恩祈禱 (Four-cross thanksgiving circuit, 本土玉米敬禮與天主教場域並置)
Row 5: 活傳承與保護困境 (Safeguarding Nan Pa’ch, 長者、語言與代際傳授); 瑪雅長紀曆 (Maya Long Count, 把神話與歷史日期排入連續日數); 金、維納爾、屯、卡屯、巴克屯 (K’in, uinal, tun, katun, baktun, 一日、二十日、三百六十日等層級); 十三巴克屯大週期 (Thirteen-baktun cycle, 一百八十七萬二千日的循環); 基里瓜 C 石碑的 4 阿豪 8 庫姆庫 (Quiriguá Stela C creation date, 本時代遠古創始的石刻曆日)
```

</details>

## 第 126 組

原始圖組 `exec-cd7fa8f1-b76f-4418-b2b5-2134095ff981.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|托爾圖格羅第六號碑|[PNG](../assets/portraits/maya/my_tortuguero_six.png)|[WebP](../assets/portraits/thumbs/maya/my_tortuguero_six.webp)|
|1×2|2012「世界末日」誤讀|[PNG](../assets/portraits/maya/my_2012_not_end.png)|[WebP](../assets/portraits/thumbs/maya/my_2012_not_end.webp)|
|1×3|巴黎瑪雅抄本的殘頁|[PNG](../assets/portraits/maya/my_paris_pages.png)|[WebP](../assets/portraits/thumbs/maya/my_paris_pages.webp)|
|1×4|巴黎抄本的卡屯週期|[PNG](../assets/portraits/maya/my_paris_katun.png)|[WebP](../assets/portraits/thumbs/maya/my_paris_katun.webp)|
|1×5|卡屯守護神與供品|[PNG](../assets/portraits/maya/my_paris_patron.png)|[WebP](../assets/portraits/thumbs/maya/my_paris_patron.webp)|
|2×1|巴黎抄本的查克雨神曆|[PNG](../assets/portraits/maya/my_paris_chaak.png)|[WebP](../assets/portraits/thumbs/maya/my_paris_chaak.webp)|
|2×2|巴黎抄本的動物星象|[PNG](../assets/portraits/maya/my_paris_zodiac.png)|[WebP](../assets/portraits/thumbs/maya/my_paris_zodiac.webp)|
|2×3|龜星象與獵戶座對照|[PNG](../assets/portraits/maya/my_turtle_orion.png)|[WebP](../assets/portraits/thumbs/maya/my_turtle_orion.webp)|
|2×4|野豬星象與昴宿星團|[PNG](../assets/portraits/maya/my_peccary_pleiades.png)|[WebP](../assets/portraits/thumbs/maya/my_peccary_pleiades.webp)|
|2×5|博南帕克王室壁畫|[PNG](../assets/portraits/maya/my_bonampak_murals.png)|[WebP](../assets/portraits/thumbs/maya/my_bonampak_murals.webp)|
|3×1|昌・穆萬王|[PNG](../assets/portraits/maya/my_chan_muwan.png)|[WebP](../assets/portraits/thumbs/maya/my_chan_muwan.webp)|
|3×2|二室的戰爭與戰俘|[PNG](../assets/portraits/maya/my_bonampak_battle.png)|[WebP](../assets/portraits/thumbs/maya/my_bonampak_battle.webp)|
|3×3|壁畫上的野豬星象|[PNG](../assets/portraits/maya/my_bonampak_peccaries.png)|[WebP](../assets/portraits/thumbs/maya/my_bonampak_peccaries.webp)|
|3×4|壁畫上的龜星象|[PNG](../assets/portraits/maya/my_bonampak_turtle.png)|[WebP](../assets/portraits/thumbs/maya/my_bonampak_turtle.webp)|
|3×5|兔夫人|[PNG](../assets/portraits/maya/my_lady_rabbit.png)|[WebP](../assets/portraits/thumbs/maya/my_lady_rabbit.webp)|
|4×1|三室的王室放血謝恩|[PNG](../assets/portraits/maya/my_bonampak_blood.png)|[WebP](../assets/portraits/thumbs/maya/my_bonampak_blood.webp)|
|4×2|今日拉坎東社群與遺址|[PNG](../assets/portraits/maya/my_bonampak_living.png)|[WebP](../assets/portraits/thumbs/maya/my_bonampak_living.webp)|
|4×3|古典戰蛇圖像|[PNG](../assets/portraits/maya/my_war_serpent.png)|[WebP](../assets/portraits/thumbs/maya/my_war_serpent.webp)|
|4×4|王者的戰蛇頭飾|[PNG](../assets/portraits/maya/my_war_serpent_regalia.png)|[WebP](../assets/portraits/thumbs/maya/my_war_serpent_regalia.webp)|
|4×5|蛇口火焰與響尾蛇形|[PNG](../assets/portraits/maya/my_war_serpent_flames.png)|[WebP](../assets/portraits/thumbs/maya/my_war_serpent_flames.webp)|
|5×1|蒂卡爾神殿門楣戰蛇|[PNG](../assets/portraits/maya/my_war_serpent_tikal.png)|[WebP](../assets/portraits/thumbs/maya/my_war_serpent_tikal.webp)|
|5×2|雅克斯奇蘭幻視蛇的戰蛇辨讀|[PNG](../assets/portraits/maya/my_war_serpent_yax.png)|[WebP](../assets/portraits/thumbs/maya/my_war_serpent_yax.webp)|
|5×3|提奧提華坎戰爭圖像的影響|[PNG](../assets/portraits/maya/my_war_serpent_teotihuacan.png)|[WebP](../assets/portraits/thumbs/maya/my_war_serpent_teotihuacan.webp)|
|5×4|科潘羅莎莉拉神殿|[PNG](../assets/portraits/maya/my_copan_rosalila.png)|[WebP](../assets/portraits/thumbs/maya/my_copan_rosalila.webp)|
|5×5|基尼奇・亞什・庫克・莫|[PNG](../assets/portraits/maya/my_yax_kuk_mo.png)|[WebP](../assets/portraits/thumbs/maya/my_yax_kuk_mo.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 托爾圖格羅第六號碑 (Tortuguero Monument 6, 2012 年十三巴克屯週期終點的銘文); 2012「世界末日」誤讀 (2012 doomsday misconception, 週期完成不等於毀滅預言); 巴黎瑪雅抄本的殘頁 (Paris Codex surviving leaves, 十一葉殘冊與局部可讀圖文); 巴黎抄本的卡屯週期 (Paris Codex katun cycle, 十三個卡屯單位與歷時秩序); 卡屯守護神與供品 (Katun patrons and offerings, 每期配套的神祇圖像)
Row 2: 巴黎抄本的查克雨神曆 (Chahk in the Paris Codex, 另一組雨神掌管的曆象); 巴黎抄本的動物星象 (Paris Codex animal constellations, 神聖時間的天象圖); 龜星象與獵戶座對照 (Maya Turtle / Orion, 不同星空分類的現代比照); 野豬星象與昴宿星團 (Peccaries / Pleiades, 古典壁畫與天象的比較); 博南帕克王室壁畫 (Bonampak murals, 戰爭、星象與王室儀式)
Row 3: 昌・穆萬王 (Chan Muwan, 壁畫二室的統治者); 二室的戰爭與戰俘 (Room 2 battle and captives, 王權政治的殘酷場景); 壁畫上的野豬星象 (Bonampak peccary constellation, 與昴宿星團相對照); 壁畫上的龜星象 (Bonampak turtle constellation, 與獵戶座相對照); 兔夫人 (Lady Rabbit, 三室王室放血場景中的女性)
Row 4: 三室的王室放血謝恩 (Room 3 bloodletting, 以刺器獻血的王族儀式); 今日拉坎東社群與遺址 (Lacandon communities at Bonampak, 考古地點與活社群並置); 古典戰蛇圖像 (Classic Maya War Serpent, 王權戰爭與異界顯現的蛇形象); 王者的戰蛇頭飾 (War Serpent regalia, 扮演、統治權與軍事象徵); 蛇口火焰與響尾蛇形 (Flaming and rattling serpent imagery, 活蛇式神話造型)
Row 5: 蒂卡爾神殿門楣戰蛇 (Tikal temple lintel War Serpent, 晚期古典王權圖像例); 雅克斯奇蘭幻視蛇的戰蛇辨讀 (War Serpent reading of Lintel 25, 朔克夫人煙霧顯靈的學術解釋); 提奧提華坎戰爭圖像的影響 (Teotihuacan-linked war imagery, 跨地區圖像關聯而非同名血緣); 科潘羅莎莉拉神殿 (Rosalila temple at Copán, 王朝始祖、天鳥與太陽圖像); 基尼奇・亞什・庫克・莫 (K’inich Yax K’uk’ Mo’, 科潘王朝開創者)
```

</details>

## 第 127 組

原始圖組 `exec-9565953d-3e27-4073-99c8-20936b2b9893.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|科潘神殿天鳥神構圖|[PNG](../assets/portraits/maya/my_copan_celestial_bird.png)|[WebP](../assets/portraits/thumbs/maya/my_copan_celestial_bird.webp)|
|1×2|羅莎莉拉太陽神灰泥像|[PNG](../assets/portraits/maya/my_copan_sun_mask.png)|[WebP](../assets/portraits/thumbs/maya/my_copan_sun_mask.webp)|
|1×3|羅莎莉拉有靈山體|[PNG](../assets/portraits/maya/my_copan_witz.png)|[WebP](../assets/portraits/thumbs/maya/my_copan_witz.webp)|
|1×4|地下保存的較早神殿|[PNG](../assets/portraits/maya/my_copan_buried_temple.png)|[WebP](../assets/portraits/thumbs/maya/my_copan_buried_temple.webp)|
|1×5|科潘兔與月亮的雕刻|[PNG](../assets/portraits/maya/my_copan_moon_rabbit.png)|[WebP](../assets/portraits/thumbs/maya/my_copan_moon_rabbit.webp)|
|2×1|《托托尼卡潘地權文書》|[PNG](../assets/portraits/maya/my_toton_title.png)|[WebP](../assets/portraits/thumbs/maya/my_toton_title.webp)|
|2×2|三支系領主的聯署|[PNG](../assets/portraits/maya/my_toton_three_lineages.png)|[WebP](../assets/portraits/thumbs/maya/my_toton_three_lineages.webp)|
|2×3|七洞七峽的起源地景|[PNG](../assets/portraits/maya/my_toton_seven_caves.png)|[WebP](../assets/portraits/thumbs/maya/my_toton_seven_caves.webp)|
|2×4|圖蘭與基切諸族遷徙|[PNG](../assets/portraits/maya/my_toton_tulan.png)|[WebP](../assets/portraits/thumbs/maya/my_toton_tulan.webp)|
|2×5|納希特與權威贈物|[PNG](../assets/portraits/maya/my_toton_naxit.png)|[WebP](../assets/portraits/thumbs/maya/my_toton_naxit.webp)|
|3×1|殖民時期聖經敘事的交織|[PNG](../assets/portraits/maya/my_toton_christian.png)|[WebP](../assets/portraits/thumbs/maya/my_toton_christian.webp)|
|3×2|1554 年的王族文書|[PNG](../assets/portraits/maya/my_toton_1554.png)|[WebP](../assets/portraits/thumbs/maya/my_toton_1554.webp)|
|3×3|地權文書與《波波爾・烏》異文|[PNG](../assets/portraits/maya/my_toton_versions.png)|[WebP](../assets/portraits/thumbs/maya/my_toton_versions.webp)|
|3×4|楚馬耶爾本：天崩與方位樹|[PNG](../assets/portraits/maya/my_chumayel_creation.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_creation.webp)|
|3×5|天塌與湧水|[PNG](../assets/portraits/maya/my_chumayel_skyfall.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_skyfall.webp)|
|4×1|楚馬耶爾本的四巴卡布|[PNG](../assets/portraits/maya/my_chumayel_bacabs.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_bacabs.webp)|
|4×2|北方白樹|[PNG](../assets/portraits/maya/my_chumayel_north_tree.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_north_tree.webp)|
|4×3|西方黑樹|[PNG](../assets/portraits/maya/my_chumayel_west_tree.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_west_tree.webp)|
|4×4|南方黃樹|[PNG](../assets/portraits/maya/my_chumayel_south_tree.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_south_tree.webp)|
|4×5|中央綠樹|[PNG](../assets/portraits/maya/my_chumayel_center_tree.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_center_tree.webp)|
|5×1|十三神與九神的文本稱名|[PNG](../assets/portraits/maya/my_chumayel_thirteen_nine.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_thirteen_nine.webp)|
|5×2|日名造物歌|[PNG](../assets/portraits/maya/my_chumayel_uinal.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_uinal.webp)|
|5×3|四方引路使者|[PNG](../assets/portraits/maya/my_chumayel_piltec.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_piltec.webp)|
|5×4|阿・烏克・切克納爾|[PNG](../assets/portraits/maya/my_chumayel_uuc.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_uuc.webp)|
|5×5|伊察姆・卡布・艾因|[PNG](../assets/portraits/maya/my_chumayel_itzamkab.png)|[WebP](../assets/portraits/thumbs/maya/my_chumayel_itzamkab.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 科潘神殿天鳥神構圖 (Celestial Bird at Rosalila, 王室祖先與天界神力的連結); 羅莎莉拉太陽神灰泥像 (Rosalila Sun God stucco, 正面獸形太陽意象); 羅莎莉拉有靈山體 (Rosalila Witz mountain image, 建築上出現蛇與山之組合); 地下保存的較早神殿 (Buried Rosalila structure, 多期建造與保存); 科潘兔與月亮的雕刻 (Copán rabbit and Moon imagery, 地方造型中的月象徵)
Row 2: 《托托尼卡潘地權文書》 (Título de Totonicapán, 基切王族的土地與祖先主張); 三支系領主的聯署 (Kaweq, Nijayib’ and Ajaw K’iche’, 文書的政治與土地權威); 七洞七峽的起源地景 (Seven Caves, Seven Canyons, 文書中的先祖遷徙地); 圖蘭與基切諸族遷徙 (Tulan in Totonicapán title, 同題材的另一份基切文書); 納希特與權威贈物 (Naxit and authority bundle, 王統合法性的敘事要素)
Row 3: 殖民時期聖經敘事的交織 (Colonial Biblical frame, 須與本土遷徙傳統分層); 1554 年的王族文書 (1554 K’iche’ title, 征服後的土地與傳承記錄); 地權文書與《波波爾・烏》異文 (Parallel K’iche’ accounts, 主題相似但目的不同); 楚馬耶爾本：天崩與方位樹 (Chumayel creation and world trees, 另一部殖民猶加敦文書的世界更新); 天塌與湧水 (Falling sky and surging water, 舊秩序崩解的意象)
Row 4: 楚馬耶爾本的四巴卡布 (Four Bacabs in Chumayel, 世界重整時出現的承天群); 北方白樹 (White tree of the north, 重設世界方位的樹); 西方黑樹 (Black tree of the west, 鳥停棲的西方標記); 南方黃樹 (Yellow tree of the south, 黃鳥與毀滅記憶); 中央綠樹 (Green tree at the center, 四方之外的中心軸)
Row 5: 十三神與九神的文本稱名 (Oxlahun-ti-ku and Bolon-ti-ku, 群稱、單數用法與譯註爭議); 日名造物歌 (Creation of the uinal, 依曆日敘述天地及人); 四方引路使者 (Four directional Piltec messengers, 赤、白、拉洪・昌、黃四方列名); 阿・烏克・切克納爾 (Ah Uuc Cheknal, 覆於全世界的文本人物); 伊察姆・卡布・艾因 (Itzam-kab-ain, 天地交界的生殖敘事對象)
```

</details>

## 第 128 組

原始圖組 `exec-04c84793-954a-4876-87fb-758d94a4270e.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|楚馬耶爾本：四方儀式|[PNG](../assets/portraits/maya/my_quarters_ritual.png)|[WebP](../assets/portraits/thumbs/maya/my_quarters_ritual.webp)|
|1×2|東方紅色木棉樹|[PNG](../assets/portraits/maya/my_quarters_red.png)|[WebP](../assets/portraits/thumbs/maya/my_quarters_red.webp)|
|1×3|北方白色木棉樹|[PNG](../assets/portraits/maya/my_quarters_white.png)|[WebP](../assets/portraits/thumbs/maya/my_quarters_white.webp)|
|1×4|西方黑色木棉樹|[PNG](../assets/portraits/maya/my_quarters_black.png)|[WebP](../assets/portraits/thumbs/maya/my_quarters_black.webp)|
|1×5|南方黃色木棉樹|[PNG](../assets/portraits/maya/my_quarters_yellow.png)|[WebP](../assets/portraits/thumbs/maya/my_quarters_yellow.webp)|
|2×1|四方彩色野蜂|[PNG](../assets/portraits/maya/my_quarters_bees.png)|[WebP](../assets/portraits/thumbs/maya/my_quarters_bees.webp)|
|2×2|金・帕瓦赫通|[PNG](../assets/portraits/maya/my_quarters_kin_pauahtun.png)|[WebP](../assets/portraits/thumbs/maya/my_quarters_kin_pauahtun.webp)|
|2×3|阿・胡爾內布|[PNG](../assets/portraits/maya/my_quarters_hulneb.png)|[WebP](../assets/portraits/thumbs/maya/my_quarters_hulneb.webp)|
|2×4|烏納克・塞爾與聖井王權傳說|[PNG](../assets/portraits/maya/my_hunac_ceel_tale.png)|[WebP](../assets/portraits/thumbs/maya/my_hunac_ceel_tale.webp)|
|2×5|烏納克・塞爾|[PNG](../assets/portraits/maya/my_hunac_ceel.png)|[WebP](../assets/portraits/thumbs/maya/my_hunac_ceel.webp)|
|3×1|奇琴伊察聖井|[PNG](../assets/portraits/maya/my_sacred_cenote.png)|[WebP](../assets/portraits/thumbs/maya/my_sacred_cenote.webp)|
|3×2|井口的預言|[PNG](../assets/portraits/maya/my_cenote_oracle.png)|[WebP](../assets/portraits/thumbs/maya/my_cenote_oracle.webp)|
|3×3|阿・梅什・庫克|[PNG](../assets/portraits/maya/my_ah_mex_cuc.png)|[WebP](../assets/portraits/thumbs/maya/my_ah_mex_cuc.webp)|
|3×4|「鷹是他的母親」|[PNG](../assets/portraits/maya/my_eagle_mother.png)|[WebP](../assets/portraits/thumbs/maya/my_eagle_mother.webp)|
|3×5|查克・希卜・查克|[PNG](../assets/portraits/maya/my_chac_xib_chac.png)|[WebP](../assets/portraits/thumbs/maya/my_chac_xib_chac.webp)|
|4×1|瑪雅潘與奇琴伊察的權力轉折|[PNG](../assets/portraits/maya/my_mayapan_shift.png)|[WebP](../assets/portraits/thumbs/maya/my_mayapan_shift.webp)|
|4×2|楚馬耶爾、馬尼、蒂齊明異文|[PNG](../assets/portraits/maya/my_hunac_variants.png)|[WebP](../assets/portraits/thumbs/maya/my_hunac_variants.webp)|
|4×3|年承者與世界更新儀式|[PNG](../assets/portraits/maya/my_yearbearer_rites.png)|[WebP](../assets/portraits/thumbs/maya/my_yearbearer_rites.webp)|
|4×4|瓦耶卜五日過渡|[PNG](../assets/portraits/maya/my_wayeb_transition.png)|[WebP](../assets/portraits/thumbs/maya/my_wayeb_transition.webp)|
|4×5|殖民期四個年承日|[PNG](../assets/portraits/maya/my_yearbearer_late.png)|[WebP](../assets/portraits/thumbs/maya/my_yearbearer_late.webp)|
|5×1|德勒斯登本的較早年承系統|[PNG](../assets/portraits/maya/my_yearbearer_dresden.png)|[WebP](../assets/portraits/thumbs/maya/my_yearbearer_dresden.webp)|
|5×2|舊年與新年守護者交替|[PNG](../assets/portraits/maya/my_yearbearer_transfer.png)|[WebP](../assets/portraits/thumbs/maya/my_yearbearer_transfer.webp)|
|5×3|太陽、伊察姆納赫、死神與卡維爾|[PNG](../assets/portraits/maya/my_yearbearer_patrons.png)|[WebP](../assets/portraits/thumbs/maya/my_yearbearer_patrons.webp)|
|5×4|阿坎圖恩立石／年樹|[PNG](../assets/portraits/maya/my_akantun.png)|[WebP](../assets/portraits/thumbs/maya/my_akantun.webp)|
|5×5|乾旱與豐收的歲占|[PNG](../assets/portraits/maya/my_yearbearer_omens.png)|[WebP](../assets/portraits/thumbs/maya/my_yearbearer_omens.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 楚馬耶爾本：四方儀式 (Chumayel Four World-Quarters ritual, 另一章的樹、石、玉米與蜂); 東方紅色木棉樹 (Red ceiba of the east, 紅穆森卡布的東方樹); 北方白色木棉樹 (White ceiba of the north, 白穆森卡布的樹); 西方黑色木棉樹 (Black ceiba of the west, 黑石、黑玉米與豆); 南方黃色木棉樹 (Yellow ceiba of the south, 黃石、黃玉米與豆)
Row 2: 四方彩色野蜂 (Colored wild bees of four quarters, 蜂、花與方位對應); 金・帕瓦赫通 (Kin Pauahtun, 科蘇梅爾蜂群的祭司); 阿・胡爾內布 (Ah Hulneb, 科蘇梅爾守護敘事人物); 烏納克・塞爾與聖井王權傳說 (Hunac Ceel and cenote legend, 楚馬耶爾本第二章的政治敘事); 烏納克・塞爾 (Hunac Ceel Cauich, 由井口預言取得統治權)
Row 3: 奇琴伊察聖井 (Sacred Cenote at Chichén Itzá, 獻祭、預言與王權的場景); 井口的預言 (Oracle from the well, 被用來宣告新首領); 阿・梅什・庫克 (Ah Mex Cuc, 文本中與新首領相關的職位名); 「鷹是他的母親」 (The eagle was his mother, 王權敘事的象徵語); 查克・希卜・查克 (Chac-xib-chac, 被奪權的地方統治者稱名)
Row 4: 瑪雅潘與奇琴伊察的權力轉折 (Mayapán–Chichén Itzá shift, 不同編年本的戰爭與遷徙記憶); 楚馬耶爾、馬尼、蒂齊明異文 (Chumayel, Maní and Tizimín variants, 同一政治記憶的不同書寫); 年承者與世界更新儀式 (Maya Year Bearer renewal rites, 德勒斯登抄本與殖民記錄的對讀); 瓦耶卜五日過渡 (Wayeb’ five-day transition, 365 日 Haab 歲末); 殖民期四個年承日 (K’an, Muluk, Ix, Kawak, 不同年循環的承負日名)
Row 5: 德勒斯登本的較早年承系統 (Dresden Codex Year Bearers, Ik’、Manik’、Eb’、Kab’an 等); 舊年與新年守護者交替 (Transfer of patron deities, 供養、遊行與權能交接); 太陽、伊察姆納赫、死神與卡維爾 (Year patrons in Dresden pages, 方位與新年守護組合); 阿坎圖恩立石／年樹 (Akantun year stone or tree, 蛇與植被頂飾的立柱); 乾旱與豐收的歲占 (Drought and plenty auguries, 雨神、玉米與祭儀預示)
```

</details>

## 第 129 組

原始圖組 `exec-c0c4f94a-704e-4d96-882d-65ed1dc559e7.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|五十二年曆輪回歸|[PNG](../assets/portraits/maya/my_yearbearer_52.png)|[WebP](../assets/portraits/thumbs/maya/my_yearbearer_52.webp)|
|1×2|阿茲特克／墨西加神話|[PNG](../assets/portraits/aztec/az_note.png)|[WebP](../assets/portraits/thumbs/aztec/az_note.webp)|
|1×3|五個太陽|[PNG](../assets/portraits/aztec/az_suns.png)|[WebP](../assets/portraits/thumbs/aztec/az_suns.webp)|
|1×4|第一太陽：四美洲豹|[PNG](../assets/portraits/aztec/az_jaguar_sun.png)|[WebP](../assets/portraits/thumbs/aztec/az_jaguar_sun.webp)|
|1×5|第二太陽：四風|[PNG](../assets/portraits/aztec/az_wind_sun.png)|[WebP](../assets/portraits/thumbs/aztec/az_wind_sun.webp)|
|2×1|第三太陽：四雨|[PNG](../assets/portraits/aztec/az_rain_sun.png)|[WebP](../assets/portraits/thumbs/aztec/az_rain_sun.webp)|
|2×2|第四太陽：四水|[PNG](../assets/portraits/aztec/az_water_sun.png)|[WebP](../assets/portraits/thumbs/aztec/az_water_sun.webp)|
|2×3|第五太陽：四運動|[PNG](../assets/portraits/aztec/az_movement_sun.png)|[WebP](../assets/portraits/thumbs/aztec/az_movement_sun.webp)|
|2×4|奎茲特克／羽蛇神|[PNG](../assets/portraits/aztec/az_quetzalcoatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_quetzalcoatl.webp)|
|2×5|特斯卡特利波卡|[PNG](../assets/portraits/aztec/az_tezcatlipoca.png)|[WebP](../assets/portraits/thumbs/aztec/az_tezcatlipoca.webp)|
|3×1|埃埃卡特爾／風神|[PNG](../assets/portraits/aztec/az_ehecatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_ehecatl.webp)|
|3×2|晨星之主|[PNG](../assets/portraits/aztec/az_dawn.png)|[WebP](../assets/portraits/thumbs/aztec/az_dawn.webp)|
|3×3|科阿特利庫埃|[PNG](../assets/portraits/aztec/az_coatlicue.png)|[WebP](../assets/portraits/thumbs/aztec/az_coatlicue.webp)|
|3×4|維齊洛波奇特利|[PNG](../assets/portraits/aztec/az_huitzilopochtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_huitzilopochtli.webp)|
|3×5|科約爾紹基|[PNG](../assets/portraits/aztec/az_coyolxauhqui.png)|[WebP](../assets/portraits/thumbs/aztec/az_coyolxauhqui.webp)|
|4×1|四百南方兄弟|[PNG](../assets/portraits/aztec/az_huitznahua.png)|[WebP](../assets/portraits/thumbs/aztec/az_huitznahua.webp)|
|4×2|使母神懷孕的羽毛球|[PNG](../assets/portraits/aztec/az_feathers.png)|[WebP](../assets/portraits/thumbs/aztec/az_feathers.webp)|
|4×3|修科阿特爾／火蛇|[PNG](../assets/portraits/aztec/az_xiuhcoatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_xiuhcoatl.webp)|
|4×4|科阿特佩克／蛇山|[PNG](../assets/portraits/aztec/az_coatepec.png)|[WebP](../assets/portraits/thumbs/aztec/az_coatepec.webp)|
|4×5|舉旗祭|[PNG](../assets/portraits/aztec/az_panquetzaliztli.png)|[WebP](../assets/portraits/thumbs/aztec/az_panquetzaliztli.webp)|
|5×1|提奧提華坎：日月誕生|[PNG](../assets/portraits/aztec/az_sun_birth.png)|[WebP](../assets/portraits/thumbs/aztec/az_sun_birth.webp)|
|5×2|納納瓦津|[PNG](../assets/portraits/aztec/az_nanahuatzin.png)|[WebP](../assets/portraits/thumbs/aztec/az_nanahuatzin.webp)|
|5×3|特庫西斯特卡特爾|[PNG](../assets/portraits/aztec/az_tecuciztecatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_tecuciztecatl.webp)|
|5×4|神聖火塘|[PNG](../assets/portraits/aztec/az_fire.png)|[WebP](../assets/portraits/thumbs/aztec/az_fire.webp)|
|5×5|追隨投火的鷹|[PNG](../assets/portraits/aztec/az_eagle.png)|[WebP](../assets/portraits/thumbs/aztec/az_eagle.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. maya: K'iche' Maya and classic Maya Central America, accurate Maya faces brown skin, jade jewelry, textiles and feather headdresses, lush jungle, avoid glyphs. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 五十二年曆輪回歸 (Fifty-two-year Calendar Round, 四日名與十三數字重合); 阿茲特克／墨西加神話 (Mexica / Nahua traditions, 納瓦傳統與殖民時期記錄); 五個太陽 (Five Suns, 宇宙時代・不是五位兄弟); 第一太陽：四美洲豹 (Nahui Ocelotl, 美洲豹毀滅的時代); 第二太陽：四風 (Nahui Ehecatl, 風災・倖存者化猴)
Row 2: 第三太陽：四雨 (Nahui Quiahuitl, 火雨・居民化為火雞); 第四太陽：四水 (Nahui Atl, 洪水・居民化魚); 第五太陽：四運動 (Nahui Ollin, 當前宇宙時代); 奎茲特克／羽蛇神 (Quetzalcoatl, 造人、文明與羽蛇形象); 特斯卡特利波卡 (Tezcatlipoca, 煙霧之鏡・多變的神)
Row 3: 埃埃卡特爾／風神 (Ehecatl, 羽蛇神的風神面向); 晨星之主 (Tlahuizcalpantecuhtli, 金星晨星・羽蛇神面向); 科阿特利庫埃 (Coatlicue, 蛇裙女神・戰神之母); 維齊洛波奇特利 (Huitzilopochtli, 墨西加戰神・科阿特利庫埃之子); 科約爾紹基 (Coyolxauhqui, 率眾攻母的姊姊)
Row 4: 四百南方兄弟 (Centzon Huitznahua, 戰神誕生敘事的兄弟群); 使母神懷孕的羽毛球 (Ball of feathers, 掃地時落下的神話物件); 修科阿特爾／火蛇 (Xiuhcoatl, 戰神的蛇形武器); 科阿特佩克／蛇山 (Coatepec, 戰神誕生與戰鬥場所); 舉旗祭 (Panquetzaliztli, 紀念戰神誕生的祭期)
Row 5: 提奧提華坎：日月誕生 (Creation of Sun and Moon, 《佛羅倫斯抄本》第七卷); 納納瓦津 (Nanahuatzin / Nanahuatl, 患瘡的神・勇敢先投入火塘); 特庫西斯特卡特爾 (Tecuciztecatl, 富貴候選者・後成月亮); 神聖火塘 (Teotexcalli, 投火成為日月的場所); 追隨投火的鷹 (Quauhtli, 火燻羽毛・勇士稱號的故事)
```

</details>

## 第 130 組

原始圖組 `exec-10e7da86-428a-4c14-b899-1e4773e8796f.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|追隨投火的美洲豹|[PNG](../assets/portraits/aztec/az_jaguar.png)|[WebP](../assets/portraits/thumbs/aztec/az_jaguar.webp)|
|1×2|月面的兔子|[PNG](../assets/portraits/aztec/az_moon_rabbit.png)|[WebP](../assets/portraits/thumbs/aztec/az_moon_rabbit.webp)|
|1×3|眾神犧牲與日月運行|[PNG](../assets/portraits/aztec/az_sun_motion.png)|[WebP](../assets/portraits/thumbs/aztec/az_sun_motion.webp)|
|1×4|修洛特爾的逃避變形|[PNG](../assets/portraits/aztec/az_xolotl_escape.png)|[WebP](../assets/portraits/thumbs/aztec/az_xolotl_escape.webp)|
|1×5|取骨造人|[PNG](../assets/portraits/aztec/az_human_creation.png)|[WebP](../assets/portraits/thumbs/aztec/az_human_creation.webp)|
|2×1|米克特蘭／冥界|[PNG](../assets/portraits/aztec/az_mictlan.png)|[WebP](../assets/portraits/thumbs/aztec/az_mictlan.webp)|
|2×2|米克特蘭特庫特利|[PNG](../assets/portraits/aztec/az_mictlantecuhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_mictlantecuhtli.webp)|
|2×3|米克特卡西瓦特爾|[PNG](../assets/portraits/aztec/az_mictecacihuatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_mictecacihuatl.webp)|
|2×4|無孔海螺與蟲蜂|[PNG](../assets/portraits/aztec/az_conch.png)|[WebP](../assets/portraits/thumbs/aztec/az_conch.webp)|
|2×5|珍貴骨骸與陷坑|[PNG](../assets/portraits/aztec/az_bones.png)|[WebP](../assets/portraits/thumbs/aztec/az_bones.webp)|
|3×1|西瓦科阿特爾／基拉赫特利|[PNG](../assets/portraits/aztec/az_cihuacoatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_cihuacoatl.webp)|
|3×2|修洛特爾|[PNG](../assets/portraits/aztec/az_xolotl.png)|[WebP](../assets/portraits/thumbs/aztec/az_xolotl.webp)|
|3×3|玉米如何來到人間|[PNG](../assets/portraits/aztec/az_maize.png)|[WebP](../assets/portraits/thumbs/aztec/az_maize.webp)|
|3×4|托納卡特佩特爾／食物山|[PNG](../assets/portraits/aztec/az_tonacatepetl.png)|[WebP](../assets/portraits/thumbs/aztec/az_tonacatepetl.webp)|
|3×5|引路的紅蟻|[PNG](../assets/portraits/aztec/az_red_ant.png)|[WebP](../assets/portraits/thumbs/aztec/az_red_ant.webp)|
|4×1|羽蛇神化黑蟻|[PNG](../assets/portraits/aztec/az_black_ant.png)|[WebP](../assets/portraits/thumbs/aztec/az_black_ant.webp)|
|4×2|奧紹莫科與西帕克托納爾|[PNG](../assets/portraits/aztec/az_diviners.png)|[WebP](../assets/portraits/thumbs/aztec/az_diviners.webp)|
|4×3|特拉洛克群／雨神群|[PNG](../assets/portraits/aztec/az_tlaloque.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlaloque.webp)|
|4×4|雨水與生命更新|[PNG](../assets/portraits/aztec/az_water_renewal.png)|[WebP](../assets/portraits/thumbs/aztec/az_water_renewal.webp)|
|4×5|特拉洛克／雨神|[PNG](../assets/portraits/aztec/az_tlaloc.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlaloc.webp)|
|5×1|查爾丘特莉奎|[PNG](../assets/portraits/aztec/az_chalchiuhtlicue.png)|[WebP](../assets/portraits/thumbs/aztec/az_chalchiuhtlicue.webp)|
|5×2|希佩托特克|[PNG](../assets/portraits/aztec/az_xipe.png)|[WebP](../assets/portraits/thumbs/aztec/az_xipe.webp)|
|5×3|大神廟／雙神殿|[PNG](../assets/portraits/aztec/az_templo_mayor.png)|[WebP](../assets/portraits/thumbs/aztec/az_templo_mayor.webp)|
|5×4|文本、器物與版本|[PNG](../assets/portraits/aztec/az_sources.png)|[WebP](../assets/portraits/thumbs/aztec/az_sources.webp)|
|5×5|《佛羅倫斯抄本》|[PNG](../assets/portraits/aztec/az_florentine.png)|[WebP](../assets/portraits/thumbs/aztec/az_florentine.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 追隨投火的美洲豹 (Ocelotl, 餘火留下黑斑); 月面的兔子 (Rabbit in the Moon, 使月光變弱的神話); 眾神犧牲與日月運行 (Divine sacrifice and movement, 天體運行的不同解說); 修洛特爾的逃避變形 (Xolotl transformations, 雙生玉米、龍舌蘭與蠑螈); 取骨造人 (Bones and the new humanity, 《太陽傳說》的造人故事)
Row 2: 米克特蘭／冥界 (Mictlan, 珍貴骨骸的保存之地); 米克特蘭特庫特利 (Mictlantecuhtli, 冥界之主・向羽蛇神設試煉); 米克特卡西瓦特爾 (Mictecacihuatl / Mictlancihuatl, 冥界女神・取骨段並列之神); 無孔海螺與蟲蜂 (Unperforated conch, 取骨時的聲音試煉); 珍貴骨骸與陷坑 (Precious bones, 舊世界的骨骸・受損後拾回)
Row 3: 西瓦科阿特爾／基拉赫特利 (Cihuacoatl / Quilachtli, 在塔莫安昌磨骨的女神); 修洛特爾 (Xolotl, 雙生與變形的神); 玉米如何來到人間 (Origin of maize, 造人故事後的食物來源); 托納卡特佩特爾／食物山 (Tonacatepetl, 藏有玉米與各種食糧); 引路的紅蟻 (Red ant, 帶羽蛇神找到玉米)
Row 4: 羽蛇神化黑蟻 (Quetzalcoatl as a black ant, 進入食物山的變形); 奧紹莫科與西帕克托納爾 (Oxomoco / Cipactonal, 以玉米占卜的兩位角色); 特拉洛克群／雨神群 (Tlaloque, 取得山中各色食糧); 雨水與生命更新 (Rain and renewal, 館藏所見的主要神祇); 特拉洛克／雨神 (Tlaloc, 雨水、農耕與大神廟北殿)
Row 5: 查爾丘特莉奎 (Chalchiuhtlicue, 玉裙女神・水神); 希佩托特克 (Xipe Totec, 剝皮之主・生命更新); 大神廟／雙神殿 (Templo Mayor, 雨神與戰神的祭儀中心); 文本、器物與版本 (Sources and versions, 閱讀故事的來源分支); 《佛羅倫斯抄本》 (Florentine Codex, 納瓦語、西班牙語與圖像)
```

</details>

## 第 131 組

原始圖組 `exec-c8fa1ab7-4e91-4d1c-b913-e428d8580eb4.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|《奇馬爾波波卡抄本》|[PNG](../assets/portraits/aztec/az_chimalpopoca.png)|[WebP](../assets/portraits/thumbs/aztec/az_chimalpopoca.webp)|
|1×2|《太陽傳說》|[PNG](../assets/portraits/aztec/az_leyenda.png)|[WebP](../assets/portraits/thumbs/aztec/az_leyenda.webp)|
|1×3|太陽石|[PNG](../assets/portraits/aztec/az_sun_stone.png)|[WebP](../assets/portraits/thumbs/aztec/az_sun_stone.webp)|
|1×4|科約爾紹基圓盤|[PNG](../assets/portraits/aztec/az_coyol_disc.png)|[WebP](../assets/portraits/thumbs/aztec/az_coyol_disc.webp)|
|1×5|日月誕生的異文對照|[PNG](../assets/portraits/aztec/az_versions.png)|[WebP](../assets/portraits/thumbs/aztec/az_versions.webp)|
|2×1|墨西加遷徙|[PNG](../assets/portraits/aztec/az_migration.png)|[WebP](../assets/portraits/thumbs/aztec/az_migration.webp)|
|2×2|阿茲特蘭|[PNG](../assets/portraits/aztec/az_aztlan.png)|[WebP](../assets/portraits/thumbs/aztec/az_aztlan.webp)|
|2×3|奇科莫斯托克／七洞|[PNG](../assets/portraits/aztec/az_chicomoztoc.png)|[WebP](../assets/portraits/thumbs/aztec/az_chicomoztoc.webp)|
|2×4|《波圖里尼抄本》|[PNG](../assets/portraits/aztec/az_boturini.png)|[WebP](../assets/portraits/thumbs/aztec/az_boturini.webp)|
|2×5|遷徙的神聖包裹|[PNG](../assets/portraits/aztec/az_sacred_bundle.png)|[WebP](../assets/portraits/thumbs/aztec/az_sacred_bundle.webp)|
|3×1|負神者|[PNG](../assets/portraits/aztec/az_teomama.png)|[WebP](../assets/portraits/thumbs/aztec/az_teomama.webp)|
|3×2|查普爾特佩克|[PNG](../assets/portraits/aztec/az_chapultepec.png)|[WebP](../assets/portraits/thumbs/aztec/az_chapultepec.webp)|
|3×3|蒂薩阿潘|[PNG](../assets/portraits/aztec/az_tizaapan.png)|[WebP](../assets/portraits/thumbs/aztec/az_tizaapan.webp)|
|3×4|仙人掌與建城徵兆|[PNG](../assets/portraits/aztec/az_founding.png)|[WebP](../assets/portraits/thumbs/aztec/az_founding.webp)|
|3×5|馬利納爾紹奇特爾|[PNG](../assets/portraits/aztec/az_malinalxochitl.png)|[WebP](../assets/portraits/thumbs/aztec/az_malinalxochitl.webp)|
|4×1|科皮爾|[PNG](../assets/portraits/aztec/az_copil.png)|[WebP](../assets/portraits/thumbs/aztec/az_copil.webp)|
|4×2|夸烏特萊克茲基|[PNG](../assets/portraits/aztec/az_cuauhtlequetzqui.png)|[WebP](../assets/portraits/thumbs/aztec/az_cuauhtlequetzqui.webp)|
|4×3|科皮爾的心臟|[PNG](../assets/portraits/aztec/az_copil_heart.png)|[WebP](../assets/portraits/thumbs/aztec/az_copil_heart.webp)|
|4×4|仙人掌上的鷹|[PNG](../assets/portraits/aztec/az_nopal_eagle.png)|[WebP](../assets/portraits/thumbs/aztec/az_nopal_eagle.webp)|
|4×5|特諾奇蒂特蘭|[PNG](../assets/portraits/aztec/az_tenochtitlan.png)|[WebP](../assets/portraits/thumbs/aztec/az_tenochtitlan.webp)|
|5×1|《Mexicayotl 編年史》|[PNG](../assets/portraits/aztec/az_mexicayotl.png)|[WebP](../assets/portraits/thumbs/aztec/az_mexicayotl.webp)|
|5×2|建城日期與圖像異說|[PNG](../assets/portraits/aztec/az_found_versions.png)|[WebP](../assets/portraits/thumbs/aztec/az_found_versions.webp)|
|5×3|新火祭|[PNG](../assets/portraits/aztec/az_new_fire.png)|[WebP](../assets/portraits/thumbs/aztec/az_new_fire.webp)|
|5×4|維沙奇特佩特爾／星山|[PNG](../assets/portraits/aztec/az_huixachtecatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_huixachtecatl.webp)|
|5×5|科波爾科祭司|[PNG](../assets/portraits/aztec/az_copolco.png)|[WebP](../assets/portraits/thumbs/aztec/az_copolco.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 《奇馬爾波波卡抄本》 (Codex Chimalpopoca, 編年史與《太陽傳說》); 《太陽傳說》 (Leyenda de los Soles, 四個過往太陽、造人與食物); 太陽石 (Piedra del Sol, 四運動與前四時代的圖像); 科約爾紹基圓盤 (Coyolxauhqui monolith, 大神廟階下的女神浮雕); 日月誕生的異文對照 (Compare creation accounts, 同題故事・不同記錄)
Row 2: 墨西加遷徙 (Mexica migration, 圖像與口述的族群起源); 阿茲特蘭 (Aztlan, 墨西加的傳說祖地); 奇科莫斯托克／七洞 (Chicomoztoc, 多個族群的起源場所); 《波圖里尼抄本》 (Codex Boturini, 遷徙長卷・22 幅樹皮紙); 遷徙的神聖包裹 (Teotlaquimilolli, 承載守護神的祭儀物件)
Row 3: 負神者 (Teomama, 背負神聖包裹的角色); 查普爾特佩克 (Chapultepec, 遷徙中的停留與衝突); 蒂薩阿潘 (Tizaapan, 延後的新火祭記憶); 仙人掌與建城徵兆 (Foundation traditions, 心臟、鷹與湖中聚落); 馬利納爾紹奇特爾 (Malinalxochitl, 戰神的姊妹・科皮爾之母)
Row 4: 科皮爾 (Copil, 被戰神殺害的外甥); 夸烏特萊克茲基 (Cuauhtlequetzqui, 將科皮爾心臟拋入蘆葦叢); 科皮爾的心臟 (Heart of Copil, 仙人掌長出的起源物件); 仙人掌上的鷹 (Eagle on the nopal, 建城的神聖徵兆・版本有別); 特諾奇蒂特蘭 (Mexico-Tenochtitlan, 湖中城與神聖起源)
Row 5: 《Mexicayotl 編年史》 (Cronica Mexicayotl, 殖民期納瓦語建城記錄); 建城日期與圖像異說 (Foundation variants, 到達、立廟與立王不必同時); 新火祭 (New Fire ceremony, 五十二年・時間更新); 維沙奇特佩特爾／星山 (Huixachtepetl, 新火祭的山上場所); 科波爾科祭司 (Priest of Copolco, 受記錄的取火職能)
```

</details>

## 第 132 組

原始圖組 `exec-188cff2a-aefd-474f-9de7-01ed3611267a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|熄舊火與棄舊物|[PNG](../assets/portraits/aztec/az_extinguish.png)|[WebP](../assets/portraits/thumbs/aztec/az_extinguish.webp)|
|1×2|鑽火與俘虜犧牲|[PNG](../assets/portraits/aztec/az_fire_drill.png)|[WebP](../assets/portraits/thumbs/aztec/az_fire_drill.webp)|
|1×3|奔跑傳遞的新火|[PNG](../assets/portraits/aztec/az_fire_torches.png)|[WebP](../assets/portraits/thumbs/aztec/az_fire_torches.webp)|
|1×4|茲茲米梅|[PNG](../assets/portraits/aztec/az_tzitzimime.png)|[WebP](../assets/portraits/thumbs/aztec/az_tzitzimime.webp)|
|1×5|新火後的家庭更新|[PNG](../assets/portraits/aztec/az_renew_house.png)|[WebP](../assets/portraits/thumbs/aztec/az_renew_house.webp)|
|2×1|墨西加曆法與年束|[PNG](../assets/portraits/aztec/az_calendar.png)|[WebP](../assets/portraits/thumbs/aztec/az_calendar.webp)|
|2×2|二百六十日占日曆|[PNG](../assets/portraits/aztec/az_tonalpohualli.png)|[WebP](../assets/portraits/thumbs/aztec/az_tonalpohualli.webp)|
|2×3|三百六十五日歲曆|[PNG](../assets/portraits/aztec/az_xiuhpohualli.png)|[WebP](../assets/portraits/thumbs/aztec/az_xiuhpohualli.webp)|
|2×4|五十二年曆輪|[PNG](../assets/portraits/aztec/az_calendar_round.png)|[WebP](../assets/portraits/thumbs/aztec/az_calendar_round.webp)|
|2×5|年束石雕|[PNG](../assets/portraits/aztec/az_year_bundle.png)|[WebP](../assets/portraits/thumbs/aztec/az_year_bundle.webp)|
|3×1|二蘆葦|[PNG](../assets/portraits/aztec/az_two_reed.png)|[WebP](../assets/portraits/thumbs/aztec/az_two_reed.webp)|
|3×2|一百零四年的雙周期|[PNG](../assets/portraits/aztec/az_double_round.png)|[WebP](../assets/portraits/thumbs/aztec/az_double_round.webp)|
|3×3|塔塔與妮妮避洪水|[PNG](../assets/portraits/aztec/az_flood.png)|[WebP](../assets/portraits/thumbs/aztec/az_flood.webp)|
|3×4|塔塔|[PNG](../assets/portraits/aztec/az_tata.png)|[WebP](../assets/portraits/thumbs/aztec/az_tata.webp)|
|3×5|妮妮|[PNG](../assets/portraits/aztec/az_nene.png)|[WebP](../assets/portraits/thumbs/aztec/az_nene.webp)|
|4×1|避洪水的空心大樹|[PNG](../assets/portraits/aztec/az_hollow_tree.png)|[WebP](../assets/portraits/thumbs/aztec/az_hollow_tree.webp)|
|4×2|烤魚的煙與化狗|[PNG](../assets/portraits/aztec/az_roasted_fish.png)|[WebP](../assets/portraits/thumbs/aztec/az_roasted_fish.webp)|
|4×3|米什科瓦的使命與戰鬥|[PNG](../assets/portraits/aztec/az_mixcohua_story.png)|[WebP](../assets/portraits/thumbs/aztec/az_mixcohua_story.webp)|
|4×4|白玉裙者|[PNG](../assets/portraits/aztec/az_iztacchalchiuhtlicue.png)|[WebP](../assets/portraits/thumbs/aztec/az_iztacchalchiuhtlicue.webp)|
|4×5|四百米什科瓦|[PNG](../assets/portraits/aztec/az_four_hundred_mixcohua.png)|[WebP](../assets/portraits/thumbs/aztec/az_four_hundred_mixcohua.webp)|
|5×1|梅西特利|[PNG](../assets/portraits/aztec/az_mecitli.png)|[WebP](../assets/portraits/thumbs/aztec/az_mecitli.webp)|
|5×2|五名後生米什科瓦|[PNG](../assets/portraits/aztec/az_five_mixcohua.png)|[WebP](../assets/portraits/thumbs/aztec/az_five_mixcohua.webp)|
|5×3|夸烏特利伊科瓦|[PNG](../assets/portraits/aztec/az_quauhtliicohuauh.png)|[WebP](../assets/portraits/thumbs/aztec/az_quauhtliicohuauh.webp)|
|5×4|米什科阿特爾／雲蛇|[PNG](../assets/portraits/aztec/az_mixcoatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_mixcoatl.webp)|
|5×5|庫伊特拉奇西瓦特爾|[PNG](../assets/portraits/aztec/az_cuitlachcihuatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_cuitlachcihuatl.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 熄舊火與棄舊物 (Extinguishing the old fire, 新周期前的家庭準備); 鑽火與俘虜犧牲 (Fire drilling and sacrifice, 祭儀中的人命暴力); 奔跑傳遞的新火 (Distribution of new fire, 從神殿送往街區與家庭); 茲茲米梅 (Tzitzimime, 黑暗威脅中的神靈群); 新火後的家庭更新 (Household renewal, 衣物、席墊與共同祭儀)
Row 2: 墨西加曆法與年束 (Mexica calendar systems, 占日、歲年與曆輪); 二百六十日占日曆 (Tonalpohualli, 儀式與占候的周期); 三百六十五日歲曆 (Xiuhpohualli, 年周期・不是占日曆); 五十二年曆輪 (52-year calendar round, 兩種日周期再度重合); 年束石雕 (Xiuhmolpilli, 綁束蘆葦的時間圖像)
Row 3: 二蘆葦 (Ome Acatl / 2 Reed, 新火祭的重要年符); 一百零四年的雙周期 (Two calendar rounds, 第七卷的兩個年束); 塔塔與妮妮避洪水 (Flood survivors, 《太陽傳說》的洪水尾聲); 塔塔 (Tata / Nata, 獲警告的避洪水者); 妮妮 (Nene, 與塔塔同行的妻子)
Row 4: 避洪水的空心大樹 (Hollow ahuehuetl, 避難容器與限量玉米); 烤魚的煙與化狗 (Roasted fish and transformation, 違令後的變形結局); 米什科瓦的使命與戰鬥 (Mixcohua conflict, 《太陽傳說》的另一兄弟群); 白玉裙者 (Iztacchalchiuhtliicue, 四百與五名米什科瓦的母親); 四百米什科瓦 (Centzon Mixcohua, 違背太陽使命的群體)
Row 5: 梅西特利 (Mecitli, 哺育五名弟妹的地神稱名); 五名後生米什科瓦 (Five younger Mixcohua, 五位弟妹・非五個太陽); 夸烏特利伊科瓦 (Quauhtliicohuauh, 藏身樹中的第一名弟妹); 米什科阿特爾／雲蛇 (Mixcoatl / Mixcohuatl, 米什科瓦成員・一蘆葦之父); 庫伊特拉奇西瓦特爾 (Cuitlachcihuatl / Cuetlachcihuatl, 五名弟妹中的女性)
```

</details>

## 第 133 組

原始圖組 `exec-1f7ef755-c5f0-414f-98a6-f7d87fc2f1c2.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|特洛特佩|[PNG](../assets/portraits/aztec/az_tlotepe.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlotepe.webp)|
|1×2|阿潘特庫特利|[PNG](../assets/portraits/aztec/az_apanteuctli.png)|[WebP](../assets/portraits/thumbs/aztec/az_apanteuctli.webp)|
|1×3|托爾特克羽蛇王的出身|[PNG](../assets/portraits/aztec/az_toltec_family.png)|[WebP](../assets/portraits/thumbs/aztec/az_toltec_family.webp)|
|1×4|奇馬爾曼|[PNG](../assets/portraits/aztec/az_chimalman.png)|[WebP](../assets/portraits/thumbs/aztec/az_chimalman.webp)|
|1×5|一蘆葦托皮爾津・羽蛇王|[PNG](../assets/portraits/aztec/az_topiltzin.png)|[WebP](../assets/portraits/thumbs/aztec/az_topiltzin.webp)|
|2×1|托蘭／托爾特克之城|[PNG](../assets/portraits/aztec/az_tollan.png)|[WebP](../assets/portraits/thumbs/aztec/az_tollan.webp)|
|2×2|奇馬爾曼避四箭|[PNG](../assets/portraits/aztec/az_four_arrows.png)|[WebP](../assets/portraits/thumbs/aztec/az_four_arrows.webp)|
|2×3|西瓦科阿特爾養育一蘆葦|[PNG](../assets/portraits/aztec/az_topiltzin_raising.png)|[WebP](../assets/portraits/thumbs/aztec/az_topiltzin_raising.webp)|
|2×4|尋父骨與米什科阿特佩特爾|[PNG](../assets/portraits/aztec/az_father_bones.png)|[WebP](../assets/portraits/thumbs/aztec/az_father_bones.webp)|
|2×5|神殿上的復仇|[PNG](../assets/portraits/aztec/az_topiltzin_revenge.png)|[WebP](../assets/portraits/thumbs/aztec/az_topiltzin_revenge.webp)|
|3×1|羽蛇王出身的版本比較|[PNG](../assets/portraits/aztec/az_topiltzin_versions.png)|[WebP](../assets/portraits/thumbs/aztec/az_topiltzin_versions.webp)|
|3×2|托蘭：照鏡與醉酒|[PNG](../assets/portraits/aztec/az_tollan_temptation.png)|[WebP](../assets/portraits/thumbs/aztec/az_tollan_temptation.webp)|
|3×3|煙鏡神展示的鏡子|[PNG](../assets/portraits/aztec/az_mirror_trial.png)|[WebP](../assets/portraits/thumbs/aztec/az_mirror_trial.webp)|
|3×4|科約特利伊納瓦爾|[PNG](../assets/portraits/aztec/az_coyotlinahual.png)|[WebP](../assets/portraits/thumbs/aztec/az_coyotlinahual.webp)|
|3×5|伊維梅卡特爾|[PNG](../assets/portraits/aztec/az_ihuimecatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_ihuimecatl.webp)|
|4×1|托爾特卡特爾|[PNG](../assets/portraits/aztec/az_toltecatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_toltecatl.webp)|
|4×2|奎札爾佩特拉特爾|[PNG](../assets/portraits/aztec/az_quetzalpetlatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_quetzalpetlatl.webp)|
|4×3|五杯酒與歌|[PNG](../assets/portraits/aztec/az_pulque_trial.png)|[WebP](../assets/portraits/thumbs/aztec/az_pulque_trial.webp)|
|4×4|失守祭儀與悔恨|[PNG](../assets/portraits/aztec/az_neglected_rites.png)|[WebP](../assets/portraits/thumbs/aztec/az_neglected_rites.webp)|
|4×5|離開托蘭與晨星結局|[PNG](../assets/portraits/aztec/az_exile.png)|[WebP](../assets/portraits/thumbs/aztec/az_exile.webp)|
|5×1|特拉帕蘭／黑紅之地|[PNG](../assets/portraits/aztec/az_tlapallan.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlapallan.webp)|
|5×2|羽蛇王焚身與飛鳥|[PNG](../assets/portraits/aztec/az_topiltzin_fire.png)|[WebP](../assets/portraits/thumbs/aztec/az_topiltzin_fire.webp)|
|5×3|羽蛇王之心升為晨星|[PNG](../assets/portraits/aztec/az_topiltzin_venus.png)|[WebP](../assets/portraits/thumbs/aztec/az_topiltzin_venus.webp)|
|5×4|黑曜石蝴蝶與神聖燧石|[PNG](../assets/portraits/aztec/az_itzpapalotl_story.png)|[WebP](../assets/portraits/thumbs/aztec/az_itzpapalotl_story.webp)|
|5×5|伊茲帕帕洛特爾／黑曜石蝴蝶|[PNG](../assets/portraits/aztec/az_itzpapalotl.png)|[WebP](../assets/portraits/thumbs/aztec/az_itzpapalotl.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 特洛特佩 (Tlotepe / Tlotepetl, 藏身山中的弟妹); 阿潘特庫特利 (Apanteuctli, 水中出現的米什科瓦); 托爾特克羽蛇王的出身 (Topiltzin traditions, 英雄祖系・依文本標版本); 奇馬爾曼 (Chimalman / Chimaman, 一蘆葦的母親・孕生有異文); 一蘆葦托皮爾津・羽蛇王 (Ce Acatl Topiltzin Quetzalcoatl, 托蘭祭司王・不直接併神格)
Row 2: 托蘭／托爾特克之城 (Tollan, 祭司王與文明的敘事舞臺); Chimalman in a field, holding a traditional shield with four painted feathers; 西瓦科阿特爾養育一蘆葦 (Raising Ce Acatl, 母亡後的養育・非血緣); Mixcoatepetl hilltop temple to ancestors; Mole and small woodland animals under ancient Mesoamerican stairs
Row 3: 羽蛇王出身的版本比較 (Compare Topiltzin genealogies, 米什科阿特爾、父名與玉孕); Tollan, a polished jade mirror next to a decorated chalice; 煙鏡神展示的鏡子 (Mirror shown to Topiltzin, 見自身形貌而不願示人); 科約特利伊納瓦爾 (Coyotl Inahual, 修飾羽蛇王的羽飾工匠); 伊維梅卡特爾 (Ihuimecatl, 策劃讓羽蛇王飲酒的對手)
Row 4: 托爾特卡特爾 (Toltecatl, 奉酒與歌唱的對手); 奎札爾佩特拉特爾 (Quetzalpetlatl, 與羽蛇王飲酒的姊妹); 五杯酒與歌 (Pulque and songs, 由拒飲到破戒的轉折); At dawn, priest-king of Tollan gazing in quiet contemplation; 離開托蘭與晨星結局 (Departure and Morning Star, 兩份原典的結局對照)
Row 5: 特拉帕蘭／黑紅之地 (Tlapallan / Tlillan Tlapallan, 離城終點的神話地景); Flock of shimmering red and gold birds flying toward the horizon in a radiant dawn sky above a vast calm sea, birds only; Venus the morning star over the mountains; 黑曜石蝴蝶與神聖燧石 (Itzpapalotl traditions, 獵人、變形與祖先聖物); 伊茲帕帕洛特爾／黑曜石蝴蝶 (Itzpapalotl, 神靈、燧石與祖先儀式)
```

</details>

## 第 134 組

原始圖組 `exec-67d7fe46-237e-4809-a486-58f86655ae2a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|修內爾|[PNG](../assets/portraits/aztec/az_xiuhnel.png)|[WebP](../assets/portraits/thumbs/aztec/az_xiuhnel.webp)|
|1×2|米米奇|[PNG](../assets/portraits/aztec/az_mimich.png)|[WebP](../assets/portraits/thumbs/aztec/az_mimich.webp)|
|1×3|雙頭鹿與女子變形|[PNG](../assets/portraits/aztec/az_double_deer.png)|[WebP](../assets/portraits/thumbs/aztec/az_double_deer.webp)|
|1×4|火與大刺樹的逃避|[PNG](../assets/portraits/aztec/az_thorn_refuge.png)|[WebP](../assets/portraits/thumbs/aztec/az_thorn_refuge.webp)|
|1×5|伊茲帕帕洛特爾的白燧石|[PNG](../assets/portraits/aztec/az_white_flint.png)|[WebP](../assets/portraits/thumbs/aztec/az_white_flint.webp)|
|2×1|燧石與灰燼版本對照|[PNG](../assets/portraits/aztec/az_butterfly_versions.png)|[WebP](../assets/portraits/thumbs/aztec/az_butterfly_versions.webp)|
|2×2|托蘭：球戲與失糧|[PNG](../assets/portraits/aztec/az_tollan_decline.png)|[WebP](../assets/portraits/thumbs/aztec/az_tollan_decline.webp)|
|2×3|烏埃馬克|[PNG](../assets/portraits/aztec/az_huemac.png)|[WebP](../assets/portraits/thumbs/aztec/az_huemac.webp)|
|2×4|烏埃馬克與雨神群球戲|[PNG](../assets/portraits/aztec/az_tlaloque_game.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlaloque_game.webp)|
|2×5|被拒收的嫩玉米|[PNG](../assets/portraits/aztec/az_maize_wager.png)|[WebP](../assets/portraits/thumbs/aztec/az_maize_wager.webp)|
|3×1|托蘭四年飢荒|[PNG](../assets/portraits/aztec/az_tollan_famine.png)|[WebP](../assets/portraits/thumbs/aztec/az_tollan_famine.webp)|
|3×2|奎札爾紹津|[PNG](../assets/portraits/aztec/az_quetzalxotzin.png)|[WebP](../assets/portraits/thumbs/aztec/az_quetzalxotzin.webp)|
|3×3|托斯庫埃庫埃什|[PNG](../assets/portraits/aztec/az_tozcuecuex.png)|[WebP](../assets/portraits/thumbs/aztec/az_tozcuecuex.webp)|
|3×4|潘蒂特蘭的獻祭與降雨|[PNG](../assets/portraits/aztec/az_pantitlan.png)|[WebP](../assets/portraits/thumbs/aztec/az_pantitlan.webp)|
|3×5|辛卡爾科|[PNG](../assets/portraits/aztec/az_cincalco.png)|[WebP](../assets/portraits/thumbs/aztec/az_cincalco.webp)|
|4×1|亡者去處與送行|[PNG](../assets/portraits/aztec/az_afterlife.png)|[WebP](../assets/portraits/thumbs/aztec/az_afterlife.webp)|
|4×2|冥界旅程|[PNG](../assets/portraits/aztec/az_dead_journey.png)|[WebP](../assets/portraits/thumbs/aztec/az_dead_journey.webp)|
|4×3|送行紙物與水|[PNG](../assets/portraits/aztec/az_funeral_papers.png)|[WebP](../assets/portraits/thumbs/aztec/az_funeral_papers.webp)|
|4×4|相撞的山|[PNG](../assets/portraits/aztec/az_clashing_mountains.png)|[WebP](../assets/portraits/thumbs/aztec/az_clashing_mountains.webp)|
|4×5|索奇托納爾|[PNG](../assets/portraits/aztec/az_xochitonal.png)|[WebP](../assets/portraits/thumbs/aztec/az_xochitonal.webp)|
|5×1|刀刃冷風|[PNG](../assets/portraits/aztec/az_obsidian_wind.png)|[WebP](../assets/portraits/thumbs/aztec/az_obsidian_wind.webp)|
|5×2|四年的祭奠|[PNG](../assets/portraits/aztec/az_four_years.png)|[WebP](../assets/portraits/thumbs/aztec/az_four_years.webp)|
|5×3|亡者渡河|[PNG](../assets/portraits/aztec/az_chicunaoapa.png)|[WebP](../assets/portraits/thumbs/aztec/az_chicunaoapa.webp)|
|5×4|赤褐色引渡犬|[PNG](../assets/portraits/aztec/az_dead_dog.png)|[WebP](../assets/portraits/thumbs/aztec/az_dead_dog.webp)|
|5×5|雨神境|[PNG](../assets/portraits/aztec/az_tlalocan.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlalocan.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 修內爾 (Xiuhnel, 追獵雙頭鹿的獵人); 米米奇 (Mimich, 拒邀、逃入火與追逐); 雙頭鹿與女子變形 (Double-headed deer, 追獵故事的異獸); 火與大刺樹的逃避 (Fire and thorny refuge, 米米奇逃避追逐的場所); 伊茲帕帕洛特爾的白燧石 (White flint bundle, 五色中被包藏的聖物)
Row 2: 燧石與灰燼版本對照 (Flint and ashes variants, 《太陽傳說》對《編年史》); 托蘭：球戲與失糧 (Huemac and the Tlaloque, 《太陽傳說》的王朝敗落); 烏埃馬克 (Huemac, 拒絕玉米的托蘭領主); 烏埃馬克與雨神群球戲 (Ballgame with Tlaloque, 勝負與賭物的不同理解); 被拒收的嫩玉米 (Maize as precious stakes, 雨神之玉石與羽毛)
Row 3: 托蘭四年飢荒 (Four-year famine at Tollan, 失糧、寒霜與炎熱); Quetzalxotzin, gentle fully dressed young Mexica girl in a garden holding a white lily, bright sunlight; 托斯庫埃庫埃什 (Tozcuecuex, 陪女兒赴潘蒂特蘭的父親); Pantitlan, flowers, ears of maize and raindrops above a lake; 辛卡爾科 (Cincalco, 烏埃馬克離世的去處)
Row 4: 亡者去處與送行 (Destinations of the dead, 依死亡情境分流・非善惡審判); 冥界旅程 (Journey to Mictlan, 旅途阻礙與家人的送行); 送行紙物與水 (Funerary papers and water, 助亡者通過險境的物件); 相撞的山 (Clashing mountains, 冥界路上的阻礙); 索奇托納爾 (Xochitonal, 旅途中提到的綠色蜥蜴)
Row 5: 刀刃冷風 (Itzehecaya, 冷風攜帶石塊與刃片); 四年的祭奠 (Four years of offerings, 家人送行與旅程的時間); 亡者渡河 (Chicunaoapa, 狗協助越過的寬河); 赤褐色引渡犬 (Bermejo dog, 認出主人並負載渡河); 雨神境 (Tlalocan, 雨水、常綠作物與亡者)
```

</details>

## 第 135 組

原始圖組 `exec-a94941e5-a5f5-4c4d-826a-9de502d380ad.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|太陽居所|[PNG](../assets/portraits/aztec/az_sun_house.png)|[WebP](../assets/portraits/thumbs/aztec/az_sun_house.webp)|
|1×2|化為啜花之鳥|[PNG](../assets/portraits/aztec/az_flower_birds.png)|[WebP](../assets/portraits/thumbs/aztec/az_flower_birds.webp)|
|1×3|難產亡者女神群|[PNG](../assets/portraits/aztec/az_cihuateteo.png)|[WebP](../assets/portraits/thumbs/aztec/az_cihuateteo.webp)|
|1×4|乳樹之境|[PNG](../assets/portraits/aztec/az_nursing_tree.png)|[WebP](../assets/portraits/thumbs/aztec/az_nursing_tree.webp)|
|1×5|花與玉米的神生|[PNG](../assets/portraits/aztec/az_plant_creation.png)|[WebP](../assets/portraits/thumbs/aztec/az_plant_creation.webp)|
|2×1|皮爾津特庫特利|[PNG](../assets/portraits/aztec/az_piltzintecuhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_piltzintecuhtli.webp)|
|2×2|索奇奎札爾|[PNG](../assets/portraits/aztec/az_xochiquetzal.png)|[WebP](../assets/portraits/thumbs/aztec/az_xochiquetzal.webp)|
|2×3|索奇皮利・花王|[PNG](../assets/portraits/aztec/az_xochipilli.png)|[WebP](../assets/portraits/thumbs/aztec/az_xochipilli.webp)|
|2×4|辛特奧特爾・玉米神|[PNG](../assets/portraits/aztec/az_cinteotl.png)|[WebP](../assets/portraits/thumbs/aztec/az_cinteotl.webp)|
|2×5|神身化生植物|[PNG](../assets/portraits/aztec/az_body_plants.png)|[WebP](../assets/portraits/thumbs/aztec/az_body_plants.webp)|
|3×1|特拉爾馬納爾科花神雕像|[PNG](../assets/portraits/aztec/az_flower_sculpture.png)|[WebP](../assets/portraits/thumbs/aztec/az_flower_sculpture.webp)|
|3×2|花神與玉米神異文|[PNG](../assets/portraits/aztec/az_flower_versions.png)|[WebP](../assets/portraits/thumbs/aztec/az_flower_versions.webp)|
|3×3|大地身體的創生|[PNG](../assets/portraits/aztec/az_earth_creation.png)|[WebP](../assets/portraits/thumbs/aztec/az_earth_creation.webp)|
|3×4|特拉爾特庫特利|[PNG](../assets/portraits/aztec/az_tlaltecuhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlaltecuhtli.webp)|
|3×5|髮化草木|[PNG](../assets/portraits/aztec/az_earth_hair.png)|[WebP](../assets/portraits/thumbs/aztec/az_earth_hair.webp)|
|4×1|眼化泉井|[PNG](../assets/portraits/aztec/az_earth_eyes.png)|[WebP](../assets/portraits/thumbs/aztec/az_earth_eyes.webp)|
|4×2|口化河流洞穴|[PNG](../assets/portraits/aztec/az_earth_mouth.png)|[WebP](../assets/portraits/thumbs/aztec/az_earth_mouth.webp)|
|4×3|鼻化山谷|[PNG](../assets/portraits/aztec/az_earth_nose.png)|[WebP](../assets/portraits/thumbs/aztec/az_earth_nose.webp)|
|4×4|大地之主巨石雕|[PNG](../assets/portraits/aztec/az_earth_monolith.png)|[WebP](../assets/portraits/thumbs/aztec/az_earth_monolith.webp)|
|4×5|火神與歲時祭儀|[PNG](../assets/portraits/aztec/az_fire_cult.png)|[WebP](../assets/portraits/thumbs/aztec/az_fire_cult.webp)|
|5×1|修特庫特利|[PNG](../assets/portraits/aztec/az_xiuhtecuhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_xiuhtecuhtli.webp)|
|5×2|古老火神面向|[PNG](../assets/portraits/aztec/az_old_fire.png)|[WebP](../assets/portraits/thumbs/aztec/az_old_fire.webp)|
|5×3|伊斯卡利月祭|[PNG](../assets/portraits/aztec/az_izcalli.png)|[WebP](../assets/portraits/thumbs/aztec/az_izcalli.webp)|
|5×4|綠松石鑲嵌面具|[PNG](../assets/portraits/aztec/az_turquoise_mask.png)|[WebP](../assets/portraits/thumbs/aztec/az_turquoise_mask.webp)|
|5×5|糧食、鹽與湖上技藝|[PNG](../assets/portraits/aztec/az_livelihood.png)|[WebP](../assets/portraits/thumbs/aztec/az_livelihood.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 太陽居所 (House of the Sun, 戰死與難產亡者的陪日使命); 化為啜花之鳥 (Flower-drinking birds, 戰死亡魂四年後的轉化); 難產亡者女神群 (Cihuateteo / Cihuapipiltin, 西方陪日與特定曆日的降臨); 乳樹之境 (Chichihuacuauhco, 未食固體食物嬰兒的去處); 花與玉米的神生 (Origins of flowers and maize, 特斯科科／查爾科版本)
Row 2: 皮爾津特庫特利 (Piltzintecuhtli, 植物起源中的年輕太陽神); 索奇奎札爾 (Xochiquetzal, 植物起源中的年輕大地女神); 索奇皮利・花王 (Xochipilli, 花與王族的守護神); 辛特奧特爾・玉米神 (Cinteotl / Centeotl, 查爾科的植物生成主角); 神身化生植物 (Plants from the divine body, 玉米與花的身體起源)
Row 3: 特拉爾馬納爾科花神雕像 (Xochipilli of Tlalmanalco, 坐像、花飾與植物辨識); 花神與玉米神異文 (Regional plant myths, 同名面向與地方親子線的界線); 大地身體的創生 (Earth from a divine body, 生成、吞噬與返回大地); 特拉爾特庫特利 (Tlaltecuhtli, 大地之主／女主); 髮化草木 (Hair into vegetation, 身體成景觀的神話片段)
Row 4: 眼化泉井 (Eyes into springs, 水源的身體起源); 口化河流洞穴 (Mouth into rivers and caves, 通向大地內部的開口); 鼻化山谷 (Nose into mountains and valleys, 山與谷的神話起源); 大地之主巨石雕 (Tlaltecuhtli monolith, 二〇〇六年大神廟附近發現); 火神與歲時祭儀 (Fire deities and festivals, 家中爐火與四年祭期)
Row 5: 修特庫特利 (Xiuhtecuhtli, 火神・黃面與火焰之名); 古老火神面向 (Huehueteotl, 稱名與老者形象的界線); 伊斯卡利月祭 (Izcalli, 火神祭與四年特別儀式); 綠松石鑲嵌面具 (Turquoise mosaic mask, 火神／投火神的館藏辨識異說); 糧食、鹽與湖上技藝 (Sustenance and lake crafts, 維持生活的神祇與物件)
```

</details>

## 第 136 組

原始圖組 `exec-07303225-5443-4722-93ef-d4c9bbaae9fc.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|奇科梅科亞特爾|[PNG](../assets/portraits/aztec/az_chicomecoatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_chicomecoatl.webp)|
|1×2|紙屋頭飾|[PNG](../assets/portraits/aztec/az_amacalli.png)|[WebP](../assets/portraits/thumbs/aztec/az_amacalli.webp)|
|1×3|希洛嫩|[PNG](../assets/portraits/aztec/az_xilonen.png)|[WebP](../assets/portraits/thumbs/aztec/az_xilonen.webp)|
|1×4|維斯托奇瓦特爾|[PNG](../assets/portraits/aztec/az_huixtocihuatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_huixtocihuatl.webp)|
|1×5|放逐與製鹽|[PNG](../assets/portraits/aztec/az_salt_origin.png)|[WebP](../assets/portraits/thumbs/aztec/az_salt_origin.webp)|
|2×1|奧波奇特利|[PNG](../assets/portraits/aztec/az_opochtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_opochtli.webp)|
|2×2|納帕特庫特利|[PNG](../assets/portraits/aztec/az_nappatecuhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_nappatecuhtli.webp)|
|2×3|龍舌蘭與酒神|[PNG](../assets/portraits/aztec/az_pulque_origin.png)|[WebP](../assets/portraits/thumbs/aztec/az_pulque_origin.webp)|
|2×4|瑪雅維爾|[PNG](../assets/portraits/aztec/az_mayahuel.png)|[WebP](../assets/portraits/thumbs/aztec/az_mayahuel.webp)|
|2×5|帕特卡特爾|[PNG](../assets/portraits/aztec/az_patecatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_patecatl.webp)|
|3×1|雙枝避難樹|[PNG](../assets/portraits/aztec/az_two_branch_tree.png)|[WebP](../assets/portraits/thumbs/aztec/az_two_branch_tree.webp)|
|3×2|被撕裂的枝條|[PNG](../assets/portraits/aztec/az_mayahuel_fragments.png)|[WebP](../assets/portraits/thumbs/aztec/az_mayahuel_fragments.webp)|
|3×3|遺骸生龍舌蘭|[PNG](../assets/portraits/aztec/az_maguey_remains.png)|[WebP](../assets/portraits/thumbs/aztec/az_maguey_remains.webp)|
|3×4|四百兔神|[PNG](../assets/portraits/aztec/az_centzon_totochtin.png)|[WebP](../assets/portraits/thumbs/aztec/az_centzon_totochtin.webp)|
|3×5|二兔|[PNG](../assets/portraits/aztec/az_ome_tochtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_ome_tochtli.webp)|
|4×1|月形鼻飾|[PNG](../assets/portraits/aztec/az_yacametztli.png)|[WebP](../assets/portraits/thumbs/aztec/az_yacametztli.webp)|
|4×2|特拉索爾特奧特爾|[PNG](../assets/portraits/aztec/az_tlazolteotl.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlazolteotl.webp)|
|4×3|蒂亞卡潘|[PNG](../assets/portraits/aztec/az_tiacapan.png)|[WebP](../assets/portraits/thumbs/aztec/az_tiacapan.webp)|
|4×4|特伊庫|[PNG](../assets/portraits/aztec/az_teicu.png)|[WebP](../assets/portraits/thumbs/aztec/az_teicu.webp)|
|4×5|特拉科|[PNG](../assets/portraits/aztec/az_tlaco.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlaco.webp)|
|5×1|索科津|[PNG](../assets/portraits/aztec/az_xocotzin.png)|[WebP](../assets/portraits/thumbs/aztec/az_xocotzin.webp)|
|5×2|陳述過失與淨化|[PNG](../assets/portraits/aztec/az_confession.png)|[WebP](../assets/portraits/thumbs/aztec/az_confession.webp)|
|5×3|殖民記述的語彙|[PNG](../assets/portraits/aztec/az_colonial_terms.png)|[WebP](../assets/portraits/thumbs/aztec/az_colonial_terms.webp)|
|5×4|商旅的守護信仰|[PNG](../assets/portraits/aztec/az_merchant_cult.png)|[WebP](../assets/portraits/thumbs/aztec/az_merchant_cult.webp)|
|5×5|雅卡特庫特利|[PNG](../assets/portraits/aztec/az_yacatecuhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_yacatecuhtli.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 奇科梅科亞特爾 (Chicomecoatl, 七蛇・食物與玉米女神); 紙屋頭飾 (Amacalli, 玉米女神的造像與扮演物件); 希洛嫩 (Xilonen, 幼嫩玉米與施食祭期); 維斯托奇瓦特爾 (Huixtocihuatl, 鹽女神・雨神群的姊妹); 放逐與製鹽 (Origin of salt-making, 鹹水地的生計起源)
Row 2: 奧波奇特利 (Opochtli, 漁網、魚叉、捕鳥與船槳); 納帕特庫特利 (Nappatecuhtli, 草蓆、座具與蘆葦工藝); 龍舌蘭與酒神 (Maguey and pulque, 起源故事與四百兔神); 瑪雅維爾 (Mayahuel, 龍舌蘭女神); 帕特卡特爾 (Patecatl / Pahtecatl, 酒神・ocpatli 發現者)
Row 3: 雙枝避難樹 (Tree with two branches, 女神與羽蛇神的藏身變形); 被撕裂的枝條 (Torn branch, 追索者找到女神); agave sprouting in a meadow, vivid and healthy; 四百兔神 (Centzon Totochtin, 多樣酒醉面向的神群); 二兔 (Ome Tochtli, 酒神群的曆日標誌)
Row 4: 月形鼻飾 (Yacametztli, 酒神的月亮圖像標誌); 特拉索爾特奧特爾 (Tlazolteotl, 欲望、污穢與淨化的女神); 蒂亞卡潘 (Tiacapan, Ixcuina 四姊妹的長姊); 特伊庫 (Teicu, Ixcuina 四姊妹的次姊); 特拉科 (Tlaco, Ixcuina 四姊妹的中間者)
Row 5: 索科津 (Xocotzin, Ixcuina 四姊妹的最幼者); 陳述過失與淨化 (Confession and purification, 祭司、悔改與一次性的說法); 殖民記述的語彙 (Colonial terminology, 魔鬼、罪與羅馬神名的翻述); 商旅的守護信仰 (Merchant cults, 長途行商與旅途護持); 雅卡特庫特利 (Yacatecuhtli, 商旅守護神)
```

</details>

## 第 137 組

原始圖組 `exec-e4d77089-90c3-424a-85bc-c9075a65667d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|聚束的行旅杖|[PNG](../assets/portraits/aztec/az_merchant_staff.png)|[WebP](../assets/portraits/thumbs/aztec/az_merchant_staff.webp)|
|1×2|跨地區尋物之路|[PNG](../assets/portraits/aztec/az_merchant_journey.png)|[WebP](../assets/portraits/thumbs/aztec/az_merchant_journey.webp)|
|1×3|商旅神的姊妹兄弟|[PNG](../assets/portraits/aztec/az_merchant_siblings.png)|[WebP](../assets/portraits/thumbs/aztec/az_merchant_siblings.webp)|
|1×4|二十日名與占日|[PNG](../assets/portraits/aztec/az_day_signs.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_signs.webp)|
|1×5|鱷形怪獸日|[PNG](../assets/portraits/aztec/az_day_cipactli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_cipactli.webp)|
|2×1|風日|[PNG](../assets/portraits/aztec/az_day_ehecatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_ehecatl.webp)|
|2×2|屋日|[PNG](../assets/portraits/aztec/az_day_calli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_calli.webp)|
|2×3|蜥蜴日|[PNG](../assets/portraits/aztec/az_day_cuetzpalin.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_cuetzpalin.webp)|
|2×4|蛇日|[PNG](../assets/portraits/aztec/az_day_coatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_coatl.webp)|
|2×5|死亡日|[PNG](../assets/portraits/aztec/az_day_miquiztli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_miquiztli.webp)|
|3×1|鹿日|[PNG](../assets/portraits/aztec/az_day_mazatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_mazatl.webp)|
|3×2|兔日|[PNG](../assets/portraits/aztec/az_day_tochtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_tochtli.webp)|
|3×3|水日|[PNG](../assets/portraits/aztec/az_day_atl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_atl.webp)|
|3×4|狗日|[PNG](../assets/portraits/aztec/az_day_itzcuintli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_itzcuintli.webp)|
|3×5|猴日|[PNG](../assets/portraits/aztec/az_day_ozomatli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_ozomatli.webp)|
|4×1|草日|[PNG](../assets/portraits/aztec/az_day_malinalli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_malinalli.webp)|
|4×2|蘆葦日|[PNG](../assets/portraits/aztec/az_day_acatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_acatl.webp)|
|4×3|美洲豹日|[PNG](../assets/portraits/aztec/az_day_ocelotl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_ocelotl.webp)|
|4×4|鷹日|[PNG](../assets/portraits/aztec/az_day_cuauhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_cuauhtli.webp)|
|4×5|禿鷲日|[PNG](../assets/portraits/aztec/az_day_cozcacuauhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_cozcacuauhtli.webp)|
|5×1|運動日|[PNG](../assets/portraits/aztec/az_day_ollin.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_ollin.webp)|
|5×2|燧石刀日|[PNG](../assets/portraits/aztec/az_day_tecpatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_tecpatl.webp)|
|5×3|雨日|[PNG](../assets/portraits/aztec/az_day_quiahuitl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_quiahuitl.webp)|
|5×4|花日|[PNG](../assets/portraits/aztec/az_day_xochitl.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_xochitl.webp)|
|5×5|十三日段|[PNG](../assets/portraits/aztec/az_trecena.png)|[WebP](../assets/portraits/thumbs/aztec/az_trecena.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 聚束的行旅杖 (Bundled merchant staffs, 宿營時的神像替身); 跨地區尋物之路 (Long-distance trading, 羽毛、石、金與陌生土地); 商旅神的姊妹兄弟 (Merchant deity siblings, 第一卷所述同族神群); 二十日名與占日 (Twenty day signs, 二十符號與一至十三數字); 鱷形怪獸日 (Cipactli, 日名序列第一・鱷形地獸)
Row 2: 風日 (Ehecatl, 日名序列第二・風); 屋日 (Calli, 日名序列第三・房屋); 蜥蜴日 (Cuetzpalin / Cuetzpallin, 日名序列第四・蜥蜴); 蛇日 (Coatl, 日名序列第五・蛇); 死亡日 (Miquiztli, 日名序列第六・死亡)
Row 3: 鹿日 (Mazatl, 日名序列第七・鹿); 兔日 (Tochtli, 日名序列第八・兔); 水日 (Atl, 日名序列第九・水); 狗日 (Itzcuintli, 日名序列第十・狗); 猴日 (Ozomatli, 日名序列第十一・猴)
Row 4: 草日 (Malinalli, 日名序列第十二・草); 蘆葦日 (Acatl, 日名序列第十三・蘆葦); 美洲豹日 (Ocelotl, 日名序列第十四・美洲豹); 鷹日 (Cuauhtli, 日名序列第十五・鷹); 禿鷲日 (Cozcacuauhtli, 日名序列第十六・禿鷲)
Row 5: 運動日 (Ollin, 日名序列第十七・運動); 燧石刀日 (Tecpatl, 日名序列第十八・燧石); 雨日 (Quiahuitl, 日名序列第十九・雨); 花日 (Xochitl, 日名序列第二十・花); 十三日段 (Trecena, 占日曆中的二十個十三日段)
```

</details>

## 第 138 組

原始圖組 `exec-ed21ef60-8aa5-4c9d-9f86-89cb5c9b01de.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|數字與日名的雙循環|[PNG](../assets/portraits/aztec/az_day_numbers.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_numbers.webp)|
|1×2|占日與命名者|[PNG](../assets/portraits/aztec/az_tonalpouhque.png)|[WebP](../assets/portraits/thumbs/aztec/az_tonalpouhque.webp)|
|1×3|五個餘日|[PNG](../assets/portraits/aztec/az_nemontemi.png)|[WebP](../assets/portraits/thumbs/aztec/az_nemontemi.webp)|
|1×4|托斯卡特爾：煙鏡神之年|[PNG](../assets/portraits/aztec/az_toxcatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_toxcatl.webp)|
|1×5|青年神格扮演者|[PNG](../assets/portraits/aztec/az_ixiptla.png)|[WebP](../assets/portraits/thumbs/aztec/az_ixiptla.webp)|
|2×1|笛、花與禮儀訓練|[PNG](../assets/portraits/aztec/az_flute_training.png)|[WebP](../assets/portraits/thumbs/aztec/az_flute_training.webp)|
|2×2|最後二十日|[PNG](../assets/portraits/aztec/az_last_twenty.png)|[WebP](../assets/portraits/thumbs/aztec/az_last_twenty.webp)|
|2×3|最後五日的宴會|[PNG](../assets/portraits/aztec/az_final_banquets.png)|[WebP](../assets/portraits/thumbs/aztec/az_final_banquets.webp)|
|2×4|逐階折笛|[PNG](../assets/portraits/aztec/az_broken_flutes.png)|[WebP](../assets/portraits/thumbs/aztec/az_broken_flutes.webp)|
|2×5|特拉科奇卡爾科祭壇|[PNG](../assets/portraits/aztec/az_tlacochcalco.png)|[WebP](../assets/portraits/thumbs/aztec/az_tlacochcalco.webp)|
|3×1|下一年的扮演者|[PNG](../assets/portraits/aztec/az_year_successor.png)|[WebP](../assets/portraits/thumbs/aztec/az_year_successor.webp)|
|3×2|托西・我們的祖母|[PNG](../assets/portraits/aztec/az_toci.png)|[WebP](../assets/portraits/thumbs/aztec/az_toci.webp)|
|3×3|醫者與接生者|[PNG](../assets/portraits/aztec/az_midwives.png)|[WebP](../assets/portraits/thumbs/aztec/az_midwives.webp)|
|3×4|掃除月祭|[PNG](../assets/portraits/aztec/az_ochpaniztli.png)|[WebP](../assets/portraits/thumbs/aztec/az_ochpaniztli.webp)|
|3×5|托西與玉米神的祭儀母子|[PNG](../assets/portraits/aztec/az_toci_maize_version.png)|[WebP](../assets/portraits/thumbs/aztec/az_toci_maize_version.webp)|
|4×1|伊斯特利爾頓|[PNG](../assets/portraits/aztec/az_ixtlilton.png)|[WebP](../assets/portraits/thumbs/aztec/az_ixtlilton.webp)|
|4×2|黑水罐|[PNG](../assets/portraits/aztec/az_black_water.png)|[WebP](../assets/portraits/thumbs/aztec/az_black_water.webp)|
|4×3|前往家中的神格扮演者|[PNG](../assets/portraits/aztec/az_living_image.png)|[WebP](../assets/portraits/thumbs/aztec/az_living_image.webp)|
|4×4|《墨西哥人圖畫史》的創世|[PNG](../assets/portraits/aztec/az_paintings.png)|[WebP](../assets/portraits/thumbs/aztec/az_paintings.webp)|
|4×5|托納卡特庫特利|[PNG](../assets/portraits/aztec/az_tonacatecuhtli.png)|[WebP](../assets/portraits/thumbs/aztec/az_tonacatecuhtli.webp)|
|5×1|托納卡西瓦特爾|[PNG](../assets/portraits/aztec/az_tonacacihuatl.png)|[WebP](../assets/portraits/thumbs/aztec/az_tonacacihuatl.webp)|
|5×2|紅煙鏡神・卡馬斯特利|[PNG](../assets/portraits/aztec/az_red_tezcatlipoca.png)|[WebP](../assets/portraits/thumbs/aztec/az_red_tezcatlipoca.webp)|
|5×3|原初四兄弟|[PNG](../assets/portraits/aztec/az_four_creators.png)|[WebP](../assets/portraits/thumbs/aztec/az_four_creators.webp)|
|5×4|第十三天|[PNG](../assets/portraits/aztec/az_thirteenth_heaven.png)|[WebP](../assets/portraits/thumbs/aztec/az_thirteenth_heaven.webp)|
|5×5|六百年的未行動時期|[PNG](../assets/portraits/aztec/az_six_hundred.png)|[WebP](../assets/portraits/thumbs/aztec/az_six_hundred.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 數字與日名的雙循環 (Numbers and signs, 十三與二十連續配對); 占日與命名者 (Tonalpouhque, 曆書知識與初生命名); 五個餘日 (Nemontemi, 年曆的額外五日); Toxcatl festival of Tezcatlipoca, incense and decorated woven banners; 青年神格扮演者 (Ixiptla of Tezcatlipoca, 人作為神的儀式形象)
Row 2: 笛、花與禮儀訓練 (Flutes, flowers and etiquette, 神格扮演者的年中生活); 最後二十日 (Last twenty days, 髮式、衣飾與四位女神扮演者); Five days of traditional Aztec celebrations, feast and offerings of fruit; 逐階折笛 (Breaking flutes on the steps, 通向祭壇的最後階梯); 特拉科奇卡爾科祭壇 (Tlacochcalco, 《通史》托斯卡特爾的終點)
Row 3: 下一年的扮演者 (Successor for the next year, 祭儀的年度替換); 托西・我們的祖母 (Toci / Teteoinnan, 藥草、接生與大地的女神); 醫者與接生者 (Healers and midwives, 托西信仰的職業群體); 掃除月祭 (Ochpaniztli, 托西扮演者與歲時更新); 托西與玉米神的祭儀母子 (Ritual mother and son, 第二卷的版本對照)
Row 4: 伊斯特利爾頓 (Ixtlilton / Tlaltetecuin, 黑水、兒童與家中慶儀); 黑水罐 (Tlilatl, 神祠中的有蓋水罐); 前往家中的神格扮演者 (Living ritual image, 人而非木石雕像的神形); 《墨西哥人圖畫史》的創世 (Historia de los mexicanos por sus pinturas, 十六世紀匿名記錄的另一系統); 托納卡特庫特利 (Tonacatecuhtli, 養育之主・原初父神)
Row 5: 托納卡西瓦特爾 (Tonacacihuatl, 養育之女主・原初母神); 紅煙鏡神・卡馬斯特利 (Tlatlauhqui Tezcatlipoca / Camaxtle, 《圖畫史》的長子); 原初四兄弟 (Four creator brothers, 紅、黑煙鏡神與羽蛇、戰神); 第十三天 (Thirteenth heaven, 原初夫婦的居處); 六百年的未行動時期 (Six hundred years, 骨身戰神與創世前的時間)
```

</details>

## 第 139 組

原始圖組 `exec-11bcbbbd-8afc-4e81-9d3e-c45afebe7f26.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|四神委任兩位創造者|[PNG](../assets/portraits/aztec/az_creator_commission.png)|[WebP](../assets/portraits/thumbs/aztec/az_creator_commission.webp)|
|1×2|光不足的半個太陽|[PNG](../assets/portraits/aztec/az_half_sun.png)|[WebP](../assets/portraits/thumbs/aztec/az_half_sun.webp)|
|1×3|首對人類的異文|[PNG](../assets/portraits/aztec/az_first_couple.png)|[WebP](../assets/portraits/thumbs/aztec/az_first_couple.webp)|
|1×4|耕作、織布與玉米占卜|[PNG](../assets/portraits/aztec/az_labor_divination.png)|[WebP](../assets/portraits/thumbs/aztec/az_labor_divination.webp)|
|1×5|造世篇的十八個二十日月|[PNG](../assets/portraits/aztec/az_creation_calendar.png)|[WebP](../assets/portraits/thumbs/aztec/az_creation_calendar.webp)|
|2×1|西帕克特利・原初巨獸|[PNG](../assets/portraits/aztec/az_cipactli.png)|[WebP](../assets/portraits/thumbs/aztec/az_cipactli.webp)|
|2×2|由巨獸製成大地|[PNG](../assets/portraits/aztec/az_cipactli_earth.png)|[WebP](../assets/portraits/thumbs/aztec/az_cipactli_earth.webp)|
|2×3|雨神宮的四盆水|[PNG](../assets/portraits/aztec/az_four_rain_basins.png)|[WebP](../assets/portraits/thumbs/aztec/az_four_rain_basins.webp)|
|2×4|小雨使與破罐雷聲|[PNG](../assets/portraits/aztec/az_rain_vessels.png)|[WebP](../assets/portraits/thumbs/aztec/az_rain_vessels.webp)|
|2×5|造世篇的水神名疑點|[PNG](../assets/portraits/aztec/az_rain_name_problem.png)|[WebP](../assets/portraits/thumbs/aztec/az_rain_name_problem.webp)|
|3×1|皮爾津特庫特利出生異文|[PNG](../assets/portraits/aztec/az_piltzin_origin_version.png)|[WebP](../assets/portraits/thumbs/aztec/az_piltzin_origin_version.webp)|
|3×2|由花羽女神髮絲造妻|[PNG](../assets/portraits/aztec/az_hair_bride.png)|[WebP](../assets/portraits/thumbs/aztec/az_hair_bride.webp)|
|3×3|二元神與名號的研究爭論|[PNG](../assets/portraits/aztec/az_dual_deity_debate.png)|[WebP](../assets/portraits/thumbs/aztec/az_dual_deity_debate.webp)|
|3×4|九位夜主與曆書|[PNG](../assets/portraits/aztec/az_night_lords.png)|[WebP](../assets/portraits/thumbs/aztec/az_night_lords.webp)|
|3×5|伊茲特利・黑曜石|[PNG](../assets/portraits/aztec/az_itztli.png)|[WebP](../assets/portraits/thumbs/aztec/az_itztli.webp)|
|4×1|特佩約洛特爾・山之心|[PNG](../assets/portraits/aztec/az_tepeyollotl.png)|[WebP](../assets/portraits/thumbs/aztec/az_tepeyollotl.webp)|
|4×2|九夜序列與二十日符|[PNG](../assets/portraits/aztec/az_night_sequence.png)|[WebP](../assets/portraits/thumbs/aztec/az_night_sequence.webp)|
|4×3|山中之心的名號圖符|[PNG](../assets/portraits/aztec/az_mountain_heart_glyph.png)|[WebP](../assets/portraits/thumbs/aztec/az_mountain_heart_glyph.webp)|
|4×4|一鹿十三日段的山心神|[PNG](../assets/portraits/aztec/az_night_trecena.png)|[WebP](../assets/portraits/thumbs/aztec/az_night_trecena.webp)|
|4×5|《泰勒里亞諾・雷門西斯抄本》|[PNG](../assets/portraits/aztec/az_telleriano.png)|[WebP](../assets/portraits/thumbs/aztec/az_telleriano.webp)|
|5×1|《波旁抄本》|[PNG](../assets/portraits/aztec/az_borbonicus.png)|[WebP](../assets/portraits/thumbs/aztec/az_borbonicus.webp)|
|5×2|十三位日主|[PNG](../assets/portraits/aztec/az_day_lords.png)|[WebP](../assets/portraits/thumbs/aztec/az_day_lords.webp)|
|5×3|十三飛鳥與蝴蝶|[PNG](../assets/portraits/aztec/az_thirteen_fliers.png)|[WebP](../assets/portraits/thumbs/aztec/az_thirteen_fliers.webp)|
|5×4|昌蒂科・家中之火|[PNG](../assets/portraits/aztec/az_chantico.png)|[WebP](../assets/portraits/thumbs/aztec/az_chantico.webp)|
|5×5|烤魚煙與化犬|[PNG](../assets/portraits/aztec/az_chantico_dog.png)|[WebP](../assets/portraits/thumbs/aztec/az_chantico_dog.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 四神委任兩位創造者 (Creation commission, 羽蛇神與戰神執行造世); 光不足的半個太陽 (Half sun, 先造火、再造微光); 首對人類的異文 (Uxumuco and Cipactonal, 此版男性烏舒穆科、女性西帕克托納爾); 耕作、織布與玉米占卜 (Work and maize divination, 創世敘事中的生活職能); 造世篇的十八個二十日月 (Eighteen twenty-day months, 原段三百六十日計數)
Row 2: 西帕克特利・原初巨獸 (Cipactli, 水中如凱門鱷的巨魚); 由巨獸製成大地 (Earth from Cipactli, 四神共同造地的版本); 雨神宮的四盆水 (Four rain basins, 養糧、霉壞、霜凍與乾損); 小雨使與破罐雷聲 (Rain servants and vessels, 持水罐與棒的侍從); 造世篇的水神名疑點 (Water-god textual problem, 轉錄名號與版本辨識)
Row 3: 皮爾津特庫特利出生異文 (Piltzintecuhtli origin variant, 首對人類之子); 由花羽女神髮絲造妻 (Bride made from hair, 未具名的首婚配偶); 二元神與名號的研究爭論 (Ometeotl interpretations, 學者重建不等於唯一古代教義); 九位夜主與曆書 (Yohualteuctin, 九神序列・不是九層冥界); 伊茲特利・黑曜石 (Itztli, 煙鏡神的刀刃面向與夜主)
Row 4: 特佩約洛特爾・山之心 (Tepeyollotl, 山洞、回聲與美洲豹面向); 九夜序列與二十日符 (Nine-night sequence, 與日名並行的曆法層次); 山中之心的名號圖符 (Mountain-heart glyph, 山形與內部心形); 一鹿十三日段的山心神 (Ce Mazatl trecena, 十三日段守護與夜主身分並存); 《泰勒里亞諾・雷門西斯抄本》 (Codex Telleriano-Remensis, 曆書、圖像與殖民註記)
Row 5: 《波旁抄本》 (Codex Borbonicus, 研究所比較的夜主、日主與飛鳥序列); 十三位日主 (Tonaltetecuhtin, 不同於九夜主的伴隨神序列); 十三飛鳥與蝴蝶 (Thirteen fliers / Quecholli, 與日數相配的圖像序列); 昌蒂科・家中之火 (Chantico / Cuaxolotl, 灶火、索奇米爾科與寶石工匠); 烤魚煙與化犬 (Chantico transformed into a dog, 泰勒里亞諾註記的洪水後異文)
```

</details>

## 第 140 組

原始圖組 `exec-15b36a2a-41ec-4f00-a97e-9b063e74af2e.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|九犬・昌蒂科的曆名|[PNG](../assets/portraits/aztec/az_nine_dog.png)|[WebP](../assets/portraits/thumbs/aztec/az_nine_dog.webp)|
|1×2|水與燃燒之物|[PNG](../assets/portraits/aztec/az_atl_tlachinolli.png)|[WebP](../assets/portraits/thumbs/aztec/az_atl_tlachinolli.webp)|
|1×3|托納蒂烏・太陽神|[PNG](../assets/portraits/aztec/az_tonatiuh.png)|[WebP](../assets/portraits/thumbs/aztec/az_tonatiuh.webp)|
|1×4|背負的日輪神飾|[PNG](../assets/portraits/aztec/az_solar_disk.png)|[WebP](../assets/portraits/thumbs/aztec/az_solar_disk.webp)|
|1×5|夕日與冥王的曆書對置|[PNG](../assets/portraits/aztec/az_sunset_aspect.png)|[WebP](../assets/portraits/thumbs/aztec/az_sunset_aspect.webp)|
|2×1|成日故事與太陽圖像的界線|[PNG](../assets/portraits/aztec/az_sun_identity.png)|[WebP](../assets/portraits/thumbs/aztec/az_sun_identity.webp)|
|2×2|查爾奇烏托托林・寶玉火雞|[PNG](../assets/portraits/aztec/az_chalchiuhtotolin.png)|[WebP](../assets/portraits/thumbs/aztec/az_chalchiuhtotolin.webp)|
|2×3|一水十三日段與燧石日|[PNG](../assets/portraits/aztec/az_turkey_regency.png)|[WebP](../assets/portraits/thumbs/aztec/az_turkey_regency.webp)|
|2×4|鳥形、鳥裝與殯葬包裹|[PNG](../assets/portraits/aztec/az_turkey_forms.png)|[WebP](../assets/portraits/thumbs/aztec/az_turkey_forms.webp)|
|2×5|污穢圖符與告解解讀|[PNG](../assets/portraits/aztec/az_turkey_confession.png)|[WebP](../assets/portraits/thumbs/aztec/az_turkey_confession.webp)|
|3×1|阿撒托斯|[PNG](../assets/portraits/cthulhu/azathoth.png)|[WebP](../assets/portraits/thumbs/cthulhu/azathoth.webp)|
|3×2|犽格·索托斯|[PNG](../assets/portraits/cthulhu/yog_sothoth.png)|[WebP](../assets/portraits/thumbs/cthulhu/yog_sothoth.webp)|
|3×3|奈亞拉托提普|[PNG](../assets/portraits/cthulhu/nyarlathotep.png)|[WebP](../assets/portraits/thumbs/cthulhu/nyarlathotep.webp)|
|3×4|莎布·尼古拉絲|[PNG](../assets/portraits/cthulhu/shub_niggurath.png)|[WebP](../assets/portraits/thumbs/cthulhu/shub_niggurath.webp)|
|3×5|克蘇魯|[PNG](../assets/portraits/cthulhu/cthulhu.png)|[WebP](../assets/portraits/thumbs/cthulhu/cthulhu.webp)|
|4×1|哈斯塔|[PNG](../assets/portraits/cthulhu/hastur.png)|[WebP](../assets/portraits/thumbs/cthulhu/hastur.webp)|
|4×2|達貢|[PNG](../assets/portraits/cthulhu/dagon_ct.png)|[WebP](../assets/portraits/thumbs/cthulhu/dagon_ct.webp)|
|4×3|克圖格亞|[PNG](../assets/portraits/cthulhu/cthugha.png)|[WebP](../assets/portraits/thumbs/cthulhu/cthugha.webp)|
|4×4|伊塔誇|[PNG](../assets/portraits/cthulhu/ithaqua.png)|[WebP](../assets/portraits/thumbs/cthulhu/ithaqua.webp)|
|4×5|查托古亞|[PNG](../assets/portraits/cthulhu/tsathoggua.png)|[WebP](../assets/portraits/thumbs/cthulhu/tsathoggua.webp)|
|5×1|伊格|[PNG](../assets/portraits/cthulhu/yig.png)|[WebP](../assets/portraits/thumbs/cthulhu/yig.webp)|
|5×2|尼奧格塔|[PNG](../assets/portraits/cthulhu/nyogtha.png)|[WebP](../assets/portraits/thumbs/cthulhu/nyogtha.webp)|
|5×3|伊斯的偉大種族|[PNG](../assets/portraits/cthulhu/great_race_yith.png)|[WebP](../assets/portraits/thumbs/cthulhu/great_race_yith.webp)|
|5×4|古老者|[PNG](../assets/portraits/cthulhu/elder_things.png)|[WebP](../assets/portraits/thumbs/cthulhu/elder_things.webp)|
|5×5|米・戈|[PNG](../assets/portraits/cthulhu/mi_go.png)|[WebP](../assets/portraits/thumbs/cthulhu/mi_go.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. aztec: Nahua Mexica mythology, Central Mexican brown skin, obsidian, feathers regalia, bright turquoise and red, lush colors. cthulhu: Cosmic horror, full color detailed painted weird fiction, alien anatomy instead of human faces when appropriate, unsettling not gory, 1920s New England. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 九犬・昌蒂科的曆名 (Chiconahui Itzcuintli, 一風十三日段內的九犬日); 水與燃燒之物 (Atl tlachinolli, 昌蒂科造像上的戰爭圖符); 托納蒂烏・太陽神 (Tonatiuh, 太陽神格與曆書的日輪形象); 背負的日輪神飾 (Solar back emblem, 羽毛日輪與圖像辨識); 夕日與冥王的曆書對置 (Sunset interpretation, 一燧石十三日段的日與死)
Row 2: 成日故事與太陽圖像的界線 (Sun identity across sources, 投火角色、神格與器物不可無條件同一); 查爾奇烏托托林・寶玉火雞 (Chalchiuhtotolin, 煙鏡神的火雞面向); 一水十三日段與燧石日 (Ce Atl and Tecpatl, 火雞神的曆書職能); 鳥形、鳥裝與殯葬包裹 (Turkey iconographic forms, 不同抄本的寶玉火雞神形); 污穢圖符與告解解讀 (Confession interpretation, 學者提出的儀式比附)
Row 3: 阿撒托斯 (Azathoth, 盲目痴愚之神・萬物核心的原始渾沌); 犽格·索托斯 (Yog-Sothoth, 萬門之匙・與時空共存的知曉者); 奈亞拉托提普 (Nyarlathotep, 爬行渾沌・千面使者); 莎布·尼古拉絲 (Shub-Niggurath, 千仔之黑山羊・豐饒外神); 克蘇魯 (Cthulhu, 沉睡於拉萊耶的舊日支配者)
Row 4: 哈斯塔 (Hastur, 黃衣之王・不可名狀者); 達貢 (Dagon, 深潛者所奉的巨大海神); 克圖格亞 (Cthugha, 火焰化身的舊日支配者); 伊塔誇 (Ithaqua, 極地凜風的行者); 查托古亞 (Tsathoggua, 蟄伏於恩格伯洞窟的蟾蜍神)
Row 5: 伊格 (Yig, 眾蛇之父); 尼奧格塔 (Nyogtha, 不可名狀之物・地底潛藏者); 伊斯的偉大種族 (The Great Race of Yith, 能夠心靈換位穿越時空的錐形生物); 古老者 (Elder Things, 南極冰原下的桶狀星際先驅文明); 米・戈 (Mi-Go, 來自幽果思的真菌類外星生物)
```

</details>

## 第 141 組

原始圖組 `exec-e90f23aa-6eab-4b5a-9d2f-7e1420eff51d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|深潛者|[PNG](../assets/portraits/cthulhu/deep_ones.png)|[WebP](../assets/portraits/thumbs/cthulhu/deep_ones.webp)|
|1×2|修格斯|[PNG](../assets/portraits/cthulhu/shoggoths.png)|[WebP](../assets/portraits/thumbs/cthulhu/shoggoths.webp)|
|1×3|食屍鬼|[PNG](../assets/portraits/cthulhu/ghouls.png)|[WebP](../assets/portraits/thumbs/cthulhu/ghouls.webp)|
|1×4|星之精|[PNG](../assets/portraits/cthulhu/star_vampires.png)|[WebP](../assets/portraits/thumbs/cthulhu/star_vampires.webp)|
|1×5|蛇人|[PNG](../assets/portraits/cthulhu/serpent_people.png)|[WebP](../assets/portraits/thumbs/cthulhu/serpent_people.webp)|
|2×1|飛掠者（飛水螅・盲目者）|[PNG](../assets/portraits/cthulhu/flying_polyps.png)|[WebP](../assets/portraits/thumbs/cthulhu/flying_polyps.webp)|
|2×2|拜亞基|[PNG](../assets/portraits/cthulhu/byakhee.png)|[WebP](../assets/portraits/thumbs/cthulhu/byakhee.webp)|
|2×3|廷達洛斯獵犬|[PNG](../assets/portraits/cthulhu/hound_tindalos.png)|[WebP](../assets/portraits/thumbs/cthulhu/hound_tindalos.webp)|
|2×4|黑山羊幼仔|[PNG](../assets/portraits/cthulhu/dark_young.png)|[WebP](../assets/portraits/thumbs/cthulhu/dark_young.webp)|
|2×5|克蘇魯的星之眷族|[PNG](../assets/portraits/cthulhu/star_spawn.png)|[WebP](../assets/portraits/thumbs/cthulhu/star_spawn.webp)|
|3×1|太空來的顏色|[PNG](../assets/portraits/cthulhu/colour_out_of_space.png)|[WebP](../assets/portraits/thumbs/cthulhu/colour_out_of_space.webp)|
|3×2|夜魘|[PNG](../assets/portraits/cthulhu/nightgaunt.png)|[WebP](../assets/portraits/thumbs/cthulhu/nightgaunt.webp)|
|3×3|古革巨人|[PNG](../assets/portraits/cthulhu/gug.png)|[WebP](../assets/portraits/thumbs/cthulhu/gug.webp)|
|3×4|妖鬼|[PNG](../assets/portraits/cthulhu/ghast.png)|[WebP](../assets/portraits/thumbs/cthulhu/ghast.webp)|
|3×5|夏塔克鳥|[PNG](../assets/portraits/cthulhu/shantak.png)|[WebP](../assets/portraits/thumbs/cthulhu/shantak.webp)|
|4×1|迷魅鼠|[PNG](../assets/portraits/cthulhu/zoog.png)|[WebP](../assets/portraits/thumbs/cthulhu/zoog.webp)|
|4×2|月獸|[PNG](../assets/portraits/cthulhu/moon_beast.png)|[WebP](../assets/portraits/thumbs/cthulhu/moon_beast.webp)|
|4×3|丘丘人|[PNG](../assets/portraits/cthulhu/tcho_tcho.png)|[WebP](../assets/portraits/thumbs/cthulhu/tcho_tcho.webp)|
|4×4|死靈之書|[PNG](../assets/portraits/cthulhu/necronomicon.png)|[WebP](../assets/portraits/thumbs/cthulhu/necronomicon.webp)|
|4×5|老者印記|[PNG](../assets/portraits/cthulhu/elder_sign.png)|[WebP](../assets/portraits/thumbs/cthulhu/elder_sign.webp)|
|5×1|銀鑰匙|[PNG](../assets/portraits/cthulhu/silver_key.png)|[WebP](../assets/portraits/thumbs/cthulhu/silver_key.webp)|
|5×2|那卡提克手稿|[PNG](../assets/portraits/cthulhu/pnakotic_manuscripts.png)|[WebP](../assets/portraits/thumbs/cthulhu/pnakotic_manuscripts.webp)|
|5×3|黃衣之王（劇本）|[PNG](../assets/portraits/cthulhu/king_in_yellow_book.png)|[WebP](../assets/portraits/thumbs/cthulhu/king_in_yellow_book.webp)|
|5×4|拉萊耶|[PNG](../assets/portraits/cthulhu/rlyeh.png)|[WebP](../assets/portraits/thumbs/cthulhu/rlyeh.webp)|
|5×5|幽果思|[PNG](../assets/portraits/cthulhu/yuggoth.png)|[WebP](../assets/portraits/thumbs/cthulhu/yuggoth.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. cthulhu: Cosmic horror, full color detailed painted weird fiction, alien anatomy instead of human faces when appropriate, unsettling not gory, 1920s New England. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 深潛者 (Deep Ones, 與人類雜交的不死水棲種族); 修格斯 (Shoggoths, 古老者創造的無定形黏液勞役生物); 食屍鬼 (Ghouls, 棲居墓地與夢境邊界的犬面生物); 星之精 (Star Vampires, 肉眼不可見的吸血飛行生物); 蛇人 (Serpent People, 伊格所生的蛇形擬人種族)
Row 2: 飛掠者（飛水螅・盲目者） (Flying Polyps, 古老者天敵・無形的風之生物); 拜亞基 (Byakhee, 可穿越星際虛空的飛行生物); Hound of Tindalos set against geometric angles of time; 黑山羊幼仔 (Dark Young of Shub-Niggurath, 千仔之黑山羊所生的觸手怪物); 克蘇魯的星之眷族 (Star-Spawn of Cthulhu, 隨克蘇魯一同封印於拉萊耶的血親)
Row 3: 太空來的顏色 (The Colour Out of Space, 墜落隕石帶來的非物質侵蝕存在); 夜魘 (Nightgaunt, 無臉膜翼的黑瘦飛行生物); 古革巨人 (Gug, 地底巨人・古革洞窟的居民); 妖鬼 (Ghast, 棲居地底薄光地帶的白色跳躍生物); 夏塔克鳥 (Shantak, 巨大的爬蟲類飛鳥・寒冷荒原的坐騎)
Row 4: 迷魅鼠 (Zoog, 夢境森林中的鼠形精怪); 月獸 (Moon-Beast, 往來月球與地球的灰白色貿易商); 丘丘人 (Tcho-Tcho, 居於東南亞高原的墮落矮小部族); 死靈之書 (Necronomicon, 阿拉伯瘋狂詩人所著的禁忌典籍); 老者印記 (Elder Sign, 古老者用以封印邪物的護符符號)
Row 5: 銀鑰匙 (Silver Key, 開啟夢境與時空之門的神祕鑰匙); 那卡提克手稿 (Pnakotic Manuscripts, 伊斯種族留下的龐大知識檔案); 黃衣之王（劇本） (The King in Yellow, 導致讀者瘋狂的禁忌劇作); 拉萊耶 (R'lyeh, 太平洋海底沉睡的石造死城); 幽果思 (Yuggoth, 米・戈所居的冥王星)
```

</details>

## 第 142 組

原始圖組 `exec-6a433001-4b99-407f-81b0-219644c33996.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|卡達斯|[PNG](../assets/portraits/cthulhu/kadath.png)|[WebP](../assets/portraits/thumbs/cthulhu/kadath.webp)|
|1×2|夢境國度|[PNG](../assets/portraits/cthulhu/dreamlands.png)|[WebP](../assets/portraits/thumbs/cthulhu/dreamlands.webp)|
|1×3|阿卡姆|[PNG](../assets/portraits/cthulhu/arkham.png)|[WebP](../assets/portraits/thumbs/cthulhu/arkham.webp)|
|1×4|印斯茅斯|[PNG](../assets/portraits/cthulhu/innsmouth.png)|[WebP](../assets/portraits/thumbs/cthulhu/innsmouth.webp)|
|1×5|敦威治|[PNG](../assets/portraits/cthulhu/dunwich.png)|[WebP](../assets/portraits/thumbs/cthulhu/dunwich.webp)|
|2×1|米斯卡塔尼克大學|[PNG](../assets/portraits/cthulhu/miskatonic_u.png)|[WebP](../assets/portraits/thumbs/cthulhu/miskatonic_u.webp)|
|2×2|阿卜杜·阿爾哈茲萊德|[PNG](../assets/portraits/cthulhu/alhazred.png)|[WebP](../assets/portraits/thumbs/cthulhu/alhazred.webp)|
|2×3|蘭道夫·卡特|[PNG](../assets/portraits/cthulhu/randolph_carter.png)|[WebP](../assets/portraits/thumbs/cthulhu/randolph_carter.webp)|
|2×4|赫伯特·韋斯特|[PNG](../assets/portraits/cthulhu/herbert_west.png)|[WebP](../assets/portraits/thumbs/cthulhu/herbert_west.webp)|
|2×5|威爾伯·惠特利|[PNG](../assets/portraits/cthulhu/wilbur_whateley.png)|[WebP](../assets/portraits/thumbs/cthulhu/wilbur_whateley.webp)|
|3×1|阿米蒂奇教授|[PNG](../assets/portraits/cthulhu/armitage.png)|[WebP](../assets/portraits/thumbs/cthulhu/armitage.webp)|
|3×2|查爾斯·德克斯特·瓦德|[PNG](../assets/portraits/cthulhu/charles_dexter_ward.png)|[WebP](../assets/portraits/thumbs/cthulhu/charles_dexter_ward.webp)|
|3×3|克蘇魯的呼喚|[PNG](../assets/portraits/cthulhu/call_of_cthulhu_note.png)|[WebP](../assets/portraits/thumbs/cthulhu/call_of_cthulhu_note.webp)|
|3×4|敦威治恐怖事件|[PNG](../assets/portraits/cthulhu/dunwich_horror_note.png)|[WebP](../assets/portraits/thumbs/cthulhu/dunwich_horror_note.webp)|
|3×5|瘋狂山脈|[PNG](../assets/portraits/cthulhu/mountains_madness_note.png)|[WebP](../assets/portraits/thumbs/cthulhu/mountains_madness_note.webp)|
|4×1|印斯茅斯的陰影|[PNG](../assets/portraits/cthulhu/shadow_innsmouth_note.png)|[WebP](../assets/portraits/thumbs/cthulhu/shadow_innsmouth_note.webp)|
|4×2|H・P・洛夫克拉夫特|[PNG](../assets/portraits/cthulhu/lovecraft_note.png)|[WebP](../assets/portraits/thumbs/cthulhu/lovecraft_note.webp)|
|4×3|奧古斯特·德勒斯|[PNG](../assets/portraits/cthulhu/derleth_note.png)|[WebP](../assets/portraits/thumbs/cthulhu/derleth_note.webp)|
|4×4|阿布霍斯|[PNG](../assets/portraits/cthulhu/abhoth.png)|[WebP](../assets/portraits/thumbs/cthulhu/abhoth.webp)|
|4×5|烏波·薩斯拉|[PNG](../assets/portraits/cthulhu/ubbo_sathla.png)|[WebP](../assets/portraits/thumbs/cthulhu/ubbo_sathla.webp)|
|5×1|奈奧格·索希普|[PNG](../assets/portraits/cthulhu/nyog_sothep.png)|[WebP](../assets/portraits/thumbs/cthulhu/nyog_sothep.webp)|
|5×2|伊德海拉|[PNG](../assets/portraits/cthulhu/yidhra.png)|[WebP](../assets/portraits/thumbs/cthulhu/yidhra.webp)|
|5×3|塔維爾·亞特·烏姆爾|[PNG](../assets/portraits/cthulhu/tawil_at_umr.png)|[WebP](../assets/portraits/thumbs/cthulhu/tawil_at_umr.webp)|
|5×4|亞弗戈蒙|[PNG](../assets/portraits/cthulhu/aforgomon.png)|[WebP](../assets/portraits/thumbs/cthulhu/aforgomon.webp)|
|5×5|道羅斯|[PNG](../assets/portraits/cthulhu/daoloth.png)|[WebP](../assets/portraits/thumbs/cthulhu/daoloth.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. cthulhu: Cosmic horror, full color detailed painted weird fiction, alien anatomy instead of human faces when appropriate, unsettling not gory, 1920s New England. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 卡達斯 (Kadath, 眾神隱居的夢境國度祕境); 夢境國度 (The Dreamlands, 與清醒世界平行存在的夢中異境); 阿卡姆 (Arkham, 虛構的麻薩諸塞州古老城鎮); 印斯茅斯 (Innsmouth, 與深潛者締結契約的沒落漁港); 敦威治 (Dunwich, 惠特利家族所在的窮鄉僻壤)
Row 2: 米斯卡塔尼克大學 (Miskatonic University, 收藏死靈之書的虛構學府); 阿卜杜·阿爾哈茲萊德 (Abdul Alhazred, 撰寫死靈之書的瘋狂阿拉伯詩人); 蘭道夫·卡特 (Randolph Carter, 貫穿多篇故事的夢境旅人); 赫伯特·韋斯特 (Herbert West, 癡迷於死者復生實驗的醫學生); 威爾伯·惠特利 (Wilbur Whateley, 犽格·索托斯之子・敦威治恐怖的核心)
Row 3: 阿米蒂奇教授 (Henry Armitage, 阻止敦威治恐怖的圖書館員學者); 查爾斯·德克斯特·瓦德 (Charles Dexter Ward, 被先祖亡魂附身的年輕人); 克蘇魯的呼喚 (The Call of Cthulhu, 確立克蘇魯神話核心宇宙觀的短篇); 敦威治恐怖事件 (The Dunwich Horror, 惠特利兄弟與犽格·索托斯之子的浩劫); 瘋狂山脈 (At the Mountains of Madness, 南極探險隊喚醒古老者的災難紀實)
Row 4: 印斯茅斯的陰影 (The Shadow over Innsmouth, 揭露深潛者血脈詛咒的調查紀行); H・P・洛夫克拉夫特 (H. P. Lovecraft, 克蘇魯神話體系的創始作者); 奧古斯特·德勒斯 (August Derleth, 擴充並體系化神話架構的後繼作家); 阿布霍斯 (Abhoth, 不淨者之源・邪魔之祖); 烏波·薩斯拉 (Ubbo-Sathla, 無源之源・地球生命的究極祖神)
Row 5: 奈奧格·索希普 (Nyog'Sothep, 無名之霧); 伊德海拉 (Yidhra, 夢之女巫・千變萬化的太古女神); 塔維爾·亞特·烏姆爾 (Tawil at-U'mr, 太古永生者・猶格·索托斯的人形化身); 亞弗戈蒙 (Aforgomon, 猶格·索托斯的另一化身・時間之神); 道羅斯 (Daoloth, 裂帷者・面紗粉飾者)
```

</details>

## 第 143 組

原始圖組 `exec-edc84f25-3077-44eb-a4f8-c8bc6325f0e8.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|格赫羅斯|[PNG](../assets/portraits/cthulhu/ghroth.png)|[WebP](../assets/portraits/thumbs/cthulhu/ghroth.webp)|
|1×2|伊波·茲特爾|[PNG](../assets/portraits/cthulhu/yibb_tstll.png)|[WebP](../assets/portraits/thumbs/cthulhu/yibb_tstll.webp)|
|1×3|圖爾茲查|[PNG](../assets/portraits/cthulhu/tulzscha.png)|[WebP](../assets/portraits/thumbs/cthulhu/tulzscha.webp)|
|1×4|母神海德拉|[PNG](../assets/portraits/cthulhu/mother_hydra.png)|[WebP](../assets/portraits/thumbs/cthulhu/mother_hydra.webp)|
|1×5|加塔諾托亞|[PNG](../assets/portraits/cthulhu/ghatanothoa.png)|[WebP](../assets/portraits/thumbs/cthulhu/ghatanothoa.webp)|
|2×1|亞弗姆-扎|[PNG](../assets/portraits/cthulhu/aphoom_zhah.png)|[WebP](../assets/portraits/thumbs/cthulhu/aphoom_zhah.webp)|
|2×2|阿爾瓦撒|[PNG](../assets/portraits/cthulhu/arwassa.png)|[WebP](../assets/portraits/thumbs/cthulhu/arwassa.webp)|
|2×3|阿特拉克·納克亞|[PNG](../assets/portraits/cthulhu/atlach_nacha.png)|[WebP](../assets/portraits/thumbs/cthulhu/atlach_nacha.webp)|
|2×4|夏烏戈納爾·法格恩|[PNG](../assets/portraits/cthulhu/chaugnar_faugn.png)|[WebP](../assets/portraits/thumbs/cthulhu/chaugnar_faugn.webp)|
|2×5|羅伊格爾|[PNG](../assets/portraits/cthulhu/lloigor.png)|[WebP](../assets/portraits/thumbs/cthulhu/lloigor.webp)|
|3×1|札爾|[PNG](../assets/portraits/cthulhu/zhar.png)|[WebP](../assets/portraits/thumbs/cthulhu/zhar.webp)|
|3×2|莫爾迪基安|[PNG](../assets/portraits/cthulhu/mordiggian.png)|[WebP](../assets/portraits/thumbs/cthulhu/mordiggian.webp)|
|3×3|納格|[PNG](../assets/portraits/cthulhu/nug.png)|[WebP](../assets/portraits/thumbs/cthulhu/nug.webp)|
|3×4|耶布|[PNG](../assets/portraits/cthulhu/yeb.png)|[WebP](../assets/portraits/thumbs/cthulhu/yeb.webp)|
|3×5|蘭-提戈斯|[PNG](../assets/portraits/cthulhu/rhan_tegoth.png)|[WebP](../assets/portraits/thumbs/cthulhu/rhan_tegoth.webp)|
|4×1|魯利姆·夏科洛斯|[PNG](../assets/portraits/cthulhu/rlim_shaikorth.png)|[WebP](../assets/portraits/thumbs/cthulhu/rlim_shaikorth.webp)|
|4×2|修德-梅爾|[PNG](../assets/portraits/cthulhu/shudde_mell.png)|[WebP](../assets/portraits/thumbs/cthulhu/shudde_mell.webp)|
|4×3|伊戈隆納克|[PNG](../assets/portraits/cthulhu/ygolonac.png)|[WebP](../assets/portraits/thumbs/cthulhu/ygolonac.webp)|
|4×4|艾霍特|[PNG](../assets/portraits/cthulhu/eihort.png)|[WebP](../assets/portraits/thumbs/cthulhu/eihort.webp)|
|4×5|克塔尼德|[PNG](../assets/portraits/cthulhu/kthanid.png)|[WebP](../assets/portraits/thumbs/cthulhu/kthanid.webp)|
|5×1|烏爾塔爾監視者|[PNG](../assets/portraits/cthulhu/ulthar_watcher.png)|[WebP](../assets/portraits/thumbs/cthulhu/ulthar_watcher.webp)|
|5×2|沃瓦道斯|[PNG](../assets/portraits/cthulhu/vorvadoss.png)|[WebP](../assets/portraits/thumbs/cthulhu/vorvadoss.webp)|
|5×3|奧瑞克斯|[PNG](../assets/portraits/cthulhu/orryx.png)|[WebP](../assets/portraits/thumbs/cthulhu/orryx.webp)|
|5×4|亞德-薩達格|[PNG](../assets/portraits/cthulhu/yad_thaddag.png)|[WebP](../assets/portraits/thumbs/cthulhu/yad_thaddag.webp)|
|5×5|努塞-坎布爾|[PNG](../assets/portraits/cthulhu/ntse_kaambl.png)|[WebP](../assets/portraits/thumbs/cthulhu/ntse_kaambl.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. cthulhu: Cosmic horror, full color detailed painted weird fiction, alien anatomy instead of human faces when appropriate, unsettling not gory, 1920s New England. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 格赫羅斯 (Ghroth, 前兆・報應・毀滅之先驅); 伊波·茲特爾 (Yibb-Tstll, 堅忍者); 圖爾茲查 (Tulzscha, 卓越之青炎・獨尊之聖主); 母神海德拉 (Mother Hydra, 達貢的配偶・深潛者共同信奉的海神); 加塔諾托亞 (Ghatanothoa, 篡奪者・火山之神)
Row 2: 亞弗姆-扎 (Aphoom-Zhah, 冰焰・極圈之主); 阿爾瓦撒 (Arwassa, 山丘上的沉默吼叫者); 阿特拉克·納克亞 (Atlach-Nacha, 蜘蛛之神); 夏烏戈納爾·法格恩 (Chaugnar Faugn, 群山中之恐怖・飼食者); 羅伊格爾 (Lloigor, 卑猥之雙子（兄）)
Row 3: 札爾 (Zhar, 卑猥之雙子（弟）); 莫爾迪基安 (Mordiggian, 陰森寒骨之神・食屍鬼之王); 納格 (Nug, 褻瀆之雙子（兄）); 耶布 (Yeb, 褻瀆之雙子（弟）); 蘭-提戈斯 (Rhan-Tegoth, 象牙玉座之神)
Row 4: 魯利姆·夏科洛斯 (Rlim Shaikorth, 白色蠕蟲); 修德-梅爾 (Shudde M'ell, 地下挖掘者); 伊戈隆納克 (Y'golonac, 污穢者・惡行與敗德者); 艾霍特 (Eihort, 迷宮之神); 克塔尼德 (Kthanid, 克蘇魯的「兄弟」・金眼的古神)
Row 5: 烏爾塔爾監視者 (Ulthar, 監視舊日支配者的古神使者); 沃瓦道斯 (Vorvadoss, 宇宙空間之主・燃燒者); 奧瑞克斯 (Orryx, 燃耀之火); 亞德-薩達格 (Yad-Thaddag, 近乎純潔仁慈的猶格·索托斯對應體); 努塞-坎布爾 (N'tse-Kaambl, 製作古神之印的女性神靈)
```

</details>

## 第 144 組

原始圖組 `exec-a56dadf6-a4be-449f-be98-c919ea64373b.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|Thibukcall|[PNG](../assets/portraits/cthulhu/thibukcall.png)|[WebP](../assets/portraits/thumbs/cthulhu/thibukcall.webp)|
|1×2|修普諾斯|[PNG](../assets/portraits/cthulhu/hypnos_ct.png)|[WebP](../assets/portraits/thumbs/cthulhu/hypnos_ct.webp)|
|1×3|巴斯特|[PNG](../assets/portraits/cthulhu/bast_ct.png)|[WebP](../assets/portraits/thumbs/cthulhu/bast_ct.webp)|
|1×4|諾登斯|[PNG](../assets/portraits/cthulhu/nodens_ct.png)|[WebP](../assets/portraits/thumbs/cthulhu/nodens_ct.webp)|
|1×5|惟一舊神|[PNG](../assets/portraits/cthulhu/only_old_god.png)|[WebP](../assets/portraits/thumbs/cthulhu/only_old_god.webp)|
|2×1|哈格-雷奧尼斯|[PNG](../assets/portraits/cthulhu/hagarg_ryonis.png)|[WebP](../assets/portraits/thumbs/cthulhu/hagarg_ryonis.webp)|
|2×2|卡拉卡爾|[PNG](../assets/portraits/cthulhu/karakal.png)|[WebP](../assets/portraits/thumbs/cthulhu/karakal.webp)|
|2×3|洛邦|[PNG](../assets/portraits/cthulhu/lobon.png)|[WebP](../assets/portraits/thumbs/cthulhu/lobon.webp)|
|2×4|納斯-霍塔斯|[PNG](../assets/portraits/cthulhu/nath_horthath.png)|[WebP](../assets/portraits/thumbs/cthulhu/nath_horthath.webp)|
|2×5|歐克拉諾斯|[PNG](../assets/portraits/cthulhu/oukranos.png)|[WebP](../assets/portraits/thumbs/cthulhu/oukranos.webp)|
|3×1|塔馬什|[PNG](../assets/portraits/cthulhu/tamash.png)|[WebP](../assets/portraits/thumbs/cthulhu/tamash.webp)|
|3×2|佐-卡拉爾|[PNG](../assets/portraits/cthulhu/zo_kalar.png)|[WebP](../assets/portraits/thumbs/cthulhu/zo_kalar.webp)|
|3×3|弗塔古亞|[PNG](../assets/portraits/cthulhu/fthaggua.png)|[WebP](../assets/portraits/thumbs/cthulhu/fthaggua.webp)|
|3×4|克薩諾斯|[PNG](../assets/portraits/cthulhu/xexanoth.png)|[WebP](../assets/portraits/thumbs/cthulhu/xexanoth.webp)|
|3×5|海德拉（灰色軟泥巨物）|[PNG](../assets/portraits/cthulhu/hydra_other.png)|[WebP](../assets/portraits/thumbs/cthulhu/hydra_other.webp)|
|4×1|時間的影子|[PNG](../assets/portraits/cthulhu/shadow_of_time.png)|[WebP](../assets/portraits/thumbs/cthulhu/shadow_of_time.webp)|
|4×2|凱特·諾索斯|[PNG](../assets/portraits/cthulhu/keter_north.png)|[WebP](../assets/portraits/thumbs/cthulhu/keter_north.webp)|
|4×3|熙德之歌|[PNG](../assets/portraits/cid/cid_root.png)|[WebP](../assets/portraits/thumbs/cid/cid_root.webp)|
|4×4|離開比瓦爾與布爾戈斯|[PNG](../assets/portraits/cid/cd_exile.png)|[WebP](../assets/portraits/thumbs/cid/cd_exile.webp)|
|4×5|羅德里戈・熙德|[PNG](../assets/portraits/cid/cd_cid.png)|[WebP](../assets/portraits/thumbs/cid/cd_cid.webp)|
|5×1|阿方索六世|[PNG](../assets/portraits/cid/cd_alfonso.png)|[WebP](../assets/portraits/thumbs/cid/cd_alfonso.webp)|
|5×2|布爾戈斯與九歲女孩|[PNG](../assets/portraits/cid/cd_burgos.png)|[WebP](../assets/portraits/thumbs/cid/cd_burgos.webp)|
|5×3|馬丁・安托利內斯|[PNG](../assets/portraits/cid/cd_martin.png)|[WebP](../assets/portraits/thumbs/cid/cd_martin.webp)|
|5×4|裝沙的抵押箱|[PNG](../assets/portraits/cid/cd_chests.png)|[WebP](../assets/portraits/thumbs/cid/cd_chests.webp)|
|5×5|拉克爾|[PNG](../assets/portraits/cid/cd_raquel.png)|[WebP](../assets/portraits/thumbs/cid/cd_raquel.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. cthulhu: Cosmic horror, full color detailed painted weird fiction, alien anatomy instead of human faces when appropriate, unsettling not gory, 1920s New England. cid: medieval Spain Moors and Christian kings, mail and Moorish architecture. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: Thibukcall (Thibukcall, 參宿四行星地底的美麗神靈); 修普諾斯 (Hypnos, 掌管睡眠事宜的長老神); 巴斯特 (Bast, 掌管家貓事宜的長老神); 諾登斯 (Nodens, 深淵之大帝・幻夢境的守護老王); 惟一舊神 (Only Old God, 舊神陣營中最強大的純粹發光體)
Row 2: 哈格-雷奧尼斯 (Hagarg Ryonis, 地球原有眾神之一・爬蟲怪獸型態); 卡拉卡爾 (Karakal, 地球原有眾神之一・精靈型態); 洛邦 (Lobon, 地球原有眾神之一・頭戴藤蔓王冠的年輕神); 納斯-霍塔斯 (Nath-Horthath, 幻夢境塞勒菲斯城的主神); 歐克拉諾斯 (Oukranos, 地球原有眾神之一・河神)
Row 3: 塔馬什 (Tamash, 地球原有眾神之一・矮小銀膚老者); 佐-卡拉爾 (Zo-Kalar, 地球原有眾神之一・誕生與死亡之神); 弗塔古亞 (Fthaggua, 克提恩加之主・克圖格亞的眷族); 克薩諾斯 (Xexanoth, 亞弗戈蒙之敵・身份不明的存在); 海德拉（灰色軟泥巨物） (The Hydra, 與母神海德拉同名異物的軟泥巨怪)
Row 4: 時間的影子 (The Shadow of Time, 無頭無形、觸之即化塵的異界存在); 凱特·諾索斯 (Keter North, 不滅的王座・靈魂的創造者與統治者); 熙德之歌 (Heroic epic, 文學傳承・版本分層); 離開比瓦爾與布爾戈斯 (The banishment, 第一歌・失去王恩的起點); 羅德里戈・熙德 (Rodrigo Díaz / El Cid, 遭放逐的戰士・瓦倫西亞征服者)
Row 5: 阿方索六世 (Alfonso VI, 放逐、赦免與主持法庭的國王); 布爾戈斯與九歲女孩 (Burgos and the girl, 王令之下的居民處境); 馬丁・安托利內斯 (Martín Antolínez, 布爾戈斯的援助者與戰士); 裝沙的抵押箱 (The sand-filled chests, 第一歌的籌資計策); 拉克爾 (Raquél / Raquel, 第一歌的貸款者・後向米納亞追討)
```

</details>

## 第 145 組

原始圖組 `exec-159ab88d-e740-45c9-99ec-5ca9cde72d5b.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|維達斯|[PNG](../assets/portraits/cid/cd_vidas.png)|[WebP](../assets/portraits/thumbs/cid/cd_vidas.webp)|
|1×2|夢中的加百列|[PNG](../assets/portraits/cid/cd_gabriel.png)|[WebP](../assets/portraits/thumbs/cid/cd_gabriel.webp)|
|1×3|分離、通信與重聚|[PNG](../assets/portraits/cid/cd_family.png)|[WebP](../assets/portraits/thumbs/cid/cd_family.webp)|
|1×4|希梅娜|[PNG](../assets/portraits/cid/cd_jimena.png)|[WebP](../assets/portraits/thumbs/cid/cd_jimena.webp)|
|1×5|埃爾維拉|[PNG](../assets/portraits/cid/cd_elvira.png)|[WebP](../assets/portraits/thumbs/cid/cd_elvira.webp)|
|2×1|索爾|[PNG](../assets/portraits/cid/cd_sol.png)|[WebP](../assets/portraits/thumbs/cid/cd_sol.webp)|
|2×2|米納亞・阿爾瓦爾・法涅斯|[PNG](../assets/portraits/cid/cd_minaya.png)|[WebP](../assets/portraits/thumbs/cid/cd_minaya.webp)|
|2×3|修院長桑丘|[PNG](../assets/portraits/cid/cd_sancho.png)|[WebP](../assets/portraits/thumbs/cid/cd_sancho.webp)|
|2×4|阿本加爾沃恩|[PNG](../assets/portraits/cid/cd_avengalvon.png)|[WebP](../assets/portraits/thumbs/cid/cd_avengalvon.webp)|
|2×5|從邊地戰利品到瓦倫西亞|[PNG](../assets/portraits/cid/cd_campaign.png)|[WebP](../assets/portraits/thumbs/cid/cd_campaign.webp)|
|3×1|卡斯特洪奇襲|[PNG](../assets/portraits/cid/cd_castejon.png)|[WebP](../assets/portraits/thumbs/cid/cd_castejon.webp)|
|3×2|阿爾科塞爾與解圍戰|[PNG](../assets/portraits/cid/cd_alcocer.png)|[WebP](../assets/portraits/thumbs/cid/cd_alcocer.webp)|
|3×3|巴塞隆納伯爵|[PNG](../assets/portraits/cid/cd_count.png)|[WebP](../assets/portraits/thumbs/cid/cd_count.webp)|
|3×4|瓦倫西亞|[PNG](../assets/portraits/cid/cd_valencia.png)|[WebP](../assets/portraits/thumbs/cid/cd_valencia.webp)|
|3×5|尤素夫|[PNG](../assets/portraits/cid/cd_yusuf.png)|[WebP](../assets/portraits/thumbs/cid/cd_yusuf.webp)|
|4×1|布卡爾|[PNG](../assets/portraits/cid/cd_bucar.png)|[WebP](../assets/portraits/thumbs/cid/cd_bucar.webp)|
|4×2|名物的流轉與戰士的價值|[PNG](../assets/portraits/cid/cd_objects.png)|[WebP](../assets/portraits/thumbs/cid/cd_objects.webp)|
|4×3|科拉達|[PNG](../assets/portraits/cid/cd_colada.png)|[WebP](../assets/portraits/thumbs/cid/cd_colada.webp)|
|4×4|提索納|[PNG](../assets/portraits/cid/cd_tizona.png)|[WebP](../assets/portraits/thumbs/cid/cd_tizona.webp)|
|4×5|巴比耶卡|[PNG](../assets/portraits/cid/cd_babieca.png)|[WebP](../assets/portraits/thumbs/cid/cd_babieca.webp)|
|5×1|佩羅・貝爾穆德斯|[PNG](../assets/portraits/cid/cd_pero.png)|[WebP](../assets/portraits/thumbs/cid/cd_pero.webp)|
|5×2|穆尼奧・古斯蒂奧斯|[PNG](../assets/portraits/cid/cd_muno.png)|[WebP](../assets/portraits/thumbs/cid/cd_muno.webp)|
|5×3|赫羅尼莫主教|[PNG](../assets/portraits/cid/cd_jerome.png)|[WebP](../assets/portraits/thumbs/cid/cd_jerome.webp)|
|5×4|婚姻期待與傷害的轉折|[PNG](../assets/portraits/cid/cd_marriages.png)|[WebP](../assets/portraits/thumbs/cid/cd_marriages.webp)|
|5×5|費爾南多・岡薩雷斯|[PNG](../assets/portraits/cid/cd_fernando.png)|[WebP](../assets/portraits/thumbs/cid/cd_fernando.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. cid: medieval Spain Moors and Christian kings, mail and Moorish architecture. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 維達斯 (Vidas, 第一歌的共同貸款者・非戰場敵人); 夢中的加百列 (Gabriel’s dream message, 第一歌第十九節・鼓舞出征); 分離、通信與重聚 (Family and messengers, 第一至第二歌・家庭線索); 希梅娜 (Jimena / Ximena, 熙德之妻・兩女之母); 埃爾維拉 (Elvira, 史詩中的女兒之一)
Row 2: 索爾 (Sol, 史詩中的女兒之一); 米納亞・阿爾瓦爾・法涅斯 (Minaya Álvar Fáñez, 親信、戰將與使者); 修院長桑丘 (Abbot Sancho, 聖佩德羅修院的照護者); 阿本加爾沃恩 (Abengalbón / Avengalvón, 莫利納的穆斯林盟友); 從邊地戰利品到瓦倫西亞 (Campaigns and Valencia, 第一、二歌・流亡者取得根據地)
Row 3: 卡斯特洪奇襲 (Castejón, 第一歌・黎明伏擊); 阿爾科塞爾與解圍戰 (Alcocer, 第一歌・佯退奪城與出戰); 巴塞隆納伯爵 (Ramón Berenguer, 特瓦爾戰役的俘虜); 瓦倫西亞 (Valencia, 征服、家庭重聚與再戰的城市); 尤素夫 (Yusuf / Yúcef, 第二歌的海外來攻君主)
Row 4: 布卡爾 (Búcar, 第三歌的海外來攻君主); 名物的流轉與戰士的價值 (Swords and companions, 第一至第三歌・戰利品不是背景裝飾); 科拉達 (Colada, 特瓦爾戰後所得的名劍); 提索納 (Tizón / Tizona, 布卡爾之戰所得的名劍); 巴比耶卡 (Babieca / Baviéca, 英雄的戰馬)
Row 5: 佩羅・貝爾穆德斯 (Pero Bermúdez / Per Vermudóz, 旗手與最後決鬥者); 穆尼奧・古斯蒂奧斯 (Muño Gustioz, 傳訊與第三場決鬥的戰士); 赫羅尼莫主教 (Bishop Jerome / Jerónimo, 瓦倫西亞的戰鬥教士); 婚姻期待與傷害的轉折 (Marriages and the affront, 第二歌末至第三歌); 費爾南多・岡薩雷斯 (Fernando González, 卡里翁兄弟之一)
```

</details>

## 第 146 組

原始圖組 `exec-2c770ccd-b0cb-4021-8cd3-86bf410033bb.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|迭戈・岡薩雷斯|[PNG](../assets/portraits/cid/cd_diego.png)|[WebP](../assets/portraits/thumbs/cid/cd_diego.webp)|
|1×2|脫籠的獅子|[PNG](../assets/portraits/cid/cd_lion.png)|[WebP](../assets/portraits/thumbs/cid/cd_lion.webp)|
|1×3|科爾佩斯林的暴力與遺棄|[PNG](../assets/portraits/cid/cd_corpes.png)|[WebP](../assets/portraits/thumbs/cid/cd_corpes.webp)|
|1×4|費萊斯・穆尼奧斯|[PNG](../assets/portraits/cid/cd_felez.png)|[WebP](../assets/portraits/thumbs/cid/cd_felez.webp)|
|1×5|救援與返回家人身邊|[PNG](../assets/portraits/cid/cd_rescue.png)|[WebP](../assets/portraits/thumbs/cid/cd_rescue.webp)|
|2×1|迭戈・特列斯|[PNG](../assets/portraits/cid/cd_tellez.png)|[WebP](../assets/portraits/thumbs/cid/cd_tellez.webp)|
|2×2|索劍、追償與公開控訴|[PNG](../assets/portraits/cid/cd_trial.png)|[WebP](../assets/portraits/thumbs/cid/cd_trial.webp)|
|2×3|安蘇爾・岡薩雷斯|[PNG](../assets/portraits/cid/cd_ansur.png)|[WebP](../assets/portraits/thumbs/cid/cd_ansur.webp)|
|2×4|加西亞・奧爾多涅斯|[PNG](../assets/portraits/cid/cd_garcia.png)|[WebP](../assets/portraits/thumbs/cid/cd_garcia.webp)|
|2×5|三場司法決鬥|[PNG](../assets/portraits/cid/cd_duels.png)|[WebP](../assets/portraits/thumbs/cid/cd_duels.webp)|
|3×1|納瓦拉與阿拉貢的再婚|[PNG](../assets/portraits/cid/cd_remarriage.png)|[WebP](../assets/portraits/thumbs/cid/cd_remarriage.webp)|
|3×2|伊尼戈・希梅內斯|[PNG](../assets/portraits/cid/cd_inigo.png)|[WebP](../assets/portraits/thumbs/cid/cd_inigo.webp)|
|3×3|奧哈拉|[PNG](../assets/portraits/cid/cd_ojarra.png)|[WebP](../assets/portraits/thumbs/cid/cd_ojarra.webp)|
|3×4|戈梅斯・佩拉埃斯|[PNG](../assets/portraits/cid/cd_gomez.png)|[WebP](../assets/portraits/thumbs/cid/cd_gomez.webp)|
|3×5|史詩、編年史與後世戲劇|[PNG](../assets/portraits/cid/cd_versions.png)|[WebP](../assets/portraits/thumbs/cid/cd_versions.webp)|
|4×1|羅賓漢傳奇|[PNG](../assets/portraits/robinhood/robinhood_root.png)|[WebP](../assets/portraits/thumbs/robinhood/robinhood_root.webp)|
|4×2|羅賓漢事蹟歌|[PNG](../assets/portraits/robinhood/rh_gest.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_gest.webp)|
|4×3|羅賓漢|[PNG](../assets/portraits/robinhood/rh_robin.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_robin.webp)|
|4×4|巴恩斯代爾|[PNG](../assets/portraits/robinhood/rh_barnsdale.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_barnsdale.webp)|
|4×5|對旅人與耕作者的規矩|[PNG](../assets/portraits/robinhood/rh_rules.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_rules.webp)|
|5×1|早期歌謠的落魄騎士|[PNG](../assets/portraits/robinhood/rh_knight_early.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_knight_early.webp)|
|5×2|歌謠中的愛德華國王|[PNG](../assets/portraits/robinhood/rh_edward.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_edward.webp)|
|5×3|射箭獎品與郡長陷阱|[PNG](../assets/portraits/robinhood/rh_golden_arrow.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_golden_arrow.webp)|
|5×4|羅賓漢與修士|[PNG](../assets/portraits/robinhood/rh_monk_story.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_monk_story.webp)|
|5×5|小約翰|[PNG](../assets/portraits/robinhood/rh_john.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_john.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. cid: medieval Spain Moors and Christian kings, mail and Moorish architecture. robinhood: medieval English woodland, longbows, hoods, emerald leaves. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 迭戈・岡薩雷斯 (Diego González, 卡里翁兄弟之一); 脫籠的獅子 (The escaped lion, 第三歌開頭・勇氣的對照); The somber oak grove of Corpes in medieval Spain: two elegant cloaks left among golden leaves, slanting evening sunlight, uninhabited landscape; 費萊斯・穆尼奧斯 (Félez Muñoz, 發現、救援兩女的親族); 救援與返回家人身邊 (Rescue and recovery, 第三歌・受害後的照護)
Row 2: 迭戈・特列斯 (Diego Téllez, 聖埃斯特班的救援協力者); 索劍、追償與公開控訴 (The court at Toledo, 第三歌・分階段請求公道); 安蘇爾・岡薩雷斯 (Ansur González, 卡里翁一方的誹謗者與決鬥者); 加西亞・奧爾多涅斯 (García Ordóñez, 敵視英雄的宮廷貴族); 三場司法決鬥 (The judicial combats, 佩羅、馬丁與穆尼奧勝出)
Row 3: 納瓦拉與阿拉貢的再婚 (Navarre and Aragon, 結尾・新的王室婚盟); 伊尼戈・希梅內斯 (Íñigo Ximénez, 托雷多法庭的王室求婚使者); 奧哈拉 (Ojarra / Ojárra, 與伊尼戈共同出使的求婚代理人); 戈梅斯・佩拉埃斯 (Gómez Peláez, 法庭上反駁米納亞的貴族); 史詩、編年史與後世戲劇 (Versions of the Cid, 原典界線與缺葉補文)
Row 4: 羅賓漢傳奇 (Heroic epic, 文學傳承・版本分層); 羅賓漢事蹟歌 (A Gest of Robyn Hode, Child 117・八段歌謠); 羅賓漢 (Robin Hood / Robyn Hode, 綠林領袖・弓手與法外之徒); 巴恩斯代爾 (Barnsdale / Bernesdale, 早期歌謠的綠林地景); 對旅人與耕作者的規矩 (Rules of the greenwood, 早期歌謠第十三至十五節)
Row 5: 早期歌謠的落魄騎士 (The poor knight in the Gest, 借款、抵押與互助); 歌謠中的愛德華國王 (Edward in the Gest, 易服入林・非固定某一歷史王); 射箭獎品與郡長陷阱 (The archery prize, 銀桿金飾箭・競技與追捕); 羅賓漢與修士 (Robin Hood and the Monk, Child 119・小約翰救主); 小約翰 (Little John, 同伴、競技者與救援者)
```

</details>

## 第 147 組

原始圖組 `exec-48c2547c-203c-4a5b-9b40-61b9cef8c2c0.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|磨坊主之子馬奇|[PNG](../assets/portraits/robinhood/rh_much.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_much.webp)|
|1×2|斯卡洛克／斯卡瑟洛克|[PNG](../assets/portraits/robinhood/rh_scarlok.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_scarlok.webp)|
|1×3|告發者修士|[PNG](../assets/portraits/robinhood/rh_monk.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_monk.webp)|
|1×4|王命與奪取的書信|[PNG](../assets/portraits/robinhood/rh_letters.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_letters.webp)|
|1×5|派爾的連貫冒險|[PNG](../assets/portraits/robinhood/rh_pyle_story.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_pyle_story.webp)|
|2×1|舍伍德森林|[PNG](../assets/portraits/robinhood/rh_sherwood.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_sherwood.webp)|
|2×2|威爾・斯圖特利|[PNG](../assets/portraits/robinhood/rh_stutely.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_stutely.webp)|
|2×3|威爾・斯卡雷特|[PNG](../assets/portraits/robinhood/rh_scarlet.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_scarlet.webp)|
|2×4|磨坊主之子米吉|[PNG](../assets/portraits/robinhood/rh_midge.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_midge.webp)|
|2×5|坦納・亞瑟|[PNG](../assets/portraits/robinhood/rh_tanner.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_tanner.webp)|
|3×1|唐卡斯特的大衛|[PNG](../assets/portraits/robinhood/rh_david.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_david.webp)|
|3×2|婚姻與債務的援助|[PNG](../assets/portraits/robinhood/rh_aid.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_aid.webp)|
|3×3|亞倫・阿・戴爾|[PNG](../assets/portraits/robinhood/rh_allan.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_allan.webp)|
|3×4|艾倫|[PNG](../assets/portraits/robinhood/rh_ellen.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_ellen.webp)|
|3×5|塔克修士|[PNG](../assets/portraits/robinhood/rh_tuck.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_tuck.webp)|
|4×1|利亞的理查爵士|[PNG](../assets/portraits/robinhood/rh_richard_lea.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_richard_lea.webp)|
|4×2|埃米特的文森特院長|[PNG](../assets/portraits/robinhood/rh_prior.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_prior.webp)|
|4×3|赫里福德主教|[PNG](../assets/portraits/robinhood/rh_bishop.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_bishop.webp)|
|4×4|與地方權威周旋|[PNG](../assets/portraits/robinhood/rh_authority.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_authority.webp)|
|4×5|諾丁漢郡長|[PNG](../assets/portraits/robinhood/rh_sheriff.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_sheriff.webp)|
|5×1|吉斯伯恩的蓋伊|[PNG](../assets/portraits/robinhood/rh_guy.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_guy.webp)|
|5×2|埃莉諾王后|[PNG](../assets/portraits/robinhood/rh_eleanor.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_eleanor.webp)|
|5×3|亨利國王|[PNG](../assets/portraits/robinhood/rh_henry.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_henry.webp)|
|5×4|獅心理查|[PNG](../assets/portraits/robinhood/rh_richard.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_richard.webp)|
|5×5|利亞的亨利爵士|[PNG](../assets/portraits/robinhood/rh_henry_lea.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_henry_lea.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. robinhood: medieval English woodland, longbows, hoods, emerald leaves. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 磨坊主之子馬奇 (Much the miller’s son, 早期歌謠同伴); 斯卡洛克／斯卡瑟洛克 (Scarlok / Scathelock, 早期同伴・拼寫隨版本不同); 告發者修士 (The monk, 未具名的歌謠對手); 王命與奪取的書信 (Letters and royal seal, 救援計策中的權威物件); 派爾的連貫冒險 (The Merry Adventures of Robin Hood, 1883小說改寫・非單一中世紀原典)
Row 2: 舍伍德森林 (Sherwood Forest, 派爾版的集結、宴席與家園); 威爾・斯圖特利 (Will Stutely, 早期夥伴・被捕後獲救); 威爾・斯卡雷特 (Will Scarlet, 派爾版的武藝同伴); 磨坊主之子米吉 (Midge the miller’s son, 派爾版的持棍強手); 坦納・亞瑟 (Arthur a Bland, 布萊斯的皮匠・棍術對手)
Row 3: 唐卡斯特的大衛 (David of Doncaster, 機敏的同伴與摔角者); 婚姻與債務的援助 (Aid in love and debt, 派爾版・同伴如何回應困境); 亞倫・阿・戴爾 (Allan a Dale, 歌者・艾倫的戀人); 艾倫 (Ellen, 亞倫的愛人與後來妻子); 塔克修士 (Friar Tuck / the curtal friar, 健壯修士・婚禮的援助者)
Row 4: 利亞的理查爵士 (Sir Richard of the Lea, 獲助還債・後回報同伴); 埃米特的文森特院長 (Prior Vincent of Emmet, 派爾版的債權者); 赫里福德主教 (The Bishop of Hereford, 派爾版的富裕旅人與被戲弄者); 與地方權威周旋 (Sheriff and royal encounters, 派爾版・偽裝與身分揭露); 諾丁漢郡長 (The Sheriff of Nottingham, 追捕與陷阱的主要對手)
Row 5: 吉斯伯恩的蓋伊 (Guy of Gisbourne, 派爾版末段的危險對手); 埃莉諾王后 (Queen Eleanor, 派爾版的競技邀請者與庇護者); 亨利國王 (King Henry in Pyle, 王室射箭賽與承諾的衝突); 獅心理查 (King Richard, 派爾版易服入林與赦免的國王); 利亞的亨利爵士 (Sir Henry of the Lea, 理查爵士之子・王室軍人)
```

</details>

## 第 148 組

原始圖組 `exec-01843de2-877c-4453-9ab3-8a1c10a9a576.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|從王廷歸來到最後一箭|[PNG](../assets/portraits/robinhood/rh_ending.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_ending.webp)|
|1×2|約翰國王|[PNG](../assets/portraits/robinhood/rh_john_king.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_john_king.webp)|
|1×3|柯克利斯女修院長|[PNG](../assets/portraits/robinhood/rh_prioress.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_prioress.webp)|
|1×4|最後一箭與墓地|[PNG](../assets/portraits/robinhood/rh_last_arrow.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_last_arrow.webp)|
|1×5|瑪麗安|[PNG](../assets/portraits/robinhood/rh_marian.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_marian.webp)|
|2×1|長弓與召援號角|[PNG](../assets/portraits/robinhood/rh_bow.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_bow.webp)|
|2×2|歌謠與小說不能拼成史實|[PNG](../assets/portraits/robinhood/rh_versions.png)|[WebP](../assets/portraits/thumbs/robinhood/rh_versions.webp)|
|2×3|威廉・泰爾|[PNG](../assets/portraits/tell/tell_root.png)|[WebP](../assets/portraits/thumbs/tell/tell_root.webp)|
|2×4|風暴之前的湖畔|[PNG](../assets/portraits/tell/tl_opening.png)|[WebP](../assets/portraits/thumbs/tell/tl_opening.webp)|
|2×5|威廉・泰爾|[PNG](../assets/portraits/tell/tl_tell.png)|[WebP](../assets/portraits/thumbs/tell/tl_tell.webp)|
|3×1|鮑姆加爾滕|[PNG](../assets/portraits/tell/tl_baumgarten.png)|[WebP](../assets/portraits/thumbs/tell/tl_baumgarten.webp)|
|3×2|魯奧迪|[PNG](../assets/portraits/tell/tl_ruodi.png)|[WebP](../assets/portraits/thumbs/tell/tl_ruodi.webp)|
|3×3|四森林州湖|[PNG](../assets/portraits/tell/tl_lake.png)|[WebP](../assets/portraits/thumbs/tell/tl_lake.webp)|
|3×4|強迫興築的堡壘|[PNG](../assets/portraits/tell/tl_fortress.png)|[WebP](../assets/portraits/thumbs/tell/tl_fortress.webp)|
|3×5|呂特利的夜間盟誓|[PNG](../assets/portraits/tell/tl_oath.png)|[WebP](../assets/portraits/thumbs/tell/tl_oath.webp)|
|4×1|維爾納・施陶法赫|[PNG](../assets/portraits/tell/tl_stauffacher.png)|[WebP](../assets/portraits/thumbs/tell/tl_stauffacher.webp)|
|4×2|瓦爾特・弗爾斯特|[PNG](../assets/portraits/tell/tl_furst.png)|[WebP](../assets/portraits/thumbs/tell/tl_furst.webp)|
|4×3|阿諾爾德・馮・梅爾希塔爾|[PNG](../assets/portraits/tell/tl_melchthal.png)|[WebP](../assets/portraits/thumbs/tell/tl_melchthal.webp)|
|4×4|格特魯德|[PNG](../assets/portraits/tell/tl_gertrude.png)|[WebP](../assets/portraits/thumbs/tell/tl_gertrude.webp)|
|4×5|三個森林州的結盟|[PNG](../assets/portraits/tell/tl_cantons.png)|[WebP](../assets/portraits/thumbs/tell/tl_cantons.webp)|
|5×1|家人與地方的選擇|[PNG](../assets/portraits/tell/tl_loyalties.png)|[WebP](../assets/portraits/thumbs/tell/tl_loyalties.webp)|
|5×2|赫德維希|[PNG](../assets/portraits/tell/tl_hedwig.png)|[WebP](../assets/portraits/thumbs/tell/tl_hedwig.webp)|
|5×3|瓦爾特・泰爾|[PNG](../assets/portraits/tell/tl_walter.png)|[WebP](../assets/portraits/thumbs/tell/tl_walter.webp)|
|5×4|小威廉|[PNG](../assets/portraits/tell/tl_wilhelm.png)|[WebP](../assets/portraits/thumbs/tell/tl_wilhelm.webp)|
|5×5|阿廷豪森男爵|[PNG](../assets/portraits/tell/tl_attinghausen.png)|[WebP](../assets/portraits/thumbs/tell/tl_attinghausen.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. robinhood: medieval English woodland, longbows, hoods, emerald leaves. tell: early Switzerland, Alpine backgrounds, period clothing, crossbow. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 從王廷歸來到最後一箭 (Return and death, 派爾尾聲・歡樂之後的失落); 約翰國王 (King John, 派爾尾聲的追捕命令者); 柯克利斯女修院長 (The prioress at Kirklees, 派爾尾聲・致命的治療背叛); 最後一箭與墓地 (The last arrow, 派爾尾聲・英雄選擇安葬處); 瑪麗安 (Maid Marian, 歌謠中的尋人與相認・版本分層)
Row 2: 長弓與召援號角 (Bow and bugle horn, 技藝、識別與同伴聯繫); 歌謠與小說不能拼成史實 (Ballads and retellings, yeoman、伯爵、國王與同伴差異); 威廉・泰爾 (Heroic epic, 文學傳承・版本分層); 風暴之前的湖畔 (Opening at the lake, 第一幕第一場・救渡與追捕); 威廉・泰爾 (Wilhelm Tell, 獵人、父親與傳說中的射手)
Row 3: 鮑姆加爾滕 (Konrad Baumgarten, 為保護妻子而逃亡者); 魯奧迪 (Ruodi, 因風暴不敢渡湖的漁夫); 四森林州湖 (Lake of the Four Forest Cantons, 救渡、囚船與風暴相連的地景); 強迫興築的堡壘 (The fortress at Altdorf, 第一幕・屈服象徵與勞役); 呂特利的夜間盟誓 (The Rütli oath, 第二幕第二場・集體議決)
Row 4: 維爾納・施陶法赫 (Werner Stauffacher, 施維茨的結盟代表); 瓦爾特・弗爾斯特 (Walter Fürst, 烏里代表・泰爾的岳父); 阿諾爾德・馮・梅爾希塔爾 (Arnold von Melchthal, 翁特瓦爾登的青年結盟者); 格特魯德 (Gertrude Stauffacher, 勸丈夫尋求共同力量者); 三個森林州的結盟 (Uri, Schwyz and Unterwalden, 共同防護的舞臺共同體)
Row 5: 家人與地方的選擇 (Family and loyalties, 第二、三幕・公共責任與私人情感); 赫德維希 (Hedwig Tell, 泰爾之妻・弗爾斯特之女); 瓦爾特・泰爾 (Walter Tell, 射蘋果的兒子); 小威廉 (Wilhelm, Tell’s younger son, 泰爾的另一個兒子); 阿廷豪森男爵 (Werner von Attinghausen, 地方老貴族・魯登茨的叔父)
```

</details>

## 第 149 組

原始圖組 `exec-590cb062-c40e-4555-abdd-5d8b5cfdfd2e.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|烏爾里希・馮・魯登茨|[PNG](../assets/portraits/tell/tl_rudenz.png)|[WebP](../assets/portraits/thumbs/tell/tl_rudenz.webp)|
|1×2|布魯內克的貝爾塔|[PNG](../assets/portraits/tell/tl_bertha.png)|[WebP](../assets/portraits/thumbs/tell/tl_bertha.webp)|
|1×3|阿爾特多夫的射蘋果考驗|[PNG](../assets/portraits/tell/tl_apple.png)|[WebP](../assets/portraits/thumbs/tell/tl_apple.webp)|
|1×4|赫爾曼・蓋斯勒|[PNG](../assets/portraits/tell/tl_gessler.png)|[WebP](../assets/portraits/thumbs/tell/tl_gessler.webp)|
|1×5|柱上的帽子|[PNG](../assets/portraits/tell/tl_hat.png)|[WebP](../assets/portraits/thumbs/tell/tl_hat.webp)|
|2×1|藏起的第二支箭|[PNG](../assets/portraits/tell/tl_second_arrow.png)|[WebP](../assets/portraits/thumbs/tell/tl_second_arrow.webp)|
|2×2|泰爾的弩|[PNG](../assets/portraits/tell/tl_crossbow.png)|[WebP](../assets/portraits/thumbs/tell/tl_crossbow.webp)|
|2×3|弗里斯哈特與洛伊特霍爾德|[PNG](../assets/portraits/tell/tl_guards.png)|[WebP](../assets/portraits/thumbs/tell/tl_guards.webp)|
|2×4|從囚船到庫斯納赫特山道|[PNG](../assets/portraits/tell/tl_escape.png)|[WebP](../assets/portraits/thumbs/tell/tl_escape.webp)|
|2×5|泰爾跳躍的岩岸|[PNG](../assets/portraits/tell/tl_leap.png)|[WebP](../assets/portraits/thumbs/tell/tl_leap.webp)|
|3×1|庫斯納赫特的凹道|[PNG](../assets/portraits/tell/tl_hollow_way.png)|[WebP](../assets/portraits/thumbs/tell/tl_hollow_way.webp)|
|3×2|阿姆加爾特|[PNG](../assets/portraits/tell/tl_armgart.png)|[WebP](../assets/portraits/thumbs/tell/tl_armgart.webp)|
|3×3|魯道夫・德爾・哈拉斯|[PNG](../assets/portraits/tell/tl_harras.png)|[WebP](../assets/portraits/thumbs/tell/tl_harras.webp)|
|3×4|蓋斯勒中箭與地方震動|[PNG](../assets/portraits/tell/tl_death.png)|[WebP](../assets/portraits/thumbs/tell/tl_death.webp)|
|3×5|攻堡、重聚與最後選擇|[PNG](../assets/portraits/tell/tl_liberation.png)|[WebP](../assets/portraits/thumbs/tell/tl_liberation.webp)|
|4×1|火中救出貝爾塔|[PNG](../assets/portraits/tell/tl_rescue_bertha.png)|[WebP](../assets/portraits/thumbs/tell/tl_rescue_bertha.webp)|
|4×2|約翰・帕里西達|[PNG](../assets/portraits/tell/tl_parricida.png)|[WebP](../assets/portraits/thumbs/tell/tl_parricida.webp)|
|4×3|釋放農奴的宣告|[PNG](../assets/portraits/tell/tl_free_serfs.png)|[WebP](../assets/portraits/thumbs/tell/tl_free_serfs.webp)|
|4×4|席勒的五幕劇|[PNG](../assets/portraits/tell/tl_schiller.png)|[WebP](../assets/portraits/thumbs/tell/tl_schiller.webp)|
|4×5|傳說與歷史證據|[PNG](../assets/portraits/tell/tl_legend_history.png)|[WebP](../assets/portraits/thumbs/tell/tl_legend_history.webp)|
|5×1|源義經與弁慶|[PNG](../assets/portraits/yoshitsune/yoshitsune_root.png)|[WebP](../assets/portraits/thumbs/yoshitsune/yoshitsune_root.webp)|
|5×2|牛若丸的少年故事|[PNG](../assets/portraits/yoshitsune/ys_childhood.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_childhood.webp)|
|5×3|源義朝|[PNG](../assets/portraits/yoshitsune/ys_yoshitomo.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_yoshitomo.webp)|
|5×4|常盤御前|[PNG](../assets/portraits/yoshitsune/ys_tokiwa.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_tokiwa.webp)|
|5×5|鞍馬寺|[PNG](../assets/portraits/yoshitsune/ys_kurama.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_kurama.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. Heian Japan traditional costumes for Japanese characters only. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. tell: early Switzerland, Alpine backgrounds, period clothing, crossbow. yoshitsune: Japanese late Heian period, ornate samurai and monk costumes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 烏爾里希・馮・魯登茨 (Ulrich von Rudenz, 由親奧轉向地方的青年貴族); 布魯內克的貝爾塔 (Bertha von Bruneck, 女繼承人・自由與婚姻的發言者); Altdorf, brilliant red apple resting on a stump, with a fletched arrow embedded in the apple, empty alpine town square, no people; 赫爾曼・蓋斯勒 (Hermann Gessler, 總督・強迫射蘋果的對手); 柱上的帽子 (The hat on the pole, 服從命令的政治象徵)
Row 2: 藏起的第二支箭 (The second arrow, 給蓋斯勒的預備報復); 泰爾的弩 (Tell’s crossbow, 救命技藝與致命反抗的工具); 弗里斯哈特與洛伊特霍爾德 (Friesshardt and Leuthold, 看守帽子的兩名士兵); 從囚船到庫斯納赫特山道 (Escape and the hollow way, 第四幕・自然風險與反抗決心); 泰爾跳躍的岩岸 (Tell’s leap, 風暴中的脫逃地點)
Row 3: 庫斯納赫特的凹道 (The hollow way near Küssnacht, 第四幕第三場・埋伏與獨白); 阿姆加爾特 (Armgart, 為被囚丈夫求情的母親); 魯道夫・德爾・哈拉斯 (Rudolph der Harras, 蓋斯勒的侍從武官); The Hohle Gasse ravine, empty mountain passage, Gessler’s hat beside his fallen banner, sunrise through the trees; 攻堡、重聚與最後選擇 (Liberation and conclusion, 第五幕・共同體不只需要射手)
Row 4: 火中救出貝爾塔 (Rescue from the burning fortress, 第五幕第一場・協同行動); Duke John in a travel cloak riding through the Swiss Alps; 釋放農奴的宣告 (Rudenz frees his serfs, 劇終・自由落實到個人); 席勒的五幕劇 (Friedrich Schiller, Wilhelm Tell, 1804文學作品・非當事人史錄); 傳說與歷史證據 (Legend and historical evidence, 瑞士歷史辭典的背景說明)
Row 5: 源義經與弁慶 (Heroic epic, 文學傳承・版本分層); 牛若丸的少年故事 (牛若・遮那王, 家世、出家安排與東行); 源義朝 (源義朝, 義經之父・平治之亂後敗亡); 常盤御前 (常盤 / 常盤御前, 義經之母・亂世護子); 鞍馬寺 (鞍馬寺, 少年修行地・後世紀念與信仰)
```

</details>

## 第 150 組

原始圖組 `exec-e59ca052-52d0-4157-93b6-998a32416e62.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|鞍馬大天狗|[PNG](../assets/portraits/yoshitsune/ys_tengu.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_tengu.webp)|
|1×2|源義經|[PNG](../assets/portraits/yoshitsune/ys_yoshitsune.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_yoshitsune.webp)|
|1×3|金賣吉次|[PNG](../assets/portraits/yoshitsune/ys_kichiji.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_kichiji.webp)|
|1×4|烏帽子折與元服|[PNG](../assets/portraits/yoshitsune/ys_eboshi.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_eboshi.webp)|
|1×5|求取兵法與逃離法眼家|[PNG](../assets/portraits/yoshitsune/ys_learning.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_learning.webp)|
|2×1|鬼一法眼|[PNG](../assets/portraits/yoshitsune/ys_kiichi.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_kiichi.webp)|
|2×2|鬼一法眼之女（卷二）|[PNG](../assets/portraits/yoshitsune/ys_kiichidaughter.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_kiichidaughter.webp)|
|2×3|幸壽前|[PNG](../assets/portraits/yoshitsune/ys_koju.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_koju.webp)|
|2×4|湛海坊|[PNG](../assets/portraits/yoshitsune/ys_tankai.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_tankai.webp)|
|2×5|《六韜兵法》與十六卷秘書|[PNG](../assets/portraits/yoshitsune/ys_rikuto.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_rikuto.webp)|
|3×1|豪僧與少年相遇|[PNG](../assets/portraits/yoshitsune/ys_benkei_story.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_benkei_story.webp)|
|3×2|武藏坊弁慶|[PNG](../assets/portraits/yoshitsune/ys_benkei.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_benkei.webp)|
|3×3|鬼若的奇誕|[PNG](../assets/portraits/yoshitsune/ys_oniwaka.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_oniwaka.webp)|
|3×4|比叡山學習與衝突|[PNG](../assets/portraits/yoshitsune/ys_hiei.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_hiei.webp)|
|3×5|書寫山炎上故事|[PNG](../assets/portraits/yoshitsune/ys_shosha.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_shosha.webp)|
|4×1|九百九十九把刀|[PNG](../assets/portraits/yoshitsune/ys_swords.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_swords.webp)|
|4×2|五條橋與《橋弁慶》|[PNG](../assets/portraits/yoshitsune/ys_bridge.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_bridge.webp)|
|4×3|清水的君臣契約|[PNG](../assets/portraits/yoshitsune/ys_contract.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_contract.webp)|
|4×4|源平戰爭與政治裂痕|[PNG](../assets/portraits/yoshitsune/ys_war.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_war.webp)|
|4×5|源賴朝|[PNG](../assets/portraits/yoshitsune/ys_yoritomo.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_yoritomo.webp)|
|5×1|一之谷之戰|[PNG](../assets/portraits/yoshitsune/ys_ichinotani.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_ichinotani.webp)|
|5×2|屋島與能《八島》|[PNG](../assets/portraits/yoshitsune/ys_yashima.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_yashima.webp)|
|5×3|壇之浦之戰|[PNG](../assets/portraits/yoshitsune/ys_dannoura.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_dannoura.webp)|
|5×4|腰越狀|[PNG](../assets/portraits/yoshitsune/ys_koshigoe.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_koshigoe.webp)|
|5×5|土佐坊正尊|[PNG](../assets/portraits/yoshitsune/ys_shozon.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_shozon.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. Heian Japan traditional costumes for Japanese characters only. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. yoshitsune: Japanese late Heian period, ornate samurai and monk costumes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 鞍馬大天狗 (鞍馬天狗, 能劇與地方傳承的授藝者); 源義經 (源義経 / Minamoto no Yoshitsune, 牛若丸・九郎判官); 金賣吉次 (金売り吉次 / 吉次信高, 引導少年東行的商人傳說); 烏帽子折與元服 (烏帽子折, 能劇版本・旅途成人儀式); 求取兵法與逃離法眼家 (義経鬼一法眼が所へ御出の事, 《義經記》卷二・另一條學藝傳承)
Row 2: 鬼一法眼 (鬼一法眼, 一條堀川的陰陽師・秘藏兵法者); 鬼一法眼之女（卷二） (鬼一法眼の娘, 助讀兵法與警告陰謀・本文未具名); 幸壽前 (幸寿前, 法眼家中的牽線者); Tankai priest, monk of late Heian Japan; 《六韜兵法》與十六卷秘書 (六韜兵法・十六巻の書, 軍記中的秘藏兵法・非飛行能力證據)
Row 3: 豪僧與少年相遇 (弁慶物語, 奇誕、奪刀與臣服); 武藏坊弁慶 (武蔵坊弁慶 / Benkei, 鬼若・忠勇又善機變的家臣); 鬼若的奇誕 (鬼若の誕生, 卷三・超常成長的文學設定); 比叡山學習與衝突 (比叡山・西塔, 卷三・學識與暴烈並存); 書寫山炎上故事 (書写山炎上, 卷三・衝突升級的軍記情節)
Row 4: 九百九十九把刀 (九百九十九の太刀, 卷三・奪刀計畫); 五條橋與《橋弁慶》 (五条の橋・橋弁慶, 能劇版本・反轉常見奪刀角色); 清水的君臣契約 (君臣の契約, 卷三・相遇後歸順); 源平戰爭與政治裂痕 (源平合戦と兄弟不和, 勝戰並未保證兄弟和解); 源賴朝 (源頼朝, 義經之兄・鎌倉權力中心)
Row 5: 一之谷之戰 (一ノ谷の戦い, 義經對平氏的主要戰功之一); 屋島與能《八島》 (屋島・八島, 戰役與亡靈敘事分層); 壇之浦之戰 (壇ノ浦の戦い, 平氏覆亡・戰功後的新危機); 腰越狀 (腰越の申状, 卷四・向兄長陳情的文本); Tosabo Shoshun, solemn Japanese monk in traveling robes with a scroll
```

</details>

## 第 151 組

原始圖組 `exec-1cb6062b-31b3-4493-8e51-f2ce0314d47a.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|正尊的起請文|[PNG](../assets/portraits/yoshitsune/ys_oath.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_oath.webp)|
|1×2|都落與吉野離散|[PNG](../assets/portraits/yoshitsune/ys_flight.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_flight.webp)|
|1×3|靜御前|[PNG](../assets/portraits/yoshitsune/ys_shizuka.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_shizuka.webp)|
|1×4|佐藤忠信|[PNG](../assets/portraits/yoshitsune/ys_tadanobu.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_tadanobu.webp)|
|1×5|佐藤繼信|[PNG](../assets/portraits/yoshitsune/ys_tsugunobu.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_tsugunobu.webp)|
|2×1|伊勢三郎|[PNG](../assets/portraits/yoshitsune/ys_saburo.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_saburo.webp)|
|2×2|平知盛的亡靈|[PNG](../assets/portraits/yoshitsune/ys_tomomori.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_tomomori.webp)|
|2×3|《船弁慶》的離別與海難|[PNG](../assets/portraits/yoshitsune/ys_funabenkei.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_funabenkei.webp)|
|2×4|繼信、忠信與遺族追悼|[PNG](../assets/portraits/yoshitsune/ys_memorial.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_memorial.webp)|
|2×5|北陸道上的偽山伏|[PNG](../assets/portraits/yoshitsune/ys_ataka_story.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_ataka_story.webp)|
|3×1|安宅關|[PNG](../assets/portraits/yoshitsune/ys_ataka.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_ataka.webp)|
|3×2|富樫左衛門|[PNG](../assets/portraits/yoshitsune/ys_togashi.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_togashi.webp)|
|3×3|即興朗讀的勸進帳|[PNG](../assets/portraits/yoshitsune/ys_scroll.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_scroll.webp)|
|3×4|為掩護主人而杖打|[PNG](../assets/portraits/yoshitsune/ys_beating.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_beating.webp)|
|3×5|歌舞伎《勸進帳》|[PNG](../assets/portraits/yoshitsune/ys_kabuki.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_kabuki.webp)|
|4×1|延年之舞與飛六方|[PNG](../assets/portraits/yoshitsune/ys_dance.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_dance.webp)|
|4×2|如意渡的杖打故事|[PNG](../assets/portraits/yoshitsune/ys_nyoido.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_nyoido.webp)|
|4×3|重返平泉與最後包圍|[PNG](../assets/portraits/yoshitsune/ys_hiraizumi_story.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_hiraizumi_story.webp)|
|4×4|藤原秀衡|[PNG](../assets/portraits/yoshitsune/ys_hidehira.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_hidehira.webp)|
|4×5|藤原泰衡|[PNG](../assets/portraits/yoshitsune/ys_yasuhira.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_yasuhira.webp)|
|5×1|鄉御前與平泉妻子傳承|[PNG](../assets/portraits/yoshitsune/ys_wife.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_wife.webp)|
|5×2|衣川合戰|[PNG](../assets/portraits/yoshitsune/ys_kinugawa.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_kinugawa.webp)|
|5×3|弁慶立往生|[PNG](../assets/portraits/yoshitsune/ys_standing.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_standing.webp)|
|5×4|今劍|[PNG](../assets/portraits/yoshitsune/ys_imatsurugi.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_imatsurugi.webp)|
|5×5|判官故事與不死傳說|[PNG](../assets/portraits/yoshitsune/ys_afterlife.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_afterlife.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. Heian Japan traditional costumes for Japanese characters only. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. yoshitsune: Japanese late Heian period, ornate samurai and monk costumes. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 正尊的起請文 (正尊の起請文, 能劇讀物・不可與勸進帳混同); 都落與吉野離散 (都落ち・吉野, 卷四至六・失去同伴的旅程); 靜御前 (静御前, 白拍子・戀人與離別者); 佐藤忠信 (佐藤忠信, 吉野留守・軍記中的殿後者); 佐藤繼信 (佐藤継信, 忠信之兄・屋島護主的追憶)
Row 2: 伊勢三郎 (伊勢三郎, 卷二早期歸附・長期同行者); 平知盛的亡靈 (平知盛の怨霊, 能《船弁慶》・海上戰爭記憶); 《船弁慶》的離別與海難 (船弁慶, 能劇作品・前後場強烈對照); 繼信、忠信與遺族追悼 (継信兄弟の追善, 卷八・主從之外仍有家屬); 北陸道上的偽山伏 (北国落ち・安宅, 軍記、能與歌舞伎三層比較)
Row 3: 安宅關 (安宅の関, 能與歌舞伎的關所舞台); 富樫左衛門 (富樫左衛門, 歌舞伎關守・忠義與同情的對手); 即興朗讀的勸進帳 (勧進帳, 借卷軸掩飾募款身分); 為掩護主人而杖打 (義経打擲, 關所懷疑與主從兩難); 歌舞伎《勸進帳》 (歌舞伎十八番・勧進帳, 1840初演・由能《安宅》發展)
Row 4: 延年之舞與飛六方 (延年の舞・飛び六方, 歌舞伎的舞踊與退場表現); 如意渡的杖打故事 (如意の渡, 卷七・與安宅不同的地點); 重返平泉與最後包圍 (平泉・衣川, 卷七、八及地方紀念); 藤原秀衡 (藤原秀衡, 奧州庇護者・兩度接納義經); 藤原泰衡 (藤原泰衡, 秀衡繼承者・在壓力下攻擊義經)
Row 5: 鄉御前與平泉妻子傳承 (郷御前・義経の妻子, 正妻與女兒・非靜御前); 衣川合戰 (衣河合戦, 卷八・最後守備); 弁慶立往生 (弁慶の立往生, 卷八・站立而死的忠臣形象); 今劍 (今の剣 / 今剣, 卷八・幼年守刀與最期); 判官故事與不死傳說 (義経伝説の後世, 文學同情、北行傳承與史實界線)
```

</details>

## 第 152 組

原始圖組 `exec-b205041b-2af3-40b6-b947-b6bc6b407598.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|鈴木三郎重家|[PNG](../assets/portraits/yoshitsune/ys_shigeie.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_shigeie.webp)|
|1×2|龜井六郎|[PNG](../assets/portraits/yoshitsune/ys_kamei.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_kamei.webp)|
|1×3|片岡（衣川守備者）|[PNG](../assets/portraits/yoshitsune/ys_kataoka.png)|[WebP](../assets/portraits/thumbs/yoshitsune/ys_kataoka.webp)|
|1×4|格薩爾王傳|[PNG](../assets/portraits/gesar/gesar_root.png)|[WebP](../assets/portraits/thumbs/gesar/gesar_root.webp)|
|1×5|覺如的流放與歸來|[PNG](../assets/portraits/gesar/gs_origin.png)|[WebP](../assets/portraits/thumbs/gesar/gs_origin.webp)|
|2×1|嘎莫|[PNG](../assets/portraits/gesar/gs_gagmo.png)|[WebP](../assets/portraits/thumbs/gesar/gs_gagmo.webp)|
|2×2|森倫王|[PNG](../assets/portraits/gesar/gs_senglon.png)|[WebP](../assets/portraits/thumbs/gesar/gs_senglon.webp)|
|2×3|格薩爾／覺如|[PNG](../assets/portraits/gesar/gs_joru.png)|[WebP](../assets/portraits/thumbs/gesar/gs_joru.webp)|
|2×4|嶺國|[PNG](../assets/portraits/gesar/gs_ling.png)|[WebP](../assets/portraits/thumbs/gesar/gs_ling.webp)|
|2×5|森周達澤宗|[PNG](../assets/portraits/gesar/gs_capital.png)|[WebP](../assets/portraits/thumbs/gesar/gs_capital.webp)|
|3×1|賽馬稱王|[PNG](../assets/portraits/gesar/gs_race.png)|[WebP](../assets/portraits/thumbs/gesar/gs_race.webp)|
|3×2|娜門嘎姆（音譯）|[PNG](../assets/portraits/gesar/gs_nene.png)|[WebP](../assets/portraits/thumbs/gesar/gs_nene.webp)|
|3×3|晁通|[PNG](../assets/portraits/gesar/gs_trothung.png)|[WebP](../assets/portraits/thumbs/gesar/gs_trothung.webp)|
|3×4|假託馬頭明王的烏鴉|[PNG](../assets/portraits/gesar/gs_crow.png)|[WebP](../assets/portraits/thumbs/gesar/gs_crow.webp)|
|3×5|色措|[PNG](../assets/portraits/gesar/gs_sertso.png)|[WebP](../assets/portraits/thumbs/gesar/gs_sertso.webp)|
|4×1|阿丹|[PNG](../assets/portraits/gesar/gs_aten.png)|[WebP](../assets/portraits/thumbs/gesar/gs_aten.webp)|
|4×2|玉鳥馬|[PNG](../assets/portraits/gesar/gs_yuja.png)|[WebP](../assets/portraits/thumbs/gesar/gs_yuja.webp)|
|4×3|珠牡|[PNG](../assets/portraits/gesar/gs_drukmo.png)|[WebP](../assets/portraits/thumbs/gesar/gs_drukmo.webp)|
|4×4|霍嶺大戰|[PNG](../assets/portraits/gesar/gs_horwar.png)|[WebP](../assets/portraits/thumbs/gesar/gs_horwar.webp)|
|4×5|白帳王|[PNG](../assets/portraits/gesar/gs_whiteking.png)|[WebP](../assets/portraits/thumbs/gesar/gs_whiteking.webp)|
|5×1|尋妃的黑老鴰|[PNG](../assets/portraits/gesar/gs_blackcrow.png)|[WebP](../assets/portraits/thumbs/gesar/gs_blackcrow.webp)|
|5×2|拒絕尋妃的鸚鵡|[PNG](../assets/portraits/gesar/gs_parrot.png)|[WebP](../assets/portraits/thumbs/gesar/gs_parrot.webp)|
|5×3|丹瑪|[PNG](../assets/portraits/gesar/gs_danma.png)|[WebP](../assets/portraits/thumbs/gesar/gs_danma.webp)|
|5×4|絨察查根|[PNG](../assets/portraits/gesar/gs_manager.png)|[WebP](../assets/portraits/thumbs/gesar/gs_manager.webp)|
|5×5|嘉察協噶|[PNG](../assets/portraits/gesar/gs_gyatsa.png)|[WebP](../assets/portraits/thumbs/gesar/gs_gyatsa.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. Heian Japan traditional costumes for Japanese characters only. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. yoshitsune: Japanese late Heian period, ornate samurai and monk costumes. gesar: Tibetan epic, embroidered warrior costumes and Himalayan skies. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 鈴木三郎重家 (鈴木三郎重家, 卷八・重新來到主君身邊的武士); 龜井六郎 (亀井六郎, 重家之弟・衣川最後守備者); 片岡（衣川守備者） (片岡, 卷八・與弁慶最後並肩者); 格薩爾王傳 (Heroic epic, 文學傳承・版本分層); 覺如的流放與歸來 (Joru and Ling, 英雄尚未稱王的起點)
Row 2: 嘎莫 (Gagmo, 賽馬譯本・覺如之母); 森倫王 (Senglon, 戰爭整理本・格薩爾之父); 格薩爾／覺如 (Gesar / Joru, 由受排斥少年成為嶺王); 嶺國 (Ling, 史詩共同體・非現代國界); 森周達澤宗 (Senzhou Daze Zong, 稱王後的都城傳承)
Row 3: 賽馬稱王 (The Victorious Horse Race, 1998整理本的學術譯文); 娜門嘎姆（音譯） (Nene Namen Karmo, 神聖姨母・預言使者); 晁通 (Trothung / Trojyal, 叔父・自信過度的競爭者); 假託馬頭明王的烏鴉 (The crow disguise, 賽馬篇・覺如的變形計策); 色措 (Karag Sayi Sertso, 晁通之妻・識破貪欲的勸告者)
Row 4: 阿丹 (Aten, 色措提及的兒子); 玉鳥馬 (Yuja, 叔父以為必勝的馬); 珠牡 (Sengjam Drukmo, 王妃・稱王與戰爭的關鍵人物); 霍嶺大戰 (The Hor–Ling War, 2018年整理本・非全部異本通則); 白帳王 (White-tent king of Hor, 拒絕勸阻的侵略者)
Row 5: 尋妃的黑老鴰 (The matchmaking crow, 霍嶺篇・不是賽馬變形烏鴉); 拒絕尋妃的鸚鵡 (The dissenting parrot, 看見戰爭後果的聲音); 丹瑪 (Danma, 嶺國斥候與抗敵英雄); 絨察查根 (Rongtsa Tragen, 嶺國總管王・老將); 嘉察協噶 (Gyatsa, 格薩爾兄長・追擊遇害)
```

</details>

## 第 153 組

原始圖組 `exec-af3e841c-3af0-4b40-a728-32b739bf1c50.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|里瓊吉的替身計|[PNG](../assets/portraits/gesar/gs_substitute.png)|[WebP](../assets/portraits/thumbs/gesar/gs_substitute.webp)|
|1×2|英雄遲歸與甦醒|[PNG](../assets/portraits/gesar/gs_return.png)|[WebP](../assets/portraits/thumbs/gesar/gs_return.webp)|
|1×3|梅薩|[PNG](../assets/portraits/gesar/gs_meisa.png)|[WebP](../assets/portraits/thumbs/gesar/gs_meisa.webp)|
|1×4|阿達娜姆|[PNG](../assets/portraits/gesar/gs_adanamu.png)|[WebP](../assets/portraits/thumbs/gesar/gs_adanamu.webp)|
|1×5|姜噶佩布|[PNG](../assets/portraits/gesar/gs_horse.png)|[WebP](../assets/portraits/thumbs/gesar/gs_horse.webp)|
|2×1|白仙鶴傳信|[PNG](../assets/portraits/gesar/gs_cranes.png)|[WebP](../assets/portraits/thumbs/gesar/gs_cranes.webp)|
|2×2|紅狐狸與金戒指|[PNG](../assets/portraits/gesar/gs_fox.png)|[WebP](../assets/portraits/thumbs/gesar/gs_fox.webp)|
|2×3|霍嶺戰爭的收束|[PNG](../assets/portraits/gesar/gs_end.png)|[WebP](../assets/portraits/thumbs/gesar/gs_end.webp)|
|2×4|吉尊益西|[PNG](../assets/portraits/gesar/gs_yeshe.png)|[WebP](../assets/portraits/thumbs/gesar/gs_yeshe.webp)|
|2×5|霍爾三王的寄魂牛|[PNG](../assets/portraits/gesar/gs_bull.png)|[WebP](../assets/portraits/thumbs/gesar/gs_bull.webp)|
|3×1|梅乳澤|[PNG](../assets/portraits/gesar/gs_meiruze.png)|[WebP](../assets/portraits/thumbs/gesar/gs_meiruze.webp)|
|3×2|扎拉澤傑|[PNG](../assets/portraits/gesar/gs_zala.png)|[WebP](../assets/portraits/thumbs/gesar/gs_zala.webp)|
|3×3|珠牡與白帳王的孩子|[PNG](../assets/portraits/gesar/gs_child.png)|[WebP](../assets/portraits/thumbs/gesar/gs_child.webp)|
|3×4|四大降魔史|[PNG](../assets/portraits/gesar/gs_cycle.png)|[WebP](../assets/portraits/thumbs/gesar/gs_cycle.webp)|
|3×5|魔嶺大戰／北方降魔|[PNG](../assets/portraits/gesar/gs_north.png)|[WebP](../assets/portraits/thumbs/gesar/gs_north.webp)|
|4×1|姜嶺大戰|[PNG](../assets/portraits/gesar/gs_jiang.png)|[WebP](../assets/portraits/thumbs/gesar/gs_jiang.webp)|
|4×2|薩丹王／薩旦王|[PNG](../assets/portraits/gesar/gs_sadan.png)|[WebP](../assets/portraits/thumbs/gesar/gs_sadan.webp)|
|4×3|阿隆鞏珠鹽海之爭|[PNG](../assets/portraits/gesar/gs_saltsea.png)|[WebP](../assets/portraits/thumbs/gesar/gs_saltsea.webp)|
|4×4|門嶺大戰|[PNG](../assets/portraits/gesar/gs_men.png)|[WebP](../assets/portraits/thumbs/gesar/gs_men.webp)|
|4×5|辛赤王|[PNG](../assets/portraits/gesar/gs_shinchi.png)|[WebP](../assets/portraits/thumbs/gesar/gs_shinchi.webp)|
|5×1|地獄救母與度眾|[PNG](../assets/portraits/gesar/gs_underworld.png)|[WebP](../assets/portraits/thumbs/gesar/gs_underworld.webp)|
|5×2|扎拉繼位與歸天|[PNG](../assets/portraits/gesar/gs_succession.png)|[WebP](../assets/portraits/thumbs/gesar/gs_succession.webp)|
|5×3|活的格薩爾史詩|[PNG](../assets/portraits/gesar/gs_tradition.png)|[WebP](../assets/portraits/thumbs/gesar/gs_tradition.webp)|
|5×4|說唱藝人與現場表演|[PNG](../assets/portraits/gesar/gs_bards.png)|[WebP](../assets/portraits/thumbs/gesar/gs_bards.webp)|
|5×5|生命禮俗與儀式|[PNG](../assets/portraits/gesar/gs_ritual.png)|[WebP](../assets/portraits/thumbs/gesar/gs_ritual.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. gesar: Tibetan epic, embroidered warrior costumes and Himalayan skies. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 里瓊吉的替身計 (Liqiongji as substitute, 侍女協助延緩戰爭); 英雄遲歸與甦醒 (The delayed return, 霍嶺大戰下篇); 梅薩 (Meisa, 以迷魂飲食阻止歸返); 阿達娜姆 (Ada Namu, 由阻留轉向勸返); 姜噶佩布 (Jiangga Peibu, 會唱歌、提醒主人的神駒)
Row 2: 白仙鶴傳信 (The soul-bird messengers, 珠牡向遠征者求援); 紅狐狸與金戒指 (The fox and the golden ring, 辨識故鄉困境的信物); 霍嶺戰爭的收束 (The end of the Hor war, 救援、復仇與倫理裂縫); 吉尊益西 (Jizun Yixi, 卦師・智慧仙女化身); 霍爾三王的寄魂牛 (The life-linked bull, 王者生命與動物相連)
Row 3: Gesar epic rival, proud warrior with jewel-encrusted helmet and robe; 扎拉澤傑 (Zala Zejie, 嘉察之子・放下當下報復); 珠牡與白帳王的孩子 (The unnamed child, 結局中不能被英雄敘事掩蓋的受害者); 四大降魔史 (Four major campaigns, 與霍嶺篇相連・不冒稱全文); 魔嶺大戰／北方降魔 (The northern campaign, 黑魔與梅薩山・另篇概述)
Row 4: 姜嶺大戰 (The Jiang–Ling war, 雲南地方傳承・不是霍爾戰爭); 薩丹王／薩旦王 (King of Jiang, 姜國對手・姓名漢譯不同); 阿隆鞏珠鹽海之爭 (The salt-lake conflict, 研究院導讀所述姜嶺起因); 門嶺大戰 (The Mon–Ling war, 門域辛赤王・篇章概述); 辛赤王 (King of Mon, 門域對手・不是薩丹王)
Row 5: 地獄救母與度眾 (The underworld rescue, 超越戰功的結尾傳承); 扎拉繼位與歸天 (Succession and return to heaven, 導讀的結尾・不是霍嶺即時結局); 活的格薩爾史詩 (Gesar epic tradition, 地域異本・非單一作者定本); 說唱藝人與現場表演 (Bards and reciters, 歌、朗誦、手勢與音樂); 生命禮俗與儀式 (Ritual and everyday life, 史詩與社群生活相連)
```

</details>

## 第 154 組

原始圖組 `exec-299763c6-3460-4f2f-9fca-3d360bb3e401.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|唐卡、藏戲與文化延續|[PNG](../assets/portraits/gesar/gs_arts.png)|[WebP](../assets/portraits/thumbs/gesar/gs_arts.webp)|
|1×2|扎巴的說唱文本|[PNG](../assets/portraits/gesar/gs_zaba.png)|[WebP](../assets/portraits/thumbs/gesar/gs_zaba.webp)|
|1×3|桑珠的說唱文本|[PNG](../assets/portraits/gesar/gs_sangzhu.png)|[WebP](../assets/portraits/thumbs/gesar/gs_sangzhu.webp)|
|1×4|《格薩爾文庫》|[PNG](../assets/portraits/gesar/gs_library.png)|[WebP](../assets/portraits/thumbs/gesar/gs_library.webp)|
|1×5|楊家將演義|[PNG](../assets/portraits/yang/yang_root.png)|[WebP](../assets/portraits/thumbs/yang/yang_root.webp)|
|2×1|《宋史》的楊氏將門|[PNG](../assets/portraits/yang/yj_history.png)|[WebP](../assets/portraits/thumbs/yang/yj_history.webp)|
|2×2|楊業（史傳）|[PNG](../assets/portraits/yang/yj_histye.png)|[WebP](../assets/portraits/thumbs/yang/yj_histye.webp)|
|2×3|楊延昭（史傳）|[PNG](../assets/portraits/yang/yj_histyanzhao.png)|[WebP](../assets/portraits/thumbs/yang/yj_histyanzhao.webp)|
|2×4|楊文廣（史傳）|[PNG](../assets/portraits/yang/yj_histwenguang.png)|[WebP](../assets/portraits/thumbs/yang/yj_histwenguang.webp)|
|2×5|潘美（史傳）|[PNG](../assets/portraits/yang/yj_panmei.png)|[WebP](../assets/portraits/thumbs/yang/yj_panmei.webp)|
|3×1|王侁（史傳）|[PNG](../assets/portraits/yang/yj_wangshen.png)|[WebP](../assets/portraits/thumbs/yang/yj_wangshen.webp)|
|3×2|王貴（史傳）|[PNG](../assets/portraits/yang/yj_histwanggui.png)|[WebP](../assets/portraits/thumbs/yang/yj_histwanggui.webp)|
|3×3|令公、令婆與七子二女|[PNG](../assets/portraits/yang/yj_family.png)|[WebP](../assets/portraits/thumbs/yang/yj_family.webp)|
|3×4|楊繼業／楊令公|[PNG](../assets/portraits/yang/yj_ye.png)|[WebP](../assets/portraits/thumbs/yang/yj_ye.webp)|
|3×5|佘太君／楊令婆|[PNG](../assets/portraits/yang/yj_she.png)|[WebP](../assets/portraits/thumbs/yang/yj_she.webp)|
|4×1|天波無佞府|[PNG](../assets/portraits/yang/yj_mansion.png)|[WebP](../assets/portraits/thumbs/yang/yj_mansion.webp)|
|4×2|宋太宗（演義角色）|[PNG](../assets/portraits/yang/yj_taizong.png)|[WebP](../assets/portraits/thumbs/yang/yj_taizong.webp)|
|4×3|柴郡主|[PNG](../assets/portraits/yang/yj_chai.png)|[WebP](../assets/portraits/thumbs/yang/yj_chai.webp)|
|4×4|楊六郎／楊景|[PNG](../assets/portraits/yang/yj_liulang.png)|[WebP](../assets/portraits/thumbs/yang/yj_liulang.webp)|
|4×5|幽州分路救駕|[PNG](../assets/portraits/yang/yj_brothers.png)|[WebP](../assets/portraits/thumbs/yang/yj_brothers.webp)|
|5×1|楊大郎／淵平|[PNG](../assets/portraits/yang/yj_dalang.png)|[WebP](../assets/portraits/thumbs/yang/yj_dalang.webp)|
|5×2|楊二郎|[PNG](../assets/portraits/yang/yj_erlang.png)|[WebP](../assets/portraits/thumbs/yang/yj_erlang.webp)|
|5×3|楊三郎|[PNG](../assets/portraits/yang/yj_sanlang.png)|[WebP](../assets/portraits/thumbs/yang/yj_sanlang.webp)|
|5×4|楊四郎／延朗|[PNG](../assets/portraits/yang/yj_silang.png)|[WebP](../assets/portraits/thumbs/yang/yj_silang.webp)|
|5×5|楊五郎|[PNG](../assets/portraits/yang/yj_wulang.png)|[WebP](../assets/portraits/thumbs/yang/yj_wulang.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. gesar: Tibetan epic, embroidered warrior costumes and Himalayan skies. yang: Song dynasty China heroic generals in dragon armor, elaborate silks. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 唐卡、藏戲與文化延續 (Painting and theatre, 不同媒介的再創作); 扎巴的說唱文本 (Zhaba, 文庫整理的藝人來源之一); 桑珠的說唱文本 (Sangzhu, 與其他藝人互證的傳承); 《格薩爾文庫》 (Gesar textual collection, 2024訪談所述整理工作); 楊家將演義 (Heroic epic, 文學傳承・版本分層)
Row 2: 《宋史》的楊氏將門 (史傳對照, 楊業、延昭與文廣三代); 楊業（史傳） (楊業, 北漢降宋・邊防名將); 楊延昭（史傳） (原名延朗, 楊業之子・長期守邊); 楊文廣（史傳） (字仲容, 延昭之子・楊業之孫); 潘美（史傳） (潘美, 統帥失援・不等同小說全部罪行)
Row 3: 王侁（史傳） (王侁, 逼戰與擅離谷口); 王貴（史傳） (王貴, 隨楊業被圍的老將); 令公、令婆與七子二女 (演義家門, 第五回的家宴與歸宋); 楊繼業／楊令公 (金刀令公, 演義中的家門主帥); 佘太君／楊令婆 (佘氏, 家門長輩・可領兵出戰)
Row 4: 天波無佞府 (清風無佞天波滴水樓, 第七回・封賞與家門象徵); 宋太宗（演義角色） (趙光義, 恩賞、猜疑與不公並存); 柴郡主 (金花柴郡主, 六郎之妻・宗保之母); 楊六郎／楊景 (楊延昭（演義）, 救駕、伸冤與統領三關); 幽州分路救駕 (第六回, 兄弟離散的演義版本)
Row 5: 楊大郎／淵平 (淵平, 求援、護送假駕與戰死); 楊二郎 (二郎（本回稱呼）, 幽州突圍・左右救應); 楊三郎 (三郎（本回稱呼）, 與二郎支援突圍); 楊四郎／延朗 (延朗（本小說）, 假扮宋主・後為遼方駙馬); 楊五郎 (五郎, 出家後仍助家門破陣)
```

</details>

## 第 155 組

原始圖組 `exec-ec1d076f-7e2f-43c2-80d1-1193c4238bdb.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|楊七郎／延嗣|[PNG](../assets/portraits/yang/yj_qilang.png)|[WebP](../assets/portraits/thumbs/yang/yj_qilang.webp)|
|1×2|援兵失約與家門悲劇|[PNG](../assets/portraits/yang/yj_tragedy.png)|[WebP](../assets/portraits/thumbs/yang/yj_tragedy.webp)|
|1×3|潘仁美（演義角色）|[PNG](../assets/portraits/yang/yj_panrenmei.png)|[WebP](../assets/portraits/thumbs/yang/yj_panrenmei.webp)|
|1×4|陳家谷|[PNG](../assets/portraits/yang/yj_chengu.png)|[WebP](../assets/portraits/thumbs/yang/yj_chengu.webp)|
|1×5|狼牙谷與李陵碑|[PNG](../assets/portraits/yang/yj_stele.png)|[WebP](../assets/portraits/thumbs/yang/yj_stele.webp)|
|2×1|陳林與柴敢|[PNG](../assets/portraits/yang/yj_chenlin.png)|[WebP](../assets/portraits/thumbs/yang/yj_chenlin.webp)|
|2×2|寇準（演義角色）|[PNG](../assets/portraits/yang/yj_kou.png)|[WebP](../assets/portraits/thumbs/yang/yj_kou.webp)|
|2×3|八大王（本小說）|[PNG](../assets/portraits/yang/yj_eighth.png)|[WebP](../assets/portraits/thumbs/yang/yj_eighth.webp)|
|2×4|三關將士的收納|[PNG](../assets/portraits/yang/yj_allies.png)|[WebP](../assets/portraits/thumbs/yang/yj_allies.webp)|
|2×5|孟良|[PNG](../assets/portraits/yang/yj_mengliang.png)|[WebP](../assets/portraits/thumbs/yang/yj_mengliang.webp)|
|3×1|焦贊|[PNG](../assets/portraits/yang/yj_jiaozan.png)|[WebP](../assets/portraits/thumbs/yang/yj_jiaozan.webp)|
|3×2|岳勝|[PNG](../assets/portraits/yang/yj_yuesheng.png)|[WebP](../assets/portraits/thumbs/yang/yj_yuesheng.webp)|
|3×3|楊宗保|[PNG](../assets/portraits/yang/yj_zongbao.png)|[WebP](../assets/portraits/thumbs/yang/yj_zongbao.webp)|
|3×4|擎天聖母|[PNG](../assets/portraits/yang/yj_shengmu.png)|[WebP](../assets/portraits/thumbs/yang/yj_shengmu.webp)|
|3×5|六甲天書與天門陣圖|[PNG](../assets/portraits/yang/yj_manual.png)|[WebP](../assets/portraits/thumbs/yang/yj_manual.webp)|
|4×1|天門陣與木閣寨|[PNG](../assets/portraits/yang/yj_array.png)|[WebP](../assets/portraits/thumbs/yang/yj_array.webp)|
|4×2|穆桂英／穆金花|[PNG](../assets/portraits/yang/yj_guiying.png)|[WebP](../assets/portraits/thumbs/yang/yj_guiying.webp)|
|4×3|穆羽|[PNG](../assets/portraits/yang/yj_muyu.png)|[WebP](../assets/portraits/thumbs/yang/yj_muyu.webp)|
|4×4|降龍木|[PNG](../assets/portraits/yang/yj_dragonwood.png)|[WebP](../assets/portraits/thumbs/yang/yj_dragonwood.webp)|
|4×5|鍾離道士|[PNG](../assets/portraits/yang/yj_zhongli.png)|[WebP](../assets/portraits/thumbs/yang/yj_zhongli.webp)|
|5×1|呂洞賓（演義角色）|[PNG](../assets/portraits/yang/yj_dongbin.png)|[WebP](../assets/portraits/thumbs/yang/yj_dongbin.webp)|
|5×2|蕭太后髮與九眼琉璃井|[PNG](../assets/portraits/yang/yj_hair.png)|[WebP](../assets/portraits/thumbs/yang/yj_hair.webp)|
|5×3|楊門女將不只桂英|[PNG](../assets/portraits/yang/yj_women.png)|[WebP](../assets/portraits/thumbs/yang/yj_women.webp)|
|5×4|楊八娘|[PNG](../assets/portraits/yang/yj_baniang.png)|[WebP](../assets/portraits/thumbs/yang/yj_baniang.webp)|
|5×5|楊九妹|[PNG](../assets/portraits/yang/yj_jiumei.png)|[WebP](../assets/portraits/thumbs/yang/yj_jiumei.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. yang: Song dynasty China heroic generals in dragon armor, elaborate silks. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 楊七郎／延嗣 (楊延嗣, 請援遭害・伸冤的導火線); 援兵失約與家門悲劇 (第八至十一回, 陳家谷到朝廷追究); 潘仁美（演義角色） (潘仁美, 蓄意陷害・不能直接等同潘美); 陳家谷 (陳家谷口, 預定援救位置・兩種記錄比較); 狼牙谷與李陵碑 (李陵之廟, 第八回・小說撞碑結局)
Row 2: 陳林與柴敢 (見證者與救援者, 小人物改變冤案走向); 寇準（演義角色） (寇萊公, 查問冤案與支持楊家); 八大王（本小說） (趙德崇・燕王, 設計赦令・維護楊家); 三關將士的收納 (第十三回起, 敵手轉部將・非家族血緣); 孟良, resourceful bearded strategist and Song warrior
Row 3: 焦贊 (焦光贊, 芭蕉山首領・後成楊軍將領); 岳勝 (岳勝, 招降、救援與觀陣的同伴); 楊宗保 (楊宗保（演義）, 六郎之子・識陣與後代主帥); 擎天聖母 (紅壘山神遇, 第二十六回・授書者); 六甲天書與天門陣圖 (兵書下卷, 父子知識缺口與奇遇)
Row 4: 天門陣與木閣寨 (第二十六至三十一回, 神仙、婚盟與眾將合作); 穆桂英／穆金花 (木閣寨女將, 宗保之妻・善射與救援者); 穆羽 (定天王, 木閣寨主・桂英之父); 降龍木 (木閣寨後的木材, 五郎所需的斧柄材料); 鍾離道士 (鍾離／鍾漢, 治病與阻止呂洞賓的介入)
Row 5: 呂洞賓（演義角色） (呂軍師, 助遼設陣的特殊小說安排); 蕭太后髮與九眼琉璃井 (孟良入遼的任務, 醫病、偷馬與破陣條件); 楊門女將不只桂英 (第十二、三十一回, 長輩、女兒與媳婦共同參戰); 楊八娘 (令公長女, 套索擒敵・通明殿參戰); 楊九妹 (令公次女, 晉陽刀戰・姐妹合作)
```

</details>

## 第 156 組

原始圖組 `exec-cffb3d71-9c19-4c0d-9f53-c0b52827931c.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|楊七姐|[PNG](../assets/portraits/yang/yj_qijie.png)|[WebP](../assets/portraits/thumbs/yang/yj_qijie.webp)|
|1×2|通明殿救援|[PNG](../assets/portraits/yang/yj_hall.png)|[WebP](../assets/portraits/thumbs/yang/yj_hall.webp)|
|1×3|王貴（演義角色）|[PNG](../assets/portraits/yang/yj_wanggui.png)|[WebP](../assets/portraits/thumbs/yang/yj_wanggui.webp)|
|1×4|杜夫人|[PNG](../assets/portraits/yang/yj_du.png)|[WebP](../assets/portraits/thumbs/yang/yj_du.webp)|
|1×5|宗保晚年與文廣|[PNG](../assets/portraits/yang/yj_later.png)|[WebP](../assets/portraits/thumbs/yang/yj_later.webp)|
|2×1|楊文廣（演義）|[PNG](../assets/portraits/yang/yj_wenguang.png)|[WebP](../assets/portraits/thumbs/yang/yj_wenguang.webp)|
|2×2|柳州之圍|[PNG](../assets/portraits/yang/yj_liuzhou.png)|[WebP](../assets/portraits/thumbs/yang/yj_liuzhou.webp)|
|2×3|魏化與劉青|[PNG](../assets/portraits/yang/yj_weihua.png)|[WebP](../assets/portraits/thumbs/yang/yj_weihua.webp)|
|2×4|忠義之外的退出|[PNG](../assets/portraits/yang/yj_ending.png)|[WebP](../assets/portraits/thumbs/yang/yj_ending.webp)|
|2×5|八臂鬼王／方狗|[PNG](../assets/portraits/yang/yj_ghost.png)|[WebP](../assets/portraits/thumbs/yang/yj_ghost.webp)|
|3×1|天仙丹與返魂|[PNG](../assets/portraits/yang/yj_pills.png)|[WebP](../assets/portraits/thumbs/yang/yj_pills.webp)|
|3×2|弱水龍王|[PNG](../assets/portraits/yang/yj_dragonking.png)|[WebP](../assets/portraits/thumbs/yang/yj_dragonking.webp)|
|3×3|楊懷玉|[PNG](../assets/portraits/yang/yj_huaiyu.png)|[WebP](../assets/portraits/thumbs/yang/yj_huaiyu.webp)|
|3×4|全家上太行|[PNG](../assets/portraits/yang/yj_taihang.png)|[WebP](../assets/portraits/thumbs/yang/yj_taihang.webp)|
|3×5|為何保留版本標籤|[PNG](../assets/portraits/yang/yj_versions.png)|[WebP](../assets/portraits/thumbs/yang/yj_versions.webp)|
|4×1|十二寡婦征西|[PNG](../assets/portraits/yang/yj_widows.png)|[WebP](../assets/portraits/thumbs/yang/yj_widows.webp)|
|4×2|楊宣娘|[PNG](../assets/portraits/yang/yj_xuan.png)|[WebP](../assets/portraits/thumbs/yang/yj_xuan.webp)|
|4×3|滿堂春|[PNG](../assets/portraits/yang/yj_mantang.png)|[WebP](../assets/portraits/thumbs/yang/yj_mantang.webp)|
|4×4|鄒三夫人|[PNG](../assets/portraits/yang/yj_zou.png)|[WebP](../assets/portraits/thumbs/yang/yj_zou.webp)|
|4×5|孟四嫂|[PNG](../assets/portraits/yang/yj_mengsisao.png)|[WebP](../assets/portraits/thumbs/yang/yj_mengsisao.webp)|
|5×1|董夫人（征西女將）|[PNG](../assets/portraits/yang/yj_dongwidow.png)|[WebP](../assets/portraits/thumbs/yang/yj_dongwidow.webp)|
|5×2|周氏女|[PNG](../assets/portraits/yang/yj_zhoudaughter.png)|[WebP](../assets/portraits/thumbs/yang/yj_zhoudaughter.webp)|
|5×3|楊秋菊|[PNG](../assets/portraits/yang/yj_qiuju.png)|[WebP](../assets/portraits/thumbs/yang/yj_qiuju.webp)|
|5×4|耿氏女|[PNG](../assets/portraits/yang/yj_gengdaughter.png)|[WebP](../assets/portraits/thumbs/yang/yj_gengdaughter.webp)|
|5×5|馬夫人|[PNG](../assets/portraits/yang/yj_mawidow.png)|[WebP](../assets/portraits/thumbs/yang/yj_mawidow.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. yang: Song dynasty China heroic generals in dragon armor, elaborate silks. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 楊七姐 (六郎之女, 第三十一回・打破陣中紅燈); 通明殿救援 (女將的合作與失利, 第三十一回・不是全員無傷大勝); 王貴（演義角色） (小說中的老將, 天門陣援救與陣亡); 杜夫人 (王貴之妻, 哀悼、追贈與家屬的後果); 宗保晚年與文廣 (第四十三回起, 小說延伸世代・不等同史傳)
Row 2: 楊文廣（演義） (小說中的宗保之子, 柳州護父・後受困白馬關); 柳州之圍 (宗保受傷後的防守, 第四十四回・以虛張出兵消耗箭矢); 魏化與劉青 (神異部將, 化鴉、飛行與變狗求援); 忠義之外的退出 (第五十七、五十八回, 除妖之後仍有朝廷危機); 八臂鬼王／方狗 (弱水蟹精, 第五十七回・神魔敵手的來歷)
Row 3: 天仙丹與返魂 (七顆吞服・一顆留存, 仙藥被盜引發後續神通); 弱水龍王 (弱水龍宮, 被焚水域中的查緝者); 楊懷玉 (文廣之子, 第五十八回・復仇與拒絕入朝); 全家上太行 (太行退隱, 名利之外的小說收束); 為何保留版本標籤 (史傳、明代演義與後世戲曲, 同名、排行、婚配並非固定)
Row 4: 十二寡婦征西 (第五十五回, 十二女將與四門協同救援); 楊宣娘 (宗保之女・文廣之姊, 征西主帥・撒米化兵); 滿堂春 (杜氏所生・文廣之女, 東門先鋒・救父女將); 鄒三夫人 (鄒夫人, 東門救援・十二女之一); 孟四嫂 (孟四嫂, 東門救援・十二女之一)
Row 5: 董夫人（征西女將） (第五十五回董夫人, 北門救援・非天門陣同名敵手); 周氏女 (周氏女, 北門救援・十二女之一); 楊秋菊 (楊秋菊, 南門救援・十二女之一); 耿氏女 (耿氏女, 南門救援・十二女之一); 馬夫人 (馬夫人, 北門救援・十二女之一)
```

</details>

## 第 157 組

原始圖組 `exec-762387c2-64c0-41a4-9510-1cd9c65e45bd.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|白夫人|[PNG](../assets/portraits/yang/yj_baiwidow.png)|[WebP](../assets/portraits/thumbs/yang/yj_baiwidow.webp)|
|1×2|劉八姐|[PNG](../assets/portraits/yang/yj_liubajie.png)|[WebP](../assets/portraits/thumbs/yang/yj_liubajie.webp)|
|1×3|殷九娘|[PNG](../assets/portraits/yang/yj_yinjiuniang.png)|[WebP](../assets/portraits/thumbs/yang/yj_yinjiuniang.webp)|
|1×4|不同世代的對手|[PNG](../assets/portraits/yang/yj_opponents.png)|[WebP](../assets/portraits/thumbs/yang/yj_opponents.webp)|
|1×5|韓延壽（演義角色）|[PNG](../assets/portraits/yang/yj_hanyanshou.png)|[WebP](../assets/portraits/thumbs/yang/yj_hanyanshou.webp)|
|2×1|蕭天左（演義角色）|[PNG](../assets/portraits/yang/yj_tianzuo.png)|[WebP](../assets/portraits/thumbs/yang/yj_tianzuo.webp)|
|2×2|單陽公主|[PNG](../assets/portraits/yang/yj_danyang.png)|[WebP](../assets/portraits/thumbs/yang/yj_danyang.webp)|
|2×3|董夫人／梨山老母（演義陣主）|[PNG](../assets/portraits/yang/yj_dongfoe.png)|[WebP](../assets/portraits/thumbs/yang/yj_dongfoe.webp)|
|2×4|耶律吶|[PNG](../assets/portraits/yang/yj_yeluna.png)|[WebP](../assets/portraits/thumbs/yang/yj_yeluna.webp)|
|2×5|張奉國|[PNG](../assets/portraits/yang/yj_zhangfengguo.png)|[WebP](../assets/portraits/thumbs/yang/yj_zhangfengguo.webp)|
|3×1|管三娘|[PNG](../assets/portraits/yang/yj_guansanniang.png)|[WebP](../assets/portraits/thumbs/yang/yj_guansanniang.webp)|
|3×2|卡勒瓦拉|[PNG](../assets/portraits/kalevala/kalevala_root.png)|[WebP](../assets/portraits/thumbs/kalevala/kalevala_root.webp)|
|3×3|蛋殼成天地|[PNG](../assets/portraits/kalevala/kv_creation.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_creation.webp)|
|3×4|伊爾瑪塔爾|[PNG](../assets/portraits/kalevala/kv_ilmatar.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_ilmatar.webp)|
|3×5|維納莫伊寧|[PNG](../assets/portraits/kalevala/kv_vainamoinen.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_vainamoinen.webp)|
|4×1|桑普薩・佩勒沃寧|[PNG](../assets/portraits/kalevala/kv_sampsa.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_sampsa.webp)|
|4×2|尤卡海寧|[PNG](../assets/portraits/kalevala/kv_joukahainen.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_joukahainen.webp)|
|4×3|艾諾|[PNG](../assets/portraits/kalevala/kv_aino.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_aino.webp)|
|4×4|烏科|[PNG](../assets/portraits/kalevala/kv_ukko.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_ukko.webp)|
|4×5|波赫約拉的交換與試煉|[PNG](../assets/portraits/kalevala/kv_pohjola.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_pohjola.webp)|
|5×1|洛希|[PNG](../assets/portraits/kalevala/kv_louhi.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_louhi.webp)|
|5×2|伊爾瑪里寧|[PNG](../assets/portraits/kalevala/kv_ilmarinen.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_ilmarinen.webp)|
|5×3|波赫約拉新娘|[PNG](../assets/portraits/kalevala/kv_bride.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_bride.webp)|
|5×4|神匠的三項求婚試煉|[PNG](../assets/portraits/kalevala/kv_trials.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_trials.webp)|
|5×5|黃金新娘|[PNG](../assets/portraits/kalevala/kv_gold_bride.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_gold_bride.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. yang: Song dynasty China heroic generals in dragon armor, elaborate silks. kalevala: ancient Finnish epic heroes, traditional Finnish clothes, lakes, birch forests, snowy pines. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 白夫人 (白夫人, 南門救援・十二女之一); 劉八姐 (劉八姐, 西門救援・不是楊八娘); 殷九娘 (殷九娘, 西門救援・不是楊九妹); 不同世代的對手 (第31、55回的演義角色, 小說形象・非族群與宗教定論); 韓延壽 vivid Liao general, palace hall
Row 2: 蕭天左（演義角色） (黑龍化身, 迷魂陣對手・五郎破之); 單陽公主 (蕭后之女（本小說）, 迷魂陣參戰者・桂英為之求情); 董夫人／梨山老母（演義陣主） (通明殿董夫人, 神號、扮演與敵方將領); 耶律吶 (迷魂陣紅旗台, 操陣者・敗於五郎); 張奉國 (新羅國行營（小說）, 白馬關圍攻・管三娘之夫)
Row 3: 管三娘 (張奉國之妻, 與滿堂春交戰的女將); 卡勒瓦拉 (Heroic epic, 文學傳承・版本分層); 蛋殼成天地 (Creation from the eggs, 第1至2歌・創世與播種); 伊爾瑪塔爾 (Ilmatar / Luonnotar, 水上漂流的空氣之女); 維納莫伊寧 (Väinämöinen / Wainamoinen, 古老歌者・造舟與奏琴英雄)
Row 4: 桑普薩・佩勒沃寧 (Sampsa Pellervoinen, 第2歌・土地播種者); 尤卡海寧 (Joukahainen / Youkahainen, 鬥歌敗者・艾諾之兄); Aino braiding birch leaves in a Finnish forest; 烏科 (Ukko, 詩中受祈求的天空之神); 波赫約拉的交換與試煉 (Pohjola, 第7至25歌・救援、交易與婚宴)
Row 5: 洛希 (Louhi, 波赫約拉女主人・桑波守護者); 伊爾瑪里寧 (Ilmarinen, 神匠・桑波鍛造者); 波赫約拉新娘 (The maiden of Pohjola, 第19至25、32至33歌・神匠之妻); 神匠的三項求婚試煉 (Ilmarinen’s trials, 第19歌・蛇田、猛獸與冥河魚); 黃金新娘 (The golden bride, 第37歌・鍛造生命的失敗)
```

</details>

## 第 158 組

原始圖組 `exec-6905473c-a550-46f3-af42-fbe5824c3ef5.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|冥河碎身與母親救援|[PNG](../assets/portraits/kalevala/kv_lem_story.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_lem_story.webp)|
|1×2|勒明蓋寧|[PNG](../assets/portraits/kalevala/kv_lemminkainen.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_lemminkainen.webp)|
|1×3|勒明蓋寧之母|[PNG](../assets/portraits/kalevala/kv_mother.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_mother.webp)|
|1×4|基莉琪|[PNG](../assets/portraits/kalevala/kv_kyllikki.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_kyllikki.webp)|
|1×5|圖奧內拉|[PNG](../assets/portraits/kalevala/kv_tuonela.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_tuonela.webp)|
|2×1|圖奧內拉天鵝|[PNG](../assets/portraits/kalevala/kv_swan.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_swan.webp)|
|2×2|庫勒沃的破壞與悲劇|[PNG](../assets/portraits/kalevala/kv_kullervo_story.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_kullervo_story.webp)|
|2×3|庫勒沃|[PNG](../assets/portraits/kalevala/kv_kullervo.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_kullervo.webp)|
|2×4|卡勒沃|[PNG](../assets/portraits/kalevala/kv_kalervo.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_kalervo.webp)|
|2×5|烏恩塔莫|[PNG](../assets/portraits/kalevala/kv_untamo.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_untamo.webp)|
|3×1|庫勒沃失散的妹妹|[PNG](../assets/portraits/kalevala/kv_sister.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_sister.webp)|
|3×2|藏石麵包與破刀|[PNG](../assets/portraits/kalevala/kv_bread.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_bread.webp)|
|3×3|奪取與失落的桑波|[PNG](../assets/portraits/kalevala/kv_sampo_story.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_sampo_story.webp)|
|3×4|安特羅・維普寧|[PNG](../assets/portraits/kalevala/kv_vipunen.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_vipunen.webp)|
|3×5|洛希化鳥的海戰|[PNG](../assets/portraits/kalevala/kv_eagle_battle.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_eagle_battle.webp)|
|4×1|日月遭藏與重見天光|[PNG](../assets/portraits/kalevala/kv_sun_moon.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_sun_moon.webp)|
|4×2|瑪爾雅塔|[PNG](../assets/portraits/kalevala/kv_marjatta.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_marjatta.webp)|
|4×3|瑪爾雅塔之子|[PNG](../assets/portraits/kalevala/kv_child.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_child.webp)|
|4×4|歌、工具與神奇生靈|[PNG](../assets/portraits/kalevala/kv_objects.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_objects.webp)|
|4×5|桑波|[PNG](../assets/portraits/kalevala/kv_sampo.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_sampo.webp)|
|5×1|魚骨康特勒琴|[PNG](../assets/portraits/kalevala/kv_kantele.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_kantele.webp)|
|5×2|樺木康特勒琴|[PNG](../assets/portraits/kalevala/kv_second_kantele.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_second_kantele.webp)|
|5×3|尋屍巨耙|[PNG](../assets/portraits/kalevala/kv_rake.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_rake.webp)|
|5×4|取蜜的蜜蜂|[PNG](../assets/portraits/kalevala/kv_bee.png)|[WebP](../assets/portraits/thumbs/kalevala/kv_bee.webp)|
|5×5|馬比諾吉昂|[PNG](../assets/portraits/mabinogion/mabinogion_root.png)|[WebP](../assets/portraits/thumbs/mabinogion/mabinogion_root.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. kalevala: ancient Finnish epic heroes, traditional Finnish clothes, lakes, birch forests, snowy pines. mabinogion: ancient Welsh Arthurian myth, Celtic royal costumes, lush green Wales. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 冥河碎身與母親救援 (Lemminkäinen’s restoration, 第11至15、26至30歌); 勒明蓋寧 (Lemminkäinen / Ahti, 冒險者・屢違母親勸告); 勒明蓋寧之母 (Lemminkäinen’s mother, 第15歌・尋屍與救治者); 基莉琪 (Kyllikki, 第11至12歌・誓約中的妻子); 圖奧內拉 (Tuonela / Manala, 亡者之境與危險河流)
Row 2: 圖奧內拉天鵝 (Swan of Tuonela, 第14歌・致死任務的目標); Kullervo tale landscape, empty Finnish forest and threads of fate over a broken family crest, no figures; Kullervo, Finnish epic hero in wolfskin cloak, solemn and wistful, Scandinavian birch trees; 卡勒沃 (Kalervo, 家族衝突中的父親); 烏恩塔莫 (Untamo / Untamoinen, 卡勒沃的敵對兄弟・奴役者)
Row 3: Kullervo's lost sister, Nordic woman with birch-bark basket and warm scarf on a snowy path; 藏石麵包與破刀 (The stone in the bread, 第32至33歌・羞辱引發復仇); 奪取與失落的桑波 (The Sampo expedition, 第39至49歌・海上遠征與復明); 安特羅・維普寧 (Antero Vipunen, 第17歌・巨人體內的古老知識); 洛希化鳥的海戰 (Louhi’s pursuit, 第43歌・船上反擊與寶物破碎)
Row 4: 日月遭藏與重見天光 (Release of sun and moon, 第47至49歌・光明恢復); 瑪爾雅塔 (Marjatta / Mariatta, 第50歌・莓果受孕的新母親); 瑪爾雅塔之子 (Marjatta’s child, 第50歌・世代轉換的嬰兒); 歌、工具與神奇生靈 (Objects and beings, 依各歌分類・不是血緣家族); 桑波 (Sampo, 第10、42至43歌・帶來豐饒的神器)
Row 5: 魚骨康特勒琴 (Pike-bone kantele, 第40至43歌・第一把琴); 樺木康特勒琴 (Birch kantele, 第44歌・失琴後再造); 尋屍巨耙 (The great rake, 第15歌・母親的救援工具); 取蜜的蜜蜂 (The healing bee, 第15歌・從遠處取回療癒之蜜); 馬比諾吉昂 (Heroic epic, 文學傳承・版本分層)
```

</details>

## 第 159 組

原始圖組 `exec-86aabbb8-f4af-45ba-b2f3-3ba39e6856be.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|戴維德與安努恩的交換|[PNG](../assets/portraits/mabinogion/mb_first.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_first.webp)|
|1×2|普伊爾|[PNG](../assets/portraits/mabinogion/mb_pwyll.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_pwyll.webp)|
|1×3|阿拉溫|[PNG](../assets/portraits/mabinogion/mb_arawn.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_arawn.webp)|
|1×4|瑞安儂|[PNG](../assets/portraits/mabinogion/mb_rhiannon.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_rhiannon.webp)|
|1×5|普雷德里|[PNG](../assets/portraits/mabinogion/mb_pryderi.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_pryderi.webp)|
|2×1|提爾農|[PNG](../assets/portraits/mabinogion/mb_teyrnon.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_teyrnon.webp)|
|2×2|古奧爾|[PNG](../assets/portraits/mabinogion/mb_gwawl.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_gwawl.webp)|
|2×3|婚姻聯盟走向毀滅|[PNG](../assets/portraits/mabinogion/mb_second.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_second.webp)|
|2×4|祝福者布蘭|[PNG](../assets/portraits/mabinogion/mb_bran.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_bran.webp)|
|2×5|布蘭溫|[PNG](../assets/portraits/mabinogion/mb_branwen.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_branwen.webp)|
|3×1|馬索爾赫|[PNG](../assets/portraits/mabinogion/mb_matholwch.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_matholwch.webp)|
|3×2|埃夫尼西恩|[PNG](../assets/portraits/mabinogion/mb_efnisien.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_efnisien.webp)|
|3×3|格韋恩|[PNG](../assets/portraits/mabinogion/mb_gwern.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_gwern.webp)|
|3×4|四位倖存者與失去的人間|[PNG](../assets/portraits/mabinogion/mb_third.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_third.webp)|
|3×5|馬納維丹|[PNG](../assets/portraits/mabinogion/mb_manawydan.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_manawydan.webp)|
|4×1|奇格法|[PNG](../assets/portraits/mabinogion/mb_cigfa.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_cigfa.webp)|
|4×2|盧伊德|[PNG](../assets/portraits/mabinogion/mb_llwyd.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_llwyd.webp)|
|4×3|懷孕的鼠形女子|[PNG](../assets/portraits/mabinogion/mb_mouse.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_mouse.webp)|
|4×4|馬斯宮廷與勒伊的命運|[PNG](../assets/portraits/mabinogion/mb_fourth.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_fourth.webp)|
|4×5|馬斯|[PNG](../assets/portraits/mabinogion/mb_math.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_math.webp)|
|5×1|格威迪恩|[PNG](../assets/portraits/mabinogion/mb_gwydion.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_gwydion.webp)|
|5×2|阿里安蘿德|[PNG](../assets/portraits/mabinogion/mb_arianrhod.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_arianrhod.webp)|
|5×3|勒伊・勞・格費斯|[PNG](../assets/portraits/mabinogion/mb_lleu.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_lleu.webp)|
|5×4|布洛黛薇德|[PNG](../assets/portraits/mabinogion/mb_blodeuwedd.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_blodeuwedd.webp)|
|5×5|葛隆・佩布爾|[PNG](../assets/portraits/mabinogion/mb_gronw.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_gronw.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. mabinogion: ancient Welsh Arthurian myth, Celtic royal costumes, lush green Wales. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 戴維德與安努恩的交換 (First Branch, 狩獵失禮、換身與家族團聚); 普伊爾 (Pwyll, 戴維德領主・阿拉溫的盟友); 阿拉溫 (Arawn, 安努恩之王・換身盟約者); 瑞安儂 (Rhiannon, 選擇婚姻、遭冤與重獲家庭者); 普雷德里 (Pryderi, 失而復得的王子・四支連貫人物)
Row 2: 提爾農 (Teyrnon, 救馬駒、收養並送還孩子者); 古奧爾 (Gwawl, 瑞安儂拒絕的求婚者); 婚姻聯盟走向毀滅 (Second Branch, 侮辱、報復與倖存者); 祝福者布蘭 (Bendigeidfran / Bendigeid Vran, 巨人國王・布蘭溫之兄); 布蘭溫 (Branwen, 跨海婚姻中的受虐王后)
Row 3: 馬索爾赫 (Matholwch, 愛爾蘭國王・婚姻盟約者); 埃夫尼西恩 (Efnisien / Evnissyen, 破壞聯盟者・最後毀鍋); 格韋恩 (Gwern, 布蘭溫與馬索爾赫之子); 四位倖存者與失去的人間 (Third Branch, 生計、金碗與鼠群談判); 馬納維丹 (Manawydan / Manawyddan, 布蘭之弟・解除魔法者)
Row 4: 奇格法 (Cigfa / Kicva, 普雷德里之妻・留在荒蕪世界者); 盧伊德 (Llwyd son of Cil Coed, 為古奧爾報復的施術者); 懷孕的鼠形女子 (Llwyd’s wife in mouse form, 被捕者・談判的關鍵); Court of Math and Lleu's destiny, sorcerer king with wands and luminous Welsh castle; 馬斯 (Math son of Mathonwy, 北威爾斯領主・宮廷裁判者)
Row 5: 格威迪恩 (Gwydion, 巧辯與魔法並用者); 阿里安蘿德 (Arianrhod, 迪倫與勒伊之母・禁制施加者); 勒伊・勞・格費斯 (Lleu Llaw Gyffes, 取得姓名與武器的青年); 布洛黛薇德 (Blodeuwedd, 花造的妻子・後化貓頭鷹); 葛隆・佩布爾 (Gronw Pebr / Gronw Pebyr, 與花妻合謀的領主)
```

</details>

## 第 160 組

原始圖組 `exec-04e04f2e-f4f1-4e82-af16-2dd227da2da3.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|威爾斯其他故事分枝|[PNG](../assets/portraits/mabinogion/mb_other.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_other.webp)|
|1×2|庫爾赫|[PNG](../assets/portraits/mabinogion/mb_culhwch.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_culhwch.webp)|
|1×3|奧爾溫|[PNG](../assets/portraits/mabinogion/mb_olwen.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_olwen.webp)|
|1×4|伊斯巴達登|[PNG](../assets/portraits/mabinogion/mb_ysbaddaden.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_ysbaddaden.webp)|
|1×5|馬邦|[PNG](../assets/portraits/mabinogion/mb_mabon.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_mabon.webp)|
|2×1|盧德|[PNG](../assets/portraits/mabinogion/mb_lludd.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_lludd.webp)|
|2×2|勒維利斯|[PNG](../assets/portraits/mabinogion/mb_llefelys.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_llefelys.webp)|
|2×3|故事中的物件與非人者|[PNG](../assets/portraits/mabinogion/mb_objects.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_objects.webp)|
|2×4|復活大鍋|[PNG](../assets/portraits/mabinogion/mb_cauldron.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_cauldron.webp)|
|2×5|白身紅耳的異界獵犬|[PNG](../assets/portraits/mabinogion/mb_hounds.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_hounds.webp)|
|3×1|金碗與白野豬陷阱|[PNG](../assets/portraits/mabinogion/mb_bowl.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_bowl.webp)|
|3×2|特爾赫・特魯伊斯|[PNG](../assets/portraits/mabinogion/mb_twrch.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_twrch.webp)|
|3×3|紅白兩龍與埋藏酒甕|[PNG](../assets/portraits/mabinogion/mb_dragons.png)|[WebP](../assets/portraits/thumbs/mabinogion/mb_dragons.webp)|
|3×4|瑪納斯三部曲|[PNG](../assets/portraits/manas/manas_root.png)|[WebP](../assets/portraits/thumbs/manas/manas_root.webp)|
|3×5|阿爾泰的夢兆與誕生|[PNG](../assets/portraits/manas/mn_birth_story.png)|[WebP](../assets/portraits/thumbs/manas/mn_birth_story.webp)|
|4×1|瑪納斯|[PNG](../assets/portraits/manas/mn_manas.png)|[WebP](../assets/portraits/thumbs/manas/mn_manas.webp)|
|4×2|雅克普|[PNG](../assets/portraits/manas/mn_jakyp.png)|[WebP](../assets/portraits/thumbs/manas/mn_jakyp.webp)|
|4×3|奇爾迪|[PNG](../assets/portraits/manas/mn_chiyirdi.png)|[WebP](../assets/portraits/thumbs/manas/mn_chiyirdi.webp)|
|4×4|阿克巴爾塔|[PNG](../assets/portraits/manas/mn_akbalta.png)|[WebP](../assets/portraits/thumbs/manas/mn_akbalta.webp)|
|4×5|牧童生活走向武力衝突|[PNG](../assets/portraits/manas/mn_youth_story.png)|[WebP](../assets/portraits/thumbs/manas/mn_youth_story.webp)|
|5×1|奧什普爾|[PNG](../assets/portraits/manas/mn_oshpur.png)|[WebP](../assets/portraits/thumbs/manas/mn_oshpur.webp)|
|5×2|科奇庫|[PNG](../assets/portraits/manas/mn_kochku.png)|[WebP](../assets/portraits/thumbs/manas/mn_kochku.webp)|
|5×3|埃森汗|[PNG](../assets/portraits/manas/mn_esen.png)|[WebP](../assets/portraits/thumbs/manas/mn_esen.webp)|
|5×4|喬洛伊|[PNG](../assets/portraits/manas/mn_joloy.png)|[WebP](../assets/portraits/thumbs/manas/mn_joloy.webp)|
|5×5|東戈|[PNG](../assets/portraits/manas/mn_dongo.png)|[WebP](../assets/portraits/thumbs/manas/mn_dongo.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. mabinogion: ancient Welsh Arthurian myth, Celtic royal costumes, lush green Wales. manas: Kyrgyz Central Asian epic warriors, felt hats embroidered garments, mountains and steppe. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 威爾斯其他故事分枝 (Other Welsh tales, 不與四支或馬洛里強合); 庫爾赫 (Culhwch / Kilhwch, 受禁制的求婚青年); 奧爾溫 (Olwen, 巨人之女・求婚故事主角); 伊斯巴達登 (Ysbaddaden / Yspaddaden, 以艱難任務拖延婚事的巨人); 馬邦 (Mabon son of Modron, 出生後失蹤・被救出的獵人)
Row 2: 盧德 (Lludd, 面對國土三災的國王); 勒維利斯 (Llefelys / Llevelys, 盧德之弟・提供三項對策者); 故事中的物件與非人者 (Objects and beings, 集中比較・連線不代表血緣); 復活大鍋 (Cauldron of rebirth, 第二支・復生者不能言語); 白身紅耳的異界獵犬 (Arawn’s hounds, 第一支・開啟盟約的獵犬)
Row 3: 金碗與白野豬陷阱 (Golden bowl and white boar, 第三支・觸物不能離開); 特爾赫・特魯伊斯 (Twrch Trwyth, 求婚篇・被變為野豬的王者); 紅白兩龍與埋藏酒甕 (The two dragons, 盧德篇・叫聲災難的解法); 瑪納斯三部曲 (Heroic epic, 文學傳承・版本分層); 阿爾泰的夢兆與誕生 (Birth in Altai, Karalaev譯節・英雄的家庭起點)
Row 4: 瑪納斯 (Manas, 三部曲第一代英雄); 雅克普 (Jakïp / Jakyp, 瑪納斯之父・富有的流亡家長); 奇爾迪 (Chïyïrdï / Chiyrdy, 瑪納斯之母); 阿克巴爾塔 (Akbalta / Akbaltay, 家族盟友・遷徙籌劃者); 牧童生活走向武力衝突 (Early deeds and migration, 公開譯節第3至7節)
Row 5: 奧什普爾 (Oshpur / Oshpurbay, 受託照護英雄的牧人); 科奇庫 (Kochku, 初戰的守地武士); 埃森汗 (Esenkhan, 畏懼英雄預言的對方統治者); 喬洛伊 (Joloy, 受派出征的強敵); 東戈 (Döngö / Dongo, 早期討伐軍統帥之一)
```

</details>

## 第 161 組

原始圖組 `exec-733900eb-8261-4414-a697-451ab23d8912.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|離開阿爾泰的遷徙|[PNG](../assets/portraits/manas/mn_migration.png)|[WebP](../assets/portraits/thumbs/manas/mn_migration.webp)|
|1×2|共同體、婚姻與遠征|[PNG](../assets/portraits/manas/mn_adult.png)|[WebP](../assets/portraits/thumbs/manas/mn_adult.webp)|
|1×3|卡妮凱|[PNG](../assets/portraits/manas/mn_kanykei.png)|[WebP](../assets/portraits/thumbs/manas/mn_kanykei.webp)|
|1×4|阿爾曼別特|[PNG](../assets/portraits/manas/mn_almanbet.png)|[WebP](../assets/portraits/thumbs/manas/mn_almanbet.webp)|
|1×5|巴凱|[PNG](../assets/portraits/manas/mn_bakai.png)|[WebP](../assets/portraits/thumbs/manas/mn_bakai.webp)|
|2×1|四十戰友|[PNG](../assets/portraits/manas/mn_forty.png)|[WebP](../assets/portraits/thumbs/manas/mn_forty.webp)|
|2×2|大遠征與瑪納斯之死|[PNG](../assets/portraits/manas/mn_campaign.png)|[WebP](../assets/portraits/thumbs/manas/mn_campaign.webp)|
|2×3|三代英雄接續|[PNG](../assets/portraits/manas/mn_heirs.png)|[WebP](../assets/portraits/thumbs/manas/mn_heirs.webp)|
|2×4|塞麥台|[PNG](../assets/portraits/manas/mn_semetey.png)|[WebP](../assets/portraits/thumbs/manas/mn_semetey.webp)|
|2×5|艾楚蕾克|[PNG](../assets/portraits/manas/mn_aichurok.png)|[WebP](../assets/portraits/thumbs/manas/mn_aichurok.webp)|
|3×1|賽依台克|[PNG](../assets/portraits/manas/mn_seytek.png)|[WebP](../assets/portraits/thumbs/manas/mn_seytek.webp)|
|3×2|庫爾喬羅|[PNG](../assets/portraits/manas/mn_kulchoro.png)|[WebP](../assets/portraits/thumbs/manas/mn_kulchoro.webp)|
|3×3|凱亞茲|[PNG](../assets/portraits/manas/mn_kyiaz.png)|[WebP](../assets/portraits/thumbs/manas/mn_kyiaz.webp)|
|3×4|故事如何被傳下來|[PNG](../assets/portraits/manas/mn_heritage.png)|[WebP](../assets/portraits/thumbs/manas/mn_heritage.webp)|
|3×5|托魯恰爾|[PNG](../assets/portraits/manas/mn_toruchar.png)|[WebP](../assets/portraits/thumbs/manas/mn_toruchar.webp)|
|4×1|塔拉斯|[PNG](../assets/portraits/manas/mn_talas.png)|[WebP](../assets/portraits/thumbs/manas/mn_talas.webp)|
|4×2|薩亞克拜・卡拉拉耶夫|[PNG](../assets/portraits/manas/mn_karalaev.png)|[WebP](../assets/portraits/thumbs/manas/mn_karalaev.webp)|
|4×3|瑪納斯奇|[PNG](../assets/portraits/manas/mn_manaschi.png)|[WebP](../assets/portraits/thumbs/manas/mn_manaschi.webp)|
|4×4|姆溫多史詩|[PNG](../assets/portraits/mwindo/mwindo_root.png)|[WebP](../assets/portraits/thumbs/mwindo/mwindo_root.webp)|
|4×5|被禁止的男孩出生|[PNG](../assets/portraits/mwindo/mw_birth.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_birth.webp)|
|5×1|姆溫多|[PNG](../assets/portraits/mwindo/mw_mwindo.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_mwindo.webp)|
|5×2|舍姆溫多|[PNG](../assets/portraits/mwindo/mw_shemwindo.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_shemwindo.webp)|
|5×3|尼亞姆溫多|[PNG](../assets/portraits/mwindo/mw_nyamwindo.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_nyamwindo.webp)|
|5×4|投入河中的鼓|[PNG](../assets/portraits/mwindo/mw_drum.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_drum.webp)|
|5×5|河流彼端的庇護|[PNG](../assets/portraits/mwindo/mw_refuge.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_refuge.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. manas: Kyrgyz Central Asian epic warriors, felt hats embroidered garments, mountains and steppe. mwindo: Nyanga epic, Central African Congo Black African faces and rich traditional woven clothing, mountains, tropical forest. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 離開阿爾泰的遷徙 (Migration to Ala-Too, 第7節・家庭、牲畜與護衛); 共同體、婚姻與遠征 (Manas in maturity, 學者導讀支持的後半概述); 卡妮凱 (Kanïkei / Kanykei, 瑪納斯之妻・塞麥台的保護者); 阿爾曼別特 (Almanbet / Almambet, 跨族群的結義戰友); 巴凱 (Bakai / Bakay, 智者・英雄身旁的引路者)
Row 2: 四十戰友 (Forty companions / choro, 英雄共同體・非跨版本固定名冊); 大遠征與瑪納斯之死 (Great campaign and death, 第一部通往繼承故事); 三代英雄接續 (Semetey and Seytek, 第二、三部・導讀綱要而非全譯); 塞麥台 (Semetei / Semetey, 瑪納斯與卡妮凱之子); 艾楚蕾克 (Aichürök / Aichurok, 塞麥台之妻・第三代母親)
Row 3: 賽依台克 (Seitek / Seytek, 第三代英雄・塞麥台之子); 庫爾喬羅 (Külchoro / Kulchoro, 續部家族危機中的同伴); 凱亞茲 (Kïiaz / Kyiaz, 第三代長成的敵方宮廷主人); 故事如何被傳下來 (Manas performance and transmission, 史詩、演述與典藏分開); 托魯恰爾 (Toruchar, 牧童譯節中的坐騎)
Row 4: 塔拉斯 (Talas, 返鄉與傳承記憶的地方); 薩亞克拜・卡拉拉耶夫 (Saiakbai / Sayakbay Karalaev, 公開譯節所依的演述者); 瑪納斯奇 (Manaschi / manaschy, 史詩演述者的稱呼); 姆溫多史詩 (Heroic epic, 文學傳承・版本分層); 被禁止的男孩出生 (The forbidden son, 父子衝突的起點)
Row 5: 姆溫多 (Mwindo, 具有超自然能力的英雄); 舍姆溫多 (Shemwindo, 拒絕被兒子取代的父親); 尼亞姆溫多 (Nyamwindo, 七妻之一・英雄之母); 投入河中的鼓 (The ritual drum, 父親迫害與逃生的容器); 河流彼端的庇護 (Refuge with Iyangura, 逃生後仍有新的危險)
```

</details>

## 第 162 組

原始圖組 `exec-6c9d1038-63df-4d19-8400-ceac783ef08d.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|伊揚古拉|[PNG](../assets/portraits/mwindo/mw_iyangura.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_iyangura.webp)|
|1×2|恩庫巴|[PNG](../assets/portraits/mwindo/mw_nkuba.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_nkuba.webp)|
|1×3|毀村與必須補償的暴力|[PNG](../assets/portraits/mwindo/mw_return.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_return.webp)|
|1×4|同行的舅輩與支持者|[PNG](../assets/portraits/mwindo/mw_uncles.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_uncles.webp)|
|1×5|追父進入地下世界|[PNG](../assets/portraits/mwindo/mw_underworld.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_underworld.webp)|
|2×1|穆伊薩|[PNG](../assets/portraits/mwindo/mw_muisa.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_muisa.webp)|
|2×2|卡欣多|[PNG](../assets/portraits/mwindo/mw_kahindo.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_kahindo.webp)|
|2×3|一天完成蕉作的試煉|[PNG](../assets/portraits/mwindo/mw_bananas.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_bananas.webp)|
|2×4|舍布倫古|[PNG](../assets/portraits/mwindo/mw_sheburungu.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_sheburungu.webp)|
|2×5|父子和解與村民復生|[PNG](../assets/portraits/mwindo/mw_reconcile.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_reconcile.webp)|
|3×1|英雄也必須受教|[PNG](../assets/portraits/mwindo/mw_sky.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_sky.webp)|
|3×2|基里穆|[PNG](../assets/portraits/mwindo/mw_kirimu.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_kirimu.webp)|
|3×3|日與雨的天空試煉|[PNG](../assets/portraits/mwindo/mw_sun_rain.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_sun_rain.webp)|
|3×4|受規範的領袖與共同商議|[PNG](../assets/portraits/mwindo/mw_counsel.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_counsel.webp)|
|3×5|力量、歌唱與史詩記錄|[PNG](../assets/portraits/mwindo/mw_objects.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_objects.webp)|
|4×1|孔加權杖／拂子|[PNG](../assets/portraits/mwindo/mw_conga.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_conga.webp)|
|4×2|舍卡里西・魯雷克|[PNG](../assets/portraits/mwindo/mw_rureke.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_rureke.webp)|
|4×3|1969雙語整理本|[PNG](../assets/portraits/mwindo/mw_edition.png)|[WebP](../assets/portraits/thumbs/mwindo/mw_edition.webp)|
|4×4|德德・科爾庫特|[PNG](../assets/portraits/dede/dede_root.png)|[WebP](../assets/portraits/thumbs/dede/dede_root.webp)|
|4×5|英雄集會與祝禱的共同體|[PNG](../assets/portraits/dede/dk_world.png)|[WebP](../assets/portraits/thumbs/dede/dk_world.webp)|
|5×1|德德・科爾庫特|[PNG](../assets/portraits/dede/dk_korkut.png)|[WebP](../assets/portraits/thumbs/dede/dk_korkut.webp)|
|5×2|巴因德爾汗|[PNG](../assets/portraits/dede/dk_bayindir.png)|[WebP](../assets/portraits/thumbs/dede/dk_bayindir.webp)|
|5×3|德勒斯登抄本|[PNG](../assets/portraits/dede/dk_dresden.png)|[WebP](../assets/portraits/thumbs/dede/dk_dresden.webp)|
|5×4|科普茲琴與歌者|[PNG](../assets/portraits/dede/dk_kopuz.png)|[WebP](../assets/portraits/thumbs/dede/dk_kopuz.webp)|
|5×5|鬥牛得名與讒言|[PNG](../assets/portraits/dede/dk_bogach_story.png)|[WebP](../assets/portraits/thumbs/dede/dk_bogach_story.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. mwindo: Nyanga epic, Central African Congo Black African faces and rich traditional woven clothing, mountains, tropical forest. dede: Oghuz Turkic epic, Central Asian medieval warrior culture, decorated metal and embroidered textiles. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 伊揚古拉 (Iyangura / Iangura, 英雄的姑母・庇護者); 恩庫巴 (Nkuba, 雷電之力・後來的懲戒者); Empty Nyanga village, rain clouds and intact ceremonial drum beneath a tree; 同行的舅輩與支持者 (Mwindo’s supporters, 共同返村的同伴群體); 追父進入地下世界 (The underworld quest, 勝利轉向寬恕)
Row 2: 穆伊薩 (Muisa, 地下領域的主宰與試煉者); 卡欣多 (Kahindo, 試煉與可能婚姻的相關女子); 一天完成蕉作的試煉 (The banana-growing test, 地下試煉中的農事能力); 舍布倫古 (Sheburungu, 創造之主・揭示藏身處者); Nyanga epic, father and son reconciled amid a rejoicing village
Row 3: 英雄也必須受教 (The sky ordeal, 冥界勝利之後的第二次旅程); 基里穆 (Kirimu, 雷電所珍愛的龍形自然存在); 日與雨的天空試煉 (Sun and rain ordeals, 極熱、寒冷與自然力量); 受規範的領袖與共同商議 (Kingship under limits, 成熟英雄的治理結局); 力量、歌唱與史詩記錄 (Magical tools and transmission, 故事與現代典藏人物分層)
Row 4: 孔加權杖／拂子 (Conga scepter, 英雄的魔法工具・復生能力); 舍卡里西・魯雷克 (Shekarisi Rureke, 1969整理本所依的演述者); 1969雙語整理本 (The Mwindo Epic from the Banyanga, 尼揚加文與英譯的文本入口); 德德・科爾庫特 (Heroic epic, 文學傳承・版本分層); 英雄集會與祝禱的共同體 (The Oghuz world, 十二篇的共享背景)
Row 5: 德德・科爾庫特 (Dede Korkut / Qorqud, 智者、命名者與歌者); 巴因德爾汗 (Bayındır Khan, 烏古斯集會的最高領袖); 德勒斯登抄本 (Mscr.Dresd.Ea.86, 十二篇的重要文本見證); 科普茲琴與歌者 (Kopuz / qopuz, 敘事與祝禱的樂器傳統); 鬥牛得名與讒言 (Dirse Khan’s son Boğaç, 第一篇・勇名與家庭修復)
```

</details>

## 第 163 組

原始圖組 `exec-02c3a462-6015-4e1a-b5e2-6d7bfdc67c10.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|迪爾塞汗|[PNG](../assets/portraits/dede/dk_dirse.png)|[WebP](../assets/portraits/thumbs/dede/dk_dirse.webp)|
|1×2|博加奇汗|[PNG](../assets/portraits/dede/dk_bogach.png)|[WebP](../assets/portraits/thumbs/dede/dk_bogach.webp)|
|1×3|博加奇之母|[PNG](../assets/portraits/dede/dk_bogach_mother.png)|[WebP](../assets/portraits/thumbs/dede/dk_bogach_mother.webp)|
|1×4|灰馬騎者赫茲爾|[PNG](../assets/portraits/dede/dk_hizir.png)|[WebP](../assets/portraits/thumbs/dede/dk_hizir.webp)|
|1×5|讒言與叛變的四十家臣|[PNG](../assets/portraits/dede/dk_retainers.png)|[WebP](../assets/portraits/thumbs/dede/dk_retainers.webp)|
|2×1|家園被掠與互相救援|[PNG](../assets/portraits/dede/dk_kazan_house.png)|[WebP](../assets/portraits/thumbs/dede/dk_kazan_house.webp)|
|2×2|薩盧爾・卡贊|[PNG](../assets/portraits/dede/dk_kazan.png)|[WebP](../assets/portraits/thumbs/dede/dk_kazan.webp)|
|2×3|布爾拉・哈屯|[PNG](../assets/portraits/dede/dk_burla.png)|[WebP](../assets/portraits/thumbs/dede/dk_burla.webp)|
|2×4|烏魯茲|[PNG](../assets/portraits/dede/dk_uruz.png)|[WebP](../assets/portraits/thumbs/dede/dk_uruz.webp)|
|2×5|卡拉朱克牧人|[PNG](../assets/portraits/dede/dk_karajuk.png)|[WebP](../assets/portraits/thumbs/dede/dk_karajuk.webp)|
|3×1|烏魯茲被俘|[PNG](../assets/portraits/dede/dk_uruz_capture.png)|[WebP](../assets/portraits/thumbs/dede/dk_uruz_capture.webp)|
|3×2|卡贊被俘與兒子救援|[PNG](../assets/portraits/dede/dk_kazan_capture.png)|[WebP](../assets/portraits/thumbs/dede/dk_kazan_capture.webp)|
|3×3|婚約、囚禁與喬裝歸來|[PNG](../assets/portraits/dede/dk_beyrek_story.png)|[WebP](../assets/portraits/thumbs/dede/dk_beyrek_story.webp)|
|3×4|巴姆西・貝伊雷克|[PNG](../assets/portraits/dede/dk_beyrek.png)|[WebP](../assets/portraits/thumbs/dede/dk_beyrek.webp)|
|3×5|巴努・奇切克|[PNG](../assets/portraits/dede/dk_banu.png)|[WebP](../assets/portraits/thumbs/dede/dk_banu.webp)|
|4×1|拜布雷|[PNG](../assets/portraits/dede/dk_baybure.png)|[WebP](../assets/portraits/thumbs/dede/dk_baybure.webp)|
|4×2|德利・卡爾賈爾|[PNG](../assets/portraits/dede/dk_deli_karjar.png)|[WebP](../assets/portraits/thumbs/dede/dk_deli_karjar.webp)|
|4×3|雅爾塔朱克|[PNG](../assets/portraits/dede/dk_yaltajuk.png)|[WebP](../assets/portraits/thumbs/dede/dk_yaltajuk.webp)|
|4×4|內外烏古斯的衝突|[PNG](../assets/portraits/dede/dk_revolt.png)|[WebP](../assets/portraits/thumbs/dede/dk_revolt.webp)|
|4×5|阿魯茲|[PNG](../assets/portraits/dede/dk_aruz.png)|[WebP](../assets/portraits/thumbs/dede/dk_aruz.webp)|
|5×1|橋上逞強與替死抉擇|[PNG](../assets/portraits/dede/dk_dumrul_story.png)|[WebP](../assets/portraits/thumbs/dede/dk_dumrul_story.webp)|
|5×2|德利・杜姆魯爾|[PNG](../assets/portraits/dede/dk_dumrul.png)|[WebP](../assets/portraits/thumbs/dede/dk_dumrul.webp)|
|5×3|杜姆魯爾之妻|[PNG](../assets/portraits/dede/dk_dumrul_wife.png)|[WebP](../assets/portraits/thumbs/dede/dk_dumrul_wife.webp)|
|5×4|阿茲拉伊勒（杜姆魯爾篇）|[PNG](../assets/portraits/dede/dk_azrael.png)|[WebP](../assets/portraits/thumbs/dede/dk_azrael.webp)|
|5×5|乾河上的收費橋|[PNG](../assets/portraits/dede/dk_bridge.png)|[WebP](../assets/portraits/thumbs/dede/dk_bridge.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. dede: Oghuz Turkic epic, Central Asian medieval warrior culture, decorated metal and embroidered textiles. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 迪爾塞汗 (Dirse Khan, 第一篇・求子又受讒的父親); 博加奇汗 (Boğaç Khan / Bugach, 制服公牛的少年); 博加奇之母 (Dirse Khan’s wife, 尋子與療傷的行動者); 灰馬騎者赫茲爾 (Hızır / Khidr, 第一篇・指示療傷者); 讒言與叛變的四十家臣 (Dirse Khan’s forty retainers, 第一篇・製造父子危機的群體)
Row 2: 家園被掠與互相救援 (Salur Kazan’s household, 三篇不同劫難・共享同一家族); 薩盧爾・卡贊 (Salur Kazan, 烏古斯英雄・家庭與群體領袖); 布爾拉・哈屯 (Burla Hatun, 卡贊之妻・被俘後仍抗拒羞辱者); 烏魯茲 (Uruz, 卡贊之子・由被救者成為救父者); 卡拉朱克牧人 (Karajuk / Karacuk, 第二篇・守護牲畜與並肩救援者)
Row 3: 烏魯茲被俘 (Capture of Uruz, 第四篇・父母共同救子); 卡贊被俘與兒子救援 (Kazan rescued by Uruz, 第十一篇・責任世代反轉); 婚約、囚禁與喬裝歸來 (Bamsı Beyrek’s return, 第三篇・延遲相認的英雄); 巴姆西・貝伊雷克 (Bamsı Beyrek, 浪漫英雄・忠誠衝突中的死者); 巴努・奇切克 (Banu Chichek / Banu Çiçek, 能騎射與較力的未婚妻)
Row 4: 拜布雷 (Bay Büre / Kam Büre, 貝伊雷克之父); 德利・卡爾賈爾 (Deli Karçar / Deli Karjar, 巴努之兄・求婚的障礙); 雅爾塔朱克 (Yaltajuk / Yalancı oğlu, 偽造死訊的競爭者); 內外烏古斯的衝突 (Inner and Outer Oghuz, 第十二篇・貝伊雷克之死); 阿魯茲 (Aruz, 末篇外烏古斯一方領袖)
Row 5: 橋上逞強與替死抉擇 (Deli Dumrul, 第五篇・勇力的界限); 德利・杜姆魯爾 (Deli Dumrul, 逞強者・後來承認自身有限); 杜姆魯爾之妻 (Dumrul’s wife, 願意代死的伴侶); 阿茲拉伊勒（杜姆魯爾篇） (Azrail / Azrael, 奉命收魂者・非神自行發號施令); 乾河上的收費橋 (Dumrul’s bridge, 逞強與不合理徵費的象徵)
```

</details>

## 第 164 組

原始圖組 `exec-9f6cf0ea-ccf3-4bc9-a0a9-df3ddcd21c1f.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|群體被吞食與屠怪救援|[PNG](../assets/portraits/dede/dk_basat_story.png)|[WebP](../assets/portraits/thumbs/dede/dk_basat_story.webp)|
|1×2|巴薩特|[PNG](../assets/portraits/dede/dk_basat.png)|[WebP](../assets/portraits/thumbs/dede/dk_basat.webp)|
|1×3|特佩格茲|[PNG](../assets/portraits/dede/dk_tepegoz.png)|[WebP](../assets/portraits/thumbs/dede/dk_tepegoz.webp)|
|1×4|特佩格茲的佩里母親|[PNG](../assets/portraits/dede/dk_peri.png)|[WebP](../assets/portraits/thumbs/dede/dk_peri.webp)|
|1×5|獨眼巨人的戒指陷阱|[PNG](../assets/portraits/dede/dk_ring.png)|[WebP](../assets/portraits/thumbs/dede/dk_ring.webp)|
|2×1|巨人洞中的劍|[PNG](../assets/portraits/dede/dk_giant_sword.png)|[WebP](../assets/portraits/thumbs/dede/dk_giant_sword.webp)|
|2×2|其他英雄篇的家族責任|[PNG](../assets/portraits/dede/dk_other.png)|[WebP](../assets/portraits/thumbs/dede/dk_other.webp)|
|2×3|坎圖拉勒|[PNG](../assets/portraits/dede/dk_kanturali.png)|[WebP](../assets/portraits/thumbs/dede/dk_kanturali.webp)|
|2×4|塞爾詹・哈屯|[PNG](../assets/portraits/dede/dk_seljan.png)|[WebP](../assets/portraits/thumbs/dede/dk_seljan.webp)|
|2×5|耶格涅克|[PNG](../assets/portraits/dede/dk_yigenek.png)|[WebP](../assets/portraits/thumbs/dede/dk_yigenek.webp)|
|3×1|埃姆倫|[PNG](../assets/portraits/dede/dk_emren.png)|[WebP](../assets/portraits/thumbs/dede/dk_emren.webp)|
|3×2|塞格雷克|[PNG](../assets/portraits/dede/dk_segrek.png)|[WebP](../assets/portraits/thumbs/dede/dk_segrek.webp)|
|3×3|埃格雷克|[PNG](../assets/portraits/dede/dk_egrek.png)|[WebP](../assets/portraits/thumbs/dede/dk_egrek.webp)|
|3×4|潘吉王子傳說|[PNG](../assets/portraits/panji/panji_root.png)|[WebP](../assets/portraits/thumbs/panji/panji_root.webp)|
|3×5|離散戀人的故事群|[PNG](../assets/portraits/panji/pj_lovers.png)|[WebP](../assets/portraits/thumbs/panji/pj_lovers.webp)|
|4×1|潘吉・伊努・克爾塔帕蒂|[PNG](../assets/portraits/panji/pj_panji.png)|[WebP](../assets/portraits/thumbs/panji/pj_panji.webp)|
|4×2|旃陀羅姬拉娜／塞卡爾塔吉|[PNG](../assets/portraits/panji/pj_candra.png)|[WebP](../assets/portraits/thumbs/panji/pj_candra.webp)|
|4×3|重伽羅|[PNG](../assets/portraits/panji/pj_jenggala.png)|[WebP](../assets/portraits/thumbs/panji/pj_jenggala.webp)|
|4×4|達哈／潘加盧|[PNG](../assets/portraits/panji/pj_daha.png)|[WebP](../assets/portraits/thumbs/panji/pj_daha.webp)|
|4×5|公主消失與男身相遇|[PNG](../assets/portraits/panji/pj_kuda_story.png)|[WebP](../assets/portraits/thumbs/panji/pj_kuda_story.webp)|
|5×1|公主的Kuda Narawangsa身分|[PNG](../assets/portraits/panji/pj_kuda_identity.png)|[WebP](../assets/portraits/thumbs/panji/pj_kuda_identity.webp)|
|5×2|克拉納|[PNG](../assets/portraits/panji/pj_klana.png)|[WebP](../assets/portraits/thumbs/panji/pj_klana.webp)|
|5×3|擊敗入侵者後的恢復與重逢|[PNG](../assets/portraits/panji/pj_reunion.png)|[WebP](../assets/portraits/thumbs/panji/pj_reunion.webp)|
|5×4|Or.6428戲劇綱要集|[PNG](../assets/portraits/panji/pj_or6428.png)|[WebP](../assets/portraits/thumbs/panji/pj_or6428.webp)|
|5×5|2023合作演出的身分流轉|[PNG](../assets/portraits/panji/pj_semirang_story.png)|[WebP](../assets/portraits/thumbs/panji/pj_semirang_story.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. dede: Oghuz Turkic epic, Central Asian medieval warrior culture, decorated metal and embroidered textiles. panji: Javanese traditional epic princely costumes, Indonesian faces, batik and gold, tropical plants. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 群體被吞食與屠怪救援 (Basat and Tepegöz, 第八篇・智慧與勇力); 巴薩特 (Basat, 曾受野獸養育的屠怪英雄); 特佩格茲 (Tepegöz / Depegöz, 獨眼巨人・人與超自然者之子); 特佩格茲的佩里母親 (The peri mother, 超自然母親・非單一通用仙后); 獨眼巨人的戒指陷阱 (Tepegöz’s ring, 保護承諾與欺騙)
Row 2: 巨人洞中的劍 (The sword in the cave, 第八篇・取劍亦是危險); 其他英雄篇的家族責任 (Marriage and rescue tales, 四篇各自故事・不是同一英雄改名); 坎圖拉勒 (Kan Turalı / Kanturalı, 第六篇・面對猛獸的求婚者); 塞爾詹・哈屯 (Selcen / Seljan Hatun, 第六篇・能戰的公主); 耶格涅克 (Yigenek / Yegenek, 第七篇・救出久被囚父親者)
Row 3: 埃姆倫 (Emren, 第九篇・替受傷父親守地); 塞格雷克 (Seğrek / Segrek, 第十篇・救出兄長的弟弟); 埃格雷克 (Eğrek / Egrek, 第十篇・被俘的兄長); 潘吉王子傳說 (Heroic epic, 文學傳承・版本分層); 離散戀人的故事群 (Panji and Candra Kirana, 核心主題・版本不強合)
Row 4: 潘吉・伊努・克爾塔帕蒂 (Panji Inu Kertapati / Asmara Bangun, 尋找戀人的王子); 旃陀羅姬拉娜／塞卡爾塔吉 (Candra Kirana / Sekartaji, 失散、變裝與行動中的公主); 重伽羅 (Jenggala / Janggala, 王子所屬王國); 達哈／潘加盧 (Daha / Panjalu / Kediri, 公主所屬王國的版本稱呼); 公主消失與男身相遇 (Kuda Narawangsa, Leiden所述篇章・非所有版本)
Row 5: 公主的Kuda Narawangsa身分 (Candra Kirana as Kuda Narawangsa, 同一人物的變形事件・非新增男子); 克拉納 (Klana, Leiden篇章中的入侵統治者); 擊敗入侵者後的恢復與重逢 (Reunion in Kuda Narawangsa, 公主復原與篇章收束); Or.6428戲劇綱要集 (Serat pakem ringgit gedhog, 包含此篇的十九世紀末至二十世紀戲本傳承); 2023合作演出的身分流轉 (Panji Semirang performance, 現代選編・不冒稱古代唯一原典)
```

</details>

## 第 165 組

原始圖組 `exec-1480b6a3-547c-45b9-b063-3f45cd97e4db.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|公主的潘吉・瑟米朗身分|[PNG](../assets/portraits/panji/pj_semirang_identity.png)|[WebP](../assets/portraits/thumbs/panji/pj_semirang_identity.webp)|
|1×2|加露・阿楨|[PNG](../assets/portraits/panji/pj_galuh_ajeng.png)|[WebP](../assets/portraits/thumbs/panji/pj_galuh_ajeng.webp)|
|1×3|克拉納・通戎邦之戰|[PNG](../assets/portraits/panji/pj_klana_tunjung.png)|[WebP](../assets/portraits/thumbs/panji/pj_klana_tunjung.webp)|
|1×4|甘布・瓦爾加・阿斯馬拉身分|[PNG](../assets/portraits/panji/pj_gambuh_identity.png)|[WebP](../assets/portraits/thumbs/panji/pj_gambuh_identity.webp)|
|1×5|被變成金螺的公主|[PNG](../assets/portraits/panji/pj_snail_story.png)|[WebP](../assets/portraits/thumbs/panji/pj_snail_story.webp)|
|2×1|黛薇・加露（《金螺》版）|[PNG](../assets/portraits/panji/pj_dewi_galuh.png)|[WebP](../assets/portraits/thumbs/panji/pj_dewi_galuh.webp)|
|2×2|公主的金螺形態|[PNG](../assets/portraits/panji/pj_snail_form.png)|[WebP](../assets/portraits/thumbs/panji/pj_snail_form.webp)|
|2×3|達達潘老婦|[PNG](../assets/portraits/panji/pj_old_woman.png)|[WebP](../assets/portraits/thumbs/panji/pj_old_woman.webp)|
|2×4|施咒女巫與烏鴉偽裝|[PNG](../assets/portraits/panji/pj_witch.png)|[WebP](../assets/portraits/thumbs/panji/pj_witch.webp)|
|2×5|指路老人|[PNG](../assets/portraits/panji/pj_old_man.png)|[WebP](../assets/portraits/thumbs/panji/pj_old_man.webp)|
|3×1|同一故事群的多種載體|[PNG](../assets/portraits/panji/pj_heritage.png)|[WebP](../assets/portraits/thumbs/panji/pj_heritage.webp)|
|3×2|潘吉面具戲|[PNG](../assets/portraits/panji/pj_mask.png)|[WebP](../assets/portraits/thumbs/panji/pj_mask.webp)|
|3×3|瓦揚・格多偶戲|[PNG](../assets/portraits/panji/pj_wayang.png)|[WebP](../assets/portraits/thumbs/panji/pj_wayang.webp)|
|3×4|潘吉故事抄本群|[PNG](../assets/portraits/panji/pj_manuscripts.png)|[WebP](../assets/portraits/thumbs/panji/pj_manuscripts.webp)|
|3×5|《潘吉・比勇・比比》|[PNG](../assets/portraits/panji/pj_biyung_bibi.png)|[WebP](../assets/portraits/thumbs/panji/pj_biyung_bibi.webp)|
|4×1|漢都亞傳|[PNG](../assets/portraits/hangtuah/hangtuah_root.png)|[WebP](../assets/portraits/thumbs/hangtuah/hangtuah_root.webp)|
|4×2|從雙溪杜容到民丹|[PNG](../assets/portraits/hangtuah/ht_youth.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_youth.webp)|
|4×3|漢馬末|[PNG](../assets/portraits/hangtuah/ht_mahmud.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_mahmud.webp)|
|4×4|當梅爾杜瓦蒂|[PNG](../assets/portraits/hangtuah/ht_merdu.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_merdu.webp)|
|4×5|漢都亞|[PNG](../assets/portraits/hangtuah/ht_tuah.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_tuah.webp)|
|5×1|民丹|[PNG](../assets/portraits/hangtuah/ht_bintan.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_bintan.webp)|
|5×2|五友抗海盜|[PNG](../assets/portraits/hangtuah/ht_five.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_five.webp)|
|5×3|漢惹拔|[PNG](../assets/portraits/hangtuah/ht_jebat.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_jebat.webp)|
|5×4|漢卡斯杜里|[PNG](../assets/portraits/hangtuah/ht_kasturi.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_kasturi.webp)|
|5×5|漢勒基爾|[PNG](../assets/portraits/hangtuah/ht_lekir.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_lekir.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. panji: Javanese traditional epic princely costumes, Indonesian faces, batik and gold, tropical plants. hangtuah: Malacca Malay traditional epic, Malay faces, brocade and tanjak clothing, tropical sea. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 公主的潘吉・瑟米朗身分 (Sekartaji as Panji Semirang, 同一主角的舞臺身分事件); 加露・阿楨 (Galuh Ajeng, 現代節目中的另一婚姻分枝); 克拉納・通戎邦之戰 (Klana Tunjung Bang versus Panji Semirang, 合作節目列出的對戰事件); 甘布・瓦爾加・阿斯馬拉身分 (Gambuh Warga Asmara, 最後相認前的另一舞臺身分); 被變成金螺的公主 (Keong Emas, 現代刊本摘要・另有地方異說)
Row 2: 黛薇・加露（《金螺》版） (Dewi Galuh, 公主姊妹・嫉妒與誣告者); 公主的金螺形態 (Candra Kirana as Keong Emas, 變形事件・非第二位公主); 達達潘老婦 (The old woman of Dadapan, 撈螺、庇護與發現真身者); 施咒女巫與烏鴉偽裝 (The witch as a crow, 誤導尋人者・同一反派的形態); 指路老人 (The helpful old man, 受食物幫助後回報的援手)
Row 3: 同一故事群的多種載體 (Panji manuscripts and performance, 典藏與表演・不是古代血緣家族); 潘吉面具戲 (Masked Panji performance, 以面具與身段呈現人物); 瓦揚・格多偶戲 (Wayang gedhog, 潘吉題材的偶戲傳承); 潘吉故事抄本群 (Panji Tales Manuscripts, 跨國世界記憶典藏); 《潘吉・比勇・比比》 (Kidung Panji Biyung Bibi, 2018演出・火山與環境危機的改寫)
Row 4: 漢都亞傳 (Heroic epic, 文學傳承・版本分層); 從雙溪杜容到民丹 (The childhood of Hang Tuah, 教育典藏第一卷・家世與成長); 漢馬末 (Hang Mahmud, 漢都亞之父); 當梅爾杜瓦蒂 (Dang Merdu Wati, 漢都亞之母); 漢都亞 (Hang Tuah, 馬來史詩英雄・王室武將與使節)
Row 5: 民丹 (Bintan / Bentan, 遷居與早年活動背景); 五友抗海盜 (The five companions, 少年篇・分工與地形); 漢惹拔 (Hang Jebat, 少年同伴・後來的王宮反抗者); 漢卡斯杜里 (Hang Kasturi, 五友之一・召回漢都亞的使者); 漢勒基爾 (Hang Lekir, 五友之一)
```

</details>

## 第 166 組

原始圖組 `exec-9064e061-05d2-4814-86b2-cdfcfa724703.png`

|格位|節點|原圖|卡片|
|---|---|---|---|
|1×1|漢勒基烏|[PNG](../assets/portraits/hangtuah/ht_lekiu.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_lekiu.webp)|
|1×2|投槍與吹箭|[PNG](../assets/portraits/hangtuah/ht_weapons.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_weapons.webp)|
|1×3|被判死刑的忠臣回歸|[PNG](../assets/portraits/hangtuah/ht_court_story.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_court_story.webp)|
|1×4|馬六甲國王（史詩人物）|[PNG](../assets/portraits/hangtuah/ht_king.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_king.webp)|
|1×5|宰臣班達哈拉|[PNG](../assets/portraits/hangtuah/ht_bendahara.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_bendahara.webp)|
|2×1|謝赫曼蘇爾|[PNG](../assets/portraits/hangtuah/ht_mansur.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_mansur.webp)|
|2×2|敦佩克馬|[PNG](../assets/portraits/hangtuah/ht_pekerma.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_pekerma.webp)|
|2×3|漢都亞與惹拔對決|[PNG](../assets/portraits/hangtuah/ht_duel.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_duel.webp)|
|2×4|跨海宮廷與傳奇短劍|[PNG](../assets/portraits/hangtuah/ht_java_story.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_java_story.webp)|
|2×5|塔明薩里（武士）|[PNG](../assets/portraits/hangtuah/ht_taming.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_taming.webp)|
|3×1|塔明薩里短劍|[PNG](../assets/portraits/hangtuah/ht_keris.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_keris.webp)|
|3×2|滿者伯夷（故事王國）|[PNG](../assets/portraits/hangtuah/ht_majapahit.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_majapahit.webp)|
|3×3|敦德嘉|[PNG](../assets/portraits/hangtuah/ht_teja.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_teja.webp)|
|3×4|從馬六甲出使Rum|[PNG](../assets/portraits/hangtuah/ht_voyage.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_voyage.webp)|
|3×5|門當伯拉希號|[PNG](../assets/portraits/hangtuah/ht_ship.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_ship.webp)|
|4×1|馬哈拉惹瑟迪亞|[PNG](../assets/portraits/hangtuah/ht_setia.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_setia.webp)|
|4×2|港務官|[PNG](../assets/portraits/hangtuah/ht_syahbandar.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_syahbandar.webp)|
|4×3|Rum（史詩中的遠方國度）|[PNG](../assets/portraits/hangtuah/ht_rum.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_rum.webp)|
|4×4|文學傳承與史實邊界|[PNG](../assets/portraits/hangtuah/ht_texts.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_texts.webp)|
|4×5|MSS1658抄本|[PNG](../assets/portraits/hangtuah/ht_mss1658.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_mss1658.webp)|
|5×1|MSS1713抄本|[PNG](../assets/portraits/hangtuah/ht_mss1713.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_mss1713.webp)|
|5×2|《漢都亞傳》世界記憶|[PNG](../assets/portraits/hangtuah/ht_memory.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_memory.webp)|
|5×3|誰是英雄？忠誠與正義的再讀|[PNG](../assets/portraits/hangtuah/ht_readings.png)|[WebP](../assets/portraits/thumbs/hangtuah/ht_readings.webp)|

<details><summary>完整提示詞</summary>

```text
Create a single SQUARE high-resolution 5×5 character medallion sprite atlas to be used in a mythology web app. Precisely FIVE equal columns, FIVE equal rows. EXACTLY 25 separate round icons centered at 10%,30%,50%,70%,90% on both axes, each diameter 17.8% of canvas, consistent even padding all edges, no overlap, no frames between icons, no missing cells. Blank TRANSPARENT space outside the 25 circles. All circles with luminous illustrated backgrounds, polished narrow golden rings. Reproduce the illustration technique of the provided Japanese medallions, using them strictly as stylistic references. No Japanese costume elements in these portraits. Vary poses and camera perspectives. Crisp hand-inked 2D anime, expressive large eyes, never photographic. Very high detail, exquisite Japanese fantasy RPG anime illustrations, luminous soft painterly skin, jewel-like eyes, sharp clean strand highlights on hair, handsome heroic expressive faces, refined ink lines, elaborate filigree, rich shadows, vibrant and distinct palettes. Heroes close-up busts fill each circle and face is large and legible. hangtuah: Malacca Malay traditional epic, Malay faces, brocade and tanjak clothing, tropical sea. Strictly appropriate to culture: match the myth. Luminous vibrant colors, a different pose and distinct face for each. Show incidents as small scenes, literal objects as beautiful still life. Peaceful, family-friendly imagery. For any tragic event portray symbolic tokens, flowers, natural scenery or artifacts alone, no action or injuries. The strings are contents only. Do not include writing or glyphs. Five items per row separated by semicolons. Fully clothed, no text, no letters, no numbers, no runes. Objects and landscapes shown alone where specified. Keep every object strictly inside its circle. Read exactly in the following order, left to right within rows:
Row 1: 漢勒基烏 (Hang Lekiu, 五友之一); 投槍與吹箭 (Seligi and sumpitan, 少年對海盜的武器); 被判死刑的忠臣回歸 (The palace crisis, 讒言、保全與反抗的連鎖); 馬六甲國王（史詩人物） (Raja Melaka, 王命與錯判的中心); 宰臣班達哈拉 (Bendahara, 違抗處死令・保全漢都亞)
Row 2: 謝赫曼蘇爾 (Syeikh Mansur, 藏匿期間的老師); 敦佩克馬 (Tun Pekerma, 與卡斯杜里同行的召回使者); 漢都亞與惹拔對決 (Tuah and Jebat, 效忠君主與維護朋友的衝突); 跨海宮廷與傳奇短劍 (Majapahit and the keris, 不同來源分層核對); 塔明薩里（武士） (Taming Sari, 滿者伯夷的爪哇武士)
Row 3: 塔明薩里短劍 (Keris Taming Sari, 神器・榮譽、職位與傳奇威力); 滿者伯夷（故事王國） (Majapahit, 爪哇宮廷舞臺); 敦德嘉 (Tun Teja, 王室婚姻敘事與後世改寫的重要女子); 從馬六甲出使Rum (The embassy to Rum, 教育典藏第二卷・使節段落); 門當伯拉希號 (Mendam Berahi, 航海船隻・使節隊伍的載體)
Row 4: 馬哈拉惹瑟迪亞 (Maharaja Setia, 使節隊伍中較年輕的領隊); 港務官 (Syahbandar, 接待與詢問使節的官職); Rum（史詩中的遠方國度） (Rum, 外交想像與伊斯蘭世界的地理名稱); 文學傳承與史實邊界 (Textual transmission, 古典史詩・不是無疑義人物年表); MSS1658抄本 (MSS 1658, 馬來西亞國家圖書館藏本)
Row 5: MSS1713抄本 (MSS 1713, 另一部國家圖書館藏本); 《漢都亞傳》世界記憶 (Hikayat Hang Tuah: Memory of the World, 文獻保存與文化價值); 誰是英雄？忠誠與正義的再讀 (Tuah and Jebat in later literature, 後世詮釋・不替讀者定單一答案); 空白圓形 (gold flower decoration, ); 空白圓形 (gold flower decoration, )
```

</details>
