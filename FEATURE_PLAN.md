# 從一篇故事讀進整個傳說

## v115 本機驗收

v114 的五項提案都已實作，仍待使用者檢查。下方保留當時的提案與推導。v115 有 36 個體系、741 篇故事、2,231 章、1,186 組交匯。每個體系的故事沿用原有插畫，新添卷首紋樣和選章目次。

| 操作 | 這一版可檢查的內容 |
| --- | --- |
| [閱讀路線](stories.html?view=routes&route=west) | 7 條共 147 篇，西遊記 68、義經記 18、能劇 3、科爾庫特 18、歌謠 20、派爾小說 10、奧德賽 10。展開「27–42 回」選[白虎嶺](stories.html?route=west#boneletter)，下一篇先去寶象國。 |
| [異本對讀](stories.html?view=versions&pair=pass) | 兩組各四個問題。試著在手機打開「動作」再切換兩欄，從各段連到對應章節。 |
| [人物關係](stories.html?view=paths&a=china%3Abailongma_xiyou&b=china%3Abajie_xiyou) | 直接查白龍馬和豬八戒。依兩人都參與的故事、原圖關係和既有交匯分區，四步內最多三條最短路。 |
| [主題導讀](stories.html?view=themes&route=voice) | 每個主題四站，共五組。每站可開啟對應的交匯，前後站依問題串起，並無源流推論。 |
| [個人書房](stories.html?view=study) | 在同一網域收藏章節、人物和交匯，重新載入測續讀，匯入前預覽重複／失效筆數。舊有妖怪收藏保留在圖鑑。 |

更新系譜、譯名或交匯後，用 `node tests/entry-performance.mjs --reading-index` 重建索引。再以 `node tests/entry-performance.mjs --guides` 驗證。交匯編號依既有順序追加。重排交匯須一併遷移收藏和導讀指向。

## v114 原始提案

當時已有 36 個體系、710 篇故事、2,138 章、1,155 組神話交匯。以下為原規劃。

## 建議第一步，先把同一部作品讀順

目前讀完一篇，頁尾的「下一篇」按全站收錄順序前進。實際例子是從[〈白虎嶺上，唐僧寫了一封貶書〉](stories.html#boneletter)往下讀會接到[紅孩兒](stories.html#firecart)。這批才補進來的[寶象國](stories.html#horsedance)排在目錄末段。白馬為何出手，八戒為何找悟空回來，正是讀者在逐徒後最想接著看的事。

建議先做兩條可切換的「依原作續讀」路線。一條按《西遊記》章回，另一條按《義經記》卷次。讀者仍可隨時從目錄單讀一篇。

| 讀者在哪裡 | 希望看見的操作 | 點下去會發生什麼 |
| --- | --- | --- |
| 故事目錄 | 搜尋列下只有一個「閱讀路線」入口 | 展開後才列作品、已收篇數與上次讀到的篇名 |
| 搜尋或神明節點進入故事 | 篇名下方一行「所屬作品 · 原作章回」 | 選擇從這一篇加入路線，原先搜尋與節點留在返回路徑 |
| [白虎嶺](stories.html#boneletter)篇末 | 上一篇、路線目次、下一篇〈白龍馬第一次離開馬槽，自己去救師父〉 | 前往[寶象國](stories.html#horsedance)，接著可讀[平頂山](stories.html#skyflask) |
| 故事內點孫悟空 | 原有節點卡、參與故事、神話交匯 | 由節點返回時回到同一章、閱讀位置與原先的路線 |
| [《義經記》如意渡](stories.html#shorefan) | 主線接[衣川](stories.html#stillglaive)，旁邊另列「另一種講法」 | 可選[能劇《安宅》](stories.html#border)；讀完可回原段，主線進度保持不變 |

首批收錄《西遊記》37 篇與《義經記》18 篇。只標本站可讀篇數及對應回目，跳過未收錄段落時提示回次差距。不把片段當作全本。第二輪再排《科爾庫特之書》十二篇下的 18 則與《羅賓漢》30 則，後者分歌謠與小說兩條入口，獨立歌謠容許任選起點。

## 後續順序與可驗收的成果

| 優先 | 功能 | 首次交付 | 驗收方式 |
| --- | --- | --- | --- |
| 1 | 依原作續讀 | 上述兩條路線與一個免登入的「上次讀到」位置 | 由節點、搜尋、分享連結各進入一次。同一路線的正反順序一致。末篇回目次，沒有循環到另一個體系。 |
| 2 | 同一情節的不同版本 | 先做如意渡／安宅、清水寺／五條橋兩組。並列地點、人物、關鍵物件、結果及原文出處。 | 桌機並排，手機切換版本時仍停在同一個比較項。任一版本都能回到相應段落，兩篇不共用未經證實的細節。 |
| 3 | 雙人物關係查詢 | 選兩人，先列共同故事與原文，再找最多三條有根據的關係路徑。例如由白龍馬和豬八戒找出寶象國的求援情節。 | 血緣、師徒、主從、同篇登場、跨文化對讀各自標示。找不到明確路徑時顯示查無資料。預設最多四步，點其中一步才載入系譜。 |
| 4 | 主題導讀 | 從「聽聲認人」「冒名救人」「渡過禁水」三個主題開始，每條精選三至五篇。 | 每站有一個導讀問題、一段差異說明及資料連結，可回看交匯兩側。每一站由編者核定，搜尋命中不會自動變成故事關係。 |
| 5 | 個人書房 | 統一管理收藏的故事、人物、交匯與私人書籤，保留原本的妖怪收藏。 | 預設只存本機，能查看、清除或匯出。匯入前顯示衝突和不再存在的項目，拒絕無法辨識的資料。無法使用儲存空間時仍可閱讀。 |

### 第一組異本對讀的樣張

**弁慶為什麼對自己侍奉的人動手？** 先顯示問題，差異與結局由讀者展開。兩個版本各自保留來源。

| 比較處 | [《義經記》卷七](https://ja.wikisource.org/wiki/義経記#如意の渡にて義経を弁慶打ち奉る事) | [能劇《安宅》](https://www.the-noh.com/jp/plays/photostory/ps_009.html) |
| --- | --- | --- |
| 盤查地點 | 如意渡，得先說服船家載客 | 安宅關，得通過守關人的盤查 |
| 看得見的動作 | 把義經摔到沙地，以腰間的扇子打他 | 弁慶在關前用手杖打了喬裝成挑夫的義經 |
| 讀者能追問什麼 | [船家事後如何回應？](stories.html#shorefan) | [念勸進帳後，為何還有第二次盤問？](stories.html#border) |

同一傳說的不同講法與跨文化的相似情節分開標示。例如[羅賓漢在漁船上](stories.html#bareline)和[奧德修斯聽塞壬](stories.html#waxears)都是自請綁上桅杆，前者為射箭站穩，後者為抵抗歌聲。這一組保留在神話交匯，僅說明相似做法，沒有傳播證據就不推論承襲。

## 實作與檢查

1. 先列作品、卷回、篇目 ID、旁支與來源。路線順序由編者指定，避免用上架日期或標題猜。沿用既有故事 ID，舊網址、書籤、日文版和人物回跳不變。驗證每個 ID 都存在、路線內無重複、旁支可返回。
2. 閱讀器目前使用分頁暫存記住捲動位置。新增續讀只存路線、篇目及章節識別，裝置改成橫向時先定位章節。未選路線的頁面維持原本導覽，提供明確的停用和清除選項。
3. 各資料表按需載入。由兩個人物索引求共同故事，關係搜尋只走有標明種類與方向的既有連線。把「同一篇有出現」和「兩人確實互動」分開；相似情節不可生成血緣邊或替代歷史證據。
4. 延續藍色系、首頁轉輪、隱藏捲軸和右下回頂。手機用可收合清單，保留足夠的搜尋寬度。鍵盤可完成開合與返回，減少動態效果設定生效，底部不遮住正文。
5. 驗收包含 320 像素窄螢幕、390 像素手機、橫向、平板、桌機及返回鍵。先在既有本機預覽展示第一條試讀路線，確認閱讀順序及手機操作後，再擴至第二條與其他作品。

## 附錄　可先試讀的兩份目次

下方連結開啟現有故事，可先核對順序。正式的上一站、下一站及續讀按鈕待決定後再實作。每列的卷回是主線所在範圍，詳見各篇末的實際引用。像流沙河一篇也會回看第八回的伏筆，仍放在第二十二回過河時閱讀。

### 《西遊記》依回目挑讀

| 主線所在回次 | 依序選讀 |
| --- | --- |
| 1–7 | [石猴出世](stories.html#waterfall) → [拜師學藝](stories.html#thirdwatch) → [借棒銷名](stories.html#staff) → [蟠桃會](stories.html#peach) → [五行山](stories.html#fivepeaks) |
| 8、13–17 | [觀音東行](stories.html#eastwardvow) → [兩界山](stories.html#tigerborder) → [緊箍咒](stories.html#flowercap) → [白龍馬](stories.html#swallowedhorse) → [借袈裟](stories.html#borrowedrobe) → [黑風洞](stories.html#birthdaypill) |
| 18–23 | [高老莊](stories.html#gaobride) → [黃風嶺](stories.html#windyeyes) → [流沙河](stories.html#skullferry) → [四聖試禪心](stories.html#blindwedding) |
| 24–35 | [人參果](stories.html#rootwater) → [白虎嶺](stories.html#boneletter) → [寶象國](stories.html#horsedance) → [平頂山](stories.html#skyflask) → [蓮花洞](stories.html#backwardname) |
| 37–42 | [烏雞國](stories.html#plantainwell) → [紅孩兒](stories.html#firecart) |
| 44–52 | [車遲國](stories.html#cartmonks) → [求雨](stories.html#raintiming) → [猜物](stories.html#cabinetpeach) → [通天河](stories.html#fishbasket) → [金兜洞](stories.html#twocircles) |
| 53–55、57–61 | [子母河](stories.html#riverpregnancy) → [女兒國](stories.html#queenseal) → [蠍子精](stories.html#roostercall) → [真假美猴王](stories.html#twoapes) → [芭蕉扇](stories.html#fanloan) |
| 74–77 | [陰陽二氣瓶](stories.html#bottledheat) → [青獅腹中](stories.html#lionbelly) → [獅駝城](stories.html#ironcabinet) |
| 98–100 | [無字真經](stories.html#blankbundle) → [老黿的託付](stories.html#turtlepromise) |

### 《義經記》依卷次閱讀

| 卷 | 主線 |
| --- | --- |
| 卷一 | [常盤返京](stories.html#backtokyoto) → [貴船習武](stories.html#branchtarget) → [吉次傳書](stories.html#goldletter) |
| 卷二 | [鏡宿遇盜](stories.html#innceiling) → [熱田元服](stories.html#ninthname) → [伊勢三郎](stories.html#guardtheguest) → [鬼一法眼的兵書](stories.html#ironchest) |
| 卷三 | [鬼若出生](stories.html#onibaby) → [書寫山之火](stories.html#inkclogs) → [清水寺結主從](stories.html#templeduel) |
| 卷四 | [兄弟相見](stories.html#whitestandard) → [腰越狀](stories.html#lettershore) → [土佐坊的誓書](stories.html#paperpledge) |
| 卷五 | [靜御前留在吉野](stories.html#snowanswer) → [佐藤忠信斷後](stories.html#tradedarmor) |
| 卷六 | [靜御前起舞](stories.html#spindlesnow) |
| 卷七 | [如意渡](stories.html#shorefan) |
| 卷八 | [衣川之戰](stories.html#stillglaive) |

另設能劇支線，保留[《橋弁慶》](stories.html#gojo)、[《船弁慶》](stories.html#tideghost)、[《安宅》](stories.html#border)各自的舞台安排。讀者可從卷三、卷七等相關章節單獨開啟，主線仍記住離開的那一章。
