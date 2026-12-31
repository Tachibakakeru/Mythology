// 各體系的章節紋樣。沿用本頁場景插畫，印記由線條構成，換章不用載入圖片。
const bookMarks={
 japan:['#ffaaa1','M4 8Q24 14 44 8M8 17H40M15 11L12 29M33 11L36 29M24 11V17'],
 yokai:['#ceaaff','M23 29C-2 20 23 15 16 4Q31 7 28 19Q35 17 34 10Q45 25 23 29ZM24 28Q16 24 23 16Q31 23 24 28'],
 greek:['#9bd7ff','M4 11L24 3L44 11ZM7 15H41M11 15V26M19 15V26M29 15V26M37 15V26M5 28H43'],
 mesopotamia:['#76e4de','M3 28H45L42 21H6ZM9 21L12 14H36L39 21M15 14L18 7H30L33 14M21 7V3H27V7M24 12V28'],
 china:['#ff96a8','M3 24H32C46 24 45 12 36 12C31 0 16 1 15 11C5 7 3 19 13 19H26C33 19 33 11 25 12C21 13 22 16 24 16M20 28H42'],
 norse:['#91e3f4','M3 9Q22 25 45 9L37 23H11ZM23 16V3L37 12H23M5 27Q10 31 15 27T25 27T35 27T45 27'],
 egypt:['#71dce8','M3 15Q17 2 32 13L45 17Q27 14 22 20Q10 21 3 15ZM13 11A5 5 0 1 0 23 11M17 20L10 29M24 20Q39 34 39 23Q38 20 35 22'],
 arthurian:['#a3daff','M24 2L28 8L25 22H23L20 8ZM14 22Q24 18 34 22M24 22V30M8 28L13 25M40 28L35 25'],
 beowulf:['#b2bfff','M4 25L9 12L24 3L39 12L44 25M5 26H43M11 25V14H37V25M20 25V18H28V25M15 3L33 14M33 3L15 14'],
 roland:['#b49dff','M4 24Q28 24 35 5L44 13Q32 31 5 27ZM12 24Q13 7 33 10M33 6L43 15'],
 robinhood:['#9ae1ac','M4 17H44M37 11L44 17L37 23M15 17L9 12M15 17L9 22M17 3Q45 17 17 30L17 3'],
 rostam:['#86dedc','M4 22Q32 4 41 13L30 18L40 20L23 24L12 22M35 10L42 5M30 9L32 3M5 26L18 19'],
 tell:['#a4dbff','M5 16Q24 2 43 16L24 25ZM24 30V3M20 7L24 3L28 7'],
 nibelungen:['#98c0fb','M15 26A11 11 0 1 1 25 7M33 6A11 11 0 1 1 23 25M24 11V21M19 16H29'],
 india:['#f7a4d3','M24 28Q10 17 24 3Q38 17 24 28ZM24 28Q6 27 6 10Q17 11 24 28Q32 11 42 10Q42 27 24 28'],
 demons:['#f698ad','M24 3L40 27L8 27ZM7 8H41L24 29ZM20 16L24 10L28 16L24 22Z'],
 angels:['#cde2fc','M20 16Q10 16 3 4Q4 23 20 25M28 16Q38 16 45 4Q44 23 28 25M24 25V13M17 6Q24 1 31 6Q24 11 17 6Z'],
 buddhism:['#f7addb','M37 16A13 13 0 1 1 11 16A13 13 0 1 1 37 16ZM24 2V30M10 16H38M14 6L34 26M14 26L34 6'],
 persia:['#87ddd4','M24 3Q34 14 24 19Q15 18 24 3ZM7 19H41L31 24H17ZM20 24L16 29H32L28 24M15 16L10 9M33 16L38 9'],
 maya:['#79ddc3','M3 28H45V22H38V17H32V10H16V17H10V22H3ZM19 10V3H29V10M21 14V28M27 14V28'],
 aztec:['#f799ad','M24 2L30 10H39L34 17L40 24H29L24 30L19 24H8L14 17L9 10H18ZM30 16A6 6 0 1 1 18 16A6 6 0 1 1 30 16Z'],
 celtic:['#84debf','M24 3Q42 25 14 27Q-5 10 24 15Q53 10 34 27Q6 25 24 3ZM24 3V15'],
 cthulhu:['#78daca','M4 27C24 27 6 4 24 4S24 28 44 28M9 20C6 26 20 33 20 17M28 17C27 30 38 30 40 20M24 18V30'],
 yoshitsune:['#fcb4a1','M4 28Q24 1 44 28M4 22Q24 -4 44 22M12 20V29M36 20V29M24 10V19M5 29H43'],
 yang:['#ff99a2','M9 30V3M10 5Q22 0 36 9L28 13L40 17Q20 13 10 20M23 5V15'],
 gesar:['#bbb5fc','M3 27L16 11L22 19L32 5L45 27ZM16 12V2L24 5L16 8M27 13L32 16L37 13'],
 hangtuah:['#a1e0dc','M8 27Q18 17 15 15T25 9T40 3Q36 12 31 13T23 19L12 28M8 19L17 28'],
 panji:['#ffb0ce','M6 10Q23 16 41 7L32 22L24 28L16 22ZM13 16L21 18M27 18L35 14M18 7L24 2L30 7'],
 manas:['#93d0fe','M6 27V19Q24 -7 42 19V27ZM6 19H42M21 27V21H27V27M16 9H32M20 5H28'],
 mwindo:['#93e4b5','M14 4L9 11L13 20L8 28H40L35 20L39 11L34 4ZM10 11Q24 17 38 11M13 20H35M14 4L34 20M34 4L14 20'],
 dede:['#a7b7fa','M5 24Q4 14 16 15L23 19Q21 28 11 28ZM18 15L42 3L44 6L22 19M9 23L40 6M34 5L32 2'],
 ulster:['#77ded0','M10 8L24 3L38 8Q37 24 24 29Q11 24 10 8ZM16 12H32M24 8V23M19 19L29 15'],
 fianna:['#88e0b6','M5 16Q19 1 36 14L44 8V24L36 18Q19 31 5 16ZM13 15H14M23 9L17 3L30 10'],
 mabinogion:['#d1abff','M6 12Q24 18 42 12Q39 28 24 25Q9 28 6 12ZM12 24L9 29M36 24L39 29M18 11Q11 5 19 2M28 11Q36 7 29 3'],
 cid:['#ffa1b0','M6 28V8H11V13H16V8H21V14H27V8H32V13H37V8H42V28ZM20 28V23Q24 16 28 23V28'],
 kalevala:['#94dbfa','M5 4L44 20Q33 32 8 27ZM11 10L12 24M17 12L18 25M23 14L24 25M29 16L30 24M35 18V22']
};
// 編次依作品卷回。歌謠、劇目各自獨立，毋須當成連續生平。
const itineraries=[
 ['west','西遊記','從石猴出世讀到經卷東歸。數字標示原書回目，未收的段落略過。',[
 ['1–7 回 · 齊天大聖','waterfall thirdwatch staff horsepost peach fivepeaks'],
 ['8–17 回 · 取經緣起','eastwardvow driftplank riverwager ghostledger melonvow tigerborder flowercap swallowedhorse borrowedrobe birthdaypill'],
 ['18–26 回 · 流沙河以西','gaobride windyeyes skullferry blindwedding rootwater'],
 ['27–42 回 · 貶書與重聚','boneletter horsedance skyflask backwardname plantainwell firecart'],
 ['44–55 回 · 西梁女國','cartmonks raintiming cabinetpeach fishbasket twocircles riverpregnancy queenseal roostercall'],
 ['56–61 回 · 二心與一扇','roadgraves twoapes fanloan'],
 ['62–73 回 · 真假佛門','swepttower pricelessbead poemnight goldbells seedbag persimmonalley silkthread purplebell oldrobe springweb goldneedles'],
 ['74–77 回 · 獅駝嶺','bottledheat lionbelly ironcabinet'],
 ['78–90 回 · 國王與國師','goosecages hearttray pineguest bellypeach haircut falsehead rainlock lostrake lionteacher'],
 ['91–100 回 · 天竺與東歸','lampoil moonball returnedbride ricehouse soulwrit blankbundle turtlepromise']]],
 ['genji','義經記','依卷次追隨義經。渡口之後往衣川，舞臺上的安宅關另讀。',[
 ['卷一 · 離京','backtokyoto branchtarget goldletter'],['卷二 · 奧州','innceiling ninthname guardtheguest ironchest'],
 ['卷三 · 弁慶','onibaby inkclogs templeduel'],['卷四 · 兄弟','whitestandard lettershore paperpledge'],
 ['卷五 · 分路','snowanswer tradedarmor'],['卷六 · 靜','spindlesnow'],['卷七 · 如意渡','shorefan'],['卷八 · 衣川','stillglaive']]],
 ['noh','義經與弁慶的能劇','依故事發生的先後看三齣獨立的戲。', [['橋、船與關口','gojo tideghost border']]],
 ['oguz','科爾庫特之書','沿十二篇的編次，聽一代又一代的烏古斯英雄報出自己的名字。',[
 ['第一至三篇','bull rootcook fortyvoices ringrace fleebride borrowedlute'],['第四至六篇','hillsidewatch bridge2 threehides bluntshaft'],
 ['第七至九篇','lostbanner eyetoll swingblade redstallion'],['第十至十二篇','sleepingstrings wellrider enemyfather emptyshare']]],
 ['green','羅賓漢歌謠','依柴爾德編號選讀，歌謠中的相遇與結局各有講法。',[
 ['118–124','horsecoat churchdoor stolenseal claymarket thornback'],['126–135','oakstaff tinkersbill scarletname greenpack drinkwager'],
 ['139–144','deerbet beggarpockets beggingbags spindlecloak pastoralbanquet'],['145–150','katherinesbow missedking grassprayer bareline marianvoice']]],
 ['pyle','派爾筆下的羅賓漢','回到十九世紀小說，從橋上的棍棒讀到最後一箭。',[
 ['相識與救援','bridge redpatch loanblade hornstock greenhart'],['林中人的宴席','friarford wedding debt royalblow lastshot']]],
 ['sea','奧德賽','循詩篇卷序。第九卷起，歸鄉者在宴席上追述自己的海上漂流。',[
 ['第一至四卷 · 尋父','bronzespear nightweft quietcrew goldenhorns hollowvoices sealcoats doorbolt'],
 ['第五至八卷 · 漂流者入席','offeredyears saltveil heavydisc bardscloak'],
 ['第九至十二卷 · 席間的海上往事','lotusshore noman windbag harbourmouth pigcup oargrave shadehug waxears sixvoices suncattle'],
 ['第十三至十八卷 · 重返伊塔卡','stoneship mistisland borrowedmantle eagleomen silentdogs oldargos doorfight'],
 ['第十九至二十四卷 · 認親與止戰','boarscar gatedream millvoice axeholes sparedsinger olivebed orchardcount lastthunder']]],
 ['rhine','尼伯龍根之歌','循三十九歌選讀。從克桑滕到沃爾姆斯，過多瑙河後，再看舊日的誓言和贈禮落在誰手裡。',[
 ['第 1–5 歌 · 鷹夢與初會','falcondream swordday hoardjudge rhinechallenge paintedshield maygreeting'],
 ['第 6–10 歌 · 遠航與兩場婚禮','fourdresses cloak strangeporter armletnews weddingtears wallnail'],
 ['第 11–19 歌 · 重訪萊茵與訣別','exchangednames vassalguest spring lastkiss emptysaddle'],
 ['第 20–25 歌 · 王后東嫁與故人赴約','secondvow armbandsagain twominstrels ferryman'],
 ['第 26–31 歌 · 夜行與迎賓','rearward sleepingguard wallshield guardedgreeting nightfiddle ironroses'],
 ['第 32–39 歌 · 宴廳的最後一夜','bloodydoor hallstairs secondcharge hallfire giftshield retrievebody last']]],
 ['troy','伊里亞德','從阿基里斯退出戰場，到特洛伊人為赫克托耳送葬。依二十四卷次序讀，留意同一件盔甲怎麼換了三位主人。',[
 ['第 1–4 卷 · 爭執、集會與休戰','quarrel thundernod liardream ninesparrows twomissing emptyhelmet brokenoath'],
 ['第 5–8 卷 · 城門內外','divinewounds goldbronze foldedrobe horseplume nightgifts wallwithoutgifts horsebolt plainfires'],
 ['第 9–12 卷 · 求援與破門','tworoads lastplea wolfhide bleedingarm fourhandles bitterleaf reddropsnake hingestone'],
 ['第 13–16 卷 · 逼近海船','divinefootsteps borrowedbelt seaanswer sandbridge bloodrain borrowedbronze'],
 ['第 17–20 卷 · 盔甲與歸來的人','fatalfit weepingsteeds daylightwish unarmedcry shieldworld promisedfeast speakinghorse sparedbranch'],
 ['第 21–24 卷 · 追逐、賽會與送葬','riverfire runningdecoy emptybrother hotwater sharedurn narrowrace cutthecord oldkingshands threevoices']]],
 ['northland','卡勒瓦拉','依五十歌選讀。沿著歌者與鐵匠來回北地的路，聽見播種、送嫁、尋子和奪取桑波的歌。',[
 ['第 1–10 歌 · 天地與第一趟北行','ducknest copperaxe sevenbarley bogsong ainoagain birchdebt spindership ironpromise firtrap'],
 ['第 11–19 歌 · 誓言與求婚','twovows sparedshepherd moosepen hailbridle bee ferrydaughter bellyforge sisteratshore pikehead'],
 ['第 20–25 歌 · 兩家的婚宴','weddingbrew smallestbard weightofleaving coldlatch fordknows weddingauger'],
 ['第 26–36 歌 · 追兵與失散的家人','unaskedguest heathertrail frostsaddle willowbasket stonebread berryroad slednames coldstove'],
 ['第 37–44 歌 · 出海找桑波','goldwife gullbride kittenhilt weepingship harp sampo shipfeathers birchmusic'],
 ['第 45–50 歌 · 火種與新生','nineillnesses honeyguest firefish fishfire falsemoon berryjudge']]],
 ['heorot','貝奧武夫','從海上來的君王，到留給水手辨認的墓丘。依詩中講述的次序選讀，讓廳裡的往事穿插在出征、贈禮與告別之間。',[
 ['序歌至第 XII 節 · 渡海與鹿廳','goldensail fatherfee swim hall'],
 ['第 XIII–XVIII 節 · 戰後的宴席','rockblade missingbench winterpact queenscup'],
 ['第 XIX–XXVII 節 · 深水、老王與離別','deerbank mere runicguard sleepingwarden courteousblade coastfarewell'],
 ['第 XXVIII–XXXIII 節 · 歸鄉與舊仇','heirloomgrudge monsterpouch returninggifts lastpolisher refusedthrone emptygallows'],
 ['第 XXXIV–XLI 節 · 最後一戰','firstcampaign lastfire tenlate ravenswood']]]
].map(([key,name,lead,rows])=>{
 const groups=rows.map(([label,list])=>[label,list.split(' ')]);
 return {key,name,lead,groups,ids:groups.flatMap(g=>g[1])};
});
const variants=[
 ['pass','弁慶為什麼對主人動手？',['shorefan','border'],['《義經記》卷七','能劇《安宅》'],[
 ['關卡','在如意渡，能否上船，全看船家。','安宅關由富樫把守，他要求領隊出示勸進帳。',1,1],
 ['破綻','船家留意到千鳥紋衣，懷疑一行人的身分。','一行人幾乎過關，扮作腳夫的義經卻被認出面貌相似。',2,2],
 ['動作','弁慶把義經摔在沙地，用插在腰間的扇子打他。','弁慶用手杖責打腳夫，在盤查者眼前扮足了主人。',2,2],
 ['過關之後','離開危險，弁慶握著主人的衣袖痛哭。','關外還有敬酒與答舞，脫身的機會要再等一等。',3,3]]],
 ['bridge','兩人第一次交手就定下主從嗎？',['templeduel','gojo'],['《義經記》卷三','能劇《橋弁慶》'],[
 ['相遇','清水寺的交鋒是再戰，弁慶還在找先前遇到的少年。','隨從勸阻弁慶夜過五條橋，危險就在橋上。',1,1],
 ['認出對手','女裝使辨認變難，弁慶以刀鞘試探，聽見聲音才確定。','弁慶原想走過，女裝的牛若丸卻突然持刀襲來。',1,2],
 ['誰在看','清水寺眾人圍觀，一場較量多了見證人。','橋面成了舞臺，武僧的身量與少年的輕捷正好相對。',2,2],
 ['結局','立下主從之約，佩刀仍在義經手上。','橋上定下主從，一起回到九條。',3,3]]]
];
const trails=[
 ['voice','聽聲認人','眼睛看錯了，耳朵怎麼認出故人？',[
 ['horsecoat','號角是吹給誰聽的？','郡長聽見的是一聲號令，囚犯等到的卻是自己人的聲音。'],
 ['templeduel','為何一定要引對方開口？','上一次交手的記憶，讓一聲回話穿透了衣裝的掩護。'],
 ['marianvoice','為何刀劍打不出的答案，幾句話就夠？','招募敵手的一番話，反讓瑪麗安認出了舊識。'],
 ['knockagain','門裡的人為什麼反而沒開門？','使女一聽就認出彼得，興奮得先跑去報信。']]],
 ['mask','冒名救人','誰穿上別人的衣服，誰承擔代價？',[
 ['spindlecloak','換了披風，追兵抓住誰？','老婦的裝束掩護羅賓漢，老婦本人也參與了計策。'],
 ['tradedarmor','誰願意替主公留下？','佐藤忠信要敵人看見義經的甲冑，為真身換取逃生時間。'],
 ['borrowedbronze','借來的盔甲能把敵人嚇退多遠？','帕特羅克洛斯借的是阿基里斯的威名，自己卻越過了約定的界線。'],
 ['weepingsteeds','戰車回來時，誰知道御者換了人？','這次是兩匹馬認出失去的同伴，拒絕繼續奔走。']]],
 ['water','渡過禁水','水面沒有路，誰肯帶你過去？',[
 ['skullferry','流沙河裡有什麼浮得起來？','沙僧身上的舊物成了師父渡河用的法船。'],
 ['lastpole','船上為何要載那麼多長篙？','死亡之水不能用手觸碰，每撐一次就得放棄一枝。'],
 ['blankbundle','無底船載走了什麼？','凌雲渡的難關在於取經人能否捨下肉身。'],
 ['turtlepromise','上次搭船時答應過什麼？','回程重逢老黿，欠下的承諾讓人與經卷一起落水。']]],
 ['home','歸人的證據','多年後回來，什麼證據能讓人相信？',[
 ['borrowedlute','乞來的樂器能說出誰的過去？','貝伊雷克一路試探，讓家人自己認出歸人。'],
 ['boarscar','哪道疤差點讓主人提前露面？','乳母在洗腳時摸到的舊傷，藏著一次獵豬的記憶。'],
 ['olivebed','為什麼移一張床就能驗明丈夫？','床腳連著活樹，只有造床的人知道機關。'],
 ['stonetrough','如果連故人也不在了呢？','歐辛還認得重物，周圍的人卻已活在另一個時代。']]],
 ['below','從冥界帶回什麼','穿過死者的國度，回來需要付出什麼？',[
 ['gates','過每道門要留下什麼？','伊南娜卸去權力的標誌，回程另有代價。'],
 ['shadehug','伸手三次，為何抱不住母親？','對話讓歸人得到消息，卻不能讓亡魂有血肉。'],
 ['lyre','只剩最後幾步，回頭會怎樣？','樂聲替愛人求來放行，承諾卻在出口破裂。'],
 ['bee','拼回身體之後還缺什麼？','母親下河打撈兒子，還得等蜜蜂帶回救命之物。']]]
];
// 經編者逐站核對的延伸對讀。只載入這二十個標題，不必下載系譜資料。
const companionReadings={
 horsecoat:[1119,"山谷裡的號角，誰聽對了？"],
 templeduel:[1110,"兩個人交手過後，還是敵人嗎？"],
 marianvoice:[1138,"隔了這麼久，戀人要憑什麼相認？"],
 knockagain:[1120,"門裡的人認出了他，接著呢？"],
 spindlecloak:[1132,"把那件衣裳穿上，追兵會追誰？"],
 tradedarmor:[1115,"主將不在，誰能穿上他的甲？"],
 borrowedbronze:[1096,"看見熟悉的盔甲，誰會以為老對手回來了？"],
 weepingsteeds:[840,"戰馬流下的眼淚，是在等誰回來？"],
 skullferry:[1147,"過這條河，船上的東西為什麼只能用一次？"],
 lastpole:[1147,"過這條河，船上的東西為什麼只能用一次？"],
 blankbundle:[1153,"誰肯打開那個看來很有分量的包裹？"],
 turtlepromise:[1154,"說好的事忘了，等候的人怎麼辦？"],
 borrowedlute:[1089,"久別重逢，哪件東西能讓兩人相認？"],
 boarscar:[996,"離家多年的人，在水邊被誰認了出來？"],
 olivebed:[1138,"隔了這麼久，戀人要憑什麼相認？"],
 stonetrough:[1013,"回到故鄉，哪一件舊物還記得一家人？"],
 gates:[1009,"同樣是七道門，走到最後一扇還剩什麼？"],
 shadehug:[706,"好不容易又見到亡者，伸手抱得住嗎？"],
 lyre:[1035,"走出險境時，為何不能回頭？"],
 bee:[415,"找回身體之後，還差誰跑最後一趟？"]
};
