# 第二十八批阿蘇神社插畫（2026-12-25）

補上 2026-11-30 新增、尚無插畫的 4 個節點。內建 image_gen 逐張生成，每張各附一張既有原圖，只作畫風參考，並刻意選主體不同的圖，避免照抄人物。縮成 256px、檢查透明外緣並逐張目視後才登記。皆為原創概念，非史料形象。

畫面只取有出處的內容：樓門兩層、左右四腳門、三座神殿、總櫸造與銅板屋頂、火口信仰，見阿蘇神社官方「阿蘇神社について」；點燃後揮動的萱束與年祢神，見官方「田作祭」；開拓與親屬關係，見節點既有出典。人物的長相、服裝與手上的東西都是原創。田作祭的妃神在官方說明中沒有名字，所以阿蘇都比咩命不畫婚禮、火或稻穗。

共通提示：Use case: stylized-concept. One standalone original polished Japanese fantasy-game chibi circular node medallion on a square canvas. Image 1 is a STYLE reference only, for linework, shading, rendering quality and the slim ornate blue-and-gold round frame: do not copy its subject, face, clothes, pose, props or scene. Genuinely transparent background outside the medallion, generous empty transparent padding on every side, exactly zero alpha at all four corners. No white outer border, halo, checkerboard or drop shadow. Everything stays inside the round frame. Strong distinct silhouette at 64px, detailed at 256px. No text, letters, kanji, numbers, seals, crests, labels or watermark. Original interpretive art, not a historical likeness. Subject:

- `aso_shrine`: Aso Shrine as a place, with no people. A large two-storey timber tower gate seen from the front, natural dark-brown zelkova wood, broad curved roofs of green weathered copper, wave and cloud carvings on the brackets, one smaller four-post gate on each side, and the roofs of three shrine halls just behind. Beyond them a wide volcano with a soft white plume of steam rising from its crater under a clear morning sky, and a strip of young green rice field in front. Calm and majestic. The wood is not painted red, no torii as main motif, no eruption, lava or damage, no signboard on the gate, no claim of exact architectural reconstruction.
- `aso_takeiwatatsu`: Takeiwatatsu, the kami who opened up the land of Aso, grandson of Jimmu. A sturdy, kind adult man with a short trimmed beard and dark brown hair in a simple topknot, burnt-orange and deep-green ancient-inspired work robes with the sleeves tied back by a plain cord, both hands resting on the handle of an ordinary wooden spade. Behind him a huge round valley ringed by hills with the first small rice paddies reflecting the sky, and a volcano with gentle steam and a faint warm glow at its crater. Warm determined smile. No armour, sword, bow, crown, crow or dragon companion, no eruption, no named sacred object.
- `aso_hime`: Asotsuhime, goddess of Aso, wife of Takeiwatatsu and daughter of Kunitatsu. A graceful young adult woman with long straight dark-brown hair half tied with a white ribbon and small blue-violet gentian flowers, coral-pink and ivory ancient-inspired robes with a light spring-green scarf, hands gently holding a small bunch of wild grassland flowers. Behind her wide bright-green grassland ridges above a low sea of white morning clouds and a pale blue sky. Gentle, warm and poised. No rice sheaf, fire, wedding scene, crown, fan, mirror, jewel or weapon.
- `aso_kunitatsu`: Kunitatsu, ancestral kami honoured at Aso as Toshine, kami of the year's harvest, father of Asotsuhime. A dignified middle-aged man with greying black hair tied back and a full short grey-streaked beard, dark maroon and brown robes with a small gold rice-ear pattern, holding one sheaf of ripe golden rice. Behind him at dusk, several large glowing rings of orange fire drawn in the dark indigo air by swung bundles of burning grass, with low trees in silhouette and warm light on his face. Solemn and kind. The fire is only rings of light in the background and does not touch him. No other people, weapon, armour, crown, snake, dragon or demon features.

修訂提示（第一版的鏟子是現代鐵鏟，只換工具）：

- `aso_takeiwatatsu` v2: Use case: precise-object-edit. Image 1 is the edit target. Change ONLY the digging tool: replace the modern metal shovel with a simple ancient-style wooden spade carved from one piece of pale oak, so the short crossbar grip, the round handle and the narrow blade are all the same plain wood with visible grain, and the blade widens out of the handle with softly rounded shoulders. No metal, socket, rivets, steel plate or rust. Keep everything else exactly the same: the man, face, beard, hair, both hands and their position, clothes, rope belt, landscape, rice paddies, volcano, sky, the round blue-and-gold frame, colours, framing, and the genuinely transparent background outside the frame with zero alpha at all four corners. No text or watermark.

## 原圖輸出

原圖在 `CODEX_HOME/generated_images/<對話>/`，採用 4 張，另有 1 張退回。

- `aso_shrine`: 01a2ac0d-a709-7502-b008-18a50e28cf29/exec-b29727e3-55a9-4bd0-942a-66eea84d0260.png
- `aso_takeiwatatsu`: 01a2ac11-17d1-76b2-ba3f-db6978018162/exec-24591405-50d1-4236-a83a-ed9d4a0e8a3b.png（v2；第一版 01a2ac0f-1937-7851-83a5-06417e2c827c/exec-2409abca-2d9c-4ffb-b2fe-1e6365605ef3.png 拿的是現代鐵鏟，不採用）
- `aso_hime`: 01a2ac0f-1843-7f10-a227-13f6613c5102/exec-a9d5a135-d66a-481f-a90e-a13f8d723356.png
- `aso_kunitatsu`: 01a2ac0f-18ab-7f53-991c-4bac1bc028cf/exec-fc427564-6f07-4efa-bd55-1c446eff6402.png

畫風參考：神社用 `watatsumi_uwa`，兩位男神用 `nunakawahime`，女神用 `ashinazuchi` 的原圖。

本批在專案外的空資料夾用 `codex exec --ignore-user-config -s read-only` 執行，每次只呼叫一次 image_gen，沒有使用 API key。
