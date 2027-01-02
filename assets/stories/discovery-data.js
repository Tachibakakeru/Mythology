'use strict';
// 有序的事件用「故事代碼.章號」定位，作品之間不推算共同年代。
const chronicles=[
  ['homecoming','奧德修斯歸鄉',[
    ['荷馬《奧德賽》','離開特洛伊|lotusshore.2 食蓮人的海岸|noman.2 巨人問名|windbag.2 風袋被解開|harbourmouth.3 割纜逃生|pigcup.2 喀耳刻的藥|shadehug.3 冥界見母|waxears.2 聽歌的代價|sixvoices.2 海峽的六聲呼救|suncattle.3 雷擊沉船|saltveil.2 公主的球|stoneship.2 送客船石化|axeholes.3 滿弓一箭|olivebed.3 婚床相認|lastthunder.3 止息復仇'],
    ['《書庫》摘要','另一條歸途|shoreorders.3 拖回食蓮人|secondcup.2 巨人的客禮|smokebag.2 炊煙和風袋|lastmooring.3 船隊盡失|fourbeasts.2 杖下的四種野獸|lastchorus.3 塞壬的結局|armedstern.3 船尾的守衛|figbranch.3 等待桅杆|mountainport.3 大山封城|weaverbow.3 取回弓箭|islandverdict.2 求婚者家屬提告'],
    ['《書庫》尋父支線','忒勒戈諾斯的身世|fourbeasts.3 島上結緣|weaverbow.3 返回伊薩卡|stingray.2 兒子渡海|stingray.3 相認太遲']
  ]],
  ['rama','羅摩遠征',[
    ['《羅摩衍那》','森林到楞伽|twoboons.2 王后的兩願|footwear.2 木鞋留守|deercall.2 林中呼救|lastwing.2 鷲王攔截|vinefight.2 猴王再戰|tokenring.1 戒指認主|tailfire.2 火燒楞伽|refugebank.2 敵營來客|oceanroad.3 海橋落成|giantwake.3 巨人之死|herbpeak.3 藥草救軍|lastshaft.2 最後一箭|firewitness.3 火神作證'],
    ['《摩訶婆羅多》森林篇','史詩中的插話|sandalthrone.3 婆羅多還鄉|antlerplot.2 金鹿引路|southnod.3 鷲王指路|garlandvoice.3 花環辨人|crowcredential.3 使者回報|merchantsea.3 全軍渡海|manyarms.3 巨人多臂|eyesalve.2 水破隱形|falsechariot.3 戰車焚毀|windoath.2 風神答話']
  ]],
  ['kami','日本神話',[
    ['《古事記》上卷選段','天地初開至天孫降臨|reedmist.1 天地初分|saltspear.1 矛尖生島|firebirth.1 產火受傷|yomi.2 黃泉相見|washface.3 三神分治|swordmist.2 姊弟誓約|iwato.3 岩戶重開|orochi.3 蛇尾獻劍|inaba.3 白兔預言|wakingharp.3 從根國歸來|gooseskin.2 認出少彥名命|icegrip.3 國讓|heavenfork.3 天孫降臨|sealedbirth.3 火中誕子']
  ]],
  ['ash','北歐神話',[
    ['《散文埃達》創世與終局','從霜雪到重生|saltstone.1 霜與火|saltstone.3 巨人的身體|strandwood.2 木頭得生命|bitdew.2 日夜交替|wolfpace.3 追趕日月|ashtenders.3 世界樹的泉|wolf.3 芬里爾受縛|mistletoe.2 槲寄生一擊|ashnet.3 洛基受縛|endhorn.1 漫長的冬季|endhorn.3 末戰|goldpieces.2 重返大地'],
    ['〈女巫的預言〉','第一對人到大地沉海|woodlots.2 神明贈禮|woodlots.3 泉邊刻命|nightold.1 細枝|nightold.2 復仇|threecocks.1 雞鳴報曉|threecocks.2 吹響號角|threecocks.3 大地沉海']
  ]],
  ['west','西遊取經',[
    ['《西遊記》百回本','依章回排列，選看取經路上的轉折|waterfall.2 穿過水簾|staff.2 龍宮借寶|peach.2 天宮蟠桃|fivepeaks.3 掌上賭約|flowercap.3 戴上緊箍|newsaddle.2 龍馬得鞍|rootwater.3 救活神樹|bruisedhorse.2 白馬求援|turtlehouse.3 通天河之約|twoapes.3 辨明真偽|fanloan.3 熄滅火焰|hollowboat.3 凌雲渡口|stonepages.3 曬經留字|dragonpool.3 受封化龍']
  ]],
  ['woodenhorse','特洛伊戰局',[
    ['《書庫》摘要','停戰破裂到木馬入城|trucearrow.2 神援救走帕里斯|trucearrow.3 一箭破約|drawnlot.3 抽籤決鬥|outercamp.2 夜探敵營|shipablaze.1 船邊起火|shipablaze.2 借甲代戰|gamesransom.1 河神與火神|gamesransom.3 國王贖子|horserope.1 藏兵入城|horserope.3 內應開門'],
    ['《伊里亞德》','詩歌止於赫克托耳的葬禮|emptyhelmet.2 拉回頭盔|nightgifts.3 夜色休兵|wolfhide.3 營中襲馬|borrowedbronze.2 穿甲出戰|oldkingshands.2 敵營請求|oldkingshands.3 葬禮休戰']
  ]],
  ['rivers','上古與商周',[
    ['《史記》選讀','從諸侯推舉到牧野會戰|twofields.2 阪泉之戰|twofields.3 涿鹿之野|tworeeds.2 舜從井中脫身|thirteenyears.2 禹受命治水|thirteenyears.3 益與后稷調糧|swallowedegg.3 契受封於商|southslope.3 啟繼位|weihunt.2 渭水遇太公|whiteboat.1 盟津觀兵|whiteboat.3 牧野交戰'],
    ['《孟子》選讀','繼承與治國的問答|wellmusic.2 象見舜|northsingers.1 禹退到陽城|northsingers.2 益避居箕山|eastelder.1 太公聽聞西伯']
  ]],
 ["argosails","阿爾戈遠征",[
  ["《阿爾戈英雄紀》","從推選領隊到克里特|oarchief.2 推選船長|blackhaven.2 逆風夜戰|brokenblade.1 斷槳|brokenblade.2 許拉斯失蹤|rawhide.3 拳王倒下|swornwings.3 海上起誓|rockhands.3 撞岩之間|goldplay.3 王宮飛箭|furrowstone.2 套上火牛|furrowstone.3 龍牙成軍|gleamingoak.2 守龍垂首|gleamingoak.3 取下羊毛|veiledshore.2 神地伏擊|lyresurge.3 布忒斯入海|bronzegaze.3 銅人墜地"],
  ["《書庫》","從單鞋客到伊奧爾科斯|onesandal.2 國王出題|nightlanding.2 回到舊岸|waterboy.2 留下大力士|elbowking.2 擊中手肘|dovetail.1 先知的飯桌|dovetail.3 赫拉助航|dayproof.2 婚誓換藥|dayproof.3 深夜取寶|gatheredkin.2 父王拾骨|gatheredkin.3 淨罪|oneoverboard.2 女神救人|bronzenail.3 腳踝的銅釘|youngram.1 遲歸的兒子|youngram.3 公羊變小"],
  ["《變形記》","另一種歸家|olivegreen.1 缺席的父親|olivegreen.2 枯木結果|olivegreen.3 白髮返青"]]
 ],
 ["tobias","多俾亞遠行",[
  ["《多俾亞傳》","兩座城的祈禱|twowindows.1 尼尼微的老人|twowindows.2 樓上的獨生女|halfreceipt.2 分開的憑據|guidewage.2 談妥酬勞|traveler.1 河中的魚|beforebread.3 立下婚約|traveler.2 婚夜祈禱|traveler.3 填平空墓|sealedbags.2 取回寄款|emptyroad.1 母親守候|emptyroad.3 一半家產|racingdog.3 父親復明|halfpay.2 嚮導揭名|halfpay.3 寫下經歷"]]
 ],
 ["firstmorning","清晨的空墓",[
  ["馬太","從守衛到報信人|stonesitter.1 地震與移石|stonesitter.2 路上相逢|stonesitter.3 守衛回城"],
  ["馬可","讀到十六章八節|rightbench.1 帶著香料|rightbench.2 白袍青年|rightbench.3 驚恐逃離"],
  ["路加","記起舊話|spicevoices.1 兩名來客|spicevoices.2 想起加利利|spicevoices.3 彼得跑去"],
  ["約翰","從兩趟報信讀起|gardenname.1 跑向門徒|gardenname.2 兩端的天使|gardenname.3 在園中相認"]]
 ],
 ["apostles","使徒的行程",[
  ["《使徒行傳》","從仰望到入戶|upwardeyes.2 雲遮住身影|upwardeyes.3 門徒回城|templeagain.1 夜間出獄|templeagain.2 獄門仍鎖|templeagain.3 議會問話|seasidetanner.1 百夫長聽命|seasidetanner.2 屋頂的異象|seasidetanner.3 跨進家門|sixwitness.1 回城受問|sixwitness.3 質問止息"]]
 ],
 ["shangend","商末與封神",[
  ["《封神演義》","從女媧宮到岐山|wallverse.1 牆上題詩|wallverse.3 招妖幡|lampinn.2 恩州借身|apricotwings.1 燕山得子|inkstonespell.3 琵琶現形|apricotwings.3 飛越五關|straightline.2 飛熊入夢|straightline.3 渭水訪賢|heartveg.3 北門外問菜|towerembers.1 收回三妖|towerembers.3 摘星樓大火|bannerfirst.2 掌幡者受封|bannerfirst.3 山嶽與雷部"],
  ["《史記》殷本紀","商廷裡的去留|deerterrace.1 微子出走|deerterrace.2 比干強諫|deerterrace.3 商王赴火"],
  ["《史記》周本紀","兩次東行|whiteboat.1 盟津撤兵|whiteboat.2 牧野立誓|whiteboat.3 商軍倒戈"]]
 ],
 ["titanages","神王更迭",[["神譜","三代神王|sicklesky.1 遭囚|sicklesky.2 揮鐮|wrappedstone.1 吞子|wrappedstone.2 藏嬰|wrappedstone.3 吐石|hundredhands.2 宴請援軍|hundredhands.3 擲石|loudheads.2 擊倒堤豐|firstcraft.2 吞下墨提斯|firstcraft.3 雅典娜誕生"],["書庫","從地底到三界|firstprison.1 初次囚禁|firstprison.3 再度上鎖|shieldnoise.2 敲盾|shieldnoise.3 藥劑|threegifts.1 解縛|threegifts.2 三件武器|threegifts.3 抽籤|axebirth.3 女神躍出|stolensinew.2 神王失筋|stolensinew.3 火山鎮壓"]]],
 ["fireweave","偷火與代價",[["神譜","分配祭肉|oxbones.1 分牛|oxbones.2 白骨|oxbones.3 茴香莖"],["工作與時日","眾神的禮物|sealedjar.1 捏塑少女|sealedjar.2 送禮|sealedjar.3 掀蓋"],["悲劇","懸崖上的一天|cliffhammer.1 押送|cliffhammer.2 鎖上手腳|cliffhammer.3 回憶人間"]]],
 ["eleusis","穀物與歸期",[["荷馬頌歌","一位母親的行程|torchroad.1 女兒失蹤|torchroad.2 舉炬|torchroad.3 攔日車|nightnurse.1 井邊|nightnurse.2 火中育兒|nightnurse.3 築廟|thirdseason.1 田荒|thirdseason.2 馬車回程|thirdseason.3 穀物復生"],["書庫","種子與證人|onegrain.1 無笑石|onegrain.2 龍車|onegrain.3 證人"],["變形記","西西里的水|redseeds.1 花田|redseeds.2 腰帶|redseeds.3 七顆籽"]]],
 ["osirisroad","尋回歐西里斯",[["木棺傳說","順著海浪找人|coffin.1 宴飲|swallowwing.1 王宮木柱|swallowwing.2 燕子夜巡|swallowwing.3 取出棺木|coffin.3 第二次尋找"],["歷史叢書","各地的墓|waxburials.1 同謀|waxburials.2 塑蠟像|waxburials.3 分別祭葬"]]],
 ["cedardate","烏魯克與雪松林",[["泥版史詩","相遇與出城|mudrival.1 民怨|mudrival.2 泥人|mudrival.3 空網|staraxe.3 斧頭之夢|sevenjugs.2 牧人營地|sevenjugs.3 角力|cedarpledge.2 談論死亡|cedarpledge.3 鑄斧|rooftopsmoke.2 禱告|rooftopsmoke.3 認親|mountainsleep.1 求夢|mountainsleep.2 山崩|windprison.2 風牆|windprison.3 伐木|bullbreath.1 回城|goldfriend.1 神的判決"],["蘇美詩","另一場林中遭遇|cedar.1 遠行|cedar.2 七道威光|cedar.3 歸來"]]],
 ["swordcity","耶路撒冷危局",[["撒母耳記下","數點與止疫|floorprice.1 清點|floorprice.2 止手|floorprice.3 購地"],["歷代志上","劍與祭壇|sheathedangel.1 名冊|sheathedangel.2 拔刀|sheathedangel.3 鞘中"],["列王紀下","聖殿的信|spreadletter.1 求問|spreadletter.2 展信|spreadletter.3 天明"],["歷代志下","城牆上的人|stoppedwells.1 堵泉|stoppedwells.2 喊話|stoppedwells.3 同禱"]]],
 ["exilevisions","但以理與王宮",[["經文章次","異象與拯救|furnacewind.1 金像|furnacewind.2 涼風|furnacewind.3 出爐|writingwall.1 牆上有手|writingwall.3 判決|lionseal.2 封印|lionseal.3 獅坑天明|ramcanal.1 公羊|ramcanal.2 斷角|ramcanal.3 加百列|lionlunch.1 灰上腳印|lionlunch.2 獅群斷糧|lionlunch.3 送飯"]]],
 ["watersign","泉邊的約定",[["威爾斯傳本","歐文與泉邊夫人|blackrain.1 鎖在樹下的碗|blackrain.2 鳥鳴之後|blackrain.3 半匹馬|yellowguide.1 把手放在肩上|yellowguide.2 窗外的喪列|yellowguide.3 兩次三年"],["法語傳本","伊凡與露奈特|pineproof.1 同一條路|pineproof.2 沸騰的冷泉|pineproof.3 拿不到的證物|closedpalm.1 被記住的禮數|closedpalm.2 血跡在說話|closedpalm.3 另一枚信物"]]],
 ["woundedlion","荒野與獅子",[["威爾斯傳本","黑獅破牆|flasklake.1 離席|flasklake.2 藥該抹在哪裡|flasklake.3 最後一座城|blacklion.1 灰岩上的裂縫|blacklion.2 隔牆的嘆息|blacklion.3 第二次關門"],["法語傳本","傷獅歸來|riverbox.1 肉與麵包|riverbox.2 一道舊疤|riverbox.3 橋上的計策|lionlitter.1 被咬住的尾巴|lionlitter.2 誰為侍女作證|lionlitter.3 盾的另一面"]]],
 ["garethveil","加雷斯的面具",[["馬洛里","比武場的身分|manycolours.1 一個人的隊伍|manycolours.2 侍從等到的空檔|manycolours.3 婚宴上的兩姊妹"],["丁尼生","河畔的四關|fourthpass.1 指名要來的人|fourthpass.2 白日將盡|fourthpass.3 誰說了結局"]]],
 ["lastabbey","王國最後的見證人",[["馬洛里","戰後的去向|girdlethrow.1 還得再走一趟|girdlethrow.2 水邊的兩個答案|girdlethrow.3 劍帶纏上手柄|hundredtapers.1 來接兄長的人|hundredtapers.2 留在岸上的問題|hundredtapers.3 沒人報出名字|abbeykiss.1 先抵達的消息|abbeykiss.2 有人在場的告別|abbeykiss.3 沒能得到的吻"],["丁尼生","告別與黎明|abbeymist.1 一盞燈|abbeymist.2 霧中的腳步|abbeymist.3 離開以後|moonbrand.1 禮拜堂的缺口|moonbrand.2 替後人留下什麼|moonbrand.3 閉眼投出|lastheadland.1 背上的重量|lastheadland.2 沒有圓桌的明天|lastheadland.3 新年的光"]]],
 ["hoardpoems","龍金與符文",[["英雄詩選","龍金的第一代主人|netprice.1 瀑布下的午餐|netprice.2 魚在網裡開口|netprice.3 剩下的一根鬚|hartname.1 龍身下的坑|hartname.2 答非所問|hartname.3 最後一位老師|twigcouncil.1 誰殺了龍|twigcouncil.2 火上起泡|twigcouncil.3 睡者身邊|runecup.1 頭盔底下|runecup.2 違逆的勝負|runecup.3 字要落在何處"]]],
 ["sisterpoems","古德倫的記憶",[["第一首","揭開遮布|goosecry.1 比誰失去得多|goosecry.2 換一種安慰|goosecry.3 院子裡的回聲"],["第二首","馬背與織物|grassmane.1 低垂的馬頭|grassmane.2 金線裡的故人|grassmane.3 杯中的字"],["阿特利之歌","兩名俘虜|quietheart.1 金戒裡的狼毛|quietheart.2 盤中第一次顫動|quietheart.3 只剩一個知情人"],["格陵蘭阿特利歌","符文改寫|brokenkeel.1 帶路的人也改了信|brokenkeel.2 夫妻各讀一次|brokenkeel.3 沒有繫住的船"]]],
 ["earthen","泥土與名字",[["黃牛章","黃牛章・天使答不出的名字，誰能一一說出？|namesclay.1 地上的繼任者|namesclay.2 輪到阿丹開口|namesclay.3 園外仍有話語"],["高處章","高處章・兩人為何急著把園中樹葉往身上貼？|leafcover.1 四面埋伏|leafcover.2 一個誓言|leafcover.3 兩個人一起回答"],["塔哈章","塔哈章・園裡沒有飢渴，為何還要一棵長生樹？|forgotgrain.1 被忘記的囑咐|forgotgrain.2 兩幅未來|forgotgrain.3 地上的方向"]]],
 ["rebeldays","拒命者的期限",[["石谷章","石谷章・拒絕叩頭以後，他還能管到誰？|claygates.1 會發聲的泥|claygates.2 為自己討時間|claygates.3 權力的邊界"],["薩德章","薩德章・他以自己的出身拒絕，又憑誰的威能起誓？|fireboast.1 眾人俯伏以後|fireboast.2 把材料排出高下|fireboast.3 誓言留下的例外"]]],
 ["guestjourney","從牛犢到清晨",[["呼德章","呼德章・熱騰騰的烤牛犢上桌，主人卻害怕起來|calfhands.1 手停在桌外|calfhands.2 從一個名字到兩代人|calfhands.3 客人還要趕路|morningdoor.1 保不住的客人|morningdoor.2 想要一處依靠|morningdoor.3 夜間動身"],["另一條讀法","另一條讀法・客人帶來孩子的消息，也帶來一批刻了記號的石頭|guestmark.1 陌生的面孔|guestmark.2 一掌拍向自己的臉|guestmark.3 為誰留下跡象|lotatback.1 事先說出的例外|lotatback.2 走在家人後面|lotatback.3 城裡的人趕來"]]],
 ["silentword","報喜的兩個家庭",[["儀姆蘭的家屬章","儀姆蘭的家屬章・每次走進禮拜處，誰已把食物送到了？|sanctuaryfood.1 母親的許願|sanctuaryfood.2 女孩的回答|sanctuaryfood.3 三天的記號|castpens.1 天使呼喚她|castpens.2 擲筆決定監護|castpens.3 搖籃裡的話"],["麥爾彥章","麥爾彥章・他悄悄求一個孩子，出門卻說不出話|whitespeech.1 不讓旁人聽見的懇求|whitespeech.2 還沒出生就有了名字|whitespeech.3 用手勢領人讚頌|palmsilence.1 屏障後的來客|palmsilence.2 在樹幹旁|palmsilence.3 她只指了指"]]],
 ["royalbirds","蘇萊曼身邊的生靈",[["螞蟻章","螞蟻章・國王聽懂一隻螞蟻，還會相信一隻遲到的鳥嗎？|antwarning.1 隊伍經過山谷|antwarning.2 點名少了一隻鳥|antwarning.3 把信送去|glassfloor.1 試探回信|glassfloor.2 兩種速度|glassfloor.3 兩次辨認"],["賽伯邑章","賽伯邑章・精靈能造水池般的大盤，卻看不出誰已死去|wormstaff.1 風行一月|wormstaff.2 搬不走的鍋|wormstaff.3 木杖失去支撐"],["黃牛章","黃牛章・巴比倫的兩位教師，開口先說哪句警告？|babylonlesson.1 王名之下|babylonlesson.2 先聽警告|babylonlesson.3 交換的代價"]]],
 ["lastrecord","清算的場景",[["戛弗章","戛弗章・一句話剛離口，有誰已在旁邊？|twoscribes.1 左右兩側|twoscribes.2 揭下遮蔽|twoscribes.3 庭前的爭論"],["破裂章","破裂章・星辰散落以後，人的行為還留在哪裡？|scatteredstars.1 四件事接連發生|scatteredstars.2 從天空問到身體|scatteredstars.3 不能代辦的一天"],["隊伍章","隊伍章・號角再響時，站起來的人看見了什麼？|twoblasts.1 天地間的一聲|twoblasts.2 大地亮了起來|twoblasts.3 門前的問話"],["真災章","真災章・拿到記錄時，為何有人急著請大家看？|rightpage.1 一次吹響|rightpage.2 右手接過的人|rightpage.3 左手接過的人"]]],
 ["triedcities","城門內外",[["大衛","大衛・有人願意白送牛和地，大衛為何堅持付錢？|silverfloor.1 九個月又二十天|silverfloor.2 天使在打穀場旁停下|silverfloor.3 五十舍客勒"],["希西家","希西家・大軍還在城外，希西家把信拿到哪裡攤開？|campdawn.1 第一次派人去問|campdawn.2 寫在信上的威脅|campdawn.3 一箭也不進城"]]],
 ["barrenhill","約旦河以後",[["馬可","馬可・曠野四十天，馬可記得誰在身邊？|wildcompany.1 水面上方|wildcompany.2 和野獸在一起|wildcompany.3 走向加利利"],["路加","路加・最後一場試探，為什麼在聖殿頂上？|templelast.1 一塊石頭|templelast.2 一瞬間的萬國|templelast.3 詩篇中的手掌"]]],
  ["towercourt","高塔到塔拉",[["身世","身世・高塔到塔拉|towerpin.1 玻璃塔|towerpin.2 牛繩換手|towerpin.3 襁褓的別針|manyarts.1 處處滿員|manyarts.2 合在一人身上|manyarts.3 石板回到廳中央"],["戰場","戰場・高塔到塔拉|theeye.1 門口的考題|theeye.2 一張張不同的答卷|theeye.3 眼睛朝向哪一邊"]]],
  ["tuireannquest","圖倫三子遠征",[["命價","命價・圖倫三子遠征|fieldstones.1 豬群裡的生人|fieldstones.2 人命的代價|fieldstones.3 第七次下葬|pricechain.1 安靜下來的會場|pricechain.2 先找見證人|pricechain.3 同名的東西不能替代"],["寶物","寶物・圖倫三子遠征|orchardflight.1 對船說地名|orchardflight.2 越過守衛的頭頂|orchardflight.3 換一雙翅膀|poetsfee.1 沒帶詩的詩人|poetsfee.2 請量給我看|poetsfee.3 矛尖泡在水裡|houndransom.1 港口的問題|houndransom.2 這次有詩相贈|houndransom.3 最難的是帶回活人"],["格雷戈里","格雷戈里・圖倫三子遠征|lastshouts.1 提早返航|lastshouts.2 山上最後的力氣|lastshouts.3 借不回來的皮"],["喬伊斯","喬伊斯・圖倫三子遠征|appleplea.1 海底來的叉子|appleplea.2 微弱的喊聲|appleplea.3 看得見海岬了"]]],
  ["seamanners","海上來的邀請",[["登陸九浪","登陸九浪・海上來的邀請|ninewaves.1 三位王后|ninewaves.2 把登陸重來一遍|ninewaves.3 風裡的一首詩"],["布蘭出海","布蘭出海・海上來的邀請|flowersea.1 自己跳走的銀枝|flowersea.2 迎面來車|flowersea.3 回鄉的人留在船上"],["科馬克赴宴","科馬克赴宴・海上來的邀請|truthcup.1 樹枝上的九顆金果|truthcup.2 最後一次追了出去|truthcup.3 杯子裂成三片"]]],
  ["ulsterarms","影之國的技藝",[["少年受訓","少年受訓・影之國的技藝|kingcart.1 預言只聽了一半|kingcart.2 草地上的急轉彎|kingcart.3 第一位同行者|leapbridge.1 太陽送的輪子|leapbridge.2 同門的示範課|leapbridge.3 門上的三聲響"],["渡口同門","渡口同門・影之國的技藝|ford.1 梅芙最後請來的人|ford.2 白天的傷，晚上的藥|ford.3 順水而來的武器"],["海邊相認","海邊相認・影之國的技藝|wristrim.1 船上的遊戲|wristrim.2 水中少學的一招|wristrim.3 來不及的介紹"]]],
  ["redhall","阿爾斯特的離別",[["紅枝館","紅枝館・阿爾斯特的離別|fourgraves.1 回程的一場宴會|fourgraves.2 誰的話可以相信|fourgraves.3 合葬的請求"],["仙境歸來","仙境歸來・阿爾斯特的離別|mistcloak.1 缺了一對鳥|mistcloak.2 另一場約會|mistcloak.3 願意離開的人"],["英雄末路","英雄末路・阿爾斯特的離別|bloodford.1 葉子排成的軍陣|bloodford.2 門內也聽得見|bloodford.3 水裡的一片紅|uprightsigh.1 第一槍偏了|uprightsigh.2 王也有三種|uprightsigh.3 靠在柱石上的人"]]],
  ["taraember","芬恩的本領",[["詩歌與守夜","詩歌與守夜・芬恩的本領|mayverse.1 老師的等待|mayverse.2 眼睛先變了|mayverse.3 五月的歌|bronzetip.1 誰肯留下聽琴|bronzetip.2 皮套的繫帶|bronzetip.3 第一個宣誓的人"],["另讀塔拉","另讀塔拉・芬恩的本領|harpfire.1 燒了九次的王城|harpfire.2 把槍尖靠近額頭|harpfire.3 第一個伸手的人"]]],
  ["bridehorn","葛蘭妮的逃亡",[["喬伊斯","喬伊斯・葛蘭妮的逃亡|windowgame.1 一個個問過去|windowgame.2 金角杯繞過大廳|windowgame.3 兩次輕躍|twoshafts.1 兩個人的藏身處|twoshafts.2 逐門問名|twoshafts.3 找到了芬恩|halfwell.1 不該帶來的武器|halfwell.2 請你想起那幾次|halfwell.3 第三次沒有鬆手"],["格雷戈里","格雷戈里・葛蘭妮的逃亡|bonds.1 婚宴上的訪客|bonds.2 杯子避開了誰|bonds.3 守門人就在席上|sevendoors.1 從後隊溜走的獵犬|sevendoors.2 不肯借來的生路|sevendoors.3 從槍桿上起跳|handwater.1 山中追獵的聲音|handwater.2 他還能救我|handwater.3 幾步路走了三遍"]]],
  ["oisinvoice","歐辛的兩個家",[["身世","身世・歐辛的兩個家|valleyboy.1 門口的替身|valleyboy.2 樹下兩邊的狗|valleyboy.3 山谷裡的母親"],["西行與歸來","西行與歸來・歐辛的兩個家|whitecourser.1 晨霧中的騎手|whitecourser.2 沒見過就選好的人|whitecourser.3 馬蹄前面的路|oakreturn.1 沒有回音的呼喊|oakreturn.2 田裡的大石|oakreturn.3 手裡還握著什麼"],["石槽的記憶","石槽的記憶・歐辛的兩個家|stonetrough.1 獲准回家|stonetrough.2 講到一半的爭辯|stonetrough.3 盛滿水的舊物"]]],
  ["fall1","女王與晨光",[["昆圖斯・遠來的客人","解開敵人的頭盔|amazonveil.1 遠來的客人|amazonveil.2 借來的父親|amazonveil.3 盔下的臉"],["偽阿波羅多洛斯・披甲的來賓","婚宴闖進一隊戰士|weddingsteel.1 披甲的來賓|weddingsteel.2 名字沒有刪去|weddingsteel.3 另一座城的國王"],["昆圖斯・老人面前","黎明不肯出發的那一夜|dawnwings.1 老人面前|dawnwings.2 兩位女神的兒子|dawnwings.3 馬匹一直在等"],["奧維德・別人的喪事","門農的火堆上|ashflock.1 別人的喪事|ashflock.2 煙有了翅膀|ashflock.3 回到灰上"]]],
  ["fall2","箭傷與金瓶",[["昆圖斯・城門前的警告","箭已拔了|cloudarrow.1 城門前的警告|cloudarrow.2 霧背後|cloudarrow.3 沒有留下的凶器"],["偽阿波羅多洛斯・追到斯開亞門","箭從城門飛來|bodyguard.1 追到斯開亞門|bodyguard.2 戰甲先走|bodyguard.3 白島的兩個人"],["昆圖斯・火後的辨認","一只金瓶裡還裝著一只銀匣|silvernest.1 火後的辨認|silvernest.2 金色的星點|silvernest.3 瓶外的海岬"],["荷馬・從海裡傳來的聲音","阿伽門農在冥府說起海上的路標|seamarker.1 從海裡傳來的聲音|seamarker.2 第十八天|seamarker.3 遠方的人也看得見"]]],
  ["fall3","父親留下的甲",[["昆圖斯・請敵人說話","誰最叫敵人害怕？俘虜來替希臘人作裁判|prizesheep.1 請敵人說話|prizesheep.2 力氣與計策|prizesheep.3 醒來以後"],["索福克勒斯・帳前的旁觀者","最有理由恨他的人|burialvote.1 帳前的旁觀者|burialvote.2 把劍藏起來|burialvote.3 還給死者的權利"],["昆圖斯・斯基羅斯的訪客","阿基里斯的盔甲|secondfit.1 斯基羅斯的訪客|secondfit.2 一匹勒住的馬|secondfit.3 船邊告急"],["荷馬・想念活人","亡魂聽見兒子在木馬裡做了什麼|proudshade.1 想念活人|proudshade.2 馬腹裡的手|proudshade.3 草地上的腳步"]]],
  ["fall4","孤島與伊達山",[["昆圖斯・利姆諾斯的洞穴","來接弓手的船才靠岸|cavewelcome.1 利姆諾斯的洞穴|cavewelcome.2 箭還在弦上|cavewelcome.3 連弓一起帶走"],["索福克勒斯・照著說好的話","弓已經到手了|bowchoice.1 照著說好的話|bowchoice.2 答應過的航向|bowchoice.3 最後的來客"],["昆圖斯・只有一個人能救","帕里斯走後|pineashes.1 只有一個人能救|pineashes.2 請去找海倫|pineashes.3 月光下的路"],["偽阿波羅多洛斯・出海以前","還沒去斯巴達|latedrug.1 出海以前|latedrug.2 履行約定的人|latedrug.3 帶藥的人"]]],
  ["fall5","木馬內外",[["昆圖斯・他要一把火","拉奧孔第二次喊出「燒掉它」時|emptytomb.1 他要一把火|emptytomb.2 海上的來客|emptytomb.3 空的墳"],["維吉爾・扎進木頭的槍","木馬肚裡傳出回聲|bronzerattle.1 扎進木頭的槍|bronzerattle.2 祭壇到岸邊|bronzerattle.3 錯讀的神意"],["昆圖斯・酒席上的異象","木馬裡的人為何比城裡的人更相信公主？|pinebrand.1 酒席上的異象|pinebrand.2 手裡有火|pinebrand.3 隔著一層木板"],["荷馬・先聽海倫說","馬腹裡的丈夫們聽見了妻子的聲音|borrowedvoices.1 先聽海倫說|borrowedvoices.2 丈夫接著說|borrowedvoices.3 沒有出口的答話"]]],
  ["fall6","祖孫與城牆",[["昆圖斯・走向祭壇","老王認出了仇人的兒子|lastrequest.1 走向祭壇|lastrequest.2 那一夜如果沒有回來|lastrequest.3 這一次的回答"],["維吉爾・披上舊甲","老王最後擲出的長矛|weakspear.1 披上舊甲|weakspear.2 父母面前|weakspear.3 盾上無力的一擊"],["昆圖斯・記得父親的人","為何把戰爭算在一個還不會說話的孩子身上？|towerchild.1 記得父親的人|towerchild.2 城樓上|towerchild.3 兩重失去"],["歐里庇得斯・傳令官說不出口","祖母替孫子鋪好的最後一張床|littleshield.1 傳令官說不出口|littleshield.2 留下那面盾|littleshield.3 祖母的衣料"]]],
  ["fall7","背父離城",[["昆圖斯・掌舵的人鬆了手","戰火裡的三代人|threewalkers.1 掌舵的人鬆了手|threewalkers.2 背後與手邊|threewalkers.3 讓開一條路"],["維吉爾・父親終於肯走","背著父親走出城|lostfootfall.1 父親終於肯走|lostfootfall.2 約在古柏下|lostfootfall.3 三次伸手"]]],
  ["fall8","海上的審判",[["昆圖斯・第一擊","小埃阿斯抓住岩角後|cliffgrip.1 第一擊|cliffgrip.2 岩石也裂了|cliffgrip.3 指尖的力氣"],["荷馬・先要聽答案嗎","海神已經讓他上岸|rockboast.1 先要聽答案嗎|rockboast.2 原本能逃過去|rockboast.3 站的是哪一半"]]],
  ["jataka0","商隊與沙路",[["英譯・沙漠的假雨","沙漠裡走來一群濕透的人|rainproof.1 搶先的好處|rainproof.2 夜叉的蓮花|rainproof.3 站一夜的崗"],["改寫・沙漠的假雨","先走的商人|mudwagon.1 把選擇讓出去|mudwagon.2 該不該卸貨|mudwagon.3 再走一次"],["英譯・井下的鐵鎚","腳下是一整塊石頭|sandflag.1 星星走錯了嗎|sandflag.2 草下的聲音|sandflag.3 井邊的旗"],["改寫・井下的鐵鎚","第一鎚落下去|secondhammer.1 怎麼又是這裡|secondhammer.2 還有誰肯下去|secondhammer.3 再把手抬高一次"]]],
  ["jataka1","金碗與米價",[["英譯・舊碗換首飾","一只不值半文錢的碗|goldscale.1 故意摔下去|goldscale.2 只留下船費|goldscale.3 船已離岸"],["改寫・舊碗換首飾","小女孩肯再問一個人|tintrinket.1 還能拿什麼換|tintrinket.2 再請一位看看|tintrinket.3 河上的回答"],["英譯・米與城池","五百匹馬等於一份米|ricecity.1 換一位估價人|ricecity.2 再買一個問題|ricecity.3 連城外都算進去"],["改寫・米與城池","估價人逃出宮門時|ricecourt.1 宮裡的新人|ricecourt.2 國王親自問話|ricecourt.3 大臣笑了"]]],
  ["jataka2","林中的三位王子",[["英譯・池畔三王子","救一位弟弟|sundebt.1 偏要跟來的弟弟|sundebt.2 只進不出的腳印|sundebt.3 最難交代的一個人"],["改寫・池畔三王子","為了喝水|twofootprints.1 一起離宮|twofootprints.2 水裡的考官|twofootprints.3 誰也沒有留下"]]],
  ["jataka3","鹿群出走",[["英譯・兩群鹿的歸途","兩群鹿一起離家|midnightdeer.1 莊稼成熟的時候|midnightdeer.2 別挑天剛亮的時候|midnightdeer.3 父親的歌"],["改寫・兩群鹿的歸途","離村莊最近的那條路|fielddetour.1 等到收割再回來|fielddetour.2 繞路的代價|fielddetour.3 回程還得再選"],["英譯・鹿王代死","鹿王救下母鹿|leafborder.1 木枕前的鹿王|leafborder.2 一路問到水裡|leafborder.3 一束葉子代替籬笆"],["改寫・鹿王代死","今天輪到一個剛當媽媽的|fawnturn.1 每天只走一頭|fawnturn.2 誰肯把日子換掉|fawnturn.3 空出來的位置"]]],
  ["jataka4","象舍來客",[["英譯・象舍旁的兩堂課","夜裡沒有人在教象|stablelesson.1 隔牆的一堂課|stablelesson.2 查一查牆外|stablelesson.3 讓牠再聽一次"],["改寫・象舍旁的兩堂課","一頭象聽見別人在談話|softface.1 睡處旁的聲音|softface.2 熟人的疑問|softface.3 換了老師"],["英譯・象與狗的重逢","御象連洗澡都不要了|emptytrunk.1 一勺飯養出的交情|emptytrunk.2 找不到的病因|emptytrunk.3 全國聽見的告示"],["改寫・象與狗的重逢","國王買回一隻狗|dogrefund.1 吃過之後等著玩|dogrefund.2 整間象舍都少了興致|dogrefund.3 只管鬆手"]]],
  ["jataka5","拉車的條件",[["英譯・百車賭約","牠拉得動一百輛車|bullwager.1 連成一列的重車|bullwager.2 我弄破過哪一口鍋|bullwager.3 賭注翻倍"],["改寫・百車賭約","牛的力氣沒有變|flowerox.1 請大家來作證|flowerox.2 說好下一次|flowerox.3 摸摸牠的脖子"],["英譯・奶奶的小黑","工錢掛上了脖子|fordwages.1 拿來抵房錢的小牛|fordwages.2 五百輛車的價碼|fordwages.3 討回另一半"],["改寫・奶奶的小黑","別人叫牠小黑|grannyelephant.1 奶奶家的小黑|grannyelephant.2 河邊的口頭約定|grannyelephant.3 袋子交給誰"]]],
  ["jataka6","草料和婚宴",[["英譯・婚宴前的飼料","把碗裡的米飯換成草|strawyears.1 紅牛兄弟|strawyears.2 先看看婚期|strawyears.3 婚宴以後的草料"],["改寫・婚宴前的飼料","喜宴的菜單|weddingfeed.1 先聽見婚訊的人|weddingfeed.2 哥哥知道的事|weddingfeed.3 哪一頓吃得久"]]],
  ["jataka7","網眼與魚池",[["英譯・鵪鶉舉網","同一張網|thornshelter.1 一頭一個網眼|thornshelter.2 踩到了一顆頭|thornshelter.3 首領先走了"],["改寫・鵪鶉舉網","只要有一邊先起飛|netfirst.1 把網留在樹叢上|netfirst.2 意外的一腳|netfirst.3 等對方先開始"],["英譯・蟹與白鶴","大魚真的看見了新池塘|craneclaw.1 先派一條魚去看|craneclaw.2 把鉗子扣上去|craneclaw.3 先把我放回水邊"],["改寫・蟹與白鶴","飛過樹林的螃蟹|bonepond.1 第一趟真的來回|bonepond.2 載客的終點|bonepond.3 樹下有什麼"]]],
  ["aegeanline0","天上兩位獵伴",[["《書庫》・熊與獵人","熊與獵人|bearward.1 同一身裝束|bearward.2 藏起來的人|bearward.3 留在地上的孩子"],["《變形記》・熊與獵人","熊與獵人|beargaze.1 溪邊的驅逐|beargaze.2 說不出口|beargaze.3 停住的長矛"],["《書庫》・俄里翁","俄里翁|eastshoulder.1 被留在灘上|eastshoulder.2 借一雙眼睛|eastshoulder.3 地底的藏身處"],["《歲時記》・俄里翁","俄里翁|bullhideboy.1 最好的牲口|bullhideboy.2 守住的誓言|bullhideboy.3 蠍子襲來"]]],
  ["aegeanline1","山路與海崖",[["《書庫》・阿克泰翁","阿克泰翁|houndimage.1 名師的學生|houndimage.2 五十條獵犬|houndimage.3 喀戎的手藝"],["《變形記》・阿克泰翁","阿克泰翁|voicelessstag.1 提早收隊|voicelessstag.2 水中的鹿角|voicelessstag.3 缺席的獵人"],["《書庫》・伊諾投海","伊諾投海|boilingsea.1 穿上女孩衣服|boilingsea.2 被追逐的孩子|boilingsea.3 風浪裡的新名字"],["《變形記》・伊諾投海","伊諾投海|foamclaim.1 復仇女神登門|foamclaim.2 絕壁下的海浪|foamclaim.3 泡沫的女兒"]]],
  ["aegeanline2","酒神的兩次顯身",[["《書庫》・酒神與海盜","酒神與海盜|serpentoars.1 雇船的乘客|serpentoars.2 錯過的島|serpentoars.3 失去的甲板"],["《荷馬頌歌》・酒神與海盜","酒神與海盜|vinemast.1 鬆開的結|vinemast.2 甲板上的葡萄園|vinemast.3 獅子留下的人"],["《書庫》・彭透斯","彭透斯|hillwatch.1 回到外祖父的城|hillwatch.2 王位上的表親|hillwatch.3 眼裡的野獸"],["《變形記》・彭透斯","彭透斯|auntscry.1 兩種眼盲|auntscry.2 空地上的人|auntscry.3 來不及的求情"]]],
  ["aegeanline3","裁判與賽跑",[["《書庫》・盲先知","盲先知|earstaff.1 母親的朋友|earstaff.2 遮住的眼睛|earstaff.3 林鳥的語言"],["《變形記》・盲先知","盲先知|snakejudge.1 林間那一杖|snakejudge.2 第八年|snakejudge.3 裁決的代價"],["《書庫》・金蘋果賽跑","金蘋果賽跑|armedfoot.1 熊養大的孩子|armedfoot.2 全副武裝的追兵|armedfoot.3 拾起來的勝負"],["《變形記》・金蘋果賽跑","金蘋果賽跑|thirdapple.1 從觀眾到選手|thirdapple.2 斜出去的一段路|thirdapple.3 沒有還的願"]]],
  ["aegeanline4","箱中童子與織布姊妹",[["《書庫》・阿多尼斯","阿多尼斯|chestyear.1 從樹裡出生|chestyear.2 交給冥后保管|chestyear.3 自己的時間"],["《變形記》・阿多尼斯","阿多尼斯|windpetal.1 別去追會還手的獵物|windpetal.2 折回的天鵝|windpetal.3 不滿一小時"],["《書庫》・燕子與夜鶯","燕子與夜鶯|wovenletters.1 戰後的婚盟|wovenletters.2 還活著的收信人|wovenletters.3 代價落在孩子身上"],["《變形記》・燕子與夜鶯","燕子與夜鶯|purplethread.1 父親的託付|purplethread.2 一匹不會說話的布|purplethread.3 借祭典穿過城門"]]],
  ["aegeanline5","從特洛伊到呂基亞",[["《荷馬頌歌》・神的斟酒人","神的斟酒人|cupbearerwind.1 一陣旋風|cupbearerwind.2 送到家門的馬|cupbearerwind.3 帶回來的消息"],["《變形記》・神的斟酒人","神的斟酒人|eaglecup.1 歌聲換了方向|eaglecup.2 能負雷霆的鳥|eaglecup.3 杯子旁的茱諾"],["《書庫》・柏勒洛豐","柏勒洛豐|wingedletter.1 不能殺的客人|wingedletter.2 火焰上方|wingedletter.3 打開那封信"],["《伊里亞德》・柏勒洛豐","柏勒洛豐|ninetables.1 折起來的木板|ninetables.2 第十個清晨|ninetables.3 田地與荒野"]]],
  ["laborclock0","獅穴、水蛇與山林",[["《歷史叢書》・獅皮","獅皮|lionhide.1 裂開的山|lionhide.2 封死退路|lionhide.3 穿上獵物"],["《歷史叢書》・許德拉","許德拉|hundrednecks.1 一身百頸|hundrednecks.2 第二雙手|hundrednecks.3 留在箭上的毒"],["《歷史叢書》・野豬與半人馬","野豬與半人馬|bronzejar.1 分寸|bronzejar.2 兩只容器|bronzejar.3 酒香傳出山洞"],["《歷史叢書》・金角鹿","金角鹿|hindnets.1 一道新命令|hindnets.2 獵網與睡眠|hindnets.3 第三條路"]]],
  ["laborclock1","湖畔、牛舍與馬槽",[["《歷史叢書》・湖鳥","湖鳥|unceasingdin.1 被圍住的田地|unceasingdin.2 一件銅器|unceasingdin.3 聲音追著鳥走"],["《歷史叢書》・牛舍","牛舍|onecurrent.1 不得有人幫忙|onecurrent.2 空著的肩膀|onecurrent.3 一天的工夫"],["《歷史叢書》・渡海公牛","渡海公牛|bullpassage.1 海那邊的牛|bullpassage.2 米諾斯出手|bullpassage.3 背上的乘客"],["《歷史叢書》・食人馬","食人馬|ironmangers.1 槽前的鐵鍊|ironmangers.2 輪到主人|ironmangers.3 獻給赫拉"]]],
  ["laborclock2","海上的遠征與地下歸途",[["《歷史叢書》・亞馬遜腰帶","亞馬遜腰帶|ransombelt.1 營地在王宮附近|ransombelt.2 一個個上前的對手|ransombelt.3 兩個俘虜"],["《歷史叢書》・西方牛群","西方牛群|threecamps.1 克里特集結|threecamps.2 隔開的軍營|threecamps.3 留下來的牛"],["《歷史叢書》・冥犬","冥犬|chainreturn.1 下去以前|chainreturn.2 像兄弟一樣|chainreturn.3 眾人眼前"],["《歷史叢書》・金蘋果","金蘋果|goldflock.1 金色的兩種讀法|goldflock.2 交差以後|goldflock.3 星空的重量"]]],
  ["laborclock3","兩座城的客人",[["《書庫》・底比斯年貢","底比斯年貢|doublecattle.1 石塊惹出的戰爭|doublecattle.2 使者回頭|doublecattle.3 翻轉的條約"],["《歷史叢書》・底比斯年貢","底比斯年貢|templearms.1 寄居的城|templearms.2 牆上的舊甲|templearms.3 狹路上的軍隊"],["《書庫》・城牆上的客人","城牆上的客人|guestwalls.1 得勝的人空手走了|guestwalls.2 偷牛的另有其人|guestwalls.3 提林斯城上"],["《歷史叢書》・城牆上的客人","城牆上的客人|towerherd.1 拖延的答覆|towerherd.2 請往遠處看|towerherd.3 看不見的代價"]]],
  ["laborclock4","從呂底亞到伊利斯",[["《書庫》・呂底亞服役","呂底亞服役|tripodstorm.1 潔淨過後|tripodstorm.2 搶走座位|tripodstorm.3 無人領的賠款"],["《歷史叢書》・呂底亞服役","呂底亞服役|royalhoe.1 渡海出售|royalhoe.2 一把鋤頭|royalhoe.3 解開身分"],["《書庫》・伊利斯王位","伊利斯王位|truceambush.1 生病的統帥|truceambush.2 消息走漏|truceambush.3 重返伊利斯"],["《歷史叢書》・伊利斯王位","伊利斯王位|arbitrator.1 被逐的一家|arbitrator.2 祭隊的領頭人|arbitrator.3 另一次裁決"]]],
  ["laborclock5","從河岸到奧林帕斯",[["《書庫》・豐饒之角","豐饒之角|hornexchange.1 卡呂冬的求婚人|hornexchange.2 水神變成牛|hornexchange.3 拿角來贖"],["《歷史叢書》・豐饒之角","豐饒之角|riverharvest.1 讓河水換一條路|riverharvest.2 詩人的公牛|riverharvest.3 葡萄和蘋果"],["《書庫》・升天與收養","升天與收養|cloudpyre.1 上山前的交代|cloudpyre.2 找牲畜的路人|cloudpyre.3 雲從下方來"],["《歷史叢書》・升天與收養","升天與收養|emptyashes.1 弓箭交給點火人|emptyashes.2 沒有遺骨的墳|emptyashes.3 赫拉的衣襬"]]]
];
const treasures=[
 ['kusanagi','草薙劍','蛇尾中的劍，後來隨天孫降臨。','M58 18 64 4 70 18 68 89H60ZM39 90Q64 81 89 90L85 96 68 94V118H60V94L43 96ZM59 122h10M64 19V81',[
  ['orochi',3,'八岐大蛇','素戔嗚尊斬到蛇尾，手中的十拳劍崩了一角，這才發現尾裡另有一劍。'],
  ['orochi',3,'素戔嗚尊 → 天照大御神','斬蛇用的十拳劍和獻上的草薙劍各有來歷。'],
  ['heavenfork',3,'天照大御神 → 天孫','勾玉、鏡與劍一同上路。天照特別叮囑如何供奉的是鏡子。']
 ]],
 ['hammer','雷鎚','從矮人的熔爐到末日之後的繼承者。','M18 19H110L117 27V53L110 61H18L11 53V27ZM22 19V61M106 19V61M56 61V112L64 122 72 112V61M56 74L72 84 56 94 72 104M64 26 78 40 64 54 50 40Z',[
  ['shortshaft',2,'矮人的工坊','風箱中斷了一瞬，錘柄因此短了一截。'],
  ['shortshaft',3,'交給索爾','諸神看重它抵禦霜巨人的力量。'],
  ['hammer',1,'索列姆藏錘','《詩體埃達》另記失竊一事。巨人用錘交換婚約。'],
  ['hammer',3,'新娘取回雷鎚','巨人把錘帶來為婚事祝福，索爾終於又能握住它。'],
  ['pyresecret',2,'雷神的兒子們','在巨人說出的預言裡，決戰過後，摩迪和瑪格尼繼承父親的雷鎚。']
 ]],
 ['gram','格拉姆','一柄劍的斷片，跨過兩代人。','M48 10 64 3 80 10 69 20 73 32 51 46 59 29ZM51 54 74 40 71 86H57ZM36 78Q64 94 92 78L85 94H69V112H59V94H43ZM64 112 71 119 64 126 57 119Z',[
  ['treeblade',2,'樹幹 → 西格蒙德','宴席中誰能從樹中抽出長劍，誰就有資格帶走它。'],
  ['shardlegacy',2,'斷於戰陣','劍與長兵器相遇，斷成碎片。'],
  ['shardlegacy',3,'遺物留給妻兒','西格蒙德囑咐妻子收好斷片，替未出生的孩子留下一把劍。'],
  ['woolblade',3,'重鑄 → 西格爾德','用父親的斷劍重鑄，這回他拿流水上的羊毛試刃。'],
  ['dragonpits',2,'龍腹下的一擊','西格爾德藏進坑中，等法夫尼爾經過。']
 ]],
 ['staff','如意金箍棒','定海的鐵柱，能縮進耳中，也曾在一夜間失竊。','M58 6H70V122H58ZM53 9H75V30H53ZM53 98H75V119H53ZM53 14H75M53 24H75M53 104H75M53 114H75M58 48L70 60 58 72',[
  ['staff',2,'東海龍宮','龍宮拿不動的鐵柱在悟空面前隨意縮放。'],
  ['staff',2,'孫悟空','縮成小小一根藏在耳裡，臨陣再取出。'],
  ['lostrake',1,'玉華州留樣','王子們學武，要照著師父的兵器另打一套。'],
  ['lostrake',2,'黃獅精','一夜之間，棒、耙和寶杖都不見了。'],
  ['lostrake',3,'三兄弟取回兵器','失主混進宴會，趁機把原來的兵器拿回手中。']
 ]],
 ['lake','王者之劍','湖中來的劍經過一場真假決鬥，最後由水中的手接回。','M54 17 64 4 74 17 70 76H58ZM27 67Q64 87 101 67L95 81 70 87V106H58V87L33 81ZM64 15V67M14 112Q30 104 47 112T81 112 114 112M18 123Q35 115 52 123T86 123 117 123',[
  ['sheath',1,'亞瑟與梅林','梅林提醒亞瑟，鞘能保住性命。這條線索追蹤湖中之劍，石中拔劍另見王位故事。'],
  ['sheath',1,'阿科隆持真劍','摩根布置了真假武器的決鬥，亞瑟一度只能拿仿製品迎戰。'],
  ['sheath',1,'亞瑟奪回','真劍落地才扭轉戰局。劍鞘後來另被摩根扔進湖裡。'],
  ['sword',2,'貝德維爾受命','瀕死的國王命騎士把劍丟入水中，兩次詢問他見到什麼。'],
  ['sword',3,'水中的手','握住劍柄的手在水面揮動，帶著劍沉下去。']
 ]],
 ['fleece','金羊毛','從救命的坐騎到國王索求的寶物。','M41 42Q8 38 15 18T50 26L64 19 78 26Q105 0 113 20T87 42L99 63 113 77 94 87 84 80 86 112 64 122 42 112 44 80 34 87 15 77 29 63ZM44 31Q40 47 57 54H71Q88 47 84 31M40 65 54 77 64 67 74 77 88 65M54 94 64 104 74 94',[
  ['ramescape',2,'逃離祭壇','一頭披著金毛的公羊載著兄妹從危險中飛走。'],
  ['ramescape',3,'科爾喀斯王','王子把金羊毛送給收留他的國王。橡樹和守龍成了寶藏的屏障。'],
  ['dayproof',3,'美狄亞與伊阿宋','國王違約，公主用藥使守龍睡去，履行自己的承諾。'],
  ['youngram',1,'交還珀利阿斯','離家時約定的任務完成，家中已經有人等不到船了。']
 ]],
 ['lyreshell','龜甲琴','循《書庫》追蹤材料、製琴人與第一位換琴的聽眾。','M22 9Q5 36 31 61C7 92 38 119 64 120C90 119 121 92 97 61Q123 36 106 9L95 14C101 39 84 55 84 74Q64 89 44 74C44 55 27 39 33 14ZM19 26H109M22 32H106M44 32V76M54 32V80M64 32V84M74 32V80M84 32V76M32 86Q64 115 96 86M43 96H85',[
  ['cattleshoes',1,'阿波羅的牛群','赫耳墨斯牽走哥哥的牛，選了兩頭獻祭，製琴的弦就來自這一趟。'],
  ['cattleshoes',2,'洞口的烏龜','龜殼成了共鳴箱，牛腸成了弦。〈致赫耳墨斯〉把先後次序倒過來，弦的材料也不同。'],
  ['cattleshoes',3,'赫耳墨斯 → 阿波羅','哥哥本來要把牛領走，聽過琴聲卻改了主意，願意拿牛換琴。']
 ]],
 ["dragonseed","龍牙","一口利齒，怎麼長出兩地的武士？","M29 15Q52 27 94 11Q116 20 99 47L67 101 39 119Q53 80 35 56Q11 29 29 15ZM27 34Q55 52 105 29M55 58Q77 56 94 44L52 104M33 20Q50 35 92 19",[
  ["dayproof",1,"分給兩地","《書庫》把底比斯和科爾喀斯的兩次播種連起來，分出牙齒的是雅典娜。"],
  ["furrowstone",1,"交給外鄉人","《阿爾戈英雄紀》裡，埃厄忒斯把龍牙列作交付羊毛前的試煉。"],
  ["furrowstone",2,"撒進田溝","伊阿宋扶犁前進，趁公牛翻土把牙齒埋入新開的溝裡。"],
  ["furrowstone",3,"從土中長出的槍尖","第一批武士還未完全出土，巨石就讓他們拔劍相向。"]]
 ],
 ["shiplyre","俄耳甫斯的琴","同一位歌手，船上的人和海裡的人聽見不同的結局。","M48 9Q1 29 28 79L48 108Q64 119 80 108L100 79Q127 29 80 9C107 50 90 70 64 70S21 50 48 9ZM25 31H103M48 32V66M56 32V69M64 32V70M72 32V69M80 32V66M32 83Q64 106 96 83M48 111L38 119H90L80 111",[
  ["lyresurge",1,"島上先起歌聲","船員想拋纜靠岸，塞壬還離得很遠，聲音卻已上船。"],
  ["lyresurge",2,"甲板上的急弦","俄耳甫斯用密集的琴音壓過歌聲，風浪也幫著把船推遠。"],
  ["lyresurge",3,"一個空座位","布忒斯跳進海中，琴聲沒能替他作決定。"],
  ["oneoverboard",2,"另一記載的落腳處","《書庫》指出阿佛洛狄忒讓這位落水者住在莉莉拜翁。"]]
 ],
 ["fishgift","旅途中的魚","河裡抓到的一條魚，救了兩個家庭。","M8 61Q48 8 95 51L120 30 113 62 120 96 95 75Q52 116 8 61ZM38 39Q60 62 38 85M24 57a4 4 0 1 0 8 0a4 4 0 1 0-8 0M44 35L64 16 85 41M57 94L75 111 91 81M58 46q15 16 0 32M74 50q13 12 0 24M9 109q12-10 24 0t24 0",[
  ["traveler",1,"底格里斯河","少年下河洗腳，嚮導叫他抓住大魚，把心、肝和膽分開收好。"],
  ["traveler",2,"婚房裡的煙","魚心與魚肝放在炭火上，惡魔逃走，拉斐爾追到上埃及。"],
  ["racingdog",1,"進城以前","旅途歸來，嚮導要多俾亞拿好仍留在手中的魚膽。"],
  ["racingdog",3,"父親重見光明","敘事中的魚膽讓白翳剝落，老人親自迎接新娘。"]]
 ],
 ["twopapers","兩半字據","分存二十年的信物，終於再度上路。","M14 18Q34 5 58 20L49 36 60 52 47 69 56 87 45 112Q28 102 14 113ZM75 20Q97 7 115 18V111Q90 100 63 114L73 88 64 70 77 53 66 37ZM25 34H39M25 46H43M25 59H36M26 77H39M85 34H104M90 46H104M84 60H103M84 85a9 9 0 1 0 18 0a9 9 0 1 0-18 0",[
  ["halfreceipt",2,"分存","多俾特和加貝耳各留一半，未來不必全靠本人到場。"],
  ["sealedbags",2,"出使","新郎留下赴宴，交由拉斐爾把信物帶給保管人。"],
  ["sealedbags",3,"赴宴","紙上的證明完成任務，到了婚宴，加貝耳從新郎臉上看出故人的相貌。"]]
 ],
 ["spiritbanner","招妖幡與縛妖索","同一道命令，一端是召來，一端是拘回。","M29 119V19L36 7 43 19V119M23 24H109L93 52 108 82Q76 70 43 85M51 37Q70 27 90 37M69 36L54 55 69 73 85 55ZM69 44V66M60 55H78M64 96Q115 78 113 102T74 107Q57 85 53 110L63 121",[
  ["wallverse",3,"白光裡的幡","女媧展幡召妖，只留三妖待命，另有不得傷人的囑咐。"],
  ["lampinn",2,"第一處代價","九尾狐在恩州奪走妲己的魂魄。這件事讓讀者能回頭衡量三妖受命的界線。"],
  ["towerembers",1,"童兒手裡的繩索","同一位女神以縛妖索收回三妖。招妖幡與縛妖索是兩件分別用於召喚和拘束的器物。"]]
 ],
 ["soulroll","封神榜","掛榜、引魂、宣讀，三個環節各有執掌。","M25 17H108Q121 26 108 34H25Q11 26 25 17ZM27 34V96H102V34M23 96H106Q118 104 106 112H23Q10 104 23 96ZM39 44V87H90V44ZM52 53V77M64 53V67M76 53V77M54 83H75M33 18V33M99 18V33",[
  ["bannerfirst",1,"岐山臺下","姜子牙取得玉符和敕命，手持杏黃旗和打神鞭，命柏鑑張榜。"],
  ["bannerfirst",2,"引魂者的名字","第一個受封的柏鑑保留百靈幡，繼續引領其他亡者。"],
  ["bannerfirst",3,"山嶽和雷雨","黃飛虎與聞仲的職掌在同一套敕命中確立。這裡沿用小說的封神安排。"]]
 ],
 ["sickleedge","神話中的鐮刀","沿著兩場近身搏鬥，追蹤刀刃轉向誰。不同文本未說是同一件武器。","M21 15Q115 8 102 80Q77 34 23 34ZM90 65L37 118 28 109 81 56",[["sicklesky",1,"大地鑄造","蓋亞把金屬打成有齒的鐮刀。"],["sicklesky",2,"左手與右手","克洛諾斯左手抓緊天空，右手揮刀。"],["stolensinew",1,"換一場戰鬥","《書庫》另寫宙斯持鐮近身追擊。"],["stolensinew",2,"刀鋒倒轉","堤豐奪走利器，割斷對手的筋。"]]],
 ["stonecloth","襁褓中的石頭","有重量的替身，最後留在神諭之地。","M44 11Q12 24 24 93L62 119 100 94Q115 25 79 11ZM21 41 99 88M104 41 34 99M44 12Q59 38 84 16",[["wrappedstone",2,"裹起來","瑞亞讓包布與重量騙過丈夫。"],["shieldnoise",2,"平行記述","《書庫》一面寫石塊，一面讓敲擊聲遮住真孩子。"],["shieldnoise",3,"先吐出的東西","藥使吞噬的次序倒轉。"],["wrappedstone",3,"皮托","《神譜》把這件替身留給來訪者觀看。"]]],
 ["motherlight","尋女的火炬","同一段路上的兩位持燈者。","M64 6Q8 46 46 65H82Q108 38 77 21Q79 44 60 45Q52 33 64 6ZM39 67H89V78H39ZM52 79 60 121H68L76 79",[["torchroad",1,"花田","呼喊先傳到遠方，來不及看見馬車。"],["torchroad",2,"第十天","母親手裡有火，迎面而來的赫卡忒也帶著光。"],["torchroad",3,"日車旁","兩位女神轉而去問看得最遠的神。"]]],
 ["cedaraxe","夢中的斧與遠行的斧","器物先預告友人，後來變成同行者手裡的工具。","M69 8H82V120H69ZM65 19Q33 27 15 11Q1 42 20 65Q40 39 65 43ZM83 20H104V43H83",[["staraxe",3,"斧在門前","寧孫把斧解作一個人，並未將它交給兒子。"],["cedarpledge",3,"工匠的火","朋友真的出現後，兩人去請工匠打造武器。"],["windprison",3,"雪松林","戰後，人們回到可以砍伐的林木，紮筏返航。"]]],
 ["kingsword","懸城之劍","《歷代志上》將停止行動與真正收刀分開來寫。","M64 5 78 27 72 84H56L50 27ZM33 85H95V94H33ZM60 94H68V116H60ZM64 17V76",[["sheathedangel",1,"瘟疫","一次人口清點把王帶到懲罰的選擇前。"],["sheathedangel",2,"刀仍在空中","使者已奉命住手，大衛看見刀仍指著城。"],["sheathedangel",3,"回到鞘內","祭壇上的火得到回應，命令才落到刀上。"]]],
 ["sacredcup","宴席上的聖器","跟著器物從聖殿的記憶讀到宮牆上的判詞。","M22 15H106Q104 73 70 77V101L95 115H33L58 101V77Q22 71 22 15ZM24 30H104M42 50 64 37 86 50 64 64Z",[["writingwall",1,"王的酒杯","從耶路撒冷帶走的器皿，被拿到伯沙撒的宴會。"],["writingwall",2,"先知的指控","但以理重提聖器，提醒君王他的選擇。"],["writingwall",3,"金鍊與紫袍","王能賞賜別的物品，卻換不回被數完的國祚。"]]],
 ["chainbasin","泉邊的銀碗","兩位旅人觸碰同一件器物，卻把勝敗帶往不同方向。","M16 50H112Q106 91 64 91T16 50ZM30 47Q66 33 99 47M56 91L48 102H80L72 91M100 49Q116 43 108 31Q96 24 101 14M29 32Q36 21 43 32Q36 44 29 32Z",[["blackrain",1,"鎖鏈","牧人說明器具與位置。"],["blackrain",2,"第一場雨","凱農喚來黑騎士，失去坐騎。"],["blackrain",3,"第二場雨","歐文贏得追擊的機會，卻失了馬。"]]],
 ["tworings","隱身戒與信約戒","兩枚戒指在伊凡手裡先後出現。別把露奈特的援助和妻子的託付混在一起。","M34 44A29 29 0 1 0 35 44ZM86 44A29 29 0 1 0 87 44ZM17 33L30 20H44L54 33L36 50ZM72 33L84 21H97L108 34L89 51Z",[["closedpalm",1,"掌心","侍女記得伊凡的禮數，教他把戒石藏好。"],["closedpalm",2,"床邊","追兵知道他還在屋裡，仍然看不見他。"],["closedpalm",3,"歸期","另一枚戒從婚後的護身符變成失信的證據。"]]],
 ["colourband","變色指環","混在人群裡的騎士，靠一只小小的指環換了一身又一身顏色。","M64 39A34 34 0 1 0 65 39ZM64 51A22 22 0 1 0 65 51ZM38 27L49 13H79L90 27L64 50ZM38 27H90M49 13L64 50L79 13",[["manycolours",1,"贈戒","萊歐妮絲幫助加雷斯匿名參戰。"],["manycolours",2,"暫存","侍從等到騎士喝水整盔，收下戒指。"],["manycolours",3,"離場","姓名傳遍會場，兄弟卻在場外互不相認。"]]],
 ["lakebrand","艾克斯卡利伯歸湖","並讀馬洛里筆下的劍帶與丁尼生筆下的月光。兩次投劍分屬不同作品。","M64 9L77 26L70 82H58L51 26ZM64 14V78M35 76Q64 91 93 76V84Q64 99 35 84ZM61 91H67V113H61ZM20 38Q32 31 42 38M86 42Q96 34 108 42",[["girdlethrow",1,"傷者的囑託","國王要貝德維爾把劍交還水中。"],["girdlethrow",2,"寶石","劍柄的價值讓騎士兩度遲疑。"],["girdlethrow",3,"劍帶","馬洛里的騎士先纏好劍帶。"],["moonbrand",2,"另一版本","丁尼生讓騎士想像後世的寶庫。"],["moonbrand",3,"白綢","月下的手臂接住寶劍。"]]],
 ["onewhisker","安德瓦利的戒指","跟著指環從瀑布到獸皮，最後看見一筆賠金如何帶來更多爭奪。","M29 51Q25 8 62 16Q102 13 99 50M23 65Q63 20 105 65Q104 115 64 115T23 65ZM47 61L64 43L81 61L64 77ZM17 34L7 53M110 34L120 53",[["netprice",1,"獸皮","旅人欠下的贖金要按整張皮計算。"],["netprice",2,"最後一件","安德瓦利沒能保住指環。"],["netprice",3,"鬍鬚","戒指蓋上最後的缺口。"],["ottergold",3,"薩迦續讀","父子間的爭奪接著發生。"]]],
 ["wakesword","格拉姆與鎖甲","從屠龍的劍讀到救人的刀刃，再看女武神怎樣教人把劍柄變成書寫的地方。","M19 93L89 17L111 12L107 34L35 104ZM34 86L96 25M18 67L60 109M34 96L18 113L11 106L27 89ZM72 72H107M71 84H108M84 61V98M96 61V98",[["twigcouncil",1,"鑄劍者","兄弟的爭端演變成鑄劍者與持劍人的爭論。"],["twigcouncil",3,"鳥的警告","聽懂鳥語的人決定先除去雷金。"],["runecup",1,"盾牆","少年用格拉姆剖開貼身的鎖甲。"],["runecup",3,"劍柄","女武神講授求勝符文的刻法。"]]],
 ["branchpromise","長生樹與葉片","一個果實的承諾，換來兩人忙著遮身。","M63 111V19M63 57Q14 53 15 18Q59 14 63 57M63 81Q105 82 110 45Q73 41 63 81M43 110H85",[["leafcover",2,"許諾","兩人可以任意取食，唯有一棵樹不得靠近。誘惑者向兩人耳語，聲稱設下禁令，是怕他們成為天使，或從此長生。"],["forgotgrain",2,"不衰王權","園裡免於飢餓與赤裸，也免於乾渴與日曬。誘惑者卻向阿丹提出另一幅前景，問他願不願意知道長生之樹與不衰的王權在哪裡。"],["leafcover",3,"回應","主問他們，先前是否已禁止他們接近那棵樹，也告誡過他們提防明白的敵人。"],["forgotgrain",3,"引導","經文明說阿丹違背命令，走失了方向。緊接著，主揀選他，接納他的悔過，重新給他引導。"]]],
 ["inklots","監護人的筆","一支筆可以參與決定孩子的去處，也能使沉默的父親得到發言的機會。","M22 104L32 72L95 12L114 32L52 93ZM32 72L52 93M16 113H114M82 26L102 45",[["sanctuaryfood",1,"託付","儀姆蘭的妻子許願，把腹中的孩子奉獻給真主。生下女兒後，她替女兒取名麥爾彥，並為她和她的後裔求庇護。"],["castpens",2,"擲筆","眾人為誰該監護麥爾彥爭執，各自投下手中的筆來決定。這一小段回憶，把成年女子帶回尚待人照料的歲月。"],["annunciation",3,"寫字板","父親把孩子的名字寫在板上，眾人看見了先前聽不見的答案。"]]],
 ["returnseal","蘇萊曼的信","沿著戴勝的一次往返，看王命如何成為外交試探。","M12 32H114V99H12ZM12 34L64 74L114 34M12 99L48 62M114 99L80 62M55 79H73V92H55Z",[["antwarning",2,"遲歸","接著他檢視飛鳥，發現看不到戴勝。他揚言要處罰牠，除非牠能拿出明確的理由。"],["antwarning",3,"送信","戴勝說，牠見到女王與百姓向太陽叩拜，又說起他們為什麼偏離了正道。"],["glassfloor",1,"回禮","女王召集大臣，宣讀蘇萊曼送來的信。大臣說國家有力量作戰，仍由她決定。女王想起君王攻入城市的後果，決定先送禮試探。"],["glassfloor",2,"急召寶座","一位強大的精靈說，在君王起身離席以前就能辦到。另一位具有經書知識的人給出的期限更短，只消一眨眼。"]]],
 ["brokenprop","蛀空的手杖","把王宮裡龐大的工程和最後一根小木杖並排，看精靈能力的盡頭。","M44 37Q42 7 71 14Q92 18 78 42L65 66L53 57L66 36Q76 19 55 26L54 39ZM48 67L60 75L40 114L29 108ZM72 88Q88 68 108 89Q93 114 72 88Z",[["wormstaff",1,"熔銅","蘇萊曼得以駕馭風。風早上走過的距離要用一個月的路程衡量，傍晚又能走過一樣遠。熔銅也像泉水一樣為他流出。"],["wormstaff",2,"巨盤","經文一一數出精靈造的物件，有高大的建築、雕像，還有盛食物的大盤，大得好像蓄水池。"],["wormstaff",3,"手杖","蘇萊曼的死期已到，精靈卻沒有察覺。直到一隻地上的蟲蛀蝕他的手杖，他的身體才倒下來。"]]],
 ["bookofhands","兩手間的記錄","幾章用不同角度呈現記錄與結算，按閱讀順序串起，未假定是同一冊實物。","M11 24Q42 16 64 32Q85 16 117 24V103Q91 96 64 111Q42 96 11 103ZM64 32V111M23 42L50 48M23 59L50 65M78 49L106 42M78 66L106 59",[["twoscribes",1,"出口","造人的主知道人心底的低語。經文用頸部的血管作比，寫出這份接近，接著描述左右各有一位接收記錄者。"],["scatteredstars",2,"執筆","接下來的問話轉向眼前的人。使他受造、形體勻稱的主如此寬厚，究竟是什麼使他受到蒙蔽？"],["twoblasts",2,"陳列","大地因主的光而明亮。記錄被放置出來，先知與見證者也被帶到，眾人接受公正的裁決。"],["rightpage",2,"右手","有人用右手接到自己的記錄。他不但願意打開，還迫不及待招呼旁人來讀，說自己早就知道有一天得面對清算。"],["rightpage",3,"左手","用左手接到記錄的人卻盼望從未拿到它，寧可當初的死亡就結束一切。他的財產派不上用場，權勢也已離去。"]]],
 ["shofarcall","末日號角","先看兩章怎樣寫天地的變動，再對照《啟示錄》第七位天使。","M10 77Q69 78 94 13L118 89Q55 78 14 93ZM94 13Q72 45 118 89M36 74L41 87M60 60L72 84M23 28L52 48M18 54H43",[["twoblasts",1,"再響","經文先描寫大地與被捲起的諸天。號角一響，天地間的眾生都倒下，只有真主意欲留下的例外。"],["rightpage",1,"天地","號角吹響一聲，地與山被抬起，一擊粉碎。原來牢固的天空也在這一天裂開，變得脆弱。"],["twoscribes",2,"見證","死亡的昏沉帶來人一直想躲開的真相，號角又宣告警告過的日子已到。每個靈魂來時，都有一位驅趕者與一位見證者。"],["seventhvoice",3,"第七聲","第七位天使吹號，天上的聲音宣告王權歸屬。"]]],
  ["loughfruit","東方的三顆蘋果","先追查果實的下落，結尾轉入喬伊斯的異本。","M64 40C25 9 7 60 39 105Q49 116 64 108Q83 118 95 98C122 45 96 23 64 40M64 40Q60 26 50 18M64 32Q70 9 96 14Q87 32 64 32",[["pricechain",3,"指定產地","蘋果得從世界東方的花園摘，豬皮得能療傷，七頭豬要在吃掉的次日復活。至於那座山，守衛絕不許人在上面呼喊。布萊恩知道不能反悔，轉向魯格借來海神瑪納南的船。"],["orchardflight",2,"逐顆摘走","弟弟們打算直接衝進去。布萊恩寧可讓人記得他們有辦法。他把三人變成猛禽，先在矛尖夠不到的高度盤旋，等守衛擲完長矛才俯衝摘果。等消息傳遍城裡，三兄弟已經帶著蘋果離開，身上一道傷也沒有。"],["poetsfee",3,"作為投石","到了故事裡的波斯，他又拿詩求一支矛。國王斥責他放肆，布萊恩把手裡的蘋果擲向國王。混戰後兄弟找到那支長矛，矛頭浸在一鍋水中，免得它把四周都燒起來。"],["appleplea",3,"異本的救命藥","返航時，弟弟們請布萊恩扶他們看故鄉。船靠岸，父親接過烤肉叉，趕赴塔拉求取能治傷的蘋果。魯格拒絕了圖倫，也拒絕了親來求情的布萊恩。三兄弟死在一起，圖倫與女兒也倒在他們身上。"]]],
  ["tuiswrap","希臘王的療傷豬皮","一次宴會換手的寶物，最後回到了誰的手中？","M40 16Q64 34 88 16L109 31Q83 60 112 96L91 111Q64 92 37 111L16 96Q45 65 19 31ZM63 41V88M42 65H84",[["poetsfee",1,"詩的報酬","船靠近故事裡的希臘，布萊恩提議以詩人身分進宮。弟弟提醒他們連一首詩都沒有。到了席間，布萊恩當場吟了一首，解釋詩意時才點明，想要的是國王那張能治傷的豬皮。"],["poetsfee",2,"拿來量金","國王拒絕割愛，願意用那張皮裝滿三次黃金作酬勞。布萊恩堅持親眼看人量金，還請先替兩個弟弟量。寶庫一開，他趁機搶皮。衝突蔓延到宮中，國王死在他手裡。"],["lastshouts",3,"拒借","兄弟帶傷返鄉，父親圖倫把叉交給魯格，請借豬皮醫治兒子。魯格拒絕。布萊恩親自去求，魯格連滿地黃金也不肯換。布萊恩回到兩個弟弟中間躺下，三人同時斷氣。圖倫哀哭而死，父子合葬。"]]],
  ["goldbranch","瑪納南的金果枝","沿著枝條的音樂聽國王一家離合。","M33 116L68 60L67 18M48 91L39 51M60 73L96 59M67 51L88 30M67 42L39 31M67 18a8 8 0 1 1 1 0M39 31a9 9 0 1 1 1 0M39 51a7 7 0 1 1 1 0M96 59a9 9 0 1 1 1 0M88 30a7 7 0 1 1 1 0",[["truthcup",1,"換得枝條","陌生人肩上扛著一根枝條，枝上有九顆金蘋果。科馬克答應日後送他三份禮物，換得這件寶物。來人先後帶走公主和王子。每次人們因離別痛哭，國王只消搖動枝條，悲傷便平息了。"],["truthcup",2,"追出塔拉","來人第三回要的是王后。這次科馬克追了出去，穿過迷霧，走進一間奇異的屋子。鍋裡煮著豬肉，每講一樁真事才熟四分之一。輪到他時，他把失去家人的經過說完，最後一份肉也熟了。"],["truthcup",3,"金杯相伴","主人唱得他入睡。再睜眼，妻兒全在席間。主人又示範金杯怎樣因三句假話裂開，再因真話復原。來人正是瑪納南。國王翌晨在塔拉醒來，身邊有家人、金杯，還有那根曾讓人忘掉離別的樹枝。"]]],
  ["waterbarb","蓋伯爾加","同門與父子兩場水戰，各看一次魔槍的代價。","M20 104L84 40L70 38L117 10L90 57L88 44L24 108ZM39 88L32 75M58 69L72 78M75 52L67 40",[["leapbridge",3,"師門","庫丘林躍上橋心，略停片刻，又一躍踏穩彼岸。他走到堡門前，敲出雷鳴般的三聲。斯卡哈派女兒迎他入內。往後一年又一天，他學盡她肯教的武藝。送行時，老師也預告了他身後的衰局。"],["ford",3,"渡口","第四天，費迪亞德把對手逼到險境。庫丘林高聲呼喚車夫拉伊格。兩人學過的本領幾乎相同，偏有一件水中施用的武器，只有庫丘林會使。"],["wristrim",2,"水中殺招","庫丘林問來人姓名與家世，少年不肯吐露。兩人較量，進而游到海裡，互相把對方往水下壓。庫丘林放出循水而去的魔槍。少年認出那是斯卡哈沒有傳給他的本領，已經無法逃開。"],["wristrim",3,"事後相認","庫丘林抱起受傷的孩子，才看清他腕上的金環。那是自己留給艾芙、要她交給兒子的信物。孩子請父親把老師常說的英雄逐一指給他看。父親一一叫出名字，眾人和少年相識，也在此刻向他道別。"]]],
  ["haircloak","安格斯的斗篷","兩位重述者都寫到有路可逃，為什麼只有一人披上？","M41 26Q64 4 87 26L114 108Q64 92 14 108ZM39 29Q65 60 89 29M50 47L39 91M79 47L90 91M65 52V82",[["twoshafts",1,"藏身的邀請","迪爾姆德築起圍障，留下七道朝向不同的窄門。芬恩發現行蹤，分兵把守。養父安格斯來到裡頭，張開斗篷，讓兩個人各藏一邊。迪爾姆德只肯讓葛蘭妮跟他走。"],["sevendoors",1,"追兵抵達","芬恩・麥克庫爾循著足跡判斷出逃亡者的藏身處。奧斯卡等人一聽，決定搶先送信。他們想到布蘭，因為牠對迪爾姆德・奧迪那的感情一點也不輸給主人。"],["twoshafts",3,"分路重逢","終於，外面答話的是芬恩本人。芬恩下令，誰放走他就得死。迪爾姆德看準空隙，用雙矛撐起身體，越過圍障落在外面。等他趕到約定的樹林，養父與葛蘭妮已經架起火，正在烤野豬。"]]],
  ["horsebridle","青春之地的白馬","去時兩個人，回時一個人。兩位重述者把最後的分離放在不同的石頭旁。","M23 110L40 79L69 60L55 57L26 68L14 51L44 25L40 9L61 19L74 9L75 25Q108 31 106 110ZM32 37L46 61M45 57Q88 77 94 37M54 34H61",[["whitecourser",3,"渡海","很多年後，歐辛才向帕特里克講起岸上那些人看不見的景色。他和妮芙面向西方，海水在馬蹄前退開，又在身後合成一排排浪。"],["stonetrough",1,"借馬","歐辛在青春之地住了多久，有人說幾百年，也有人說幾千年。他自己只覺得日子過得很快。等到思鄉的念頭再也壓不下去，他向妮芙和國王請求回去一趟。"],["stonetrough",3,"石槽旁","歐辛說，正當自己準備離去，忽然看見一只盛滿水的石槽。過去大夥兒常把手伸進那裡。想起那些手，他一時忘了妮芙的叮嚀，翻身下馬。"],["oakreturn",2,"田野裡","往東尋去，他看見一群人要移走田中的巨石。騎在馬上的人本有力氣助他們，偏在使勁的瞬間，鞍帶崩斷。歐辛栽倒，白馬在眾人眼前像一縷霧般散去。"]]],
  ["anklearrow","阿波羅的箭","跟著一支消失的箭走，留意敘事者如何安排射手。","M13 112L108 17M83 20L112 13L105 43L97 27ZM16 85L35 71L34 91L15 97ZM28 108L32 92L53 90L38 107Z",[["cloudarrow",1,"警告","阿波羅要阿基里斯離開特洛伊人，免得有神出手。他卻想起當初這位神怎樣引開自己、救走赫克托耳，反過來威脅有朝一日要刺傷神明。"],["cloudarrow",2,"射出","阿波羅隱進雲霧，朝他的腳踝射出一箭。阿基里斯跪倒，想起母親曾預告自己會死在這位神手下。他忍痛拔箭，把它擲到地面。"],["cloudarrow",3,"取回","阿波羅又把箭取走，不讓神的兵器遺落。傷者卻沒有立刻倒下。他又殺了幾個衝上前的敵人，最後一聲威嚇仍教對手退縮，直到他再也站不住。"],["bodyguard",1,"兩名射手","門農殺了安提洛科斯，阿基里斯又殺了門農。希臘英雄追著特洛伊人來到斯開亞門，腳踝中了箭。這一版並列兩名射手，亞歷山大，也就是帕里斯，還有阿波羅。"]]],
  ["bonejar","忒提斯的金瓶","同一份禮物，分別用來說明遺骨怎麼收存、亡友如何相伴。","M41 8H87L82 19H46ZM46 19Q46 36 27 47Q15 78 50 103L45 114H83L78 103Q113 78 101 47Q82 36 82 19M33 43Q2 23 10 54L29 67M95 43Q126 23 118 54L99 67M64 44L78 66L64 88L50 66Z",[["silvernest",1,"收骨","阿基里斯的遺體在柴堆中央焚化。等到火勢停息，夥伴們還是能辨認哪一些骨頭屬於他。他們一面哀嘆，一面把那些骨頭收攏。"],["silvernest",2,"入匣","眾人備了一只又深又沉的銀匣，匣面有金帶和星點。海中女神們在遺骨上灑下神食與香油，又添上牛脂和蜂蜜。"],["silvernest",3,"套瓶","忒提斯交出酒神昔日所贈、由火神製作的金瓶。裝著遺骨的銀匣被安放進去。希臘人在海峽邊的岬角堆起高墳，留在船旁的兩匹神馬也在流淚。"],["seamarker",3,"合葬","母親拿出金瓶。阿基里斯的遺骨和帕特羅克洛斯合在一起，安提洛科斯的另放。大家把墳築在伸向海面的陸地盡頭，今天與將來的航海者都能從遠處望見它。"]]],
  ["wonarms","阿基里斯的戰甲","先是遺物，再是獎品，最後穿回了家人的身上。","M19 14L46 10Q64 45 82 10L109 14L92 54L101 96L64 116L27 96L36 54ZM30 46L64 65L98 46M64 65V109M34 79L64 92L94 79",[["bodyguard",2,"送回船隊","兩軍為了遺體交戰。大埃阿斯殺了格勞科斯，把鎧甲交給別人送回船邊，自己扛起阿基里斯，在飛矛間穿過敵陣。奧德修斯替他抵擋撲過來的追兵。"],["prizesheep",1,"設為獎品","大埃阿斯和奧德修斯站出來，旁人卻不願開罪其中一個。涅斯托耳提議，讓被俘的特洛伊人判斷，敵軍究竟最怕誰，誰在搶救阿基里斯時立下大功。"],["prizesheep",2,"評決","埃阿斯要比在矛尖前堅守的本領，奧德修斯則列舉那些需要智計的任務。判決落在奧德修斯一方。埃阿斯默默回到船邊，入夜後拿起了劍。"],["secondfit",1,"許給少年","奧德修斯與狄俄墨得斯渡海去找阿基里斯的兒子。預言指向這個少年。奧德修斯除了許下榮譽，還答應把自己贏來的全副武裝送還給他。"],["secondfit",3,"披甲","他們抵達時戰鬥已逼近船隻，來不及好好迎接新人。少年披上父親的神造鎧甲，沉重的頭盔沒有壓低他的額頭。眾人望去，幾乎以為阿基里斯又站在眼前。"]]],
  ["trojangift","赫克托耳贈劍","追到兩位作者筆下，大埃阿斯怎樣處置舊敵的贈禮。","M64 7L77 34L72 85H56L51 34ZM64 15V83M30 79Q64 94 98 79V90H30ZM58 90V109H70V90M52 110H76V119H52Z",[["prizesheep",2,"失甲","埃阿斯要比在矛尖前堅守的本領，奧德修斯則列舉那些需要智計的任務。判決落在奧德修斯一方。埃阿斯默默回到船邊，入夜後拿起了劍。"],["prizesheep",3,"舊敵的劍","雅典娜擾亂他的心智。他一路殺進羊群，以為希臘人正倒在自己腳下。神智恢復後，他看清滿地死羊，想起所有被遺忘的戰功，最後用赫克托耳送的劍結束生命。"],["burialvote",2,"藏進土裡","清醒後，埃阿斯說要洗去污穢，把敵人赫克托耳送的劍藏進土裡。身邊人以為他已回心轉意。他卻在僻靜處把劍固定在地上，讓劍尖朝向自己。"]]],
  ["lemnosbow","赫拉克勒斯的弓","弓手獨居時賴以為生的武器，後來成了試驗少年是否守信的東西。","M16 109Q22 67 42 42Q68 19 112 14L16 109ZM15 113L113 15M18 71L87 40L56 105M87 40L75 43M87 40L84 52",[["cavewelcome",1,"獵食","多年來，菲羅克忒忒斯獨自忍受蛇咬留下的傷口。他靠弓箭取食，把葉片敷在腳上。曾經一同出征的人再見到他時，幾乎認不出這個披頭散髮的人。"],["cavewelcome",2,"搭箭","他認出了奧德修斯和狄俄墨得斯，立刻搭箭。雅典娜平息了他的怒氣，讓他聽完兩人的話。他們保證回軍中就有醫治的機會，又把從前的苦難歸給命運。"],["bowchoice",1,"託付","涅俄普托勒摩斯假稱希臘人奪走父親的盔甲，自己正要回鄉。同樣受過委屈的菲羅克忒忒斯信以為真，苦求少年順便帶他離開。舊傷發作時，弓手還親手把寶弓託給他。"],["bowchoice",2,"歸還","少年說出了真正目的地，弓手這才發覺受騙。奧德修斯主張帶弓離開，少年卻折回來還弓。他勸不動對方前往特洛伊，仍決定遵守最初那個送他回家的承諾。"],["latedrug",2,"中箭","帕里斯從斯巴達帶回海倫，戰事隨後而來。菲羅克忒忒斯拿赫拉克勒斯的弓射中了他。受傷的人果然照著舊約，回到伊達山上來找她。"]]],
  ["hollowtimber","特洛伊木馬","隔著木板聽四種聲音，從長槍的回響聽到少年的催促。","M21 98L27 42L48 16L78 9L76 22L112 42L101 63L75 52L68 77H96V100ZM46 17L58 40L38 75M78 35H83M12 101H111M42 111A8 8 0 1 1 26 111A8 8 0 1 1 42 111M98 111A8 8 0 1 1 82 111A8 8 0 1 1 98 111",[["bronzerattle",1,"馬腹回響","拉奧孔從高處跑下來，警告同胞，小心希臘人留下的禮物。他把長槍擲進木馬側腹。槍身震顫，空腔深處響起回音。就在這時，牧人押來一個希臘俘虜。"],["bronzerattle",3,"門檻","巨蛇躲到雅典娜像的盾下。眾人認定拉奧孔是因擲槍冒犯聖物而死，於是拆開城牆迎馬。木馬四次卡在門檻，四次傳出兵器聲，他們還是把它推進城裡。"],["pinebrand",2,"火種","旁人拿拉奧孔的下場恫嚇她。她從爐中抽出燃燒的松木，另一手提著雙刃斧，直奔木馬。只要把木板劈開或點著，誰還需要相信預言？"],["borrowedvoices",2,"呼喚","墨涅拉俄斯卻想起另一個夜晚。海倫由得伊福玻斯陪著，在木馬外繞了三圈，喊出希臘將領的名字。叫到誰，她就模仿誰的妻子，連在裡面等候的丈夫也幾乎信了。"],["proudshade",2,"埋伏","奧德修斯說，這孩子在軍議上很有主見，戰場上更搶著上前。躲進木馬以後，其他將領有人擦淚，有人全身發抖。少年手握住武器，反覆催他打開出口。"]]],
  ["childbier","赫克托耳的盾","守城者死後，母親要求留下的盾牌有了新的用途。","M64 6L112 26L104 77Q93 104 64 120Q35 104 24 77L16 26ZM64 22L96 37L91 67Q83 90 64 102Q45 90 37 67L32 37ZM64 45L76 60L64 75L52 60Z",[["littleshield",1,"軍令","安德洛瑪刻已被分給涅俄普托勒摩斯。傳令官吞吞吐吐，終於說出奧德修斯在會中主張不能養大赫克托耳的兒子，希臘人已決定把孩子從城牆上拋下。"],["littleshield",2,"留盾","母親吻別孩子，隨後就得登船。她請求別把赫克托耳的盾帶往敵人的新家，讓它留在特洛伊，好盛放兒子的遺體。傳令官替孩子洗去血跡，帶他來見祖母。"],["littleshield",3,"送葬","赫卡柏摸著那面盾，認出兒子手臂和汗水留下的痕跡。她原以為孫子會替自己送終，如今卻得拿僅剩的衣物替孩子妝點。婦人們抬起盾，把孩子送走。"]]],
  ["rainjar","沙路的水罐","最重的一車行李，是整支商隊回得去的條件。","M44 12H84V28Q116 52 99 99L85 116H43L29 99Q12 52 44 28ZM42 25H86M26 67Q47 54 64 67T102 67M33 94H95M48 12V5H80V12",[["rainproof",1,"裝車","兩支各有五百輛車的商隊擠不進同一條路。先走的青年想獨占好草和好價錢，後走的菩薩倒樂得沿著別人填平的車轍走。"],["rainproof",2,"倒水","荒漠中的夜叉把車弄得滿是泥，讓隨從捧著蓮花，勸第一隊倒掉沉重的水。青年照辦。那一夜，口渴得走不動的人和牛都成了夜叉的食物。"],["mudwagon",2,"勸說","迎面一群人連頭髮都在滴水，說前面有森林和雨。商人倒光了水，走到天黑還找不到一口井。夜裡妖魔吃掉人和牲口，貨車留在原地。"],["mudwagon",3,"保住水罐","另一隊也有人想把水罐扔掉。商人反問，誰聽過這裡有湖，誰看見了雨雲？他叫大家連一點水也得留下。到了失事的地方，他和幾位頭領拔劍守夜，天亮才換上好車離開。"]]],
  ["wellhammer","掘井的鐵鎚","兩個譯寫版本將力氣落在不同的一擊上。","M20 42L52 10L108 66L76 98L62 84L25 121L8 104L45 67ZM45 67L62 84M38 24L94 80M97 21L110 8M107 38H124",[["sandflag",2,"石層","菩薩看見一叢吉祥草，叫人在下面挖井。挖到石層，眾人丟下工具。他親自下井伏在石上，聽見了水在底下流動。"],["sandflag",3,"交鎚","小侍從接過鐵鎚，把岩石敲裂。湧水讓全隊得以洗浴、飲牛。大家拆了備用的車具煮飯，離去前在井旁立旗。佛陀說，那個敲開石頭的少年就是眼前灰心的比丘。"],["secondhammer",2,"下井","商人找到一小叢草，招人來挖。鏟子碰上堅硬的石頭，大家陸續散去。他自己下去聽，叫一名侍童帶鎚子來。"],["secondhammer",3,"第二擊","第一下沒把石頭敲開。男孩想到牛和人都等著喝水，又高高舉起鎚子。這一回他得趕快爬出井口，免得被湧水淹到。商隊留下一面旗，讓後來的人也找得到井。"]]],
  ["serivessel","蒙塵的金碗","金屬從未改變，認得它的人卻一次次換了。","M10 48Q64 25 118 48Q64 71 10 48Q14 87 51 100V109H77V100Q114 87 118 48M22 70Q64 90 106 70M51 100H77M86 9V32M75 20H97",[["goldscale",1,"試金","昔日富家的金碗蒙上汙垢，連主人也忘了它的價值。第一個商販用針試過，故意說它不值半文，扔下就走，盤算回頭白拿。"],["tintrinket",2,"詢價","第二個商人走到門前。女孩覺得他和氣，也許肯換一件小錫器。這一次祖母聽見的是實價，連商人帶來的全部東西都抵不過這只碗。"],["goldscale",2,"成交","第二個商販坦白說出碗的價值，自己付不起。祖孫仍願成交。他交出五百錢和等值的貨物，留下扁擔、袋子與八枚渡河的小錢。"],["tintrinket",3,"過河","商人交出貨物和錢，請她們讓他取回八枚渡河。第一個商人追來喊停，船上的人請船夫繼續划。故事跟著船到了對岸，寫買主靠這筆錢過了一段好日子。"]]],
  ["riceunit","宮廷的量米器","跟著一份米，看估價如何把馬廄與整座城放在同一端。","M21 48H107L96 111H32ZM29 48Q64 0 99 48M46 48L52 111M82 48L76 111M24 65H104M30 95H98M49 38L57 31M74 37L68 31",[["ricecity",1,"馬價","原任估價官是菩薩，秉公定價。國王怕庫藏耗盡，換上路過的鄉民。新官見到遠來的五百匹馬，只叫人拿一份米交給馬商。"],["ricecourt",2,"追問","舊官教馬商送一份禮，請對方替米也估個價。馬商稟告國王，馬價他已明白，只求陛下替他問清楚這份米值多少。"],["ricecity",3,"連城","新官把一份米估成整座波羅奈城，還算上郊外的土地。大臣拍手嘲笑，一面稱讚他真配得上這位君王。國王臉上掛不住，只好重新任用原來的估價官。"],["ricecourt",3,"譏笑","估價人說出整座城的名字。大臣們從前以為城池無價，如今只消一份米。國王把他趕出去，他一邊躲避笑聲，一邊後悔自己原想討好君王，怎麼落到這個地步。"]]],
  ["leaffence","田邊的葉結","從木枕旁的承諾，到不必設圍牆的邊界。","M62 97Q4 89 15 17Q78 20 62 97M62 97Q57 35 116 31Q123 99 62 97ZM62 116V89L30 38M63 90L101 48M42 58V39M82 70L108 68M45 100H82",[["leafborder",1,"木枕","兩群鹿輪流派一頭去王廚赴死。一頭懷孕的母鹿求本群首領寬限，遭到拒絕。另一群的榕鹿王聽完，自己走到行刑的木枕旁。"],["leafborder",2,"赦免","國王趕來，答應赦免鹿王和母鹿。鹿王接著追問其餘的鹿、其他四足獸、鳥和魚。國王逐一答應，讓牠們也免於恐懼。"],["leafborder",3,"繫葉","無人敢傷鹿，農田卻遭殃。國王堅持守約。鹿王下令鹿群不得偷吃，請人只在田邊繫葉為記。從此鹿走到樹葉旁便止步，農人也不必再圍起田地。"]]],
  ["oxsilver","小黑的工錢袋","同一份工錢掛在黑牛和大象頸上，兩版主人問到的答案也不同。","M44 9L55 15L67 5L85 10L74 35C112 67 123 116 65 116S10 75 54 35ZM43 35H84M45 28H86M58 60A17 17 0 1 0 76 89A17 17 0 1 0 58 60M60 73H72V83H60Z",[["fordwages",2,"先付一半","渡口的車陷住，商隊主人答應每輛付兩錢。黑牛把五百輛車一一拖過去，對方卻只把五百錢包好，繫上牠的脖子。"],["fordwages",3,"攔車","黑牛橫在頭車前，商人只好換成一千錢。牠帶錢回家，雙眼充血。老婦人問過牧人，心疼得替牠洗熱水澡、抹油，又備好飲食。她哪裡捨得靠牠如此賣力過活？"],["grannyelephant",2,"許諾","河邊一長串重車過不去。商人聽孩子說這是奶奶的小黑，許下每輛兩枚銀錢的工價。大象來來回回，把車全拉過了河。"],["grannyelephant",3,"交給奶奶","商人只數出一半，小黑碰都不碰，站在路中間。錢補足了，牠才讓人把袋子繫上。回到家，牠親口告訴奶奶錢是哪來的，往後重活都由牠接手。"]]],
  ["quailmesh","掛上荊棘的網","同伴還在身旁，網眼也沒有變小，為什麼抬不起來？","M13 24H115V105H13ZM13 24L94 105M47 24L115 92M81 24L115 58M13 58L60 105M115 24L34 105M81 24L13 92M47 24L13 58M115 58L68 105",[["thornshelter",1,"舉網","捕鳥人模仿叫聲聚集鳥群，撒網捕捉。鵪鶉首領想了個辦法，每隻鳥把頭鑽進一個網眼，一齊起飛，把整張網掛在荊棘上，再從底下鑽走。"],["netfirst",1,"脫困","鵪鶉聽從首領的辦法，把頭伸過網眼，合力把網帶去最近的荊棘叢。牠們回去報喜，捕鳥人光解開那些鉤住的網線就忙到天黑。"],["thornshelter",2,"爭吵","捕鳥人的妻子埋怨丈夫空手回來，他卻在等鳥群吵架。果然，一隻鳥落地時不小心踩到同伴的頭，道歉也沒能平息怒火。"],["netfirst",3,"收網","兩邊都覺得上一次是自己扛起了全部重量。這一邊要那一邊先抬，答應隨後幫忙。誰也沒有開始。捕鳥人收起網，把鳥帶進城賣了個好價錢。"]]],
  ["huntedge","獵人的長矛","誰認出了獵物，誰還有時間停手？","M19 109L86 42L82 28L119 7L99 45L90 46L24 115ZM86 42L99 45M92 35L111 17",[["beargaze",3,"母熊","孩子長到十五歲左右，出獵時遇見母熊。她凝望兒子，他卻因恐懼而準備刺下去。朱比特以疾風將兩人一同捲上星空。茱諾抬頭一看，自己想羞辱的人竟在天上發光。"],["houndimage",2,"變鹿","《書庫》列出兩種緣由。一說宙斯因他追求塞墨勒而震怒。較通行的說法則是他看見阿提米絲沐浴，女神讓他化鹿，又使五十條狗發狂，認不出主人。"],["auntscry",2,"投杖","國王沒有聽進勸告。山林裡的呼聲越來越響，他走上一塊無樹遮蔽的空地。母親第一個看見他，朝他投出酒神杖，招呼兩個姊妹一同獵捕野豬。"],["windpetal",2,"野豬","獵犬循跡驚起野豬。阿多尼斯的矛斜斜刺入豬身，牠甩掉矛，轉身以獠牙重傷青年。空中的女神聽見呻吟，立刻命天鵝折返。"]]],
  ["thyrsoar","海盜船的槳與桅杆","兩種神蹟怎樣改寫一艘船的用途？","M58 8H70V73Q90 88 81 115H47Q38 88 58 73ZM64 76V108M54 33H74",[["serpentoars",1,"雇船","狄俄倪索斯打算從伊卡里亞渡海，雇了一艘第勒尼安海盜的船。航向很清楚，船上的人卻私下替乘客安排了另一個目的地。"],["serpentoars",2,"成蛇","船越過納克索斯，往亞細亞駛去。海盜盤算著把這位客人賣掉。這時桅杆和船槳都成了蛇，常春藤爬滿船身，笛聲從四面八方響起。"],["vinemast",2,"纏藤","帆吃滿了風，船上忽然流出香甜的酒。葡萄藤爬上帆頂，常春藤繞住桅杆。剛才不聽勸的人終於回頭喊舵手，要他想辦法靠岸。"],["vinemast",3,"跳海","青年在船頭化作獅子，又在船中顯出一頭熊。獅子抓住船主，船員跳海變成海豚。神卻親手留住舵手，說出了自己的名字，也告訴他父母是誰。"]]],
  ["seerwood","鳥語與手杖","在一版引路的杖，到了另一版先改變了握杖的人。","M39 119L63 37Q32 34 47 12Q69 0 77 21L48 121ZM50 85L60 89M55 72L65 76",[["earstaff",2,"遮眼","忒瑞西阿斯見到了未著衣的女神。雅典娜伸手遮住他的雙眼，他從此再也看不見。卡麗克洛為兒子向自己的朋友求情，請她收回懲罰。"],["earstaff",3,"引路","雅典娜已無法還他光明，便替他清理耳朵，讓每一種鳥鳴都有了可以理解的意義。她還送他一根山茱萸木杖，讓他能像看得見的人一樣行走。"],["snakejudge",1,"擊蛇","忒瑞西阿斯在綠林裡碰見兩條交纏的蛇，用手杖打了牠們一下。他原本是男人，這一擊之後，卻以女人的身體度過了七個秋天。"],["snakejudge",2,"復原","他再一次遇到交纏的蛇，想到上次那一杖的力量，便照樣試了一回，果然恢復原先的身體。這段經歷使他成了兩位神都肯接受的裁判。"]]],
  ["thirdgold","三顆金蘋果","每一次俯身拾起，贏家都可能換人。","M64 42Q107 16 109 66Q107 121 64 109Q21 121 19 66Q21 16 64 42ZM64 42Q60 7 93 12Q89 34 64 34L52 14",[["armedfoot",2,"讓步","與父母相認後，父親要她嫁人。她在跑道插下一根木樁，讓求婚者從那裡先跑，自己帶著武器追趕。誰被追上，誰就得死。"],["armedfoot",3,"落果","墨拉尼翁帶著阿芙蘿黛蒂給的金蘋果上場，邊跑邊拋，阿塔蘭忒拾果耽誤了時間。兩人成婚後，一次出獵時在宙斯的聖地親近，雙雙變成獅子。"],["thirdapple",2,"加重","維納斯給他三顆金蘋果。姑娘兩次撿果都能趕上。臨近終點，他把最後一顆拋到跑道旁，女神又加重果實，終於讓青年先過終點。"],["thirdapple",3,"忘恩","希波墨涅斯贏得婚姻，卻連一聲謝謝也沒給女神。維納斯讓他在眾神之母的聖地失去節制。兩人化作獅子，從此被套在神車前。她把往事講給阿多尼斯，勸他避開猛獸。"]]],
  ["sisterloom","姊妹的織機","同一件織物，從不能說話的人手中送到不能說話的讀者面前。","M14 20H114V105H14ZM29 20V105M46 20V105M63 20V105M80 20V105M97 20V105M14 42H114M14 61H114M14 80H114",[["wovenletters",2,"織字","忒柔斯又打起妻妹的主意，藏起妻子，謊稱她已死。他與菲羅墨拉成婚後割去她的舌頭。她在衣料裡織出文字，讓姊姊知道自己的遭遇。"],["wovenletters",3,"尋人","普洛克涅找到妹妹，殺死兒子，把他煮給丈夫吃。忒柔斯發現後持斧追趕。姊妹在道利亞求神救援，姊姊化為夜鶯，妹妹化燕，追趕她們的男人成了戴勝。"],["purplethread",2,"送布","菲羅墨拉在白色經線間織入紫色記號，用手勢託一名女子送去王宮。送信人不懂其中的意思。普洛克涅展開織物，震驚得和妹妹一樣說不出話。"],["purplethread",3,"出宮","酒神祭的夜裡，姊姊把妹妹扮成參祭者接走。她們殺死伊堤斯，讓父親吃下自己的孩子。忒柔斯拔劍追逐，姊妹展翅分飛，一入林、一近屋簷。他自己也長出冠羽和長喙。"]]],
  ["deathfold","摺起來的木板","一封密信在誰手上才失去殺傷力？","M10 22L64 31L118 22V99L64 108L10 99ZM64 31V108M23 44L52 49M23 59L52 64M76 49L104 44M76 64L104 59",[["ninetables",1,"封信","柏勒洛豐拒絕王后安忒亞，遭她誣陷。普羅伊托斯不敢親手殺人，於是把致命記號寫在摺板裡，要他帶到呂基亞，給自己的岳父看。"],["ninetables",2,"開讀","呂基亞王先接待來客九天，宰了九頭牛。等到第十天早晨才索取信物。讀完以後，他要客人去殺獅首、羊身、蛇尾的奇美拉。詩中只說英雄信賴神兆而獲勝。"],["wingedletter",2,"迎戰","呂基亞王派他去殺會噴火的奇美拉。柏勒洛豐騎上美杜莎與波塞頓所生的飛馬珀伽索斯，從空中射殺怪獸。地上的猛獸碰不到背上的騎士。"],["wingedletter",3,"交還","國王又派他迎戰索呂摩人、亞馬遜人，還安排勇士伏擊他。無人能得手。國王終於把信給他看，請他留下，讓他迎娶女兒，臨終時還把王國傳給了他。"]]],
  ["laboritem0","許德拉毒箭","箭頭離開水蛇以後，下一位碰到它的人是誰？","M17 110L104 23M82 21L112 14L105 45M44 85L22 85L10 98L31 98L31 118L44 105Z",[["hundrednecks",1,"百頸","狄奧多羅斯筆下，第二場差事的對手有一個身體，卻從身上長出整整一百條脖子。每條頸子上，各有一顆蛇頭盯著赫拉克勒斯。"],["hundrednecks",2,"烙傷","斬斷一頸，切口就冒出兩顆新頭。照這樣打，出手愈快，圍上來的嘴愈多。赫拉克勒斯叫伊俄拉俄斯拿著燒旺的木柴，趁斷處還在流血，立刻把傷口烙住。"],["hundrednecks",3,"浸毒","火封住切口，水蛇終於倒下。赫拉克勒斯把一枝枝箭頭浸進蛇毒。往後哪怕箭只劃開一道小口，受傷的人也會遇到一個難題，這種傷再也好不了。"],["bronzejar",3,"拔箭","酒味引來同族爭奪，半人馬帶著樹幹和巨石攻來。赫拉克勒斯打退來敵，主人卻在替族人收屍時被拔出的箭鏃刺傷，終因傷不治。客人在山腳厚葬福洛斯，山名替主人留下了姓名。"]]],
  ["laboritem1","赫拉的食人馬","從鐵鍊到祭獻，對照兩書給馬群的不同結局。","M24 105L44 66L19 57L49 19L51 34Q104 21 108 105ZM48 48L55 49M23 59L58 69L76 59",[["ironmangers",1,"鐵鍊","狄俄墨得斯養的馬力氣極大，得用鐵鍊拴住，連食槽都要用銅鑄。這群馬不吃田裡長出來的莊稼，主人把落到手裡的異鄉人餵給牠們。"],["ironmangers",2,"易主","赫拉克勒斯要把馬帶走，先得讓牠們聽從控制。他把教會馬群吃人的狄俄墨得斯拋給了馬。牠們吃飽之後，英雄才得以接管韁繩。"],["ironmangers",3,"奉獻","歐律斯透斯收到馬群，將牠們獻給赫拉。狄奧多羅斯甚至替牠們追記後代，說這一支馬種延續到馬其頓的亞歷山大在位時。這是史家保存的馬種傳說。"],["maresgrave",3,"異傳","英雄在少年的墓旁建了一座城，取名阿布德拉。後來他帶著母馬離開，將牠們送到歐律斯透斯面前。國王收到馬群便放走了牠們。《書庫》把牠們最後的去向也記了下來，這些吃人的馬走到奧林帕斯山，死在野獸口中。"]]],
  ["laboritem2","亞馬遜的腰帶","誰有權交付一條腰帶？","M12 42Q64 59 116 42V80Q64 94 12 80ZM45 40H83V87H45ZM64 65H91",[["queensgirdle",1,"請求","希波呂忒統領亞馬遜族，身上繫著一條來自阿瑞斯的腰帶。這條腰帶讓人一眼看出，在這群作戰的女子之中，誰才是女王。歐律斯透斯的女兒想得到它。國王於是派赫拉克勒斯出發，英雄找來一批自願同行的人，眾人同乘一艘船出海。"],["queensgirdle",2,"允諾","船終於抵達忒彌斯居拉港。希波呂忒親自來訪，問清客人此行的目的，當場就答應把腰帶送給他。這時赫拉扮成亞馬遜女子，在人群之間走動。她四處告訴大家，才剛抵達的外國人正要把她們的女王帶走。"],["queensgirdle",3,"奪走","岸上的戰士拿起武器，騎馬直衝向船。赫拉克勒斯看見大隊人馬逼近，以為女王剛才的許諾只是為了騙取信任。他殺死希波呂忒，從她身上取下腰帶。原本只需伸手接過的禮物，最後是在他和其餘戰士交戰後，才隨船離開港口。"],["ransombelt",3,"贖回","安提俄珀被交給忒修斯。墨拉尼珀則交出自己的腰帶，赫拉克勒斯收了贖物，把她放走。出發時令狀上寫的女王和最後付出腰帶的女子，在這裡分明是兩個名字。"]]],
  ["laboritem3","神廟裡的兵甲","一城的兵器和戰利品如何換手？","M64 10L108 28V61Q107 94 64 119Q21 94 20 61V28ZM64 13V115M24 53H104",[["templearms",1,"失械","安菲特律翁被逐出提林斯，舉家遷到苦於年貢的底比斯。赫拉克勒斯在此長大。見討貢人無禮，他打傷使者，把他們趕了出去，給收留他的城市惹來一場危機。"],["templearms",2,"取甲","敵王指名要交出肇事者，克瑞翁已打算照辦。城中百姓早被解除武裝，少年卻召集同伴走進神廟。祖先打仗後獻給神的鎧甲還掛在廟牆上，他們把它們取了下來。"],["templearms",3,"出擊","赫拉克勒斯選在窄處迎擊，敵軍人再多也擠不上來。他殺死敵王，趁對方城門不備反攻，焚毀王宮。克瑞翁把女兒墨伽拉嫁給他，還把城中事務交給這名青年。"],["doublecattle",3,"神賜","赫拉克勒斯領到雅典娜給的武器，率隊殺死敵王，逼米倪阿人反過來繳雙倍的貢。勝利換來與墨伽拉的婚姻，卻沒能把安菲特律翁帶回家。這位撫養他長大的人戰死了。"]]],
  ["laboritem4","豐饒之角","追蹤折下的角、換回的角與詩人筆下的果實。","M15 30Q14 91 91 107Q115 108 111 83Q79 99 67 31ZM15 30Q40 9 67 31Q40 53 15 30Z",[["hornexchange",2,"折斷","河神以公牛的模樣迎戰。扭打之際，赫拉克勒斯折斷了對方的一支角。英雄成了新郎，河神則帶著缺了一角的頭離開。"],["hornexchange",3,"換回","阿刻洛俄斯拿阿瑪耳忒亞的角換回斷角。《書庫》在這裡引述另一位作者，說這件交換品能照人心意供應豐盛的食物和飲料。留下來的寶物和角力時折下的那一支，來歷不同。"],["riverharvest",2,"轉贈","河水繼續灌溉新田。詩人講起這件事，卻讓河變成一頭公牛，由赫拉克勒斯上前搏鬥，折下一角送給埃托利亞人。聽眾熟悉的寶物於是有了形狀。"],["riverharvest",3,"盛果","這支被稱作阿瑪耳忒亞之角的禮物裝滿各種時果。史家讀出另一層意思，斷角叫人想起改道的水流，角裡堆起的葡萄和蘋果，正是土地得到灌溉的收成。"]]],
  ["laboritem5","火堆旁的弓","兩位作者把武器交給不同的人，沿著兩個結局讀下去。","M24 16Q121 64 24 112L63 64ZM12 64H115L98 49M115 64L98 79",[["cloudpyre",2,"授弓","他自己登上柴堆，要人點火。眾人遲疑不前。恰好波伊阿斯路過這裡，他原本出來找牲畜，卻成了唯一肯照辦的人。赫拉克勒斯把自己的弓送給了他。"],["cloudpyre",3,"升天","火焰升起時，有一片雲從英雄身下托起他，雷聲一響，人已升天。在那裡他得到不死之身，與赫拉和解，迎娶她的女兒赫柏，兩人又有了兩個兒子。"],["emptyashes",1,"弓箭","伊俄拉俄斯遵命退到遠處。赫拉克勒斯向走近柴堆的人一一求助，只有菲羅克忒忒斯願意點火，因而得到英雄的弓箭。火才點著，天上也落下閃電，吞沒整堆柴。"],["emptyashes",2,"尋骨","同伴回來收骨，竟連一小塊也尋不著。他們想起神諭，相信英雄已經去到神的行列。即便如此，大家仍按祭祀英雄的方式獻祭，在地上堆起一座大墳。"]]]
];

// 座標是畫布上的敘事位置，沒有經緯度意義。地名區分地理名稱與傳說場景。
const voyages=[
 ['odyssey','奧德修斯歸鄉','群島間的逆風','M0 0H160L105 70 114 130 67 168 0 151ZM420 0H600V125L547 91 505 104 473 69ZM600 218V370H369L403 328 489 316 516 275Z',[
  [74,86,'特洛伊','地名','lotusshore',1],[154,204,'食蓮人海岸','傳說','lotusshore',2],[89,302,'獨眼巨人洞','傳說','noman',1],[257,268,'風神島','傳說','windbag',1],[245,91,'艾艾島','傳說','pigcup',1],[368,143,'塞壬海域','傳說','waxears',2],[390,260,'太陽神牧場','傳說','suncattle',1],[514,194,'費埃克斯國','傳說','saltveil',2],[520,61,'伊薩卡','地名','olivebed',3]
 ]],
 ['argo','尋找金羊毛','船首的神木','M0 0H303L241 51 155 58 138 102 80 93 0 169ZM367 0H600V133L523 119 477 52 392 72ZM0 265L109 260 176 331 340 345 376 370H0ZM600 254L490 300 452 370H600Z',[
  [83,146,'啟航前的王廷','傳說','onesandal',2],[209,119,'多利奧涅斯','傳說','nightlanding',1],[322,186,'密西亞','地名','waterboy',1],[390,83,'撞岩海峽','傳說','dovetail',2],[521,141,'科爾喀斯','地名','dayproof',1],[485,258,'守龍的樹林','傳說','dayproof',3],[267,300,'克里特','地名','bronzenail',1],[107,250,'王廷交付羊毛','傳說','youngram',1]
 ]],
 ['lanka','羅摩遠征','從森林望向海島','M0 0H600V75L476 136 345 125 319 205 245 257 153 245 73 109 0 103ZM380 249L463 211 558 268 522 351 416 342 371 299Z',[
  [91,61,'王宮','傳說','twoboons',1],[209,95,'林中住處','傳說','deercall',1],[142,194,'鷲王墜落處','傳說','lastwing',2],[286,185,'猴王的戰場','傳說','vinefight',1],[452,310,'楞伽囚所','傳說','tokenring',1],[357,88,'海岸軍營','傳說','oceanroad',1],[364,223,'跨海之橋','傳說','oceanroad',3],[526,213,'楞伽戰場','傳說','lastshaft',2]
 ]],
 ['pilgrim','西遊取經','一程山水一程關','M0 0H600V370H0ZM0 293Q142 238 274 340L418 199 600 280V370H0Z',[
  [525,89,'五行山','傳說','flowercap',1],[503,238,'鷹愁澗','傳說','newsaddle',1],[395,292,'五莊觀','傳說','rootwater',2],[418,141,'寶象國','傳說','bruisedhorse',1],[302,76,'黑水河','傳說','riverinvite',3],[269,210,'通天河','傳說','turtlehouse',3],[156,285,'火焰山','傳說','fanloan',3],[86,140,'凌雲渡','傳說','hollowboat',1],[175,64,'靈山','傳說','dragonpool',3]
 ]],
 ['troy','特洛伊城下','從營壘外的夜襲到城內的繩索','M0 0H600V370H0ZM0 106L84 126 95 202 62 261 108 334 0 370ZM280 0H336L307 63 341 119 323 191 367 278 321 370H284L329 276 289 197 308 129 269 73Z',[
  [116,105,'船前的壕溝','營地','outercamp',1],[214,175,'特洛伊軍外圍','營地','outercamp',3],[119,246,'燃燒的船隊','營地','shipablaze',1,2],[302,195,'斯卡曼德河','地名','gamesransom',1],[461,87,'特洛伊城','地名','horserope',1,2],[483,207,'阿基里斯之墓','傳說','horserope',2],[427,305,'城門內側','傳說','horserope',3,2]
 ]],
 ['zhou','武王東征','史記中的兩次出兵','M0 0H600V370H0ZM0 258L107 205 187 216 282 168 373 155 463 90 502 0H533L489 109 389 192 285 205 219 251 111 241 0 302ZM0 145L73 158 165 139 214 171 257 176 231 200 202 191 161 162 78 183 0 169Z',[
  [93,127,'渭水北岸','文王遇太公','weihunt',2],[216,225,'盟津河心','初次出兵','whiteboat',1],[338,116,'牧野誓師','再次出兵','whiteboat',2],[449,207,'商軍陣前','牧野之戰','whiteboat',3],[510,82,'商都郊外','戰後','whiteboat',3,2]
 ]],
 ["argosong","阿爾戈英雄紀","從海岸的斷槳到克里特的銅人","M0 0H440L392 34 317 25 201 65 176 93 130 81 88 154 49 207 0 179ZM600 0V326L568 290 541 195 553 128 500 75ZM156 370L172 301 261 275 342 308 450 314 502 370Z",[
  [62,122,"集結的港口","出航","oarchief",3,2],
  [173,71,"多利奧涅斯","夜戰","blackhaven",2],
  [254,152,"密西亞泉邊","地名","brokenblade",2],
  [333,66,"拳王的海岸","傳說","rawhide",1],
  [432,122,"撞岩海峽","傳說","rockhands",3],
  [525,58,"科爾喀斯","地名","furrowstone",2],
  [481,236,"阿瑞斯聖林","傳說","gleamingoak",1,2],
  [361,267,"女神的聖地","伏擊","veiledshore",2,2],
  [228,238,"塞壬之島","傳說","lyresurge",2],
  [102,293,"克里特","地名","bronzegaze",1]]
 ],
 ["medianroad","多俾亞的旅途","從父親的院子，到新娘家的門前","M0 0H600V69L465 96 414 60 300 89 178 51 81 112 0 116ZM0 200L116 221 183 190 299 212 340 274 420 209 565 240 600 206V370H0Z",[
  [70,88,"尼尼微","兩地祈禱","twowindows",1],
  [156,168,"家門外","同行者","halfreceipt",3,2],
  [268,107,"底格里斯河","地名","traveler",1],
  [391,68,"埃克巴塔納","地名","beforebread",1],
  [518,153,"拉革斯","嚮導代行","sealedbags",2],
  [395,257,"婚宴","嚮導折返","sealedbags",3],
  [245,292,"歸途","新婚夫妻","emptyroad",3,2],
  [92,263,"尼尼微城門","重逢","racingdog",3,2]]
 ],
 ["witnesspath","彼得的足跡","從橄欖山回城，再沿海往北","M194 0H600V370H118L159 310 139 264 184 216 152 140 217 100ZM328 13Q355 74 330 116L306 89 302 44Z",[
  [505,248,"橄欖山","地名","upwardeyes",3,2],
  [417,152,"耶路撒冷","門徒聚會","upwardeyes",3,2],
  [479,61,"公牢","傳信","templeagain",1],
  [343,66,"聖殿","清晨","templeagain",3],
  [212,160,"約帕","地名","seasidetanner",2],
  [111,72,"該撒利亞","入戶","seasidetanner",3],
  [306,284,"耶路撒冷","回城答問","sixwitness",1]]
 ],
 ["shangcourt","封神兩地","朝歌和西岐之間，跟著人物換地點","M0 0H600V128L548 97 504 121 395 82 326 146 272 130 191 161 118 127 61 178 0 146ZM0 235L65 214 142 248 225 215 341 224 443 171 530 212 600 171V370H0Z",[
  [61,86,"女媧宮","小說場景","wallverse",1],
  [182,146,"恩州驛","小說場景","lampinn",2],
  [295,60,"燕山","收養","apricotwings",1],
  [412,136,"朝歌街頭","驗妖","inkstonespell",2],
  [516,72,"終南山","師門","apricotwings",2],
  [507,234,"金雞嶺","父子別離","apricotwings",3,2],
  [357,263,"磻溪","訪賢","straightline",3,2],
  [220,259,"摘星樓","小說結局","towerembers",3],
  [87,299,"岐山","封神臺","bannerfirst",1,2]]
 ],
 ["dawnroads","空墓內外","依卷切換場景，各卷從清晨重新開始","M0 0H278L296 72 247 118 281 171 202 239 77 206 0 254ZM600 0H395L369 69 410 119 370 202 438 227 419 310 600 264ZM119 370L167 291 263 269 357 327 357 370Z",[
  [61,91,"石頭上","馬太","stonesitter",1],
  [169,153,"報信途中","馬太","stonesitter",2,2],
  [178,273,"墓口","馬可","rightbench",1,2],
  [282,215,"墓室右邊","馬可","rightbench",2],
  [278,71,"兩人現身處","路加","spicevoices",1,2],
  [403,112,"使徒聚處","路加","spicevoices",3],
  [507,198,"墓室兩端","約翰","gardenname",2],
  [393,286,"墓外","約翰","gardenname",3]]
 ],
 ["cretancreche","神王的藏身處","從天到地底的傳說空間","M0 0H600V75L469 43 380 97 303 53 209 104 111 74 0 112ZM0 300L180 235 253 260 340 220 465 275 600 243V370H0ZM85 184 165 148 264 181 149 212Z",[[76,81,"天空之下","敘事位置","sicklesky",2],[164,177,"克里特","敘事位置","wrappedstone",2],[263,278,"深淵","敘事位置","threegifts",1],[345,92,"奧林帕斯","敘事位置","hundredhands",1],[489,214,"奇里乞亞","敘事位置","stolensinew",2],[92,294,"西西里","敘事位置","stolensinew",3]]],
 ["sheafroad","得墨忒耳尋女","從花田到冥界，再回到田野","M0 0H600V126L516 91 448 182 308 144 200 212 145 119 0 173ZM0 308L136 257 275 284 381 220 530 258 600 233V370H0Z",[[77,105,"花田","敘事位置","torchroad",1],[227,92,"日車前","敘事位置","torchroad",3],[355,165,"井旁","敘事位置","nightnurse",1],[498,87,"神廟","敘事位置","nightnurse",3],[442,280,"冥府","敘事位置","thirdseason",2],[155,275,"田野","敘事位置","thirdseason",3]]],
 ["pillarcoast","木棺的海路","從尼羅河口到王宮梁下","M0 0H105L218 66 145 122 130 242 240 370H0ZM510 0H600V370H484L432 285 517 216 440 113Z",[[88,285,"尼羅河","敘事位置","coffin",1],[203,183,"海岸","敘事位置","swallowwing",1],[408,90,"比布魯斯","敘事位置","swallowwing",1],[510,184,"王宮","敘事位置","swallowwing",2],[410,286,"木柱","敘事位置","swallowwing",3],[112,100,"埃及","敘事位置","coffin",3]]],
 ["woodraft","雪松林遠行","兩個朋友怎樣走成一路","M0 0H600V124L475 83 306 145 128 60 0 97ZM0 263L179 207 329 218 440 164 600 300V370H0Z",[[73,114,"曠野","敘事位置","mudrival",2],[150,238,"城門","敘事位置","sevenjugs",3],[248,141,"屋頂","敘事位置","rooftopsmoke",2],[340,248,"營地","敘事位置","mountainsleep",1],[476,95,"林邊","敘事位置","windprison",1],[522,205,"木筏","敘事位置","windprison",3],[235,302,"回城","敘事位置","bullbreath",1]]],
 ["royalwalls","城牆之外","亞述圍城的平行場景","M0 0H154V97H325V48H540V142H600V370H407V253H293V328H103V208H0Z",[[93,82,"城外水源","敘事位置","stoppedwells",1],[210,158,"城牆","敘事位置","stoppedwells",2],[332,106,"聖殿","敘事位置","spreadletter",2],[490,207,"亞述營","敘事位置","spreadletter",3],[240,287,"尼尼微","敘事位置","spreadletter",3]]],
 ["lionroad","遠方的午餐","跟隨但以理增篇的視線","M0 0H600V75L397 135 241 87 0 150ZM0 273L96 179 260 256 447 196 600 250V370H0Z",[[80,114,"彼勒神廟","敘事位置","lionlunch",1],[224,225,"獅坑","敘事位置","lionlunch",2],[480,104,"猶大田邊","敘事位置","lionlunch",2],[399,222,"空中","敘事位置","lionlunch",3],[142,302,"坑口","敘事位置","lionlunch",3]]],
 ["owaintrail","歐文再訪泉邊","從宮廷裡的敗績說起，沿著客人、追兵、丈夫、流浪者的足跡走回來。","M0 0H600V53L482 90 380 66 267 130 173 80 0 136ZM0 266L90 210 206 282 399 240 600 296V370H0Z",[[80,115,"宮廷","敘事位置","blackrain",1],[221,71,"泉邊","敘事位置","blackrain",2],[408,87,"兩重城門","敘事位置","blackrain",3],[513,172,"喪列","敘事位置","yellowguide",2],[362,189,"凱爾利昂","敘事位置","yellowguide",3],[165,200,"湖畔","敘事位置","flasklake",2],[95,303,"灰岩","敘事位置","blacklion",1],[321,303,"囚室","敘事位置","blacklion",3]]],
 ["lionsteps","獅子騎士的路","循法語詩人的敘事，找出第一次救人和後來還情的地方。","M0 0H600V103L498 68 329 161 155 106 0 185ZM0 330L132 267 267 300 452 231 600 244V370H0Z",[[67,85,"宮廷","敘事位置","pineproof",1],[261,124,"松蔭","敘事位置","pineproof",2],[412,75,"閘門","敘事位置","closedpalm",1],[526,133,"藏身處","敘事位置","closedpalm",2],[425,218,"隱士窗前","敘事位置","riverbox",1],[281,294,"橋上","敘事位置","riverbox",3],[182,205,"林間","敘事位置","lionlitter",1],[65,292,"火刑場","敘事位置","lionlitter",3]]],
 ["endboat","最後的船與墳","馬洛里將岸邊訣別和修院重逢分給兩位騎士來講。","M0 0H333L226 74 273 131 165 201 182 311 0 370ZM600 15L431 100 475 189 360 240 337 370H600Z",[[74,76,"戰場","敘事位置","girdlethrow",1],[181,135,"水邊","敘事位置","girdlethrow",2],[298,95,"渡船","敘事位置","hundredtapers",1],[245,238,"留下的人","敘事位置","hundredtapers",2],[393,293,"隱修所","敘事位置","hundredtapers",3],[515,151,"女修院","敘事位置","abbeykiss",2]]],
 ["poetfarewell","丁尼生的霧與潮","從王后與國王告別的修院，走到貝德維爾最後望見船影的岩頂。","M0 0H228L272 89 420 103 304 180 360 256 163 307 0 276ZM600 134L442 252 367 370H600Z",[[67,117,"修院","敘事位置","abbeymist",1],[181,70,"霧中的院門","敘事位置","abbeymist",2],[303,139,"殘堂","敘事位置","moonbrand",1],[181,241,"蘆葦間","敘事位置","moonbrand",2],[329,289,"湖心","敘事位置","moonbrand",3],[462,212,"黑船","敘事位置","lastheadland",1],[525,98,"岩頂","敘事位置","lastheadland",3]]],
 ["dragonway","從瀑布到盾牆","由雷金講起舊事，再跟隕西格爾德的行程。","M0 0H600V98L456 44 380 150 273 106 184 153 80 84 0 117ZM0 286L119 249 284 275 446 196 600 258V370H0Z",[[69,72,"瀑布","敘事位置","netprice",1],[198,147,"父親家中","敘事位置","netprice",3],[312,77,"龍道","敘事位置","hartname",1],[464,124,"坑邊","敘事位置","hartname",3],[528,256,"火堆","敘事位置","twigcouncil",2],[327,290,"林中","敘事位置","twigcouncil",3],[172,248,"山脊","敘事位置","runecup",1]]],
 ["lastinvitation","阿特利的邀請","沿兩首不同的歌走一趟。渡水的細節和兩顆心分屬不同敘述。","M0 0H288L177 89 263 214 184 370H0ZM600 0H490L383 112 454 204 335 370H600Z",[[85,86,"信使出發","敘事位置","brokenkeel",1],[147,201,"火光下","敘事位置","brokenkeel",2],[259,289,"渡船","敘事位置","brokenkeel",3],[403,233,"另一首的宮殿","敘事位置","quietheart",1],[492,128,"囚室","敘事位置","quietheart",2],[340,68,"心中的萊茵","敘事位置","quietheart",3]]],
 ["gardentrace","從園中到地上","把兩章分作兩岸，對照誘惑、遮蔽與離園。","M0 0H340L317 89 226 187 220 370H0ZM600 0H476L404 120 361 204 265 370H600Z",[[80,90,"四面埋伏","敘事位置","leafcover",1],[220,60,"一個誓言","敘事位置","leafcover",2],[275,158,"兩個人一起回答","敘事位置","leafcover",3],[393,90,"被忘記的囑咐","敘事位置","forgotgrain",1],[516,196,"兩幅未來","敘事位置","forgotgrain",2],[349,294,"地上的方向","敘事位置","forgotgrain",3]]],
 ["nightlot","夜行者的隊尾","由接待來客的家門出發，沿〈呼德章〉讀到城鎮被翻覆。","M0 0H349L317 89 226 187 220 370H0ZM600 0H476L400 120 361 204 265 370H600Z",[[85,88,"手停在桌外","敘事位置","calfhands",1],[225,63,"從一個名字到兩代人","敘事位置","calfhands",2],[280,156,"客人還要趕路","敘事位置","calfhands",3],[398,88,"保不住的客人","敘事位置","morningdoor",1],[521,199,"想要一處依靠","敘事位置","morningdoor",2],[354,292,"夜間動身","敘事位置","morningdoor",3]]],
 ["eastveil","屏障東側","依〈麥爾彥章〉前後兩段移動，從老人禱告之處讀到母親回到族人面前。","M0 0H358L317 89 226 187 220 370H0ZM600 0H476L396 120 361 204 265 370H600Z",[[90,86,"不讓旁人聽見的懇求","敘事位置","whitespeech",1],[230,66,"還沒出生就有了名字","敘事位置","whitespeech",2],[285,154,"用手勢領人讚頌","敘事位置","whitespeech",3],[403,86,"屏障後的來客","敘事位置","palmsilence",1],[526,202,"在樹幹旁","敘事位置","palmsilence",2],[359,290,"她只指了指","敘事位置","palmsilence",3]]],
 ["antsheba","山谷與玻璃宮","跟著信使從螞蟻谷出發，抵達女王辨認寶座的宮廷。","M0 0H367L317 89 226 187 220 370H0ZM600 0H476L392 120 361 204 265 370H600Z",[[95,84,"隊伍經過山谷","敘事位置","antwarning",1],[235,69,"點名少了一隻鳥","敘事位置","antwarning",2],[290,152,"把信送去","敘事位置","antwarning",3],[408,84,"試探回信","敘事位置","glassfloor",1],[531,205,"兩種速度","敘事位置","glassfloor",2],[364,288,"兩次辨認","敘事位置","glassfloor",3]]],
 ["thronecourt","號聲之後的兩路","兩章對照，一邊走向門前，另一邊翻開記錄。","M0 0H376L317 89 226 187 220 370H0ZM600 0H476L388 120 361 204 265 370H600Z",[[100,82,"天地間的一聲","敘事位置","twoblasts",1],[240,72,"大地亮了起來","敘事位置","twoblasts",2],[295,150,"門前的問話","敘事位置","twoblasts",3],[413,82,"一次吹響","敘事位置","rightpage",1],[536,208,"右手接過的人","敘事位置","rightpage",2],[369,286,"左手接過的人","敘事位置","rightpage",3]]],
 ["twokingscity","兩位王的耶路撒冷","同一座城市在兩段不同的危機中出現，請分開讀打穀場與亞述軍營。","M0 0H385L317 89 226 187 220 370H0ZM600 0H476L384 120 361 204 265 370H600Z",[[105,80,"九個月又二十天","敘事位置","silverfloor",1],[245,75,"天使在打穀場旁停下","敘事位置","silverfloor",2],[300,148,"五十舍客勒","敘事位置","silverfloor",3],[418,80,"第一次派人去問","敘事位置","campdawn",1],[541,211,"寫在信上的威脅","敘事位置","campdawn",2],[374,284,"一箭也不進城","敘事位置","campdawn",3]]],
 ["desertroads","曠野的兩條路","兩卷福音書各走一遍，第二條路才有殿頂的對答。","M0 0H394L317 89 226 187 220 370H0ZM600 0H476L380 120 361 204 265 370H600Z",[[110,78,"水面上方","敘事位置","wildcompany",1],[250,78,"和野獸在一起","敘事位置","wildcompany",2],[305,146,"走向加利利","敘事位置","wildcompany",3],[423,78,"一塊石頭","敘事位置","templelast",1],[546,214,"一瞬間的萬國","敘事位置","templelast",2],[379,282,"詩篇中的手掌","敘事位置","templelast",3]]],
  ["underwind","風中的玻璃塔","跟著乳牛與襁褓，往返高塔和海岸。","M0 0H285L253 103L126 212L205 370H0ZM331 27L528 35L589 156L371 166ZM341 290L462 218L600 253V370H340Z",[[430,80,"海島高塔","敘事位置","towerpin",1],[100,93,"鐵匠鋪","敘事位置","towerpin",2],[238,173,"風中渡海","敘事位置","towerpin",2],[510,148,"襁褓落水","敘事位置","towerpin",3],[363,266,"救回嬰兒","敘事位置","towerpin",3],[95,287,"塔拉門前","敘事位置","manyarts",1]]],
  ["shipofman","瑪納南的船","依索取命價的次序連線，地名沿用傳說中的遠方國度。","M0 90L80 26L170 103L109 180L0 142ZM281 0H600V130L420 202L390 139L290 160ZM300 295L473 218L600 271V370H230Z",[[92,104,"借船","敘事位置","pricechain",3],[319,79,"東方花園","敘事位置","orchardflight",2],[453,155,"希臘王宮","敘事位置","poetsfee",2],[536,72,"波斯寶矛","敘事位置","poetsfee",3],[486,282,"金柱國","敘事位置","houndransom",1],[338,315,"幼犬換王","敘事位置","houndransom",3],[175,257,"守衛的山","敘事位置","lastshouts",2],[54,158,"塔拉","敘事位置","lastshouts",3]]],
  ["seaplain","海平線下的花田","從布蘭的銀枝走向海神眼中的草原，返程停在岸外。","M0 0H100L176 112L91 179L160 293L63 370H0ZM338 54L409 38L402 118L328 134ZM426 245L531 168L600 201V370H403Z",[[74,80,"銀枝","敘事位置","flowersea",1],[246,90,"海上馬車","敘事位置","flowersea",2],[475,232,"線球靠岸","敘事位置","flowersea",2],[536,302,"不盡的宴席","敘事位置","flowersea",3],[303,276,"歸航","敘事位置","flowersea",3],[139,199,"岸外道別","敘事位置","flowersea",3]]],
  ["spearway","追隨庫丘林的腳步","影之國、渡口與海岸，三度走到水邊面對熟人。","M0 0H600V140L435 226L330 176L173 285L0 260ZM122 350L282 300L396 352L600 265V370H122Z",[[78,163,"試車","敘事位置","kingcart",2],[172,88,"橋頭","敘事位置","leapbridge",2],[317,65,"師門","敘事位置","leapbridge",3],[234,219,"渡口之戰","敘事位置","ford",3],[387,269,"海上摔角","敘事位置","wristrim",2],[516,170,"溪邊","敘事位置","bloodford",3],[541,297,"柱石","敘事位置","uprightsigh",3]]],
  ["redpledge","紅枝館的歸途","把本可等候的地方，和最後一次放下刀劍的地方排在一起。","M0 0H170L142 131L17 200H0ZM283 0H600V370H196L228 277L371 187ZM183 155L236 129L245 187L203 217Z",[[77,80,"流亡地","敘事位置","exiles",2],[208,168,"建議停留的島","敘事位置","fourgraves",1],[351,112,"宴請","敘事位置","fourgraves",1],[499,151,"紅枝館","敘事位置","fourgraves",2],[416,287,"四人墓","敘事位置","fourgraves",3]]],
  ["sevenpass","從塔拉到井邊","跟著葛蘭妮和迪爾姆德逃出兩重圍障，最後循獵犬聲上山。","M0 0H403L565 87L535 202L600 304V370H147L99 265L0 210Z",[[72,95,"席間問名","敘事位置","windowgame",1],[188,63,"內牆","敘事位置","windowgame",3],[290,170,"七道門","敘事位置","twoshafts",1],[438,103,"樹林","敘事位置","twoshafts",3],[495,253,"山中追獵","敘事位置","halfwell",1],[313,298,"井邊","敘事位置","halfwell",3]]],
  ["oisinwest","歐辛西行","母鹿的山谷與白馬的田野之間，隔著一趟去往青春之地的航行。","M0 66L118 13L161 113L124 276L0 295ZM600 0H423L354 124L441 186L309 294L359 370H600Z",[[526,72,"封閉的山谷","敘事位置","valleyboy",3],[410,132,"獵場","敘事位置","valleyboy",2],[248,76,"海路","敘事位置","whitecourser",3],[78,167,"青春之地","敘事位置","oakreturn",1],[364,283,"艾倫山","敘事位置","oakreturn",1],[511,258,"巨石旁","敘事位置","oakreturn",2]]],
  ["amazonroad","女王來援","從王宮的一席晚餐，到卸下頭盔的戰場。","M0 30L140 64L162 236L380 315L470 155L600 184V370H0Z",[[92,133,"遠征隊","敘事位置","amazonveil",1],[205,92,"城門","敘事位置","amazonveil",1],[345,74,"王宮","敘事位置","amazonveil",2],[492,138,"平原","敘事位置","amazonveil",2],[425,257,"女王倒下處","敘事位置","amazonveil",3]]],
  ["scaean","城門與船陣之間","追擊路線被一箭截斷，回去的人不得不背負另一個人的重量。","M0 50H180L157 155L235 245L523 191L600 250V370H0Z",[[97,251,"希臘船陣","敘事位置","bodyguard",2],[266,178,"追擊途中","敘事位置","cloudarrow",1],[462,82,"斯開亞門","敘事位置","bodyguard",1],[505,229,"飛矛之間","敘事位置","bodyguard",2],[274,288,"海岬","敘事位置","silvernest",3]]],
  ["skyrosboy","來接少年的船","島上的使者、軍營裡的盔甲，直到冥府才傳進父親耳中的戰報。","M0 0H142L209 111L151 185L0 222ZM600 67L451 59L367 184L399 305L600 370Z",[[91,84,"斯基羅斯","敘事位置","secondfit",1],[149,165,"家門","敘事位置","secondfit",2],[305,117,"渡海","敘事位置","proudshade",2],[470,95,"船陣","敘事位置","secondfit",3],[504,227,"木馬裡","敘事位置","proudshade",2],[280,289,"冥府","敘事位置","proudshade",3]]],
  ["lemnoscave","孤島的兩條歸路","沿索福克勒斯筆下的承諾與改口，再讀昆圖斯寫的抵營。","M0 0H265L168 108L0 167ZM214 176L275 91L348 160L312 258L233 226ZM600 68L487 133L427 320L600 370Z",[[97,76,"希臘故鄉","敘事位置","bowchoice",1],[251,160,"島上住處","敘事位置","bowchoice",1],[324,224,"岸邊","敘事位置","bowchoice",2],[399,109,"改變航向","敘事位置","bowchoice",3],[507,205,"醫者營帳","敘事位置","cavewelcome",3]]],
  ["idaslope","伊達山暮色","跟著昆圖斯筆下受傷的王子上山，再由點起的火光找到他。","M0 254L98 154L190 205L345 46L413 139L463 93L600 210V370H0Z",[[94,268,"平原","敘事位置","pineashes",1],[176,191,"上山小徑","敘事位置","pineashes",1],[337,94,"俄諾涅家","敘事位置","pineashes",2],[480,177,"牧場","敘事位置","pineashes",2],[381,261,"月下山路","敘事位置","pineashes",3],[210,280,"火葬堆","敘事位置","pineashes",3]]],
  ["courtyardfire","宮牆倒下以後","從埃涅阿斯目睹老王之死，走到他獨自回城。","M28 40H565V312H31ZM121 97V251H483V97ZM231 95V249M372 95V249",[[96,92,"王宮","敘事位置","weakspear",1],[187,173,"庭院","敘事位置","weakspear",2],[287,95,"祭壇","敘事位置","weakspear",3],[430,149,"父親家中","敘事位置","lostfootfall",1],[494,275,"城外古柏","敘事位置","lostfootfall",2],[255,256,"回城尋人","敘事位置","lostfootfall",3]]],
  ["gyraewaves","小埃阿斯的海路","兩位詩人將獲救的可能，分別放在浪裡和岩石上。","M0 0H600V57L355 85L232 41L83 126L0 86ZM322 271L401 123L457 232L510 295Z",[[83,92,"離岸","敘事位置","cliffgrip",1],[182,196,"破船板","敘事位置","cliffgrip",2],[302,142,"浪頂","敘事位置","cliffgrip",2],[404,183,"居萊礁岩","敘事位置","rockboast",2],[489,289,"沉沒處","敘事位置","rockboast",3]]],
  ["caravanreturn","兜回原處的商隊","濕衣、車轍與井口都能成為路標，哪一種最可信？","M0 0H600V64L430 35L308 117L184 52L0 144ZM0 263Q160 170 312 285L600 241V320H0Z",[[52,232,"城門","敘事位置","rainproof",1],[153,93,"泥車相遇處","敘事位置","rainproof",2],[276,155,"舊車隊","敘事位置","mudwagon",3],[407,60,"昨夜營地","敘事位置","sandflag",1],[520,182,"草叢","敘事位置","sandflag",2],[365,264,"井邊旗幟","敘事位置","secondhammer",3]]],
  ["seriferry","金碗走出家門","從門口到船上，看看兩次叫賣與最後一聲喊話的距離。","M0 0H600V70L430 35L308 109L184 52L0 144ZM0 263Q160 182 312 285L600 241V320H0Z",[[63,223,"祖孫家門","敘事位置","goldscale",1],[164,74,"第二次叫賣","敘事位置","tintrinket",2],[287,143,"交易處","敘事位置","goldscale",2],[418,67,"河岸","敘事位置","goldscale",3],[504,201,"對岸","敘事位置","tintrinket",3]]],
  ["royalforest","弟弟走進水裡","跟隨王子辨認池畔的足跡，最後回到為精靈留出位置的王宮。","M0 0H600V76L430 35L308 101L184 52L0 144ZM0 263Q160 194 312 285L600 241V320H0Z",[[74,204,"宮廷","敘事位置","sundebt",1],[175,62,"林間","敘事位置","twofootprints",1],[271,150,"取水處","敘事位置","sundebt",2],[402,86,"樵夫現身","敘事位置","twofootprints",2],[515,214,"岸邊抉擇","敘事位置","sundebt",3],[360,273,"王家花園","敘事位置","twofootprints",3]]],
  ["deerbound","鹿群的山路與田界","沿兩則不同的鹿群故事，對照人與鹿的邊界如何改變。","M0 0H600V82L430 35L308 93L184 52L0 144ZM0 263Q160 206 312 285L600 241V320H0Z",[[58,192,"老鹿留守處","敘事位置","midnightdeer",1],[159,69,"村口","敘事位置","fielddetour",2],[282,169,"山林","敘事位置","midnightdeer",2],[413,99,"歸程","敘事位置","fielddetour",3],[526,210,"王園","敘事位置","leafborder",1],[371,255,"繫葉的田","敘事位置","leafborder",3]]],
  ["palacebeasts","象舍門外的人","沿聲音與足跡重讀兩頭不同的王家大象。","M0 0H600V88L430 35L308 85L184 52L0 144ZM0 263Q160 218 312 285L600 241V320H0Z",[[69,199,"盜賊談話處","敘事位置","stablelesson",1],[170,88,"象舍","敘事位置","softface",2],[293,182,"善人座席","敘事位置","stablelesson",3],[397,95,"剩飯旁","敘事位置","emptytrunk",1],[510,192,"王宮","敘事位置","dogrefund",2],[355,240,"重逢處","敘事位置","dogrefund",3]]],
  ["wagebank","奶奶家的渡口","黑牛與大象各走一趟，兩條路在工資短付時交會。","M0 0H600V94L430 35L308 77L184 52L0 144ZM0 263Q160 230 312 285L600 241V320H0Z",[[53,218,"投宿處","敘事位置","fordwages",1],[154,101,"村落","敘事位置","grannyelephant",1],[277,178,"淺灘","敘事位置","fordwages",2],[408,77,"對岸","敘事位置","grannyelephant",2],[521,177,"車前","敘事位置","fordwages",3],[366,241,"家門","敘事位置","grannyelephant",3]]],
  ["fishflight","大魚先試的水路","從舊池到新池的路有多種走法，留心鶴第一次在哪裡停下。","M0 0H600V100L430 35L308 69L184 52L0 144ZM0 263Q160 242 312 285L600 241V320H0Z",[[64,231,"乾涸的池","敘事位置","craneclaw",1],[165,97,"密林水面","敘事位置","bonepond",1],[288,160,"樹下","敘事位置","bonepond",2],[419,62,"鶴頸上","敘事位置","craneclaw",2],[505,178,"魚骨旁","敘事位置","bonepond",3],[350,258,"池邊泥地","敘事位置","craneclaw",3]]],
  ["bearsteps","從獵場望向北天","兩位獵人的路都被神明改寫，只有一位回頭尋過仇人。","M0 0H600V50Q400 44 305 164T0 132ZM0 260Q185 170 355 285L600 200V320H0Z",[[58,210,"阿卡迪亞","敘事位置","bearward",1],[147,88,"溪邊","敘事位置","beargaze",1],[260,60,"星空","敘事位置","beargaze",3],[349,220,"希俄斯海灘","敘事位置","eastshoulder",1],[444,110,"工坊","敘事位置","eastshoulder",2],[530,242,"提洛島","敘事位置","eastshoulder",3]]],
  ["huntertide","山洞與海崖","卡德摩斯的家族走過兩種被追逐的路。","M0 0H600V57Q400 44 305 164T0 132ZM0 260Q185 180 355 285L600 200V320H0Z",[[58,210,"林間石洞","敘事位置","voicelessstag",1],[147,88,"水邊","敘事位置","voicelessstag",2],[260,60,"喀戎的洞穴","敘事位置","houndimage",3],[349,220,"寄養之家","敘事位置","boilingsea",1],[444,110,"海崖","敘事位置","foamclaim",2],[530,242,"海中","敘事位置","foamclaim",3]]],
  ["bacchusstops","酒神從海路到山路","將兩種海盜故事與底比斯傳說並置，循著認出神的人前進。","M0 0H600V64Q400 44 305 164T0 132ZM0 260Q185 190 355 285L600 200V320H0Z",[[58,210,"伊卡里亞","敘事位置","serpentoars",1],[147,88,"納克索斯外海","敘事位置","serpentoars",2],[260,60,"帆下","敘事位置","vinemast",2],[349,220,"船頭","敘事位置","vinemast",3],[444,110,"底比斯","敘事位置","hillwatch",2],[530,242,"山中空地","敘事位置","auntscry",2]]],
  ["threefields","預言家與跑者的林野","林間的蛇與地上的金果各讓行人改變了方向。","M0 0H600V71Q400 44 305 164T0 132ZM0 260Q185 200 355 285L600 200V320H0Z",[[58,210,"底比斯","敘事位置","earstaff",1],[147,88,"林徑","敘事位置","snakejudge",1],[260,60,"重逢處","敘事位置","snakejudge",2],[349,220,"山地","敘事位置","armedfoot",1],[444,110,"木樁","敘事位置","armedfoot",2],[530,242,"跑道外","敘事位置","thirdapple",2]]],
  ["hiddenvoices","關上箱子與拉開織物","沿著被藏起來的人，追到重新被人看見的那一刻。","M0 0H600V78Q400 44 305 164T0 132ZM0 260Q185 210 355 285L600 200V320H0Z",[[58,210,"樹幹","敘事位置","chestyear",1],[147,88,"冥后處","敘事位置","chestyear",2],[260,60,"獵場","敘事位置","windpetal",2],[349,220,"雅典","敘事位置","wovenletters",1],[444,110,"林中屋","敘事位置","purplethread",2],[530,242,"道利亞","敘事位置","wovenletters",3]]],
  ["troadnews","特洛伊與呂基亞的兩位父親","父親等兒子的消息，岳父等女婿的信物。","M0 0H600V85Q400 44 305 164T0 132ZM0 260Q185 220 355 285L600 200V320H0Z",[[58,210,"特洛伊","敘事位置","cupbearerwind",1],[147,88,"神宴","敘事位置","eaglecup",3],[260,60,"馬車旁","敘事位置","cupbearerwind",3],[349,220,"呂基亞王廷","敘事位置","ninetables",2],[444,110,"怪獸上空","敘事位置","wingedletter",2],[530,242,"果園","敘事位置","ninetables",3]]],
  ["laborland0","洞穴與火把","從獅穴的兩端到水蛇的傷口，觀察英雄如何阻止對手逃走或再生。","M0 0H600V65Q120 160 290 95T0 150ZM0 265Q290 184 345 275L600 213V320H0Z",[[58,87,"獅穴山腳","敘事位置","lionhide",1],[154,178,"洞內","敘事位置","lionhide",2],[250,234,"獅皮下","敘事位置","lionhide",3],[346,93,"勒耳那","敘事位置","hundrednecks",1],[442,209,"斷頸旁","敘事位置","hundrednecks",2],[538,125,"箭頭","敘事位置","hundrednecks",3]]],
  ["laborland1","酒甕與獵網","先看國王躲藏的地方，再找金角鹿的藏身處。","M0 0H600V69Q135 160 290 95T0 150ZM0 265Q278 184 345 275L600 213V320H0Z",[[58,87,"山野","敘事位置","bronzejar",1],[154,178,"青銅甕","敘事位置","bronzejar",2],[250,234,"山腳墓地","敘事位置","bronzejar",3],[346,93,"鹿行處","敘事位置","hindnets",1],[442,209,"獵網旁","敘事位置","hindnets",2],[538,125,"追逐終點","敘事位置","hindnets",3]]],
  ["laborland2","兩種清場的辦法","巨響把鳥逐出田間，河水把積糞帶出牛舍。","M0 0H600V73Q150 160 290 95T0 150ZM0 265Q266 184 345 275L600 213V320H0Z",[[58,87,"湖畔","敘事位置","unceasingdin",1],[154,178,"響器旁","敘事位置","unceasingdin",2],[250,234,"田地","敘事位置","unceasingdin",3],[346,93,"牛舍","敘事位置","onecurrent",1],[442,209,"河道","敘事位置","onecurrent",2],[538,125,"沖洗出口","敘事位置","onecurrent",3]]],
  ["laborland3","海上坐騎與北方馬群","一側從克里特回航，一側從色雷斯帶走食人馬。","M0 0H600V77Q165 160 290 95T0 150ZM0 265Q254 184 345 275L600 213V320H0Z",[[58,87,"克里特","敘事位置","bullpassage",1],[154,178,"王廷","敘事位置","bullpassage",2],[250,234,"渡海","敘事位置","bullpassage",3],[346,93,"色雷斯","敘事位置","ironmangers",1],[442,209,"食槽前","敘事位置","ironmangers",2],[538,125,"祭獻處","敘事位置","ironmangers",3]]],
  ["laborland4","從黑海走向大洋","河口的王宮與大洋岸的軍營，各自決定了一件寶物的歸屬。","M0 0H600V81Q180 160 290 95T0 150ZM0 265Q242 184 345 275L600 213V320H0Z",[[58,87,"河口","敘事位置","ransombelt",1],[154,178,"戰陣","敘事位置","ransombelt",2],[250,234,"俘虜處","敘事位置","ransombelt",3],[346,93,"集結地","敘事位置","threecamps",1],[442,209,"伊比利亞","敘事位置","threecamps",2],[538,125,"牧場","敘事位置","threecamps",3]]],
  ["laborland5","冥府與西方果園","一條線從祕儀通往地下，另一條線從利比亞通往星空。","M0 0H600V85Q195 160 290 95T0 150ZM0 265Q230 184 345 275L600 213V320H0Z",[[58,87,"雅典","敘事位置","chainreturn",1],[154,178,"冥后面前","敘事位置","chainreturn",2],[250,234,"人間","敘事位置","chainreturn",3],[346,93,"利比亞","敘事位置","goldflock",1],[442,209,"復命處","敘事位置","goldflock",2],[538,125,"海岸","敘事位置","goldflock",3]]],
  ["laborland6","底比斯的兩條防線","兩部書從不同方向講述同一座城市如何擺脫年貢。","M0 0H600V89Q210 160 290 95T0 150ZM0 265Q218 184 345 275L600 213V320H0Z",[[58,87,"聖域","敘事位置","doublecattle",1],[154,178,"使者路上","敘事位置","doublecattle",2],[250,234,"決戰處","敘事位置","doublecattle",3],[346,93,"底比斯","敘事位置","templearms",1],[442,209,"廟牆","敘事位置","templearms",2],[538,125,"隘口","敘事位置","templearms",3]]],
  ["laborland7","失物與城牆","沿著尋牛和尋馬兩條線，對照王子怎樣從客人變成死者。","M0 0H600V93Q225 160 290 95T0 150ZM0 265Q206 184 345 275L600 213V320H0Z",[[58,87,"比箭場","敘事位置","guestwalls",1],[154,178,"歐博亞","敘事位置","guestwalls",2],[250,234,"提林斯","敘事位置","guestwalls",3],[346,93,"求婚處","敘事位置","towerherd",1],[442,209,"高塔","敘事位置","towerherd",2],[538,125,"皮洛斯","敘事位置","towerherd",3]]],
  ["laborland8","求醫者的兩條路","沿神諭的去向，看賣身的錢由誰經手。","M0 0H600V97Q240 160 290 95T0 150ZM0 265Q194 184 345 275L600 213V320H0Z",[[58,87,"問病處","敘事位置","tripodstorm",1],[154,178,"德爾斐","敘事位置","tripodstorm",2],[250,234,"呂底亞","敘事位置","tripodstorm",3],[346,93,"出海處","敘事位置","royalhoe",1],[442,209,"葡萄園","敘事位置","royalhoe",2],[538,125,"女王宮廷","敘事位置","royalhoe",3]]],
  ["laborland9","伊利斯爭位","把兩隊祭使的行程疊回戰爭與放逐的起點。","M0 0H600V101Q255 160 290 95T0 150ZM0 265Q182 184 345 275L600 213V320H0Z",[[58,87,"軍營","敘事位置","truceambush",1],[154,178,"克勒奧奈","敘事位置","truceambush",2],[250,234,"伊利斯","敘事位置","truceambush",3],[346,93,"費涅奧斯","敘事位置","arbitrator",1],[442,209,"祭典途中","敘事位置","arbitrator",2],[538,125,"王城","敘事位置","arbitrator",3]]],
  ["laborland10","河神角力的地景","在婚事與農事之間，各走一次卡呂冬。","M0 0H600V105Q270 160 290 95T0 150ZM0 265Q170 184 345 275L600 213V320H0Z",[[58,87,"求婚處","敘事位置","hornexchange",1],[154,178,"角力場","敘事位置","hornexchange",2],[250,234,"換角處","敘事位置","hornexchange",3],[346,93,"新河床","敘事位置","riverharvest",1],[442,209,"灌溉地","敘事位置","riverharvest",2],[538,125,"果園","敘事位置","riverharvest",3]]],
  ["laborland11","俄塔山的兩條歸路","從山巔與灰燼出發，看看英雄如何走進神的家庭。","M0 0H600V109Q285 160 290 95T0 150ZM0 265Q158 184 345 275L600 213V320H0Z",[[58,87,"特拉基斯","敘事位置","cloudpyre",1],[154,178,"俄塔山","敘事位置","cloudpyre",2],[250,234,"雲端","敘事位置","cloudpyre",3],[346,93,"柴堆","敘事位置","emptyashes",1],[442,209,"土墳","敘事位置","emptyashes",2],[538,125,"神的家","敘事位置","emptyashes",3]]]
];
// 第一個選項為答案，呈現前混洗。每題回指章節，別本題直接連向兩個版本。
const questions=[
 ['人物','iwato',3,'誰趁岩戶打開時把天照拉到外面？','天手力男神|大國主|海幸彥|八岐大蛇','天鈿女命引來笑聲，守在門邊出力的另有其神。'],
 ['人物','garlandvoice',3,'《摩訶婆羅多》森林篇裡，誰把花環掛到蘇格利婆頸上？','哈奴曼|羅波那|悉多|多羅','多羅聽出有援手，哈奴曼讓羅摩看清盟友。'],
 ['人物','bruisedhorse',2,'八戒想要散夥，誰流著淚勸他去請大師兄？','白龍馬|沙悟淨|黃眉|紅孩兒','受傷的小龍在館驛裡叫住八戒。'],
 ['人物','shadehug',3,'奧德修斯在冥界伸手，想要抱住誰？','母親|海倫|潘妮洛普|雅典娜','伸出去的手留不住亡者的影子。'],
 ['人物','desertmilk',2,'誰為失去雙眼的荷魯斯找來瞪羚乳？','哈托爾|賽特|拉|歐西里斯','哈托爾在荒地找到荷魯斯，為他治好兩眼。'],
 ['人物','sword',2,'亞瑟王把歸還王者之劍的任務交給誰？','貝德維爾|蘭斯洛特|高文|梅林','騎士遲遲不肯把那柄鑲著寶石的劍放手。'],
 ['神器','hammer',3,'巨人為婚事祝福時，把什麼送回了新娘手上？','雷鎚|格拉姆|金羊毛|金箍棒','索爾以新娘的身分接近失竊的錘子。'],
 ['神器','orochi',3,'素戔嗚尊從哪裡發現草薙劍？','蛇尾|海底龍宮|岩戶後面|樹幹裡','斬蛇的劍刃崩了一角，蛇尾裡還藏著另一把劍。'],
 ['神器','sheath',1,'梅林說，亞瑟佩著什麼便不會失血？','劍鞘|頭盔|金戒指|盾牌','亞瑟更欣賞寶劍，梅林卻提醒他留意鞘的力量。'],
 ['神器','staff',2,'悟空把縮小的金箍棒藏在哪裡？','耳朵|袖中|鞋底|葫蘆裡','龍宮鐵柱如意變化，最後可以收進耳朵。'],
 ['神器','dayproof',3,'美狄亞如何使守護金羊毛的龍失去警戒？','用藥使牠入睡|戴上隱形頭盔|放鴿子試探|用火灼燒','國王沒有履約，公主在夜裡替伊阿宋打開去路。'],
 ['神器','woolblade',3,'重鑄格拉姆之後，西格爾德拿什麼試刃？','羊毛|金絲|石柱|船槳','一把好劍，連順著水流漂來的羊毛也能切開。'],
 ['先後','olivebed',3,'奧德修斯解開妻子的試探時說起什麼？','婚床和樹|父親的黃金|巨人的酒|風袋的結','婚床是他親手做的，他知道移動它意味著什麼。'],
 ['先後','stonepages',3,'老黿把經包翻進水裡後，曬經又出了什麼意外？','經尾黏在石頭上|字全變成黃金|紙變回樹葉|經包自己飛走','紙揭起來，幾行字留在河畔。'],
 ['先後','figbranch',3,'漩渦吞下木頭後，奧德修斯在枝上等什麼？','桅杆重新浮出|同伴回航|塞壬唱歌|牛群下水','他看準噴水的時刻才鬆手。'],
 ['先後','goldpieces',2,'大地再生之後，誰和巴德爾一同歸來？','霍德爾|洛基|芬里爾|海姆達爾','曾經射殺巴德爾的人也從冥界回來。'],
 ['先後','brokenmarrow',3,'雷神召回吃過的山羊後，誰留下犯錯的痕跡？','跛腳的公羊|失聲的鷹|沉睡的巨人|擱淺的船','有人先前為了骨髓敲開腿骨。'],
 ['先後','dragonpool',3,'白龍馬受封後，在什麼地方恢復龍身？','化龍池|子母河|八卦爐|通天河','揭諦把牠引到靈山後崖，馬皮隨之褪去。'],
 ['異本','windoath',2,'森林篇裡，悉多召請的證人誰先開口？','風神|火神|水神|梵天','這一版讓風、火與水先後發言。','sitavoices'],
 ['異本','fourbeasts',2,'《書庫》的喀耳刻讓客人變成哪一組動物？','狼、豬、驢、獅子|全是豬|全是狼|海豚和羊','這一段把同伴的不同外形逐一列出。','circeanimals'],
 ['異本','mountainport',3,'《書庫》裡送客船化石之後，海神還做了什麼？','用山圍城|賜金銀|召回船隊|替人治眼','這個版本把封城寫成已經發生的事。','citymount'],
 ['異本','manyarms',3,'森林篇中，誰使出梵天武器擊倒多臂的巨人？','拉克什曼那|羅摩|哈奴曼|伐利','換到《羅摩衍那》，負責最後一擊的人也換了。','giantkiller'],
 ['異本','islandverdict',2,'《書庫》所載的島王審判，最後做出什麼判決？','放逐奧德修斯|處死求婚者家屬|賠償羊群|將王位交給女神','裁判者自己也覬覦土地。','suitorcourt'],
 ['異本','merchantsea',3,'森林篇說全軍在多久之內過橋抵達楞伽？','一個月|五天|九年|一個晚上','五天見於另一部史詩，指的是造橋工期。','bridgetime'],
 ['人物','shelltrail',3,'哪一位工匠讓螞蟻穿過螺殼？','代達羅斯|伊卡洛斯|彌諾斯|赫淮斯托斯','這份巧思也洩漏了藏身之地。'],
 ['人物','rainnorth',2,'〈大荒北經〉裡，誰讓風伯雨師帶來的雨停下來？','女魃|應龍|蚩尤|叔均','從此女魃留在人間，住處也跟著少雨。'],
 ['人物','thirteenyears',3,'〈夏本紀〉中，大禹要誰把稻種交給百姓？','伯益|后稷|鯀|商契','益分發稻種，后稷協調缺糧地區的供給。'],
 ['神器','cattleshoes',2,'《書庫》中的赫耳墨斯用什麼做琴弦？','牛腸|羊腸|金線|蘆葦','牛腸來自先前獻祭的牛。'],
 ['神器','sunshield',2,'擋在太陽前面的斯瓦林是什麼？','盾牌|長矛|火輪|馬車','盾落下，群山和大海就會燒起來。'],
 ['神器','pyresecret',2,'巨人預言索爾之錘最後歸誰？','摩迪與瑪格尼|維達爾與瓦利|奧丁與洛基|巴德爾與霍德爾','雷神的兒子在決戰後接手父親的武器。'],
 ['先後','horserope',3,'木馬裡的第一個人摔死以後，其他人怎麼下來？','沿繩索攀下|等待梯子|拆開馬腿|跳到盾上','他們安全下來以後，才從城裡開門。'],
 ['先後','icewings',2,'《史記》說姜原把孩子放在冰上後，什麼動物來保護他？','飛鳥|牛馬|虎|巨鼇','飛鳥用翅膀護住後來的后稷。'],
 ['先後','whiteboat',1,'白魚躍進船、諸侯會合後，武王做了什麼？','下令返回|當日攻商|封賞太公|舉行登基大典','第一次會師時，武王仍認為時機未到。'],
 ['異本','shellbowl',2,'貝洛斯譯〈洛基的爭辯〉篇末變成狼的是誰？','納爾維|瓦利|索爾|洛基','《散文埃達》在這裡交換了兩兄弟的名字。','shellbowlpair'],
 ['異本','wellmusic',2,'《孟子》寫象走進哥哥的屋子時，是誰在彈琴？','舜|象|堯|瞽瞍','換到《史記》，彈琴的是象。','wellmusicpair'],
 ['異本','northsingers',2,'《孟子》寫益退到箕山的哪一面？','北面|南面|東面|西面','山陰指北面，《夏本紀》則記為箕山之陽。','northsingerspair'],
 ["人物","oarchief",2,"船員一致擁戴、本人卻謝絕領隊之位的是誰？","赫拉克勒斯|伊阿宋|俄耳甫斯|珀利阿斯","他要召集大家的人自己帶隊。"],
 ["人物","swornwings",3,"誰向北風的兩個兒子保證女妖不再搶飯？","伊里斯|雅典娜|赫卡忒|美狄亞","伊里斯指著冥河起誓，追兵才肯回頭。"],
 ["人物","goldplay",2,"厄洛斯的母親來時，他剛贏了誰的骰骨？","伽倪墨得斯|伊阿宋|赫拉|太陽神","輸家剛走，母親便用一顆金球請孩子幫忙。"],
 ["人物","lyresurge",3,"誰在俄耳甫斯奏琴時仍然跳進海中？","布忒斯|伊阿宋|阿密科斯|赫拉克勒斯","槳手游向歌聲，女神從旋渦裡救走他。"],
 ["人物","guidewage",2,"誰用阿匝黎雅的名字談好旅途報酬？","拉斐爾|加百列|米迦勒|烏列爾","父親聽見熟悉的家系，才把兒子交給嚮導。"],
 ["人物","sealedbags",2,"旅人除取回銀錢外還受託邀誰赴宴？","加貝耳|拉古耳|多俾特|亞納","保管人的錢袋和他本人一起來到婚宴。"],
 ["人物","seasidetanner",1,"百夫長的使者要到約帕哪位屋主家找彼得？","硝皮匠西門|百夫長哥尼流|帳棚匠保羅|稅吏馬太","屋主與借宿人同名，天使還交代房子靠海。"],
 ["人物","straightline",3,"誰向文王說出師父的道號是飛熊？","武吉|柏鑑|聞仲|雲中子","文王原以為這名樵夫早已死去。"],
 ["人物","bannerfirst",2,"《封神演義》中先受封又繼續執幡引魂的是誰？","柏鑑|聞仲|黃飛虎|雷震子","柏鑑受封清福神，仍執百靈幡接引亡者。"],
 ["人物","deerterrace",2,"《殷本紀》中誰在比干死後裝瘋，仍遭囚禁？","箕子|微子|商容|武庚","箕子為避禍裝瘋，武王克商後才獲釋。"],
 ["先後","brokenblade",1,"赫拉克勒斯在密西亞進樹林前，船上出了什麼事？","槳身折斷|船尾被削|船帆起火|金羊毛遺失","划槳較勁後，他得先找一棵適合做槳的樹。"],
 ["先後","blackhaven",3,"岸上的人和船員何時才認出誤殺的國王？","天亮以後|第一支矛擲出時|再次登船之後|風剛轉向時","夜戰結束才看清對方，眾人改為死者舉哀。"],
 ["先後","furrowstone",2,"耕完田、解開牛之後，伊阿宋先用頭盔做什麼？","舀水解渴|收集龍牙|向國王敬酒|藏起金羊毛","剛到河邊喝水，田土便鬆動了。"],
 ["先後","gleamingoak",2,"守龍的身體鬆開後，哪一部分最後才垂下？","頭|尾尖|左翼|右爪","牠仍昂首注視來人，美狄亞把藥送到面前。"],
 ["先後","beforebread",3,"婚宴上，多俾亞堅持先完成什麼才用飯？","立下婚約|取回銀袋|回尼尼微|付嚮導工錢","拉古耳取來書寫用具，先把婚約寫下。"],
 ["先後","racingdog",2,"在父子相見之前，是誰先從路邊認出歸人？","亞納|多俾特|拉古耳|撒辣","母親一直守著兒子出門的那條路。"],
 ["先後","halfpay",3,"嚮導升去以前，最後託付父子做什麼？","寫下經歷|分一半家財|再去瑪待|歸還駱駝","拉斐爾請二人記下發生的事。"],
 ["先後","templeagain",2,"差役發現牢房空了以後，從哪裡傳回囚犯的消息？","聖殿|海邊|城門|總督府","使徒已按天使的吩咐回到人群中教導。"],
 ["先後","apricotwings",2,"雷震子被叫去找兵器，先在崖下找到了什麼？","兩枚紅杏|一把短劍|一件羽衣|一卷兵書","吃過紅杏後，他的面貌改變，兩脅生翼。"],
 ["先後","wallverse",2,"女媧在雲上看見商王還有多少年氣數，才暫且折返？","二十八年|三年|七年|九十九年","兩位王子頭頂的紅光擋住雲路，她回宮召妖。"],
 ["神器","goldplay",2,"愛神的母親拿什麼當作請孩子出手的報酬？","金球|金羊毛|金蘋果|金弓","這件玩具從前曾給幼年的宙斯玩。"],
 ["神器","furrowstone",3,"伊阿宋用什麼讓新生的田間武士相互攻擊？","巨石|琴聲|火把|冰雹","他趁武士沒看清來處，把石頭扔進人群。"],
 ["神器","lyresurge",2,"俄耳甫斯用什麼阻止槳手靠岸？","琴弦|蜂蠟|纜繩|號角","他用急促的琴音壓過岸上的歌聲。"],
 ["神器","olivegreen",2,"哪件東西先替埃宋試出了藥力？","乾枯橄欖枝|老人的白髮|龍牙|銅釘","攪藥的枯枝轉綠，生出葉子和果實。"],
 ["神器","halfreceipt",2,"多俾特如何安排日後取回舊款的證明？","雙方各存半張字據|兩人各留一枚銀幣|把戒指交給兒子|在銀袋繡名字","分存信物讓沒見過面的人也能確認身分。"],
 ["神器","traveler",2,"新婚之夜，多俾亞把魚的哪些部分放上炭火？","心和肝|膽和尾|鱗和鰓|眼和鰭","故事把婚夜的煙和後來讓父親復明的魚膽分開寫。"],
 ["神器","wallverse",3,"女媧用哪一件器物召集群妖？","招妖幡|百靈幡|打神鞭|縛妖索","白光裡現出招妖幡，女媧最後只留下三妖。"],
 ["神器","inkstonespell",3,"火熄後，柴堆上顯出哪一件樂器？","玉石琵琶|龜甲琴|銅鈴|竹笛","姜子牙催動三昧真火，雷響之後原形顯露。"],
 ["神器","towerembers",1,"三妖在朝歌將破時被什麼拘住？","縛妖索|招妖幡|金箍棒|打神鞭","女媧讓童兒取來繩索，交由楊戩押回。"],
 ["神器","bannerfirst",1,"命柏鑑張榜時，姜子牙右手拿什麼？","打神鞭|杏黃旗|百靈幡|青龍偃月刀","左手持杏黃旗，右手執打神鞭。"],
 ["異本","rockhands",3,"《阿爾戈英雄紀》裡誰用一手抵岩、另一手推船？","雅典娜|赫拉|伊里斯|阿佛洛狄忒","《書庫》另記赫拉相助。","rockhand"],
 ["異本","elbowking",2,"《書庫》所附弗雷澤英譯把致命一擊寫在哪裡？","手肘|耳朵上方|胸口|腳踝","耳朵上方是另一部長詩裡的落點。","boxpoint"],
 ["異本","veiledshore",1,"在阿波羅尼奧斯的詩裡，美狄亞的兄弟怎樣來到現場？","率追兵截船|和姊妹同船|從海底現身|由女神送來","《書庫》才讓他一開始就和公主同行。","pursuerkin"],
 ["異本","bronzegaze",3,"《阿爾戈英雄紀》怎樣寫塔羅斯受傷？","腳踝擦過尖岩|被拔掉銅釘|被射中腳踝|被長矛刺穿","拔釘與弓箭都是《書庫》收錄的說法。","anklesplit"],
 ["異本","youngram",1,"《書庫》中，伊阿宋回航前父親如何了？","已經身亡|重返青春|正在等候治療|出海尋子","奧維德才讓埃宋等到兒子回家。","fatheryears"],
 ["異本","rightbench",2,"《馬可福音》十六章寫白袍青年坐在哪裡？","墓室右側|墓外石上|遺體頭邊|遺體腳邊","坐上石頭的是《馬太福音》中的天使。","stonecompare"],
 ["異本","spicevoices",2,"《路加福音》的傳信人為何提到加利利？","提醒女子想起舊話|約門徒前去相見|讓她們回去買香料|叫彼得到海邊找船","這段話把女子帶回曾聽過預告的地方。","galileepair"],
 ["異本","gardenname",3,"《約翰福音》裡，馬利亞起初把面前的人當成誰？","園丁|守衛|彼得|祭司","聽見自己的名字，她才叫出老師。","gardencall"],
 ["異本","deerterrace",3,"《殷本紀》寫紂王最後登上哪裡？","鹿臺|摘星樓|封神臺|女媧宮","摘星樓是《封神演義》的場景。","lasttower"],
 ["異本","straightline",2,"《封神演義》裡文王夢見的猛虎有什麼特徵？","脅生雙翼|有九條尾巴|口吐烈火|額上有角","散宜生解作飛熊的徵兆。","brookdream"],
 ["神譜","sicklesky",1,"蓋亞交給小兒子什麼？","有齒的鐮刀|雷霆|三叉戟|弓箭","烏拉諾斯每夜降下來，把孩子藏在蓋亞深處，不讓他們見光。大地裡的生命越來越多，她也越來越痛。蓋亞造出堅硬的金屬，打成一把有齒的長鐮。她把計畫說給孩子聽，等了好一會兒。","skyknife"],
 ["神譜","firstprison",3,"誰把剛獲自由的兄弟再度關起來？","克洛諾斯|大洋神|宙斯|赫耳墨斯","勝利者放出地底的兄弟，將主權交給克洛諾斯。獄門開了，王位也換了人。新王接著又把他們捆起來，送回原來的深淵。他在統治的第一頁，重做了一遍父親做過的事。","skyknife"],
 ["神譜","wrappedstone",3,"克洛諾斯最先吐出什麼？","石頭|宙斯|頭盔|鐮刀","依蓋亞的計策，克洛諾斯把孩子吐了出來。最先滾出來的，正是最後吞進去的石頭。宙斯把它安在帕耳那索斯山下的皮托，讓後人能看見。逃過一劫的孩子，也開始解開長輩的鎖鏈。","rockbundle"],
 ["神譜","shieldnoise",2,"克里特的盾牌聲遮住了什麼？","嬰兒哭聲|潮水|鐘聲|馬蹄","武裝的守護者立在洞外，用長矛擊打盾牌。金屬聲一起，克洛諾斯便聽不到嬰兒的聲音。瑞亞把裹好的石頭交給丈夫。父親以為自己已經吞下幼子。","rockbundle"],
 ["神譜","hundredhands",3,"百臂三兄弟一齊投出多少塊石頭？","三百|一百|五十|六百","宙斯放出雷電，海水沸騰。三兄弟同時舉起三百塊石頭，接連投向泰坦。敗者被壓到地底，囚禁在銅門之內。過去受囚的百臂者，這回留在門邊看守別人。","wardeep"],
 ["神譜","threegifts",2,"誰收到一頂頭盔？","哈得斯|宙斯|波塞冬|克洛諾斯","獨眼兄弟給宙斯雷聲、閃電與霹靂，給冥王一頂頭盔，給波塞冬三叉戟。受贈者拿著各自的武器取勝。泰坦被關進深淵，百臂兄弟留下來看守。","wardeep"],
 ["器物","oxbones",2,"肥油下面裹著什麼？","白骨|牛胃|木材|種子","普羅米修斯請他挑喜歡的那份。赫西俄德特地提醒，宙斯早已看穿，心裡也盤算著人類的將來。神王用雙手掀開肥油，看見白骨，怒火升起。詩人將祭壇上焚燒白骨的習俗追溯到這一次選擇。","fireprice"],
 ["器物","sealedjar",3,"潘朵拉蓋回罐蓋時，還留下什麼？","希望|青春|財富|名聲","女子用手移開大罐的蓋子，苦難四散。希望還在罐口下方，罐蓋就依宙斯的意思落了下來。疾病從此晝夜往來，沒有聲息。希望究竟受到了保護，還是也被扣住了？詩句只讓我們看見它留下的位置。","jarwoman"],
 ["器物","cliffhammer",1,"誰奉命把偷火者鎖在山崖上？","赫淮斯托斯|赫耳墨斯|阿波羅|阿瑞斯","威力與暴力押解普羅米修斯來到荒僻山崖。宙斯要赫淮斯托斯親手把偷火的人鎖在這裡。工匠想到他們同族，又是朋友，不肯立刻動手。催促他的威力反問，難道他就不怕違抗父親？","fireprice"],
 ["神譜","loudheads",3,"《神譜》從堤豐的失敗轉向哪一種危險？","海上的風暴|日蝕|雪崩|火山沉寂","宙斯把對手拋進塔耳塔羅斯。詩人沒有就此收住，反把視線轉回行船的人。有幾支風能幫助凡人，另一些從堤豐而來，忽然撲上船隻或毀壞田園。神的勝負已定，水手仍得看風。","stormend"],
 ["器物","stolensinew",2,"堤豐拿什麼包住筋腱？","熊皮|銅盾|羊毛|樹葉","堤豐奪刀，割去宙斯手腳的筋，把失去行動能力的神王扛過海去，藏進奇里乞亞的洞穴。筋另外裹進熊皮，交給半人半蛇的守衛。赫耳墨斯與埃癸潘潛入，偷回那一包，替宙斯接好。","stormend"],
 ["神譜","firstcraft",2,"墨提斯的哪一個孩子被預言將成為眾神之王？","女兒之後的兒子|雅典娜|雙胞胎長女|最早的女兒","預言說，女兒將有和父親相當的力量與智慧。在她之後出生的兒子，才會成為眾神之王。宙斯用巧言騙過最有智慧的女神，將她吞進腹中，讓她在體內替他謀劃好壞。","headfirst"],
 ["器物","axebirth",3,"《書庫》列了幾位可能的持斧者？","兩位|一位|三位|四位","《書庫》先說普羅米修斯用斧頭擊中了宙斯，緊接著又說另有人把這一擊歸給赫淮斯托斯。在特里同河旁，雅典娜從頭頂躍出，一身武裝。兩種傳承在執斧者的名字上分開，在女神出場時又合在一起。","headfirst"],
 ["尋訪","torchroad",2,"赫卡忒能證實哪件事？","聽見呼救|見到車夫|撿到腰帶|見她吃下石榴","得墨忒耳扯下頭巾，披上黑衣，兩手舉火尋人。九天裡，她沒有入口的神糧，也沒有洗浴。第十天，赫卡忒舉著光迎來。她能證實女孩喊過，卻說自己沒有看清帶走女孩的是誰。","lightsearch"],
 ["尋訪","nightnurse",2,"乳母將得摩豐放入火中，原想消除什麼？","衰老與死亡|飢餓|記憶|哭聲","白天，乳母替孩子塗上神膏，對著他輕輕吹氣，把他抱在懷裡。他不曾吃奶，身量卻像神子。夜晚，她避開家人，像藏起一截燃木那樣把他藏進火中，打算讓他免去衰老和死亡。","cornbaby"],
 ["尋訪","thirdseason",3,"頌歌中的女兒每年留在地下多久？","三分之一|半年|一個月|三季","女兒說冥王逼她吃下種子。她每年得有三分之一留在地下，另外三分之二和母親及眾神同住。瑞亞捎來宙斯的允諾。得墨忒耳終於讓穀物長出來，又把儀式教給厄琉息斯的首領。","seedterms"],
 ["尋訪","swallowwing",2,"王宮木柱旁的伊西斯變成什麼？","燕子|烏鴉|獅子|母牛","乳母讓孩子吸自己的手指。入夜，她用火燒去孩子身上會死亡的部分，自己化成燕子，繞著柱子悲鳴。王后守候在旁，看見兒子躺在火裡便大叫。照普魯塔克的說法，這一聲讓孩子失去了永生的機會。"],
 ["器物","waxburials",2,"伊西斯塑造等身像用了什麼？","香料與蠟|泥與石|純金|蘆葦","每找到一部分，她便用香料與蠟在外面做出歐西里斯全身的形貌。接著，她分別請來各地的祭司。每一批都聽到同樣的交代，只有自己受託安葬神的遺體，必須保密，並在本地慎重奉祀。","bodywax"],
 ["遠行","mudrival",3,"獵人抱怨恩奇都如何對待陷阱？","填平|加深|搬進城|換成石頭","獵人接連在水邊遇見他，回家時臉色大變。好不容易挖出的坑被填平，張設的網也被拆掉。為了讓烏魯克得安寧而誕生的人，先使另一個人無法工作。獵人向父親求助，消息終於傳回城裡。"],
 ["遠行","staraxe",3,"寧孫把夢裡的斧頭解成誰？","將來的同伴|木匠|先王|獵人","第二個夢裡，街上又擠滿旁觀者。這一次，臥房門前躺著一把斧頭。國王同樣愛它，把它送到母親腳前。寧孫說斧頭就是一個人。沙姆哈特把這些夢講給恩奇都時，夢中人還站在城外。"],
 ["遠行","cedarpledge",2,"吉爾伽美什認為死後還可能留下什麼？","名字|城門鑰匙|守林人的職位|永生","恩奇都把洪巴巴的吼聲比作洪水，嘴裡有火，呼吸能帶來死亡。他問朋友為何偏要去。吉爾伽美什把這些話倒過來想。凡人本就活不久，倘若倒在這個強敵手下，後人還會記得他曾經迎戰。"],
 ["遠行","rooftopsmoke",2,"寧孫在哪裡向太陽神焚香？","屋頂|雪松林|城門|渡船","寧孫洗浴、更衣、戴上飾物，登上屋頂，在沙瑪什面前焚香。她問太陽神，為何給兒子一顆不得安息的心。兒子要走一條不認識的路，還要對付不認識的敵人。她求太陽神在路上照應他，連日落以後也替他設想。"],
 ["遠行","mountainsleep",2,"夢中崩倒的山被解作誰？","洪巴巴|寧孫|烏圖|獵人","國王半夜坐起，連問身邊的朋友，是誰叫他，是誰碰了他，怎麼渾身忽然不安。接著他說出山倒下來的夢。恩奇都把山認作洪巴巴。山若倒下，就是守林人將要倒下。他把幾乎壓死人的景象解成有利於兩人的預告。"],
 ["遠行","windprison",2,"遮住洪巴巴面孔的風共有幾道？","十三|七|九|三","沙瑪什叫起四方的風，又添上冰風、旋風和沙暴。十三道風一齊遮住洪巴巴的臉，前後都沒有去路。吉爾伽美什的武器終於搆得著他。洪巴巴轉而向國王求饒，願意為他砍伐、供應木材。","forestterms"],
 ["使者","floorprice",3,"《撒母耳記下》記下的交易用了什麼？","五十舍客勒銀|一匹馬|六百舍客勒金|一間屋子","迦得要大衛上去築壇。地主願意送牛、木料和場地，國王卻不願拿自己毫無付出的東西獻祭。他用五十舍客勒銀子買下打穀場和牛，築壇獻祭。篇末把視線從國王的良心拉回百姓，瘟疫止住了。","countgold"],
 ["使者","sheathedangel",3,"天使收刀前，祭壇上出現了什麼？","天火|暴雨|野獸|石碑","地主願把所需全送給王。大衛堅持照足價購地，付了六百舍客勒金子。祭物擺好，天上降火回應。直到這一步，上主才命天使收刀入鞘。王仍畏懼那把刀，不敢前往基遍。","countgold"],
 ["使者","spreadletter",2,"希西家把敵書攤在何處？","聖殿|井旁|軍營|王宮門口","希西家讀完，將信攤在上主面前。他承認亞述人確實打敗了許多國家，還把當地的神像投進火中。他求上主親自看信、聽話。以賽亞送回的回答很具體，敵王不會進城，不會向城裡放箭，也不會築起攻城坡道。","siegevoices"],
 ["使者","stoppedwells",1,"《歷代志下》守城者為什麼堵泉？","不讓敵人取水|引水入宮|保護幼苗|準備祭壇","亞述王攻下猶大的城邑。希西家和將領商量，召集眾人堵住城外水源，免得進攻者輕易取水。他又修補破牆、增建外牆、準備武器，召集百姓到城門廣場，告訴他們軍力之外還有誰會幫助他們。","siegevoices"],
 ["使者","furnacewind",3,"王在火爐裡數到幾位？","四位|三位|七位|兩位","王從外面望去，數到四個人。他們沒有捆綁，正在火中走動。第四位的模樣，在他看來像神明之子。他只叫原來那三人出來。官員湊近檢查，連衣上都沒有火味。王稱頌他們的神派來使者，經文沒有給這位使者人名。"],
 ["器物","writingwall",3,"伯沙撒賞給解字者什麼？","紫袍與金鍊|刀和劍|麵包|象牙","他將牆上的字解成三道判決。國祚已被數完，王放在秤上分量不足，國土將分給瑪代人與波斯人。紫袍和金鍊仍照約交到但以理身上。經文緊接著交代，當夜伯沙撒就被殺了。"],
 ["使者","ramcanal",3,"誰奉命替但以理解釋公羊的異象？","加百列|拉斐爾|米迦勒|烏列爾","水面上有人呼喚加百列，要他向觀看的人說明。先知驚懼倒地，使者觸摸他，扶他站起來。公羊被解為瑪代和波斯的王，公山羊指希臘，大角與四角分別指初王和分立的國。但以理病了幾天，回去辦公後仍為所見驚疑。"],
 ["尋訪","lionlunch",2,"哈巴谷本來要把飯送給誰？","收割的人|守衛|祭司|國王","眾人逼王交出但以理。他被拋進有七頭獅子的坑裡，獅子平日的食物也被停掉，為的是逼牠們吃人。遠在猶大的哈巴谷剛把麵包掰進燉菜裡，正想送給收割的人。天使卻叫他把飯送到巴比倫。","twodens"],
 ["騎士","blackrain",1,"泉邊的銀碗怎麼固定？","用鏈子繫住|藏進樹洞|釘在盾上|焊在城門上","凱農找的是比自己強的對手。林中一名牧人卻叫他往山上走，找一棵樹、一口泉，還有用鏈子繫住的銀碗。他舀水澆上大理石板。冰雹打下來，凱農只好把盾的一端護住馬頭，另一端擋在自己頭頂。","stormstone"],
 ["騎士","pineproof",3,"伊凡為何急著追趕傷者？","想拿到獲勝的憑據|想取回披風|追趕自己的馬|受了王后的委託","對手受了致命傷，伏身逃去。伊凡緊追其後。他若空手回去，誰能堵住凱的嘴？馬踏上城門下的機關，閘刃削掉了馬臀和兩只馬刺。前面又有一道門降下。他急著讓別人看見勝利，現在卻得設法不讓任何人看見自己。","stormstone"],
 ["騎士","yellowguide",1,"歐文如何讓看不見他的嚮導知道他到了？","把手放上她的肩|吹響號角|彈奏豎琴|扔下一枚錢幣","金髮的露妮德隔著門教他使用一枚戒指。城裡的人趕來，地上只有半匹馬，遍尋不見剛才還騎在上面的人。她已約好等在上馬石旁。歐文走過人群，把手輕輕放上她的肩。感覺到重量，她才領他進屋。","twojewels"],
 ["騎士","closedpalm",1,"露奈特為何願意救伊凡？","曾受他以禮相待|受王后派遣|和他是兄妹|受人僱用","露奈特曾奉命到亞瑟的宮廷，當時很少有人理會她。伊凡卻對她有禮。如今他殺傷了她的主人，她仍願意相助。她把戒指交給他，要他把寶石收在掌心。追兵湧進來時，騎士只要坐定，便能從他們眼前消失。","twojewels"],
 ["騎士","flasklake",2,"夫人原先交代要在什麼地方上藥？","心口附近|手背|腳踝|後頸","夫人叫侍女把馬和衣物留在旁邊，拿香膏塗在那人心口附近。侍女索性把一整瓶都倒在他身上，躲開看他醒來。她把空瓶交回去，坦承已經用完。夫人心疼價值一百四十鎊的藥，卻仍囑咐她好好照料病人。","lostsalve"],
 ["騎士","riverbox",3,"伊凡康復後，空藥盒去了哪裡？","被侍女拋進水中|送回摩根手中|留在床頭|埋在樹下","回去的路上，侍女把空盒扔進水裡。她向女主人聲稱坐騎失足，自己差點落水，手裡的盒子就這樣丟了。夫人惋惜失去藥膏，仍給騎士休養的地方。等到阿利耶伯爵進犯，康復的伊凡上馬迎戰，替收留他的夫人解了圍。","lostsalve"],
 ["騎士","blacklion",3,"牢門被石頭堵住後，黑獅怎麼出去？","撞破牆壁|躍過護城河|等人開門|挖出鑰匙","火已經點起，兩名青年準備處死露妮德。歐文上前應戰，對方也要求把獅子隔開。他把牠送進囚室，拿石頭堵住門。獅子聽見主人陷入苦戰，直接破牆而出，殺死兩名對手。歐文和露妮德回到泉邊，後來還帶夫人去了亞瑟宮廷。","lionward"],
 ["騎士","lionlitter",3,"伊凡用什麼載走受傷的獅子？","盾牌|馬車|披風|樹枝","三人要求獅子退開。牠起先聽命，直到主人被打得招架不住，才衝入戰圈。勝負翻轉，獅子也受了重傷。露奈特和夫人和解。伊凡仍不肯報出自己的本名。他把盾當成擔架，安置好無法隨行的獅子，帶牠一起求醫。","lionward"],
 ["王國","manycolours",2,"加雷斯回到比武場時，戒指還在誰手裡？","侍從|高文|傳令官|王后","加雷斯離場整頓頭盔，侍從請他喝水前先交出戒指，免得弄丟。等他喝完，匆匆戴盔上馬，少做了一件事。戒指仍在侍從手裡。對方正中下懷。少了變色的掩護，傳令官終於認出這位騎士，在場邊喊出了加雷斯的姓名。","bridechoice"],
 ["王國","fourthpass",3,"丁尼生筆下的死亡騎士卸下偽裝後是誰？","年輕的少年|年老的巫師|莉妮特|蘭斯洛特","一擊破開偽裝，裡頭露出年輕的臉。少年說，是哥哥們要他向亞瑟最強的騎士挑戰。他們根本不相信有人過得了前面幾關。城裡以歌舞迎接眾人。詩人卻留下兩種婚姻結局。舊故事把姊姊許給英雄，後來的說法選了和他走完這一程的莉妮特。","bridechoice"],
 ["王國","abbeykiss",3,"蘭斯洛特最後請求什麼，王后沒有答應？","臨別一吻|一封信|同行祈禱|一匹馬","臨別，他只求再吻一次。桂妮薇兒拒絕了。兩人分開走，誰也沒有把對方帶回原來的生活。蘭斯洛特在小堂遇見隱修士和貝德維爾，留下修行。多年後他與同伴徒步趕往修院，仍遲了一步。這次他護送的是王后的遺體。","abbeyguest"],
 ["王國","abbeymist",1,"誰在不知情時向桂妮薇兒抱怨王后？","見習修女|湖中夫人|高文|院長","桂妮薇兒藏身艾姆斯伯里，身旁只有一位年輕的見習修女。女孩不認得她，只想靠閒談和唱歌打發漫長的夜晚。話題繞到王國的興衰。女孩聽說一切好日子都讓王后斷送了。坐在燈邊的客人愈聽愈難受，又不願說明緣故。","abbeyguest"],
 ["王國","girdlethrow",3,"馬洛里筆下，貝德維爾投劍前做了什麼？","把劍帶繞在柄上|卸下寶石|折斷劍尖|以白布包住整把劍","第三次，貝德維爾把劍帶繞在柄上，盡力向水中央扔去。一隻手臂從水上接住劍，揮動三次，連劍一同沒入水下。國王聽完這番回報，立刻要他把自己背到岸邊。這一次，水上已有一艘小船在等。","thirdcast"],
 ["王國","moonbrand",2,"丁尼生的騎士擔心失去什麼？","能讓後人相信王國的物證|下一場比武的資格|城門鑰匙|自己的盾","第二次走回湖邊，他想得更遠。少了這把劍，人們怎會相信這樣的國王曾經活過？若把它安放在寶庫，日後還能讓人指著它說故事。他再次空手回去。亞瑟卻聽出這個受過自己恩惠的人還在違命。國王等得虛弱，連親自起身動手的話都說了出來。","thirdcast"],
 ["王國","hundredtapers",3,"隱修士如何知道墓中人的身分？","他並不知道|憑戒指辨認|有人交給他一封信|王后說出姓名","清晨，貝德維爾在小堂裡看到一座新墳。隱修士說午夜有一群女子送來遺體，留下百支蠟燭和百枚金幣，請他安葬。隱修士不知道死者是誰。貝德維爾認定是自己的君王，換下衣服，留下祈禱。敘事者則把無法確知的部分留給了後人。","vanishbarge"],
 ["王國","lastheadland",3,"目送黑船的貝德維爾最後看到了什麼？","新年的日出|一座新墳|燃燒的戰車|失而復得的劍","船駛遠了。貝德維爾爬上岩壁，想再望一眼。他耳邊彷彿有遠方群眾迎接君王的聲音，又不能確定那聲音究竟從哪裡來。天邊只剩一點愈來愈小的黑影，終於連黑影也看不見了。新年的太陽升起，留在岸上的騎士仍望著遠方。","vanishbarge"],
 ["英雄詩","netprice",2,"安德瓦利在網裡是什麼模樣？","狗魚|水獺|海蛇|巨鷹","洛基借來海中女神蘭的網，回到瀑布捕住一尾狗魚。魚說自己叫安德瓦利，受命運女神所迫，長久住在水裡。洛基要他交出財富。安德瓦利交出黃金，卻想藏住一枚戒指。洛基連最後這件東西都拿走了。","otterterms"],
 ["英雄詩","hartname",2,"西格爾德先用哪一種動物替自己取名？","雄鹿|灰馬|老鷹|巨狼","詩間的散文解釋，垂死者要是知道對手姓名，臨終的咒語便可能生效。少年先自稱高貴的雄鹿，又說自己沒有父母。法夫尼爾不信。少年終於說出自己是西格蒙德之子西格爾德。龍又追問，究竟是誰讓他做出這件事？","dragonvoice"],
 ["英雄詩","twigcouncil",2,"什麼讓西格爾德忽然聽懂鳥語？","舌頭沾了龍血|戴上頭盔|點燃樹皮|念了咒語","雷金切下兄長的心，喝過血，叫少年把心烤給他吃。自己躺下睡去。西格爾德見肉汁冒泡，伸指頭試熟，燙得把手指送進嘴裡。血沾到舌頭的一刻，枝頭上的鳥鳴變成了可以聽懂的話。","firetaste"],
 ["英雄詩","runecup",3,"哪裡可以刻下求勝的符文？","劍柄|井壁|鞋底|船帆","求勝的符文可以刻在劍柄上，還要兩次呼喚提爾。防人以酒欺騙的符文，則要落在飲角和手背。接下來，教誨從戰場走到產床、船身和療傷的手。西格爾德用劍把她放出來，如今得記住許多用劍也辦不到的事。","wakingrunes"],
 ["英雄詩","goosecry",3,"古德倫終於哭出來時，驚動哪種動物？","鵝|鹿|野兔|鮭魚","她低下頭，長髮鬆開，淚水落在膝頭。哭聲大得驚動院子裡的鵝。沉默終於有了出口。接下來說話的是古德倫自己。她唱起丈夫在眾人之中何等出色，也把詛咒投向令她失去丈夫的人。布倫希爾德聽見了她的話。","firstweeping"],
 ["英雄詩","grassmane",1,"格拉尼怎麼回答古德倫？","把頭垂向草地|踢開門|奔向河裡|嘶鳴三次","古德倫聽到馬匹回來，卻沒有看見西格爾德。她走向格拉尼，含著眼淚問牠。灰馬把頭垂到草上，牠知道主人已不在。她再去找兄弟。貢納爾低下頭，霍格尼才說出可以循著烏鴉叫聲找到他的地方。這首歌把尋人的路帶到戶外。","goldstitch"],
 ["英雄詩","quietheart",2,"第一顆心如何露出破綻？","顫抖不止|刻有符文|藏在盒裡|覆著金箔","貢納爾落入敵手。被問到藏金之處，他要求先把霍格尼的心拿來。眾人找了另一個人希亞利，拿他的心試圖蒙混過去。貢納爾看見盤中還在顫抖的心，便說這一定是希亞利的。若仍在胸膛裡，只怕抖得更厲害。","goldrefusal"],
 ["英雄詩","brokenkeel",1,"誰改動了古德倫留下的警告？","溫吉|貢納爾|霍格尼|柯斯特貝拉","阿特利打算對付妻子的兄弟。古德倫察覺後刻下符文，託人送去。使者溫吉動過那些字，讓邀請看來像是好事。酒宴上，兄弟答應赴約。到了夜裡，霍格尼的妻子柯斯特貝拉借著火光細讀，發現字跡和她所知的古德倫不大相稱。","changedrunes"],
 ["經典中的使者","namesclay",2,"天使說自己的知識從何而來？","受過的教導|園外的旅行|星象|一本藏書","那些事物被放在天使面前，要他們說出名稱。天使承認，自己所知道的，只限於受過教導的部分。阿丹奉命把名字一一說給他們聽。接下來，眾天使遵命俯伏，唯獨易卜劣斯自高，拒絕照做。","namedtree"],
 ["經典中的使者","leafcover",2,"誘惑者在〈高處章〉如何取信兩人？","向兩人起誓|獻上金銀|使河流倒轉|刻下石碑","兩人可以任意取食，唯有一棵樹不得靠近。誘惑者向兩人耳語，聲稱設下禁令，是怕他們成為天使，或從此長生。他還向兩人起誓，表示自己誠心為他們好。兩人嘗了樹上的果實，立刻看見原來遮蔽的身體，急忙取葉片往身上貼。","namedtree"],
 ["經典中的使者","claygates",3,"〈石谷章〉提到火獄有幾道門？","七道|三道|九道|十二道","易卜劣斯自己先留了一個例外，承認有一群純誠的僕人不在計畫之內。真主接著指出，他能影響的是那些跟從他走入歧途的人。經文把這條路帶到火獄門前。那裡共有七道門，每一道各有分定的一群人。","tworespite"],
 ["經典中的使者","fireboast",2,"易卜劣斯說自己由什麼受造？","火|泥|水|冰","真主問他，是什麼阻止他向自己親手造的人俯伏，究竟是自高，還是自以為地位果真超然。他以火與泥回答。自己由火受造，人由泥受造，照他的算法，前者當然高於後者。隨之而來的是逐出的命令。","tworespite"],
 ["經典中的使者","forgotgrain",2,"〈塔哈章〉裡的長生還配上什麼？","不衰的王權|無盡的酒|會飛的船|一座金城","園裡免於飢餓與赤裸，也免於乾渴與日曬。誘惑者卻向阿丹提出另一幅前景，問他願不願意知道長生之樹與不衰的王權在哪裡。兩人吃了樹上的果實，首先遇到的正是先前不必擔心的赤裸。他們開始取園裡的樹葉遮身。","twopromises"],
 ["經典中的使者","babylonlesson",2,"哈魯特與馬魯特先告訴求學者什麼？","這是一場考驗|要先獻金|要先過河|必須保密","每逢有人要向他們學習，兩位都先聲明自己是一場考驗，勸求學的人守住信仰。求學者聽完警告，仍從中學去一種足以離間夫妻的本事。課堂上的告誡和學成之後的用途，就這樣並列在同一節裡。"],
 ["經典中的使者","calfhands",1,"哪個細節讓易卜拉欣起疑？","客人沒伸手吃飯|客人沒帶禮物|門突然關上|牛犢走失","眾使者來到易卜拉欣家中，彼此問安。主人很快就端來一頭烤牛犢，想用這頓飯招待遠客。食物送到面前，他卻發現客人沒有伸手去取。主人感到陌生而生疑，心裡漸漸害怕起來。","calfguest"],
 ["經典中的使者","guestmark",2,"〈播種者章〉中妻子的動作是什麼？","拍自己的臉|掀開帳幕|指向手杖|翻開書","客人請他別怕，還報信說他會有一個富於知識的兒子。妻子驚呼著走上前，拍了自己的臉。她說自己又老又無法生育。客人卻告訴她，這話來自她的主，祂有智慧，也知道一切。","calfguest"],
 ["經典中的使者","morningdoor",3,"〈呼德章〉的訪客約定了什麼時刻？","清晨|正午|日落|朔月","使者要魯特趁夜帶家人離開，囑咐不要回頭，又說他的妻子將遭遇城中人同樣的命運。約定的時刻是早晨。使者反問，清晨難道還遠嗎？命令到來時，城被翻覆，帶有記號的石頭接連落下。","lastfamily"],
 ["經典中的使者","lotatback",2,"〈石谷章〉要求魯特走在哪裡？","家人後面|隊伍最前方|城牆上|兩人中間","使者要他在夜裡帶家人上路，自己跟在隊伍後面。沒有一個人可以回頭，大家要向指定的地方走。魯特得到的消息還包括最後期限。到了早晨，這群人就要被連根拔除。","lastfamily"],
 ["經典中的使者","sanctuaryfood",2,"誰向宰凱里雅解釋食物的來處？","麥爾彥|戴勝|大衛|女王","麥爾彥身旁已有食物。宰凱里雅問是從哪裡來的，她回答，給養來自真主，祂願給誰，就能不計數量地賜給誰。宰凱里雅就在那裡向自己的主祈求，希望也能蒙賜善良的後代。","signofsilence"],
 ["經典中的使者","whitespeech",3,"〈麥爾彥章〉用什麼方式計算老人沉默的時間？","三夜|七個月|四十天|一年","他身體無恙，卻將連續三夜不能對人說話。從禮拜處出來，他便以手勢示意族人早晚讚頌。經文越過生產的過程，直接呼喚葉哈雅，要他堅守經典。那個曾在密禱裡被盼望的孩子，年幼時便獲賜智慧。","signofsilence"],
 ["經典中的使者","castpens",2,"眾人用什麼決定女孩的監護人？","筆|弓箭|白石|銀幣","眾人為誰該監護麥爾彥爭執，各自投下手中的筆來決定。這一小段回憶，把成年女子帶回尚待人照料的歲月。接著天使再度呼喚她的名字，告訴她將得到來自主的一句話，孩子名叫麥爾彥之子麥西哈爾撒。","maryvoice"],
 ["經典中的使者","palmsilence",2,"麥爾彥搖動樹幹，什麼落了下來？","熟棗|橄欖|石榴|無花果","懷孕後，她退到遠處。陣痛迫使她靠在椰棗樹幹旁，她痛苦得希望自己早已被人遺忘。下方有聲音告訴她別難過，腳下已有溪水。只要搖動樹幹，熟棗便會落下。她可以吃喝安歇，遇見人時則要表示自己已許願守默。","maryvoice"],
 ["經典中的使者","twoblasts",1,"〈隊伍章〉號角再響，眾人如何？","站起張望|立刻睡去|奔往山上|建造方舟","經文先描寫大地與被捲起的諸天。號角一響，天地間的眾生都倒下，只有真主意欲留下的例外。號角再度吹響，眾人忽然站起來張望。這段沒有說出吹號者的名字，伊斯拉菲爾的名字見於後來的傳統。","hornbook"],
 ["經典中的使者","rightpage",2,"誰急著請人閱讀自己的記錄？","右手接過的人|左手接過的人|守門者|傳信的鳥","有人用右手接到自己的記錄。他不但願意打開，還迫不及待招呼旁人來讀，說自己早就知道有一天得面對清算。他得到滿意的生活。高處的花園裡，果實低垂在手邊，過去所做的事在此得到了回報。","hornbook"],
 ["經典中的使者","twoscribes",1,"〈戛弗章〉寫兩位記錄者在何處？","人的左右|城門兩側|河的上下游|寶座上方","造人的主知道人心底的低語。經文用頸部的血管作比，寫出這份接近，接著描述左右各有一位接收記錄者。人只要說出一句話，身邊便有準備妥當的守望者。這段把看不見的心念和已經說出口的話放在一起。","guardbook"],
 ["經典中的使者","scatteredstars",1,"〈破裂章〉開頭有什麼景象？","星辰散落|大海結冰|飛鳥築巢|道路變平","天空裂開，星辰四散，海水奔湧，墳墓裡的東西被翻了出來。經文把這四幅景象接在一起，直到最後才說它們對一個人意味著什麼。到那時，每個靈魂都會知道自己先前做了什麼，又把什麼留在身後。","guardbook"],
 ["經典中的使者","wormstaff",3,"什麼使精靈發現蘇萊曼已死？","手杖被蛀蝕|大盤碎裂|鳥帶回信|女王宣告","蘇萊曼的死期已到，精靈卻沒有察覺。直到一隻地上的蟲蛀蝕他的手杖，他的身體才倒下來。精靈終於明白，假使自己真能知道幽隱的事，早就不必繼續忍受這份苦工。顯出他們所知有限的，正是一根撐不住重量的木杖。"],
 ["經典中的使者","antwarning",2,"遲到的哪一種鳥帶回了遠國消息？","戴勝|烏鴉|信鴿|白鷺","接著他檢視飛鳥，發現看不到戴勝。他揚言要處罰牠，除非牠能拿出明確的理由。戴勝很快回來，先說自己知道一件國王還不知道的事。牠從賽伯邑帶回可靠的消息，那裡有一位擁有宏偉寶座的女王。"],
 ["經典中的使者","glassfloor",3,"女王把什麼當成深水？","玻璃地面|寶座|宮牆|銅鏡","女王被問到自己的寶座是否如此。她沒有貿然斷定，只說很像就是那一座。接著她受邀走進宮殿，卻以為前方有一片深水，露出了小腿。蘇萊曼說明，地面鋪的是光滑玻璃。女王承認自己曾經虧負自己，表示要和蘇萊曼一起歸順眾世界的主。"],
 ["經典中的使者","silverfloor",3,"《撒母耳記下》記載大衛用什麼買牛和打穀場？","五十舍客勒銀子|六百舍客勒金子|三十袋麥子|一座葡萄園","迦得叫大衛到打穀場築壇。亞勞拿迎上前，願把牛和打穀器具都給王，連燒祭物的木材也準備好了。大衛堅持不願以自己分文未付的東西獻祭。他用五十舍客勒銀子買下打穀場和牛，在那裡築壇獻祭，瘟疫止住了。","floorpriceking"],
 ["經典中的使者","campdawn",2,"希西家在哪裡攤開威脅信？","上主的殿|亞述軍營|河岸|打穀場","亞述王再派使者，把遭他祖先毀滅的地方一一列出，問耶路撒冷憑什麼相信自己能逃過一劫。希西家讀完信，親自走進聖殿，把信攤在上主面前。他承認那些國家確實遭了毀滅，又求上主垂聽並察看這封信。","twocamps"],
 ["經典中的使者","wildcompany",2,"馬可特別提到耶穌在曠野和誰在一起？","野獸|漁夫|祭司|商隊","聖靈立刻把他催到曠野。他在那裡四十天，受到撒但的試探。馬可沒有在這裡列出一場場問答。短短的敘述把另外兩群身影留在他周圍。他和野獸在一起，又有天使服事他。整段到此便收住了。","wildvoices"],
 ["經典中的使者","templelast",3,"路加把最後一次試探放在哪裡？","聖殿高處|湖上|王宮|井邊","魔鬼讓他站上聖殿高處，叫他往下跳。這次魔鬼也引用經文，說天使會奉命保護他，用手托住他，免得腳碰到石頭。耶穌答覆不可試探主。路加寫魔鬼暫時離去，等候時機。那雙承諾托住人的手，只出現在試探者引用的話中。","highplaces"],
  ["愛爾蘭傳說","towerpin",3,"什麼東西鬆脫，讓嬰兒滑入海中？","包布的別針|牛的韁繩|窗上的鎖|船邊的網","艾絲妮生下一子。巴羅命人用布包住孩子，別上一根針，扔進海流。途中針掉了，嬰兒滑入海裡。押送的人以為差事已了，比羅格卻把孩子救回來，交給基安。由養母塔爾蒂養大的男孩，就是魯格。"],
  ["愛爾蘭傳說","manyarts",2,"守門人聽完最後一問，王拿什麼考驗魯格？","棋盤|長弓|織機|金杯","魯格請守門人回去打聽，裡頭可有誰能兼做這一切？若有，他立刻就走。努阿達聽完請人拿來棋盤。門外的青年一局也沒輸，這才獲准入席。","arttest"],
  ["愛爾蘭傳說","fieldstones",3,"誰親口告訴魯格凶手的身分？","腳下的大地|獵犬|鐵匠|渡船人","大地一再把遺體送回來，直到第七次才肯收下。等不到父親歸隊的魯格沿路尋來，腳下的土地親口說出凶手和經過。魯格掘出父親，吻了他三次，再立起刻有名字的石頭。"],
  ["愛爾蘭傳說","pricechain",2,"解釋每件寶物的來歷前，兄弟已經做了什麼？","立誓付清命價|帶回獵犬|殺死守山人|借到一張網","布萊恩不肯承認，卻願照殺人的規矩付命價。魯格列出蘋果、豬皮、矛、車馬、豬、幼犬、烤肉叉，還要在山上喊三聲。兄弟請國王與首領見證，答應逐項交清。"],
  ["愛爾蘭傳說","orchardflight",3,"為了躲避魚鷹，三兄弟變成了什麼？","天鵝|鮭魚|野兔|水獺","國王的三個女兒變成魚鷹，追到海面，向他們前後打出閃電。眼看羽毛都要燒起來，布萊恩再揮法杖。三隻天鵝一頭鑽進海裡，追兵離開，兄弟才回到船上。"],
  ["愛爾蘭傳說","poetsfee",2,"布萊恩要求看國王量金，真正要搶的是什麼？","豬皮|金秤|王冠|金幣","國王拒絕割愛，願意用那張皮裝滿三次黃金作酬勞。布萊恩堅持親眼看人量金，還請先替兩個弟弟量。寶庫一開，他趁機搶皮。衝突蔓延到宮中，國王死在他手裡。"],
  ["愛爾蘭傳說","houndransom",3,"布萊恩要用什麼換走幼犬？","活著的國王|七頭豬|一把琴|國王的女兒","岳父勸說無效，雙方交戰。布萊恩捉住國王，活著帶到埃薩爾面前，直說這比殺他三次還難。幼犬終於交出，國王獲釋，兩邊講和。船上的寶物已夠魯格迎戰，但賠償還沒付完。"],
  ["愛爾蘭傳說","lastshouts",3,"格雷戈里夫人筆下，圖倫想借回什麼？","豬皮|烤肉叉|寶劍|蘋果","兄弟帶傷返鄉，父親圖倫把叉交給魯格，請借豬皮醫治兒子。魯格拒絕。布萊恩親自去求，魯格連滿地黃金也不肯換。布萊恩回到兩個弟弟中間躺下，三人同時斷氣。圖倫哀哭而死，父子合葬。","fineend"],
  ["愛爾蘭傳說","appleplea",3,"喬伊斯筆下，圖倫為兒子求的是什麼？","蘋果|豬皮|金杯|幼犬","返航時，弟弟們請布萊恩扶他們看故鄉。船靠岸，父親接過烤肉叉，趕赴塔拉求取能治傷的蘋果。魯格拒絕了圖倫，也拒絕了親來求情的布萊恩。三兄弟死在一起，圖倫與女兒也倒在他們身上。","fineend"],
  ["愛爾蘭傳說","ninewaves",2,"阿默金裁定船隊該退出多遠？","九道浪|一箭之遠|海平線外|三天航程","島上的統治者說來客趁他們沒有準備便闖入。雙方請阿默金裁斷。他要自己人先回船上，退出九道浪遠，再試著登岸。島上的人答應了，盤算只要讓船重回海上，便能借風浪把它們推走。"],
  ["愛爾蘭傳說","flowersea",2,"瑪納南在船隻經過的地方看見什麼？","開花的平原|堆滿盔甲的海灘|結冰的河道|鹽礦","海神瑪納南駕車迎來。他聽布蘭說船正越過澄澈的海，便告訴旅人，從車上望出去，這裡滿地紅花。等布蘭抵達女子之國，岸上一團線球黏住他的手，連船帶人被牽進港。"],
  ["愛爾蘭傳說","truthcup",3,"金杯碎裂後，什麼能讓它復原？","三句真話|一首哀歌|一勺井水|九顆金果","主人唱得他入睡。再睜眼，妻兒全在席間。主人又示範金杯怎樣因三句假話裂開，再因真話復原。來人正是瑪納南。國王翌晨在塔拉醒來，身邊有家人、金杯，還有那根曾讓人忘掉離別的樹枝。"],
  ["愛爾蘭傳說","kingcart",3,"為了不讓康納爾跟上，少年打壞了什麼？","車軛|車輪|馬鞍|箭筒","到了邊境，康納爾不放心，駕車追上來照看。少年卻想，有這樣的高手跟著，立功哪還輪得到自己？他撿起一顆圓石，瞄準旁車的軛。石子飛出，木軛斷成兩截，護送者從馬頭上方摔了出去。","armday"],
  ["愛爾蘭傳說","leapbridge",2,"跨越斯卡哈的橋，第一躍該落在哪裡？","橋脊中央|對岸城門|峽谷底部|橋側的船","橋的兩端低，中央高。庫丘林在這一頭看見費迪亞德和其他少年正打球，便問斯卡哈來授課時怎樣過橋。眾人說，第一躍必須落在最高的橋脊，第二躍才落到對岸，失足就直墜谷底。"],
  ["愛爾蘭傳說","mistcloak",3,"瑪納南在芬德與庫丘林之間抖開什麼？","斗篷|漁網|戰旗|鳥翼","艾梅爾帶著侍女前來質問。芬德願意退出，艾梅爾聽了反倒不忍相逼。海神瑪納南接走芬德，庫丘林悲傷得在野外露宿。眾人設法安撫夫妻倆，海神又悄悄在芬德與庫丘林之間抖開斗篷，抹去兩人的回憶。"],
  ["愛爾蘭傳說","wristrim",3,"什麼信物讓父親確定了少年的身分？","腕上的金環|頸上的牙飾|鞋底的刻字|腰間短刀","庫丘林抱起受傷的孩子，才看清他腕上的金環。那是自己留給艾芙、要她交給兒子的信物。孩子請父親把老師常說的英雄逐一指給他看。父親一一叫出名字，眾人和少年相識，也在此刻向他道別。"],
  ["愛爾蘭傳說","bloodford",3,"戰車上的武器落地，馬又出現什麼異狀？","流下血淚|口吐人言|長出翅膀|一夜變白","馬匹一反常態，眼裡流下暗紅的淚，兵器也落到腳邊。過河時，一名女子俯身洗濯死者的衣物，溪水全紅了。庫丘林明白她洗的正是自己的戰利品與裝備，卻仍駕車往前。"],
  ["愛爾蘭傳說","uprightsigh",2,"預言中的前兩位王指的是誰？","戰馬和御者|兩位兄弟|敵我雙方主帥|國王和王儲","輪到盧加投擲，他先質問預言為何沒有應驗。對方說，馬中之王、御者之王已先後中槍，還剩英雄之王。盧加的矛越過人群，這次正中庫丘林。"],
  ["愛爾蘭傳說","fourgraves",3,"黛爾德拉希望墓中容納多少人？","四人|一人|兩人|三人","一位有家仇的外鄉人接下行刑的差事。弟弟們爭著先死，納歐斯提出用海神所贈的劍，一擊結束三條性命。黛爾德拉唱著往日的生活，請掘墓人留出第四個位置。她倒在納歐斯身旁，石塚蓋住了四人。","redbranch"],
  ["愛爾蘭傳說","windowgame",2,"喬伊斯筆下，葛蘭妮初次動心的場合是？","球賽|獵鹿|彈琴|海戰","她讓侍女把飲角遞給芬恩，又送到父母和其他客人手中。飲過的人紛紛睡去。她才走向迪爾姆德，說起自己有天在高窗前看球，見他拿過旁人的球棍，下場一連攻進三球，從此記住了他。","firstsight"],
  ["愛爾蘭傳說","twoshafts",1,"誰用斗篷先帶走了葛蘭妮？","安格斯|芬恩|奧斯卡|歐辛","迪爾姆德築起圍障，留下七道朝向不同的窄門。芬恩發現行蹤，分兵把守。養父安格斯來到裡頭，張開斗篷，讓兩個人各藏一邊。迪爾姆德只肯讓葛蘭妮跟他走。","gatecount"],
  ["愛爾蘭傳說","halfwell",3,"喬伊斯筆下，芬恩第三次取水走到哪裡，傷者便死去？","還不到半路|剛好走完一半|已經抵達身邊|已經走回井邊","第一捧水從指間漏掉，第二次芬恩想到葛蘭妮，又讓水流走。奧斯卡當面威脅他，若不救人，兩人只有一個能活著下山。芬恩第三次快步趕回，還沒到半路，迪爾姆德已經垂下頭去。","wellsend"],
  ["愛爾蘭傳說","mayverse",2,"老師最先從哪裡看出芬恩的改變？","眼神|聲音|步伐|衣服","老師請芬恩把魚烤好，囑咐不許偷吃。少年端魚回來，菲涅加斯發覺不對勁。方才還是一雙年輕人的眼睛，如今看他的卻像一位智者。芬恩說自己翻動烤魚時燙到了拇指，便把指頭放進嘴裡。","salmonpoet"],
  ["愛爾蘭傳說","bronzetip",2,"芬恩用什麼抵禦催眠般的琴聲？","青銅矛尖|蜂蠟|牛皮鼓|銀鈴","父親的舊部交給他一支深色青銅矛，矛尖包在皮套裡。芬恩鬆開繫帶，繞著城牆巡行。霧裡傳來令人沉醉的琴聲，他也聽得出神，直到影子逼近，才猛然揭開皮套，把金屬貼上額頭。","harpcase"],
  ["愛爾蘭傳說","valleyboy",2,"長髮男孩在樹下時，布蘭與斯科朗在做什麼？","擋住其他獵犬|追逐母鹿|帶領黑衣人|叼來食物","芬恩帶著兩犬找了七年，始終不見她。後來一場圍獵中，眾犬在大樹下搶著撲向一名長髮男孩，只有布蘭和斯科朗朝外奮力抵擋。戰士把孩子帶回家，芬恩默默端詳他的臉。","deerchild"],
  ["愛爾蘭傳說","oakreturn",3,"歐辛衰老時，原本的劍變成什麼？","橡木杖|牧笛|馬鞭|犁頭","站起來的已是白鬚老人。鮮亮衣裳成了粗布，金柄劍也成了一根橡木杖。他與帕特里克相遇，把餘生留給芬尼亞的故事。至於和妮芙一起度過的三百年，他很少提，恍若只有一夜。","groundyears"],
  ["特洛伊戰爭","amazonveil",2,"誰送來了催女王出戰的夢？","雅典娜|赫拉|曙光女神|海倫","雅典娜送了一場夢，叫夢中的形影假扮她的父親戰神阿瑞斯，慫恿她迎戰阿基里斯。醒來的女王披甲上馬，帶著守軍一路把希臘人逼了回去，直到兩位強敵從海邊趕來。","warqueen"],
  ["特洛伊戰爭","weddingsteel",3,"哪位國王為誤殺同伴的女王淨罪？","普里阿摩斯|忒修斯|米諾斯|珀琉斯","沿著誤殺那一支讀下去，替彭忒西勒亞主持淨罪的是普里阿摩斯。她替他的城市作戰，終於死在阿基里斯手下。殺她的人在她死後愛上她，又殺了取笑自己的同袍。","warqueen"],
  ["特洛伊戰爭","dawnwings",3,"墓上盤旋的鳥從何而來？","哀悼門農的隨從|海邊的礁石|敵軍的箭羽|戰車的碎片","整夜過去，曙光女神仍不肯離開，拉車的馬焦躁地踏著地。宙斯的雷聲震動大地。隨從埋葬了王，女神把這些哀哭的人變成鳥，讓牠們在墓上盤旋。","memnonbirds"],
  ["特洛伊戰爭","ashflock",2,"奧維德讓鳥群從什麼地方出現？","火葬的煙|海神的浪|神殿的屋頂|王后的袖口","她說自己在人間少有廟宇，今天也無意討取祭壇，只想替兒子求一點榮譽。宙斯點頭。火葬的煙聚成形體，先像一隻鳥，接著真的拍動翅膀，更多同類跟著飛出。","memnonbirds"],
  ["特洛伊戰爭","cloudarrow",3,"阿波羅回到傷者附近取走什麼？","射出的箭|腳上的護具|長矛|盾牌","阿波羅又把箭取走，不讓神的兵器遺落。傷者卻沒有立刻倒下。他又殺了幾個衝上前的敵人，最後一聲威嚇仍教對手退縮，直到他再也站不住。","whoseshot"],
  ["特洛伊戰爭","bodyguard",2,"誰在大埃阿斯肩負遺體時擋住追兵？","奧德修斯|門農|赫克托耳|帕里斯","兩軍為了遺體交戰。大埃阿斯殺了格勞科斯，把鎧甲交給別人送回船邊，自己扛起阿基里斯，在飛矛間穿過敵陣。奧德修斯替他抵擋撲過來的追兵。","whoseshot"],
  ["特洛伊戰爭","silvernest",3,"金瓶裡又安放了什麼？","裝骨的銀匣|競賽的鐵餅|海中的石頭|戰馬的韁繩","忒提斯交出酒神昔日所贈、由火神製作的金瓶。裝著遺骨的銀匣被安放進去。希臘人在海峽邊的岬角堆起高墳，留在船旁的兩匹神馬也在流淚。","urnmates"],
  ["特洛伊戰爭","seamarker",2,"神與人哀悼幾晝夜後才舉行火葬？","十七|三|九|三十","神和人一共哀悼了十七個晝夜。第十八天，他們把英雄交給火焰。步兵和車馬繞著柴堆，兵器鏗鏘作響。到了清早，眾人才用酒與油收拾白骨。","urnmates"],
  ["特洛伊戰爭","prizesheep",1,"誰受邀評判兩位爭甲者？","特洛伊俘虜|海中仙女|船上的水手|諸神的使者","大埃阿斯和奧德修斯站出來，旁人卻不願開罪其中一個。涅斯托耳提議，讓被俘的特洛伊人判斷，敵軍究竟最怕誰，誰在搶救阿基里斯時立下大功。","ajaxgrave"],
  ["特洛伊戰爭","burialvote",3,"誰以昔日對手的身分請求安葬埃阿斯？","奧德修斯|墨涅拉俄斯|阿伽門農|帕里斯","墨涅拉俄斯和阿伽門農先後反對安葬。埃阿斯的弟弟據理力爭，最後奧德修斯也來勸統帥，私人恩怨不能抹去對手的英勇。阿伽門農終於允許舉行葬禮。","ajaxgrave"],
  ["特洛伊戰爭","secondfit",1,"誰答應交出自己贏得的武裝？","奧德修斯|狄俄墨得斯|赫淮斯托斯|普里阿摩斯","奧德修斯與狄俄墨得斯渡海去找阿基里斯的兒子。預言指向這個少年。奧德修斯除了許下榮譽，還答應把自己贏來的全副武裝送還給他。","soninbronze"],
  ["特洛伊戰爭","proudshade",2,"少年待在木馬裡，一直催促什麼？","打開出口|放下長矛|返回小島|傳信給父親","奧德修斯說，這孩子在軍議上很有主見，戰場上更搶著上前。躲進木馬以後，其他將領有人擦淚，有人全身發抖。少年手握住武器，反覆催他打開出口。","soninbronze"],
  ["特洛伊戰爭","cavewelcome",2,"誰平息了弓手最初的怒氣？","雅典娜|海倫|赫拉|卡珊德拉","他認出了奧德修斯和狄俄墨得斯，立刻搭箭。雅典娜平息了他的怒氣，讓他聽完兩人的話。他們保證回軍中就有醫治的機會，又把從前的苦難歸給命運。","bowvoyage"],
  ["特洛伊戰爭","bowchoice",3,"誰的現身讓弓手自願改變航向？","赫拉克勒斯|奧德修斯|帕里斯|阿基里斯","就在他們要出發時，當年贈弓的赫拉克勒斯現身，預告弓手將在特洛伊治好傷，射殺帕里斯。他還叮囑兩人互相守護。這一次，弓手自己答應轉向戰場。","bowvoyage"],
  ["特洛伊戰爭","pineashes",3,"夜裡哪位神看著俄諾涅趕路？","月神|太陽神|海神|酒神","夜裡，俄諾涅再也待不住。她翻過平日害怕的險坡，月神看見她，也想起自己的愛人。她趕上火葬，跳入火中。兩人的骨灰終於被收在同一座墳裡。","oenonehill"],
  ["特洛伊戰爭","latedrug",1,"誰教會俄諾涅預見未來？","瑞亞|赫拉|海倫|卡珊德拉","帕里斯原來娶的是河神之女俄諾涅。她從瑞亞學到預見未來的本事，勸他別去接海倫。他不聽，她只好囑咐他，哪天受了傷一定要回來，只有她能醫治。","oenonehill"],
  ["特洛伊戰爭","emptytomb",3,"孩子們的空墓前，誰還活著？","拉奧孔|兩個兒子|赫克托耳|帕里斯","蛇吞下兩個孩子便消失了。城中人為他們築起一座空墓，失明的父親在墓前流淚。人們後來拿他的遭遇，去嚇阻另一個看穿木馬的人卡珊德拉。","serpentfather"],
  ["特洛伊戰爭","bronzerattle",3,"木馬進城時卡住幾次？","四次|一次|兩次|七次","巨蛇躲到雅典娜像的盾下。眾人認定拉奧孔是因擲槍冒犯聖物而死，於是拆開城牆迎馬。木馬四次卡在門檻，四次傳出兵器聲，他們還是把它推進城裡。","serpentfather"],
  ["特洛伊戰爭","pinebrand",2,"卡珊德拉從哪裡抽出燃燒的松木？","爐中|船頭|祭司的手裡|城門上","旁人拿拉奧孔的下場恫嚇她。她從爐中抽出燃燒的松木，另一手提著雙刃斧，直奔木馬。只要把木板劈開或點著，誰還需要相信預言？","outsidehorse"],
  ["特洛伊戰爭","borrowedvoices",2,"海倫繞木馬時模仿誰？","將領的妻子|海上的水手|特洛伊的祭司|王宮的守衛","墨涅拉俄斯卻想起另一個夜晚。海倫由得伊福玻斯陪著，在木馬外繞了三圈，喊出希臘將領的名字。叫到誰，她就模仿誰的妻子，連在裡面等候的丈夫也幾乎信了。","outsidehorse"],
  ["特洛伊戰爭","lastrequest",2,"老王希望自己在哪一次出行時就已死去？","贖回赫克托耳時|迎接門農時|前往斯巴達時|觀看比賽時","老王沒有求饒。他說自己看過的災難已經夠多，情願當年到阿基里斯帳中贖回赫克托耳時，就死在那裡。當時父親留他一命，才讓他活到今天看著故城燃燒。","altarreply"],
  ["特洛伊戰爭","weakspear",3,"老王的矛碰到了什麼？","盾牌|城門|馬車|船舷","老人擲出的長矛打在盾上，連盾心都刺不穿。少年把他拖到祭壇旁殺死。目睹這一切的埃涅阿斯猛然想起安喀塞斯，他離開家時，父親也已經這麼老了。","altarreply"],
  ["特洛伊戰爭","towerchild",3,"詩人用哪種動物比喻安德洛瑪刻？","失去幼犢的母牛|返巢的燕子|離群的羊|海中的魚","詩人把母親比作失去幼犢的母牛，在崖邊來回哀鳴，才轉身又遇上猛獸。安德洛瑪刻連留在原地哀悼的自由也沒有，敵人把她帶走做俘虜。","childshield"],
  ["特洛伊戰爭","littleshield",2,"誰留下盾牌給孩子作葬具？","安德洛瑪刻|海倫|卡珊德拉|雅典娜","母親吻別孩子，隨後就得登船。她請求別把赫克托耳的盾帶往敵人的新家，讓它留在特洛伊，好盛放兒子的遺體。傳令官替孩子洗去血跡，帶他來見祖母。","childshield"],
  ["特洛伊戰爭","threewalkers",3,"誰出聲制止希臘人攻擊這一家？","卡爾卡斯|普里阿摩斯|墨涅拉俄斯|帕里斯","卡爾卡斯叫希臘人住手，別把武器擲向埃涅阿斯。他指出這個人把父親和兒子看得比黃金還重。士兵聽從先知，讓這一家人從敵人面前過去。","fleeinghouse"],
  ["特洛伊戰爭","lostfootfall",3,"埃涅阿斯回城找誰？","克瑞烏薩|海倫|赫卡柏|安德洛瑪刻","他把老小交給同伴，披甲回城，穿過失火的街道呼喊妻子。她的幻影現身，說他還有漫長的航行，請他照顧兩人的孩子。他三次想抱住她，雙手都只穿過了空氣。","fleeinghouse"],
  ["特洛伊戰爭","cliffgrip",1,"雅典娜最先擊碎的是什麼？","船身|城門|祭壇|石橋","雅典娜記得卡珊德拉在神殿遭遇的暴行。希臘船隊離岸以後，風暴在海上追上他們。女神將雷電擲向小埃阿斯的船，船身當場裂開。","brokenrock"],
  ["特洛伊戰爭","rockboast",3,"海神用什麼劈開岩石？","三叉戟|斧頭|長矛|雷電","小埃阿斯說，即使諸神想淹死他也辦不到。波塞冬聽見，舉起三叉戟劈開岩石。一半留在原地，他站的那一半卻翻進了海裡，連人一起沒入水中。","brokenrock"],
  ["佛本生故事","rainproof",2,"什麼人布置了雨後的假象？","夜叉|船夫|國王|牧羊人","荒漠中的夜叉把車弄得滿是泥，讓隨從捧著蓮花，勸第一隊倒掉沉重的水。青年照辦。那一夜，口渴得走不動的人和牛都成了夜叉的食物。","raintrain"],
  ["佛本生故事","mudwagon",3,"第二隊留下了哪樣重物？","水罐|整桶魚|金色王座|一袋羽毛","另一隊也有人想把水罐扔掉。商人反問，誰聽過這裡有湖，誰看見了雨雲？他叫大家連一點水也得留下。到了失事的地方，他和幾位頭領拔劍守夜，天亮才換上好車離開。","raintrain"],
  ["佛本生故事","sandflag",2,"什麼線索讓領隊決定挖井？","一叢草|一面旗|一口空罐|一座塔","菩薩看見一叢吉祥草，叫人在下面挖井。挖到石層，眾人丟下工具。他親自下井伏在石上，聽見了水在底下流動。","sandwell"],
  ["佛本生故事","secondhammer",3,"井口最後多了什麼？","一面旗|一盞燈|一尊牛像|一段圍牆","第一下沒把石頭敲開。男孩想到牛和人都等著喝水，又高高舉起鎚子。這一回他得趕快爬出井口，免得被湧水淹到。商隊留下一面旗，讓後來的人也找得到井。","sandwell"],
  ["佛本生故事","goldscale",2,"第二人拿什麼付船費？","八枚小錢|一只金碗|五百匹馬|一對耳環","第二個商販坦白說出碗的價值，自己付不起。祖孫仍願成交。他交出五百錢和等值的貨物，留下扁擔、袋子與八枚渡河的小錢。","seribowl"],
  ["佛本生故事","tintrinket",1,"誰堅持讓第二個商人看看碗？","孫女|船夫|祖父|國王","女孩想要飾物。祖母說家裡只剩一只髒碗。第一個商人看出碗是金的，先說一文不值，準備過一會兒再來討。","seribowl"],
  ["佛本生故事","ricecity",3,"新官把郊外土地也算進了什麼的價錢？","一份米|一袋鹽|一條河|一匹布","新官把一份米估成整座波羅奈城，還算上郊外的土地。大臣拍手嘲笑，一面稱讚他真配得上這位君王。國王臉上掛不住，只好重新任用原來的估價官。","measureking"],
  ["佛本生故事","ricecourt",2,"誰親口追問了米價？","國王|守門人|獵人|王子","舊官教馬商送一份禮，請對方替米也估個價。馬商稟告國王，馬價他已明白，只求陛下替他問清楚這份米值多少。","measureking"],
  ["佛本生故事","sundebt",3,"哪位弟弟是長兄先選的？","日王子|月王子|馬商|獵人","只許帶走一人，他選了日王子。為了王位出走的人，若丟下可能繼位的弟弟，誰肯相信他清白？水怪敬服，交還兩人。佛陀把日王子指認為阿難，月王子為舍利弗。","sunpond"],
  ["佛本生故事","twofootprints",2,"精靈扮成什麼人接近長兄？","樵夫|車夫|船夫|國王","池中的精靈問善良的仙靈像什麼。日王子說像日月，月王子說像天空。長兄找到池邊，認出樵夫打扮的精靈，把答案放在人的心念與待人方式上。","sunpond"],
  ["佛本生故事","midnightdeer",2,"美鹿選在何時通過危險地帶？","午夜|破曉|中午|黃昏","褐鹿在村口穿行，連晨昏都不避。獵人沿路攔截。美鹿等到半夜才動身，繞過村口，把整支隊伍帶進山林。","deerroad"],
  ["佛本生故事","fielddetour",3,"回程時，褐鹿身後還有誰？","少數倖存的鹿|原來的整群鹿|一隊馬商|兩頭大象","田地已經收割，回程路旁的村子還在。美鹿帶著原班同伴回來。褐鹿又選了白天，仍從村邊經過，到森林時身後只剩零星幾頭。","deerroad"],
  ["佛本生故事","leafborder",3,"什麼東西成了田地的界線？","繫起的葉子|石牆|火把|竹籠","無人敢傷鹿，農田卻遭殃。國王堅持守約。鹿王下令鹿群不得偷吃，請人只在田邊繫葉為記。從此鹿走到樹葉旁便止步，農人也不必再圍起田地。","banyanhalt"],
  ["佛本生故事","fawnturn",3,"榕鹿王派誰代替母鹿？","自己|猴鹿王|另一頭幼鹿|廚師","榕鹿王也不願指派別的鹿送死，便自己去了。國王聽完牠的理由，讓牠和母鹿活下來，並許諾從此不在園中或森林獵鹿。","banyanhalt"],
  ["佛本生故事","stablelesson",3,"大臣改變了象舍旁的什麼？","談話內容|草料分量|飲水深度|圍牆高度","大臣另請善人坐到象舍邊，談不可傷人、應當慈悲忍耐。御象仍以為是在教牠，照著新話恢復溫和。大臣這次向國王報告的，是兩群說話人的差異。","stablewords"],
  ["佛本生故事","softface",2,"柔面把強盜當作了誰？","教導自己的老師|餵食的小孩|賣馬的商人|前來求救的人","牠開始傷害照料牠的人，再沒有人敢近身。國王派來的人早已認識柔面，檢查身體後問象夫，這附近可曾有壞人說話？","stablewords"],
  ["佛本生故事","emptytrunk",3,"國王用什麼辦法讓買主放狗？","宣布要罰錢|懸賞一座城|派象挨家尋找|在河邊設網","大臣建議國王公告，誰家查到那隻狗便要罰錢。買主聽到消息就放了牠。御象把跑回來的狗舉到頭上，先讓牠吃，自己才終於動口。","stableguest"],
  ["佛本生故事","dogrefund",3,"國王答應補還什麼？","農夫買狗的錢|象舍的租金|一車草料|獵人的弓","國王傳話給全國，請買狗的人放牠走，買價由國王補還。農夫一放手，狗自己一路跑回象舍。御象把牠放到頭上，再放下來，看著牠吃完才吃自己的。","stableguest"],
  ["佛本生故事","bullwager",3,"第二回押了多少錢？","兩千|一千|五百|八枚","確認自己從沒闖禍，牛請主人再賭兩千，只要別再罵牠。這次婆羅門親切招呼，牛把最後一輛車拉到第一輛原來的位置。佛陀說，婆羅門是阿難的前生，牛則是自己。","hundredwheels"],
  ["佛本生故事","flowerox",1,"第一回主人怎麼對待牛？","鞭打又辱罵|讓牠先睡覺|替牠解開牛軛|放牠回家","主人向村民保證，公牛拉不動一百輛車，他就賠一千銀錢。村民笑著把車連起來。眾人圍攏後，他一面鞭打一面辱罵，牛連一步也沒跨。","hundredwheels"],
  ["佛本生故事","fordwages",3,"黑牛怎樣討回短少的工錢？","擋住頭車|跳進深水|拆掉車軸|跑進王宮","黑牛橫在頭車前，商人只好換成一千錢。牠帶錢回家，雙眼充血。老婦人問過牧人，心疼得替牠洗熱水澡、抹油，又備好飲食。她哪裡捨得靠牠如此賣力過活？","blackford"],
  ["佛本生故事","grannyelephant",1,"這一版的小黑是哪種動物？","大象|黑牛|馬|鹿","富人送來一頭幼象。老婦人把牠照顧得很好，自己卻一直辛苦工作。小黑長大，發現自己有力氣，便想幫她掙錢。","blackford"],
  ["佛本生故事","strawyears",2,"誰先知道主人為何餵豬白飯？","哥哥大紅|弟弟小紅|御象|一隻狗","大紅知道主人要嫁女兒。那頭豬吃得好，是為了讓婚宴上的客人吃得更好。牠叫弟弟再等幾天，親眼看清楚這筆交換。","weddingrice"],
  ["佛本生故事","weddingfeed",1,"誰先交代要把豬餵肥？","新娘的母親|小紅|大紅|賓客","農家的獨生女快要出嫁了。母親吩咐好好餵養婚宴要用的豬。小紅只看見好料源源送去，忍不住算起誰幹的活比較多。","weddingrice"],
  ["佛本生故事","thornshelter",3,"爭執發生後，首領做了什麼？","帶部分同伴離開|向獵人買網|剪斷荊棘|獨自抬網","雙方爭起上回誰抬得比較賣力。首領見勢不對，帶親近的同伴遷走。留下的鳥等對方先出力，直到捕鳥人把牠們裝進籃裡，終於讓妻子露出了笑容。","quarrelwing"],
  ["佛本生故事","netfirst",1,"鳥群先前把網掛在哪裡？","荊棘叢|王宮屋頂|井邊旗杆|船頭","鵪鶉聽從首領的辦法，把頭伸過網眼，合力把網帶去最近的荊棘叢。牠們回去報喜，捕鳥人光解開那些鉤住的網線就忙到天黑。","quarrelwing"],
  ["佛本生故事","craneclaw",1,"第一位實地看過新池的使者是誰？","獨眼大魚|樹神|螃蟹|一隻狗","鶴帶著一尾獨眼大魚去看水量充足的池子，還把牠送回來報信。魚群相信同伴的見聞，爭著要走，鶴卻先把這位探路者帶到樹杈上吃掉。","clawride"],
  ["佛本生故事","bonepond",3,"螃蟹從空中看見什麼？","一堆魚骨|裝銀錢的袋子|一塊金碗碎片|一條小船","蟹往下看，只看見一堆魚骨。鶴這才說出打算連牠也吃掉。蟹越夾越緊，等鶴低下頭讓自己落地，便剪斷牠的脖子。最後說話的是倖存的蟹。","clawride"],
  ["希臘與羅馬異本","bearward",3,"誰把阿耳卡斯帶大？","瑪亞|希拉|勒托|雅典娜","卡利斯托死去，宙斯抱出了嬰兒，替他取名阿耳卡斯，交給瑪亞在阿卡迪亞撫養。母親則被安置在天上，獲得了與她最後的形貌相同的名字，大熊。","twobears"],
  ["希臘與羅馬異本","beargaze",3,"獵人眼中的母親是什麼動物？","熊|鹿|狼|母獅","孩子長到十五歲左右，出獵時遇見母熊。她凝望兒子，他卻因恐懼而準備刺下去。朱比特以疾風將兩人一同捲上星空。茱諾抬頭一看，自己想羞辱的人竟在天上發光。","twobears"],
  ["希臘與羅馬異本","eastshoulder",2,"少年要替巨人找哪個方向？","日出處|北極|日落處|南方海口","他摸到赫淮斯托斯的工坊，把一名少年放到肩上，請他指引日出的方向。巨人照著少年的指點前行，直到太陽的光線照在眼上，視力才恢復。","scorpionguard"],
  ["希臘與羅馬異本","bullhideboy",3,"拉托娜為何將獵人安置在星空？","他擋住蠍子|他獻出美酒|他教人耕田|他馴養獵犬","長大的俄里翁陪狄安娜狩獵，誇口沒有自己制服不了的野獸。大地派蠍子襲擊女神的母親拉托娜，他挺身擋住。拉托娜把他安置在星空，酬謝他救命的舉動。","scorpionguard"],
  ["希臘與羅馬異本","houndimage",3,"獵犬最終在誰的洞裡安靜下來？","喀戎|赫耳墨斯|阿波羅|宙斯","圍獵結束，狗群才發現少了一個人。牠們嗥叫著四處找尋，沿途一直找到喀戎的洞穴。老師做出一尊阿克泰翁的像，獵犬這才得到安慰。","houndmemory"],
  ["希臘與羅馬異本","voicelessstag",2,"狄安娜臨時用什麼代替弓箭？","泉水|石子|樹枝|火炬","弓箭不在手邊，女神捧起水潑向來客，讓他有本事就去說出所見。阿克泰翁逃到水邊，看見倒影裡長出鹿角。他心裡仍是自己，張嘴卻只發得出呻吟。","houndmemory"],
  ["希臘與羅馬異本","boilingsea",3,"船員後來在哪種時刻向母子求援？","暴風中|婚宴上|收穫時|出獵前","後來，海員稱母親為琉科忒亞，孩子為帕萊蒙。暴風裡，水手向這對母子求救。至於當初寄養的酒神，宙斯把他變成小山羊，改由寧芙照顧。","whitefoam"],
  ["希臘與羅馬異本","foamclaim",3,"維納斯提醒海神自己出自何處？","海沫|蘆葦|貝殼|珊瑚","維納斯向海神涅普頓指出，自己也誕生於海沫，水裡的人是她的後代。海神應允，把母子身上的凡人性質除去，給兩人新的神貌與名字。","whitefoam"],
  ["希臘與羅馬異本","serpentoars",2,"海盜原本答應在哪座島讓乘客下船？","納克索斯|克里特|提洛|羅德","船越過納克索斯，往亞細亞駛去。海盜盤算著把這位客人賣掉。這時桅杆和船槳都成了蛇，常春藤爬滿船身，笛聲從四面八方響起。","pirateoak"],
  ["希臘與羅馬異本","vinemast",1,"海盜船上誰最早勸大家放人？","舵手|船主|弓手|商人","海盜看見岬角上有個貌似王子的青年，便把他抓上船。柳條繩綁不住他的手腳，他只是微笑。舵手立刻請同伴把神送回岸上，船主卻只想到贖金。","pirateoak"],
  ["希臘與羅馬異本","hillwatch",2,"彭透斯到山上的目的為何？","窺探祭儀|尋找獵犬|迎接新娘|尋找泉水","此時繼承卡德摩斯王位的是彭透斯。他的母親阿高厄與酒神的母親是姊妹。面對這場祭儀，年輕的國王選擇出面禁止，還親自上山窺探。","kinghunt"],
  ["希臘與羅馬異本","auntscry",3,"彭透斯向姨母提起哪一位死去的獵人？","阿克泰翁|俄里翁|阿多尼斯|柏勒洛豐","彭透斯逃跑時認了錯。他求姨母奧托諾厄想起死去的兒子阿克泰翁，盼她因此手下留情。姨母在狂亂中早已忘記兒子。預言應驗，城裡的人再不敢輕慢祭儀。","kinghunt"],
  ["希臘與羅馬異本","earstaff",3,"女神清理了先知的耳朵，他從此聽得懂什麼？","鳥鳴|海浪風聲|眾人心聲|鐵器撞擊聲","雅典娜已無法還他光明，便替他清理耳朵，讓每一種鳥鳴都有了可以理解的意義。她還送他一根山茱萸木杖，讓他能像看得見的人一樣行走。","birdstaff"],
  ["希臘與羅馬異本","snakejudge",3,"裁判失去視力後得到什麼補償？","預見未來|恢復青春|雙翼|隱身衣","朱比特與茱諾爭論男女哪一方從情愛中得到更多歡愉。他贊同朱比特，茱諾一怒之下奪去他的視力。朱比特不能撤銷另一位神的決定，便給他預見未來的能力。","birdstaff"],
  ["希臘與羅馬異本","armedfoot",2,"這一版哪一方帶著武器追趕？","阿塔蘭忒|墨拉尼翁|村中獵人|賽場裁判","與父母相認後，父親要她嫁人。她在跑道插下一根木樁，讓求婚者從那裡先跑，自己帶著武器追趕。誰被追上，誰就得死。","racegift"],
  ["希臘與羅馬異本","thirdapple",2,"第三顆金蘋果還被女神動了什麼手腳？","加重分量|藏進土裡|剖成兩半|塗上毒藥","維納斯給他三顆金蘋果。姑娘兩次撿果都能趕上。臨近終點，他把最後一顆拋到跑道旁，女神又加重果實，終於讓青年先過終點。","racegift"],
  ["希臘與羅馬異本","chestyear",3,"阿多尼斯把自己的一份時間交給誰？","愛神|冥后|宙斯|獵人","裁決把一年分成三份，兩位女神各得一份，第三份由阿多尼斯支配。他把自己的時間也給了愛神。這樣的相聚仍有盡頭，後來他在狩獵中死於野豬的獠牙。","flowerturn"],
  ["希臘與羅馬異本","windpetal",3,"維納斯把什麼灑在血泊上？","神飲|橄欖油|泉水|鹽粒","維納斯決意讓這場哀悼年年重現。她把神飲灑向血泊，血面鼓起細泡，不到一小時便開出同色的花。花瓣附著得太鬆，一陣風就能把銀蓮花吹散。","flowerturn"],
  ["希臘與羅馬異本","wovenletters",3,"《書庫》中的普洛克涅變成什麼鳥？","夜鶯|燕子|戴勝|白鴿","普洛克涅找到妹妹，殺死兒子，把他煮給丈夫吃。忒柔斯發現後持斧追趕。姊妹在道利亞求神救援，姊姊化為夜鶯，妹妹化燕，追趕她們的男人成了戴勝。","weftwitness"],
  ["希臘與羅馬異本","purplethread",2,"白色經線上出現了哪一種顏色？","紫色|金色|藍色|綠色","菲羅墨拉在白色經線間織入紫色記號，用手勢託一名女子送去王宮。送信人不懂其中的意思。普洛克涅展開織物，震驚得和妹妹一樣說不出話。","weftwitness"],
  ["希臘與羅馬異本","cupbearerwind",2,"誰替宙斯向特洛斯解釋兒子的去向？","赫耳墨斯|阿波羅|阿瑞斯|赫淮斯托斯","特洛斯日日哀傷，因為誰也說不出兒子去了哪裡。宙斯憐惜他，賜下能載神明的駿馬，作為失去孩子的補償，又命赫耳墨斯去說明始末。","windhorses"],
  ["希臘與羅馬異本","eaglecup",2,"朱比特化身的鳥能負起什麼？","雷霆|日車|山峰|大海","朱比特決意放下自己的形貌，對鳥的選擇卻很挑剔。只有能夠負起他雷霆重量的鷹，才配成為他的化身。他披著這雙翅膀，將少年從人間帶走。","windhorses"],
  ["希臘與羅馬異本","wingedletter",2,"《書庫》裡騎士從哪裡攻擊奇美拉？","空中|洞底|水下|城牆背後","呂基亞王派他去殺會噴火的奇美拉。柏勒洛豐騎上美杜莎與波塞頓所生的飛馬珀伽索斯，從空中射殺怪獸。地上的猛獸碰不到背上的騎士。","foldedtablet"],
  ["希臘與羅馬異本","ninetables",2,"主人是在接待客人的第幾天索取信物？","第十天|第三天|第七天|第九天","呂基亞王先接待來客九天，宰了九頭牛。等到第十天早晨才索取信物。讀完以後，他要客人去殺獅首、羊身、蛇尾的奇美拉。詩中只說英雄信賴神兆而獲勝。","foldedtablet"],
  ["赫拉克勒斯與兩部古書","lionhide",2,"封住山的另一端有什麼用？","截斷退路|堵住泉水|避開日光|引蛇出洞","赫拉克勒斯接下第一件差事，先堵住遠端出口，才循著獅子的退路追進洞裡。鐵器、青銅和石塊都拿牠沒辦法。他在狹窄處貼上前去，雙臂扣緊獅頸，直到巨獸斷氣。","labor0"],
  ["赫拉克勒斯與兩部古書","hundrednecks",2,"伊俄拉俄斯拿什麼封住傷口？","燃燒的木柴|金角鹿的角|割下的獅皮|渡海的木槳","斬斷一頸，切口就冒出兩顆新頭。照這樣打，出手愈快，圍上來的嘴愈多。赫拉克勒斯叫伊俄拉俄斯拿著燒旺的木柴，趁斷處還在流血，立刻把傷口烙住。","labor1"],
  ["赫拉克勒斯與兩部古書","bronzejar",2,"國王躲進了哪一件器物？","青銅大甕|木製馬槽|石砌地窖|編織的網","他把活豬扛到王前。歐律斯透斯一見，嚇得躲進青銅大甕。史家又記下這段日子裡另一只甕的故事。酒神留下的酒久埋地下，半人馬福洛斯為招待英雄才開了封。","labor2"],
  ["赫拉克勒斯與兩部古書","hindnets",2,"哪一說要等鹿自己停下休息？","趁牠入睡|追至力竭|引到網前|逼向雪地","狄奧多羅斯聽到幾種說法。有人說獵人張網，讓奔鹿自己投進去。另一說裡，英雄一路循跡找到牠，等牠睡下才動手。兩個故事都把較量的時刻提前到了奔跑之前。","labor3"],
  ["赫拉克勒斯與兩部古書","unceasingdin",3,"湖鳥飛起後英雄又做了什麼？","持續搖響銅器|回去借弓|立刻離開|放出狼群","把鳥嚇上空中只做完了一半。他繼續製造巨響，讓鳥群無法重新落下來。等到牠們終於放棄這片覓食地，湖邊的圍困也解除了。","labor4"],
  ["赫拉克勒斯與兩部古書","onecurrent",2,"哪條河被引進牛舍？","阿爾菲奧斯河|阿刻洛俄斯河|尼羅河|歐弗拉底河","赫拉克勒斯不肯把那些穢物往肩上扛。他轉去改變阿爾菲奧斯河的水路，讓原本在牛舍外奔流的河水改從牛舍裡經過。","labor5"],
  ["赫拉克勒斯與兩部古書","bullpassage",3,"返程是誰載著英雄渡海？","克里特公牛|背翼的飛馬|銅羽的湖鳥|色雷斯母馬","要回伯羅奔尼撒，眼前隔著一大片海。赫拉克勒斯騎到牛背上，讓公牛背著他渡過去。那頭原本需要別人運走的牲畜，竟一路把押送牠的人也送回了陸地。","labor6"],
  ["赫拉克勒斯與兩部古書","ironmangers",3,"歐律斯透斯把馬群獻給哪位女神？","赫拉|雅典娜|阿耳忒彌斯|赫柏","歐律斯透斯收到馬群，將牠們獻給赫拉。狄奧多羅斯甚至替牠們追記後代，說這一支馬種延續到馬其頓的亞歷山大在位時。這是史家保存的馬種傳說。","labor7"],
  ["赫拉克勒斯與兩部古書","ransombelt",3,"誰用腰帶贖回自由？","墨拉尼珀|希波呂忒|安提俄珀|墨伽拉","安提俄珀被交給忒修斯。墨拉尼珀則交出自己的腰帶，赫拉克勒斯收了贖物，把她放走。出發時令狀上寫的女王和最後付出腰帶的女子，在這裡分明是兩個名字。","labor8"],
  ["赫拉克勒斯與兩部古書","threecamps",2,"三支敵軍的首領如何敗亡？","先後接受單挑|集體向海神獻祭|騎牛渡海遇難|一同落入獵網","大軍沿利比亞前進，在加迪拉一帶立柱，乘船渡往伊比利亞。三支敵軍各自在相隔一段路的地方下營。英雄逐一邀首領出來單挑，三人都死在他手下。","labor9"],
  ["赫拉克勒斯與兩部古書","chainreturn",2,"這一版有幾位囚徒重返人間？","兩位|一位|三位|四位","珀耳塞福涅接待來客，親近得如同接待自己的兄弟。赫拉克勒斯解開了忒修斯和庇里托俄斯身上的束縛。兩人都得到冥后的恩准，可以跟他一道返回。","labor10"],
  ["赫拉克勒斯與兩部古書","goldflock",1,"金羊說裡，德拉孔做什麼工作？","看守羊群|守衛山口|管理船隊|鑄造響板","赫拉克勒斯再次航向利比亞。有人說他去的是赫斯珀里得斯的果園，金蘋果由龍看守。另一說把寶物讀作毛色像黃金的羊群，守衛則是一個名叫德拉孔的強壯牧人。","labor11"],
  ["赫拉克勒斯與兩部古書","doublecattle",3,"勝者要求的新貢額是多少？","原來的兩倍|照舊|原來的一半|原來的三倍","赫拉克勒斯領到雅典娜給的武器，率隊殺死敵王，逼米倪阿人反過來繳雙倍的貢。勝利換來與墨伽拉的婚姻，卻沒能把安菲特律翁帶回家。這位撫養他長大的人戰死了。","labor12"],
  ["赫拉克勒斯與兩部古書","templearms",2,"少年在哪裡找到舊鎧甲？","神廟牆上|王宮井底|城門外的營地|河神的祭壇","敵王指名要交出肇事者，克瑞翁已打算照辦。城中百姓早被解除武裝，少年卻召集同伴走進神廟。祖先打仗後獻給神的鎧甲還掛在廟牆上，他們把它們取了下來。","labor12"],
  ["赫拉克勒斯與兩部古書","guestwalls",2,"誰邀嫌犯一同找牛？","伊菲托斯|奧托呂科斯|歐律托斯|涅琉斯","歐博亞一帶的牛失竊。敘事早把偷牛者的名字告訴讀者，是奧托呂科斯。伊俄勒的父親卻懷疑落選的求婚人。伊菲托斯不信，乾脆邀這位嫌犯一道找牛。","labor13"],
  ["赫拉克勒斯與兩部古書","towerherd",3,"哪個兒子沒有跟著反對潔淨？","涅斯托耳|伊菲托斯|波伊阿斯|許洛斯","赫拉克勒斯指責對方誣告，將他推下高塔。自己隨即染病，去皮洛斯求涅琉斯為他潔淨。國王詢問兒子們的意見，只有年紀最小的涅斯托耳願意相助，求助終被拒絕。","labor13"],
  ["赫拉克勒斯與兩部古書","tripodstorm",2,"誰用雷霆隔開爭奪的雙方？","宙斯|波塞冬|赫耳墨斯|阿波羅","女祭司拒絕回答。赫拉克勒斯乾脆要劫走廟裡的三腳座，好另立一處神諭所。阿波羅出面與他爭鬥，直到宙斯在兩者之間投下一道雷霆，才逼他們分手。","labor14"],
  ["赫拉克勒斯與兩部古書","royalhoe",3,"翁法勒得知身世後先做了什麼？","恢復他的自由|派人求婚|命他搬走三腳座|將他逐出呂底亞","被捕的強盜遭押到女王面前。翁法勒欣賞奴隸的勇氣，進一步得知他的身世，便還給他自由，與他結婚，生下拉摩斯。當初那筆賣身款結清的血債，竟引出一段新的家系。","labor14"],
  ["赫拉克勒斯與兩部古書","truceambush",1,"遠征軍最初為何休戰？","統帥生病|糧船失蹤|城門遭焚|河水突然暴漲","赫拉克勒斯召集阿卡迪亞軍隊和自願參戰的希臘人，向奧革阿斯進兵。對方任命一雙身體相連的兄弟為將。遠征途中，英雄偏偏染上疾病，只好同兄弟倆休戰。","labor15"],
  ["赫拉克勒斯與兩部古書","arbitrator",3,"菲琉斯當年為何遭放逐？","仲裁不利父親|擅改貢額|取走祭品|拒絕出兵","接著他攻陷伊利斯，殺死奧革阿斯，召回另一個兒子菲琉斯。當年父親和英雄爭論報酬，菲琉斯作仲裁，判英雄有理才遭放逐。當初使他丟了家園的裁決，最後讓他接掌王國。","labor15"],
  ["赫拉克勒斯與兩部古書","hornexchange",3,"贖物能隨心供應什麼？","飲料與食物|不熄的火焰|免疫蛇毒的鎧甲|永不折斷的劍","阿刻洛俄斯拿阿瑪耳忒亞的角換回斷角。《書庫》在這裡引述另一位作者，說這件交換品能照人心意供應豐盛的食物和飲料。留下來的寶物和角力時折下的那一支，來歷不同。","labor16"],
  ["赫拉克勒斯與兩部古書","riverharvest",3,"史家怎麼解釋角中的時果？","灌溉後的收成|王宮裡的贖金|競技優勝的獎品|戰船帶回的祭品","這支被稱作阿瑪耳忒亞之角的禮物裝滿各種時果。史家讀出另一層意思，斷角叫人想起改道的水流，角裡堆起的葡萄和蘋果，正是土地得到灌溉的收成。","labor16"],
  ["赫拉克勒斯與兩部古書","cloudpyre",2,"波伊阿斯上山原本要找什麼？","牲畜|三腳座|金蘋果|金腰帶","他自己登上柴堆，要人點火。眾人遲疑不前。恰好波伊阿斯路過這裡，他原本出來找牲畜，卻成了唯一肯照辦的人。赫拉克勒斯把自己的弓送給了他。","labor17"],
  ["赫拉克勒斯與兩部古書","emptyashes",1,"誰在這一版接過弓箭點起火？","菲羅克忒忒斯|伊俄拉俄斯|波伊阿斯|許洛斯","伊俄拉俄斯遵命退到遠處。赫拉克勒斯向走近柴堆的人一一求助，只有菲羅克忒忒斯願意點火，因而得到英雄的弓箭。火才點著，天上也落下閃電，吞沒整堆柴。","labor17"]
];

// 起年含當年，交替年採新期。各區僅擇一條脈絡，不等同當年的全部政權。
// 日期是閱讀索引，分別指書中紀年、編纂年或歷史背景。
const eraAtlas={
  first:632,last:1200,
  regions:[
    ['中國',[[618,'唐朝'],[690,'武周'],[705,'唐朝（復唐）'],[907,'五代十國'],[960,'北宋'],[1127,'南宋'],[1279]]],
    ['法蘭克／法國',[[482,'墨洛溫王朝'],[751,'加洛林王朝'],[843,'西法蘭克'],[987,'卡佩王朝'],[1328]]],
    ['日本',[[538,'飛鳥時代'],[710,'奈良時代'],[794,'平安時代'],[1185,'鎌倉時代'],[1333]]],
    ['哈里發政權',[[632,'四大哈里發'],[661,'倭馬亞王朝'],[750,'阿拔斯王朝'],[1258]]]
  ],
  refs:[
    ['大都會藝術博物館・唐代','https://www.metmuseum.org/essays/tang-dynasty-618-906'],
    ['加州大學出版社・武周','https://content.ucpress.edu/chapters/11340.excerpt.pdf#page=14'],
    ['大都會藝術博物館・五代十國','https://www.metmuseum.org/toah/ht/06/eac'],
    ['哥倫比亞大學・中國年表','https://www.cc.columbia.edu/itc/eacp/japanworks/timelines/china_timeline.htm'],
    ['法蘭克諸王與凡爾登條約','https://www.metmuseum.org/toah/ht/06/euwf'],
    ['法國與卡佩王朝','https://www.metmuseum.org/fr/toah/ht/07/euwf.html'],
    ['日本時代與君主','https://www.metmuseum.org/ja/toah/hd/jaru/hd_jaru.htm'],
    ['伊斯蘭世界君主','https://www.metmuseum.org/pt/toah/hd/isru/hd_isru.htm']
  ],
  anchors:[
    [639,'小說紀年','西行緣起','長安的法會，怎麼開到了西天？','《西遊記》第十二回把水陸大會寫在貞觀十三年。這裡按年號換算，書中另寫的干支與年號不合。這個年份只用來讀小說，歷史上玄奘西行的時間另有考證。','melonvow',3,'《西遊記》第十二回','https://zh.wikisource.org/zh-hant/西遊記/第012回'],
    [712,'成書年代','古事記','天地初開，怎麼會有年份？','《古事記》在這一年編成。第一卷寫天地初分，神明接連現身。年表標出人們寫下神話的時代。至於開天闢地的那一刻，書裡沒有紀年。','reedmist',1,'國學院大學・古事記','https://d-museum.kokugakuin.ac.jp/bts/detail/?id=3809'],
    [778,'歷史背景','羅蘭之歌','羅蘭吹響號角時，長安是哪個朝代？','隆塞斯瓦列斯山口的伏擊發生於這一年。史詩讓羅蘭和奧利維耶爭論該不該求援。年份來自山口之戰，兩人的對話則留在詩裡。','horn',2,'法國國家圖書館・羅蘭','https://catalogue.bnf.fr/ark:/12148/cb119482423'],
    [986,'歷史背景','楊家將','楊業等的援軍，為何沒有來？','宋太宗雍熙三年北伐，楊業兵敗被俘。翻開演義，先看守在谷口的人怎麼離開，再看楊令公回頭，故事把兩地的時間扣在一起。','valley',1,'國立故宮博物院・楊家將','https://theme.npm.edu.tw/Academic/ChineseArtDownload.ashx?bid=10118&eid=219#page=3'],
    [1094,'歷史背景','熙德之歌','從瓦倫西亞的塔頂，望得見什麼？','熙德在這一年攻取瓦倫西亞。詩裡，等希梅娜帶著女兒進城，丈夫領她們登高看海。兩次登塔的景象，藏著一家人不同的心情。登塔本身沒有確切日期。','towersea',1,'軍事學院《熙德之歌》年表','https://www.citadel.edu/mlng/wp-content/uploads/sites/86/El-Cid_Edition-2022-published.pdf#page=37'],
    [1185,'歷史背景','義經記','打了勝仗，為何還進不了鎌倉？','相傳源義經這年受阻於腰越，寫信向兄長陳情。《義經記》把得勝的歸途寫成一段等待。平安與鎌倉的分界有不同取法，此表採 1185 年。','lettershore',1,'鎌倉市・滿福寺與腰越狀','https://www.city.kamakura.kanagawa.jp/soudan/flat_meeting_2025.html']
  ]
};

// 負數代表公元前，終止界標不另計一年。各地採用的分期口徑不同，空白區不推算政權。
const eraWindows=(()=>{
  const refs={
    t4:["大都會博物館・埃及王朝表","https://resources.metmuseum.org/resources/metpublications/pdf/Life_Along_the_Nile_Three_Egyptians_of_Ancient_Thebes_The_Metropolitan_Museum_of_Art_Bulletin_v_60_no_1_Summer_2002.pdf#page=5"],
    mettime:["兩河流域・早期城邦","https://www.metmuseum.org/zh/toah/ht/02/wam"],
    mes2:["兩河流域・青銅時代","https://www.metmuseum.org/zh/toah/ht/03/wam.html"],
    ind:["史密斯學院・印度河文明","https://www.science.smith.edu/climatelit/decline-of-the-indus-river-valley-civilization-c-3300-1300-bce/"],
    cntime:["哥倫比亞大學・中國朝代","https://afe.easia.columbia.edu/timelines/china_timeline.htm"],
    ma4:["麥克朗博物館・瑪雅分期","https://mcclungmuseum.utk.edu/exhibitions/maya-portraits-of-a-people/"],
    eg3:["埃及・晚期至羅馬統治","https://www.metmuseum.org/ko/toah/ht/04/afe"],
    mes3:["兩河流域・帝國更替","https://www.metmuseum.org/zh/toah/ht/04/wam"],
    grtime:["希臘藝術分期","https://artistproject.metmuseum.org/toah/ht/04/eusb.html"],
    pp:["伊朗・米底到安息","https://artistproject.metmuseum.org/toah/ht/04/wai.html"],
    ir:["伊朗・安息與薩珊","https://artistproject.metmuseum.org/toah/ht/05/wai.html"],
    rom:["埃及・羅馬與拜占庭","https://www.metmuseum.org/ja/toah/ht/05/afe"],
    jpn:["大都會博物館・日本分期表","https://resources.metmuseum.org/resources/metpublications/pdf/The_Arts_of_Japan_The_Metropolitan_Museum_of_Art_Bulletin_v_45_no_1_Summer_1987.pdf#page=5"],
    t7:["普林斯頓大學・中國年表","https://static.artmuseum.princeton.edu/asian-art/china/timeline"]
  };
  const maya=['瑪雅地區',[[-2000,'前古典期'],[250,'古典期'],[900,'後古典期'],[1201]]];
  const china=['中國',[[-2100,'夏（傳世說）'],[-1600,'商'],[-1046,'西周'],[-771,'東周・春秋'],[-475,'戰國'],[-221,'秦'],[-206,'西漢'],[9,'新'],[23,'兩漢之交'],[25,'東漢'],[220,'魏晉南北朝'],[581,'隋'],[618,'唐初'],[690]]];
  const egypt=['埃及',[[-3100,'早王朝'],[-2649,'古王國'],[-2150,'第一中間期'],[-2030,'中王國'],[-1640,'第二中間期'],[-1550,'新王國'],[-1070,'第三中間期'],[-712,'晚期王朝'],[-332,'馬其頓與托勒密'],[-30,'羅馬時期'],[330,'拜占庭時期'],[641]]];
  const iran=['伊朗高原',[[-800,'米底興起'],[-550,'阿契美尼德帝國'],[-330,'希臘化時期'],[-247,'安息王朝'],[224,'薩珊王朝'],[651]]];
  const japan=['日本列島',[[-250,'彌生時代'],[250,'古墳時代'],[552,'飛鳥時代'],[646]]];
  const rivers=['兩河流域',[[-3000,'早期城市'],[-2900,'早王朝時期'],[-2350,'阿卡德時期'],[-2150,'後阿卡德與烏爾第三王朝'],[-2004,'伊辛、拉爾薩與古巴比倫'],[-1595,'加喜特王朝'],[-1155,'巴比倫諸王朝'],[-911,'新亞述帝國'],[-612,'新巴比倫帝國'],[-539,'波斯統治'],[-331,'希臘化與安息時期'],[1]]];
  const indus=['印度河流域',[[-3300,'早期哈拉帕'],[-2600,'成熟哈拉帕'],[-1900,'晚期哈拉帕'],[-1300]]];
  const greece=['希臘世界',[[-900,'幾何風格期'],[-700,'古風時期'],[-480,'古典時期'],[-323,'希臘化時期'],[-31,'羅馬時期'],[330]]];

  const epochs=[
    [-3000,-1001,'上古',-2700,[egypt,rivers,indus,china,maya,['長江下游',[[-3300,'良渚文化'],[-2300]]]],['t4','mettime','mes2','ind','cntime','ma4']],
    [-1000,-1,'古典世界',-701,[china,egypt,rivers,greece,iran,japan,maya],['cntime','eg3','mes3','grtime','pp','jpn','ma4']],
    [1,631,'公元初期',406,[china,egypt,iran,japan,maya],['cntime','t7','rom','ir','jpn','ma4']]
  ];
  const dates=[
    [-2700,"傳說人物・約年","烏魯克王","城牆留得住一個人的名字嗎？","如果吉爾伽美什真有歷史原型，他可能在這時統治烏魯克。史詩隔了許多世代才寫下來。沿著詩人指點的城牆走一遍，再聽城裡的人怎麼抱怨他。","mudrival",1,"大都會博物館・吉爾伽美什","https://www.metmuseum.org/essays/gilgamesh"],
    [-2050,"文學背景・約年","蘇美英雄詩","暴君為什麼要去砍樹？","公元前二十一世紀，烏爾王舒爾吉贊助文學。用這個世紀的中點走進蘇美英雄詩，讀吉爾伽美什看見河上浮屍後的決定。詩篇與泥板另有各自的年代。","cedar",1,"大都會博物館・蘇美詩歌","https://www.metmuseum.org/essays/gilgamesh"],
    [-1800,"抄本背景・約年","古巴比倫書吏","野人要怎樣學會和人同桌？","古巴比倫的書吏學徒也抄寫英雄故事。這裡取那段時期的一年，從恩奇都面前的麵包和啤酒讀起。七壺酒量出了他離開荒野的距離。","sevenjugs",2,"大都會博物館・書吏與抄本","https://www.metmuseum.org/essays/gilgamesh"],
    [-1184,"古代推算","木馬入城","黑暗裡，誰在叫自己的名字？","希臘學者埃拉托斯特尼把特洛伊陷落推算到這一年，考古無從證實木馬之夜。讀《奧德賽》席間的回憶，看看戰士最難抵擋的聲音從哪裡來。","hollowvoices",3,"孤星學院・特洛伊陷落紀年","https://libguides.lonestar.edu/ol/anniversaries2026/june"],
    [-1150,"編訂背景・約年","雪松林","風停下來以前，誰能作主？","約在公元前十二世紀，巴比倫學者重新編整英雄史詩。這裡取世紀中點。回頭對讀蘇美詩篇裡一層層交出的威光，再看這一回圍困守林人的風。","windprison",2,"大都會博物館・史詩編訂","https://www.metmuseum.org/essays/gilgamesh"],
    [-1046,"王朝交替・約年","武王伐紂","為何渡過一次河，還要再渡一次？","西周開始的年代有不同推算，這裡依哥倫比亞大學年表取前 1046 年。《史記》把盟津觀兵與後來的出師分開記，兩次渡河不要合成一天。","whiteboat",2,"哥倫比亞大學・西周分期","https://afe.easia.columbia.edu/timelines/china_timeline.htm"],
    [-750,"成詩年代・約年","城門送別","頭盔一摘，英雄變成父親","《伊里亞德》的成詩時間常放在公元前八世紀，這裡取約前 750 年。與上一個時段裡的特洛伊陷落相隔數百年。城門旁，孩子認不出盔甲裡的父親。","horseplume",3,"路易斯安那理工大學・荷馬史詩導論","https://www2.latech.edu/~bmagee/406/texts/homer/homer_notes.pdf#page=1"],
    [-701,"歷史背景","亞述圍城","王的戰報與攤開的信，誰在說話？","亞述王辛那赫里布記述征討猶大的戰果。《列王紀》把目光轉進城裡，讓希西家把信攤在神前。兩份敘事各自選擇了勝負的尺度。","spreadletter",2,"福坦莫大學・辛那赫里布銘文","https://sourcebooks.web.fordham.edu/ancient/701sennach.asp"],
    [-700,"詩人活動・約年","赫西俄德","天空退開，誰接過權柄？","約在公元前七百年，赫西俄德用世代相承的方式唱出諸神的來歷。年份指向詩人的時代，詩裡大地交給孩子的鐮刀則屬於神話。","sicklesky",2,"斯基德莫爾學院・《神譜》導讀","https://mail.classics.domains.skidmore.edu/myth/handouts-campus-only/Theogony%20outline%20-%20Hesiod.pdf#page=2"],
    [-650,"泥板年代・約年","洪水泥板","洪水過後，那個人還活著嗎？","大英博物館的洪水泥板來自亞述巴尼拔的藏書，年代約在公元前七世紀。以世紀中點定位這件文物，再去讀倖存者問英雄的問題。","plant",1,"大英博物館・洪水泥板","https://www.britishmuseum.org/sites/default/files/2020-11/British_Museum_Magazine_Autumn2020_reducedsize.pdf#page=10"],
    [-539,"歷史背景","巴比倫易手","一夜之間，誰把王國放上秤？","波斯王居魯士在這一年取得巴比倫。《但以理書》用宴席、牆上的字和一桿秤講述王權終結。宴席的細節與書中的王名，須與征服史分開讀。","writingwall",3,"大英博物館・巴比倫","https://www.britishmuseum.org/sites/default/files/2019-10/Babylon_Teachers_Resource.pdf#page=4"],
    [-400,"生平推估・有爭議","佛陀入滅","遲來的人，還能送最後一程嗎？","佛陀的入滅年有多種推算，這裡採約前 400 年的一說。沿著《大般涅槃經》走到火葬之前，看看趕路的弟子如何聽到消息。","unlitpyre",1,"網路哲學百科・佛陀年代爭議","https://iep.utm.edu/buddha/"],
    [-165,"成書背景・約年","河畔異象","兩隻角和一隻角，怎麼讀成帝國？","《但以理書》的編成背景常繫於前 167 至前 164 年的迫害，這裡取其間一年。故事把異象放在更早的王朝，讀到解說時，才知道哪些帝國被畫成動物。","ramcanal",3,"USCCB・《但以理書》導言","https://bible.usccb.org/bible/daniel/0"],
    [8,"作者生平","奧維德","誰看見了她吃下石榴？","奧維德在這一年被放逐。藉詩人生平的一個轉折讀《變形記》，看看少女能否離開冥界，怎麼繫在一名證人的口供上。","redseeds",3,"英國公開大學・奧維德生平","https://www.open.edu/openlearn/history-the-arts/exploring-ovids-big-ideas/content-section-5"],
    [70,"成書推估","馬可福音","岸上聚來的人在害怕什麼？","《馬可福音》的寫作時間常推在公元 70 年前後。這一章讓讀者先聽墓地裡的喊聲，再看那人安靜地坐下來，最後才聽見鄉人的請求。","legion",1,"USCCB・《馬可福音》導言","https://bible.usccb.org/bible/mark/0"],
    [85,"成書推估","馬太福音","回家的路，怎麼變成逃亡的路？","許多研究者把這卷福音書放在公元 80 至 90 年間。以中點定位作品，讀訪客改道、父母夜行的段落，留心夢裡的警告分別給了誰。","midnightroad",1,"USCCB・《馬太福音》導言","https://bible.usccb.org/bible/matthew/0"],
    [95,"成書推估","約翰福音","在園子裡，她先聽見自己的名字","這卷福音書現有的形式約成於公元 90 至 100 年。這裡取中點，對照另兩卷福音書的空墓故事，看認出對方的那一刻如何到來。","gardenname",3,"USCCB・《約翰福音》導言","https://bible.usccb.org/bible/john/0"],
    [100,"作者生平・約年","普魯塔克","神話傳到希臘作家筆下，伊西斯成了誰？","普魯塔克約生於 46 年，卒於 120 年前後。選他在世的一年讀伊西斯化燕的故事。這是希臘語作者筆下的埃及神話，故事發生和作品寫成都沒有繫於這一年。","swallowwing",2,"傅爾曼大學・普魯塔克生平","https://folio.furman.edu/dramaturg/Plutarch/Plutarch_Alexander/index.html"],
    [406,"漢譯紀年","法華經","火宅只有一道門，怎樣讓孩子離開？","鳩摩羅什譯出《妙法蓮華經》。沿著漢譯本讀〈譬喻品〉，看看父親如何改換說法，讓沉迷遊戲的孩子願意自己跑出門。","house",2,"日本國立文化財機構・細字法華經","https://emuseum.nich.go.jp/detail?content_base_id=100207&content_part_id=0&content_pict_id=0&langId=en&webView="]
  ];
  // 跨期共用分界。重疊的政權分列，資料空白由年表畫成斜線。
  const laterRefs={
    kor2:['韓國國立古宮博物館・大韓帝國','https://www.gogung.go.kr/gogungEn/main/contents.do?menuNo=1000022'],
    kaz:['普林斯頓大學・忽必烈建元','https://static.artmuseum.princeton.edu/asian-art/china/timeline'],
    suri:['北印度・蘇爾王朝與復辟','https://www.metmuseum.org/de/toah/ht/08/ssa.html'],
    chin:["哥倫比亞大學・宋元明清","https://afe.easia.columbia.edu/timelines/china_timeline.htm"],
    korea:["大都會博物館・高麗與朝鮮","https://www.metmuseum.org/toah/hd/koru/hd_koru.htm"],
    njer:["大都會博物館・日本藝術分期","https://resources.metmuseum.org/resources/metpublications/pdf/Japanese_Art_from_the_Gerry_Collection_in_The_Metropolitan_Museum_of_Art.pdf#page=14"],
    af:["薩赫爾・馬利、桑海與塞古","https://www.metmuseum.org/exhibitions/sahel-art-empire-sahara"],
    amer:["阿茲特克帝國與三城同盟","https://www.metmuseum.org/exhibitions/listings/2018/golden-kingdoms/exhibition-galleries"],
    ande:["安地斯・印加分期","https://www.metmuseum.org/es/toah/ht/08/sanc.html"],
    india:["北印度・德里蘇丹國","https://artistproject.metmuseum.org/toah/ht/07/ssn.html"],
    thaim:["東南亞・阿瑜陀耶","https://www.metmuseum.org/de/toah/ht/08/sse"],
    ince:["新西班牙與秘魯總督區","https://www.metmuseum.org/exhibitions/listings/2013/interwoven-globe"],
    mex:["美國國會圖書館・墨西哥獨立","https://www.loc.gov/exhibits/mexican-revolution-and-the-united-states/independence-sp.html"],
    indp:["美國國會圖書館・英屬印度","https://tile.loc.gov/storage-services/service/ll/llglrdppub/2019668765/2019668765.pdf#page=32"],
    pers:["伊朗・薩法維王朝","https://www.metmuseum.org/essays/the-art-of-the-safavids-before-1600"],
    mugh:["印度・蒙兀兒王朝","https://www.metmuseum.org/it/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-five/chapter-four/introduction"],
    tud:["英格蘭・王室年表","https://www.royal.uk/english-monarchs-ad-400-1603"],
    eng:["英格蘭・約克王朝末年","https://www.royal.uk/richard-iii"],
    euro:["英國王室・斯圖亞特","https://www.royal.uk/stuarts"],
    civil:["英國王室・共和時期","https://www.royal.uk/interregnum-1649-1660?facet=app&mode=light"],
    han:["英國王室・漢諾威","https://www.royal.uk/hanoverians"]
  };
  const east=['中國',[[1127,'南宋'],[1279,'元'],[1368,'明'],[1644,'清'],[1912]]];
  const korea=['朝鮮半島',[[918,'高麗'],[1392,'朝鮮王朝'],[1897,'大韓帝國'],[1910]]];
  const islands=['日本列島',[[1185,'鎌倉'],[1333,'南北朝'],[1392,'室町'],[1568,'桃山'],[1615,'江戶'],[1868,'明治'],[1912]]];
  const ayutthaya=['昭披耶河流域',[[1351,'阿瑜陀耶王國'],[1767]]];
  const south=['北印度',[[1206,'德里蘇丹國'],[1526,'蒙兀兒王朝'],[1540,'蘇爾王朝'],[1555,'蒙兀兒復辟'],[1858,'英屬印度'],[1947]]];
  const mali=['西非・馬利',[[1230,'馬利帝國'],[1600]]];
  const songhay=['西非・桑海',[[1464,'桑海帝國'],[1591]]];
  const segu=['西非・塞古',[[1640,'塞古王國'],[1861]]];
  const mexico=['墨西哥中部',[[1428,'阿茲特克三城同盟'],[1521,'西班牙征服後'],[1535,'新西班牙總督區'],[1821,'墨西哥獨立後'],[1901]]];
  const andes=['安地斯中部',[[1438,'印加帝國擴張'],[1532,'西班牙征服初期'],[1542,'秘魯總督區'],[1824]]];
  const iranLater=['伊朗高原',[[1501,'薩法維王朝'],[1722]]];
  const england=['英格蘭／英國',[[1485,'都鐸王朝'],[1603,'斯圖亞特王朝'],[1649,'共和時期'],[1660,'斯圖亞特復辟'],[1714,'漢諾威王朝'],[1901]]];
  const manuscripts=[
    [1250,"手稿世紀・約年","萊茵河底","一個人死去，怎麼就再也問不出黃金在哪裡？","《尼伯龍根之歌》的重要傳本留自十三世紀。取世紀中點翻到末歌，再與北歐〈阿特利之歌〉對讀，看看最後保住祕密的換成了誰。","last",3,"聯合國教科文組織・《尼伯龍根之歌》手稿","https://media.unesco.org/sites/default/files/webform/mow001/germany_song_of_the_nibelungs.pdf#page=3"],
    [1275,"抄本年代・約年","冰島王室手稿","渡海前的警告，到底有幾種寫法？","《詩體埃達》的王室手稿約抄於 1270 年代。這裡取十年中點，讀兩首阿特利歌中寫到改字的那一篇。抄寫年月與詩歌在口頭流傳的時間並不相同。","brokenkeel",2,"印第安納大學《中世紀評論》・詩體埃達","https://scholarworks.iu.edu/journals/index.php/tmr/article/view/40243"],
    [1350,"手稿年代・約年","威爾斯白書","有人傾倒銀碗，為什麼全谷遭殃？","《瑞德赫白書》抄於十四世紀中葉，保存了威爾斯故事的重要早期見證。沿著歐文的路去看銀碗。本篇依格斯特的後世英譯轉述，並非這部手稿的逐字翻譯。","blackrain",1,"威爾斯國家圖書館・白書","https://www.library.wales/discover-learn/digital-exhibitions/manuscripts/the-middle-ages/white-book-of-rhydderch?L=0"],
    [1390,"抄本區間・約年","赫格斯特紅書","為什麼兄弟得隔著一支銅號說悄悄話？","《赫格斯特紅書》的抄寫工作約在 1382 年至 1400 年間進行。選取其中一年，重讀盧德與勒維利斯如何防備偷聽者。紅書與白書保留的篇目也不盡相同。","threeplagues",1,"威爾斯國家圖書館・白書與紅書","https://www.library.wales/discover-learn/digital-exhibitions/manuscripts/the-middle-ages/white-book-of-rhydderch?L=0"],
    [1450,"歌謠年代・約年","羅賓漢與修士","進得了城門，還出得去嗎？","研究者常把〈羅賓漢與修士〉放在十五世紀中葉。走進歌謠裡的諾丁漢，從一次參加彌撒的決定開始，看看森林好漢一旦進城，誰先認出了他。","churchdoor",2,"羅徹斯特大學・諾丁漢郡長","https://d.lib.rochester.edu/robin-hood/theme/sheriff-of-nottingham.html"],
    [1470,"地方記述","薩爾嫩白書","一場射箭怎麼進了地方文書？","薩爾嫩的書記漢斯・施里伯在這一年前後編成白書，寫下早期的泰爾傳說。故事入口採後來席勒的戲劇版本，讀者可沿出處回看這個故事在瑞士早期的記載。","apple",2,"瑞士國家博物館・泰爾與白書","https://blog.nationalmuseum.ch/en/2019/04/tells-birth-in-the-white-book-of-sarnen/"],
    [1485,"印刷紀年","亞瑟之死","國王的最後一道命令為何得下三遍？","威廉・卡克斯頓印行馬洛里的《亞瑟之死》。現存手稿與印本之間有不少出入。這裡從貝德維爾兩度藏劍讀起，再向後翻到丁尼生，看看寶劍怎麼變成一件留給後人的證物。","girdlethrow",2,"大英圖書館・溫徹斯特手稿","https://searcharchives.bl.uk/catalog/032-001998125"],
    [1516,"初版紀年","瘋狂奧蘭多","飛馬降落前，誰先拿到戒指？","阿里奧斯托在費拉拉刊行四十歌本。這裡借初版年份打開鷹馬與戒指的故事。本站所讀是後來的英譯，章次依各篇標注。","ringrescue",2,"聖母大學珍本館・阿里奧斯托","https://rarebooks.library.nd.edu/exhibits/durand/epic/ariosto.html"],
    [1532,"修訂紀年","月上尋智","書多了六歌，月亮上又多了什麼？","《瘋狂奧蘭多》定本擴為四十六歌。這裡以定本刊行年定位阿斯托爾福的月上旅程，並不表示這一段是新添的六歌之一。","moon",2,"聖母大學珍本館・四十六歌本","https://rarebooks.library.nd.edu/exhibits/durand/epic/ariosto.html"],
    [1577,"編纂紀年","佛羅倫斯抄本","一團羽毛怎麼改變了蛇山？","《佛羅倫斯抄本》在十六世紀記錄納瓦人的語言與記憶。讀第三卷裡的蛇山故事時，可以同時看見兩層時間。神的誕生在敘事之初，寫下故事的人生活在征服之後。","snakehill",1,"蓋蒂研究所・數位佛羅倫斯抄本","https://florentinecodex.getty.edu/resources/1_Richter_Houtrouw"],
    [1592,"現存刊本","西遊記","唐朝的取經路，為什麼在明代又見一次？","現存早期百回本《西遊記》刊行於明代。前一時段可按小說裡的貞觀年號看取經緣起，這裡換成讀者拿到書的年代，從水簾洞口開始讀。","waterfall",2,"哈佛大學・宇文所安中國文學選集","https://sowen.scholars.harvard.edu/sites/g/files/omnuum3386/files/sowen/files/owen_stephen_-_an_anthology_of_chinese_literature_-_beginnings_to_1911.pdf#page=770"],
    [1707,"抄錄區間・約年","基切人的創世書","蝙蝠屋的漫長一夜，後人如何讀到？","紐伯里圖書館把希梅內斯在奇奇卡斯特南戈抄錄的《波波爾・烏》手稿定在 1700 到 1715 年之間。以其中一年標記文字傳承，故事裡的雙子還在等待天亮。","bat",1,"紐伯里圖書館・基切語與西班牙語抄本","https://www.newberry.org/collection/research-guide/popol-vuh"],
    [1804,"戲劇首演","威廉・泰爾","船上的囚犯怎麼反倒掌了舵？","席勒的《威廉・泰爾》在威瑪首演，同年付印。回到押送途中的湖面，讀風浪如何把主導權從守衛手中交到囚犯手裡。","ledge",2,"福坦莫大學・席勒劇作導言","https://sourcebooks.fordham.edu/Mod/1805schiller-willtell.asp"],
    [1835,"初版紀年","舊卡勒瓦拉","歌者如何把散落的聲音聚在一起？","倫羅特發表《卡勒瓦拉》第一版。這一年標記採集與編排的成果。本站從後世英譯的琴聲故事切入，歌次依擴編本，兩版編排並不相同。","harp",2,"芬蘭文學學會・兩版卡勒瓦拉","https://tietava.finlit.fi/en/kalevala/what-is-the-kalevala-and-who-are-the-characters-whose-adventures-we-can-read-about-in-it/"],
    [1849,"擴編紀年","新卡勒瓦拉","歌者離開時，還有誰留在岸上？","擴編本問世。讀到第五十歌，前面幾十歌裡熟悉的老歌者，在一個會說話的嬰孩面前遇到了自己難以回答的質問。","berryjudge",3,"芬蘭文學學會・史詩編纂","https://tietava.finlit.fi/en/kalevala/what-is-the-kalevala-and-who-are-the-characters-whose-adventures-we-can-read-about-in-it/"],
    [1859,"詩集出版","王后在修院","明明坐在她面前，為何不知道她是誰？","丁尼生早期的《國王牧歌》收錄〈桂妮薇兒〉。同一座修院，馬洛里讓蘭斯洛特來訪，丁尼生卻先安排一名不知道內情的見習修女。","abbeymist",1,"羅徹斯特大學・丁尼生出版年表","https://d.lib.rochester.edu/camelot/publication/idylls-of-the-king-1859-1885.html"],
    [1869,"組詩增補","黑船遠去","同一艘船，詩人讓它駛向哪裡？","〈亞瑟之逝〉在這批組詩中出版，並吸收了丁尼生早年寫過的篇章。跟著貝德維爾登上岩頂，再回頭看十五世紀印本的那座新墳。","lastheadland",3,"羅徹斯特大學・亞瑟之逝","https://d.lib.rochester.edu/camelot/publication/idylls-of-the-king-1859-1885.html"],
    [1872,"組詩增補","加雷斯與莉妮特","跟他走完這一段路的人，會成為新娘嗎？","〈加雷斯與莉妮特〉面世。結尾讓兩位講故事的人各說一種婚事。從這一年往回翻到馬洛里，還能讀到同一場婚宴上的另一位新娘。","fourthpass",3,"羅徹斯特大學・加雷斯與莉妮特","https://d.lib.rochester.edu/camelot/publication/idylls-of-the-king-1859-1885.html"],
    [1888,"英譯紀年","芬蘭史詩英譯","英語讀者怎麼讀到會求藥的蜜蜂？","克勞福德的《卡勒瓦拉》英譯問世。本站採用的正是這份譯文。跟著母親差遣的蜜蜂出發，分清口頭傳唱、芬蘭文編本與英譯本的不同時間。","bee",3,"古騰堡計畫・克勞福德英譯本","https://www.gutenberg.org/files/5186/5186-h/5186-h.htm"]
  ];
  const latePeriod=(first,last,entry,name,regions,keys)=>({
    first,last,entry,name,regions,
    anchors:manuscripts.filter(([y])=>first<=y&&y<=last),
    refs:keys.split(' ').map(k=>laterRefs[k]),
    note:'中國以 1279 年南宋結束為分界，國號「大元」則始於 1271 年。日本採藝術史分期，江戶從 1615 年起算。北印度以德里政權為主線。美洲的征服分界標示局勢轉折，各地抵抗仍持續。'
  });
  const early={
     "first": -5000,
     "last": -3001,
     "entry": -3300,
     "name": "早期文明",
     "regions": [
      [
       "日本列島",
       [
        [-5000,"繩文前期"]
       ]
      ],
      [
       "中國北部",
       [
        [-5000,"仰韶文化"]
       ]
      ],
      [
       "長江下游",
       [
        [-3300,"良渚文化"]
       ]
      ],
      [
       "尼羅河谷",
       [
        [-4500,"前王朝時期"],
        [-3100,"早王朝"]
       ]
      ],
      [
       "兩河流域南部",
       [
        [-5500,"歐貝德時期"],
        [-4000,"烏魯克時期"],
        [-3100,"傑姆代特・那色時期"]
       ]
      ],
      [
       "印度河流域",
       [
        [-3300,"早期哈拉帕"]
       ]
      ]
     ],
     "anchors": [
      [
       -5000,
       "考古分期",
       "繩文前期",
       "島嶼的故事從哪裡開始？",
       "列島的繩文前期約從此時展開。這是考古分期，與後來《古事記》筆下還漂浮不定的國土相隔數千年，兩者分開閱讀。",
       "reedmist",
       2,
       "日本繩文分期・大都會博物館",
       "https://www.metmuseum.org/ja/toah/ht/02/eaj.html"
      ],
      [
       -4500,
       "考古分期",
       "尼羅河谷",
       "王朝以前，怎麼讀太陽的旅程？",
       "從博物館的前王朝分期進入尼羅河谷。故事裡的伊西斯要取得太陽神的名字，這個選年僅供認識地域，並無證據把故事定在此年。",
       "name",
       1,
       "埃及分期・大都會博物館",
       "https://artistproject.metmuseum.org/toah/ht/02/afe.html"
      ],
      [
       -4000,
       "考古分期",
       "烏魯克時期",
       "一座城市最想先得到什麼？",
       "兩河流域南部進入烏魯克時期。另讀蘇美文學裡的迪爾蒙如何求得淡水，比較築城與供水的問題。兩城各有來歷。",
       "freshwell",
       2,
       "兩河流域分期・大都會博物館",
       "https://www.metmuseum.org/fr/toah/ht/02/wam.html"
      ],
      [
       -3300,
       "考古背景",
       "良渚水利",
       "水留下的遺跡，史書寫下的治水",
       "良渚古城遺址的年代約在前3300至前2300年，包含外圍水利系統。可把它與《史記》描寫的治水難題並讀，不能以此認定良渚的工程由禹主持。",
       "thirteenyears",
       2,
       "良渚古城・聯合國教科文組織",
       "https://whc.unesco.org/en/list/1592/"
      ],
      [
       -3200,
       "考古背景",
       "烏魯克城",
       "能讓遠方收到的話",
       "約在這時，烏魯克已發展成大城。另讀蘇美詩裡使者記不住國王的長話，才有泥板送往遠方。詩中發明文字的情節並非考古紀錄。",
       "claymessage",
       3,
       "烏魯克的城市與泥板・大都會博物館",
       "https://www.metmuseum.org/essays/uruk-the-first-city"
      ]
     ],
     "refs": [
      ["兩河流域分期・大都會博物館","https://www.metmuseum.org/fr/toah/ht/02/wam.html"],
      ["埃及分期・大都會博物館","https://artistproject.metmuseum.org/toah/ht/02/afe.html"],
      ["中國新石器時代・大都會博物館","https://www.metmuseum.org/de/toah/ht/02/eac.html"],
      ["日本繩文分期・大都會博物館","https://www.metmuseum.org/ja/toah/ht/02/eaj.html"],
      ["良渚古城・聯合國教科文組織","https://whc.unesco.org/en/list/1592/"],
      ["烏魯克的城市與泥板・大都會博物館","https://www.metmuseum.org/essays/uruk-the-first-city"],
      ["文字的起源・大都會博物館","https://www.metmuseum.org/essays/the-origins-of-writing"]
     ],
     "note": "各列採所附機構的考古分期，年份為約數。同一文化的不同遺址不一定同步。故事連結用來對照地景與生活問題，無法據此推定神話年代。"
    };
  early.refs.push(refs.ind);
  const modern={
     "first": 1901,
     "last": 2000,
     "entry": 1969,
     "name": "二十世紀",
     "regions": [
      [
       "中國大陸",
       [
        [1901,"清"],
        [1912,"中華民國時期"],
        [1949,"中華人民共和國"]
       ]
      ],
      [
       "印度",
       [
        [1901,"英屬印度"],
        [1947,"自治領"],
        [1950,"印度共和國"]
       ]
      ],
      [
       "西非・迦納",
       [
        [1901,"英屬黃金海岸"],
        [1957,"迦納獨立後"]
       ]
      ],
      [
       "南非",
       [
        [1910,"南非聯邦"],
        [1948,"種族隔離政策"],
        [1961,"共和國・隔離時期"],
        [1994,"民主選舉後"]
       ]
      ],
      [
       "澳洲",
       [
        [1901,"澳洲聯邦"]
       ]
      ],
      [
       "紐西蘭",
       [
        [1901,"英國殖民地"],
        [1907,"自治領"],
        [1947,"採納西敏法規後"]
       ]
      ],
      [
       "紐芬蘭",
       [
        [1934,"委員會政府"],
        [1949,"加入加拿大聯邦"]
       ]
      ]
     ],
     "anchors": [
      [
       1904,
       "出版年",
       "怪談",
       "口述傳說怎樣走進英語世界？",
       "小泉八雲的《怪談》收錄〈雪女〉。在前言裡他提到，這則故事是武藏一位農人講給他聽的。",
       "snow",
       1,
       "古騰堡計畫・小泉八雲《怪談》",
       "https://www.gutenberg.org/files/1210/old/1210-h/1210-h.htm"
      ],
      [
       1920,
       "發表年",
       "烏撒的貓",
       "法律從故事的結尾走到開頭",
       "短篇於十一月刊出。讀者先知道城裡不得殺貓，再聽說那條禁令以前發生了什麼。",
       "catordinance",
       1,
       "洛夫克拉夫特資料庫・作品發表年表",
       "https://www.hplovecraft.com/writings/fiction/publish.aspx"
      ],
      [
       1923,
       "英譯出版",
       "詩體埃達",
       "哪一封警告信被竄改？",
       "貝洛斯的英譯本在紐約出版。從古德倫的符文讀起，再和《沃爾松格薩迦》的提醒方式對讀。",
       "brokenkeel",
       2,
       "古騰堡計畫・貝洛斯英譯本",
       "https://www.gutenberg.org/ebooks/73533"
      ],
      [
       1927,
       "發表年",
       "星之彩",
       "故事為何寫到井邊？",
       "九月刊出的〈星之彩〉把異變放在一座農場。回到故事裡看水源、土地和家人的變化如何交疊。",
       "wellwater",
       2,
       "洛夫克拉夫特資料庫・作品發表年表",
       "https://www.hplovecraft.com/writings/fiction/publish.aspx"
      ],
      [
       1928,
       "發表年",
       "克蘇魯的呼喚",
       "一件浮雕怎麼接上遠方的航海記錄？",
       "二月雜誌刊出這篇小說。讀者從遺物入手，得把相距甚遠的材料拼在一起，出版年和手記上的日子各有用途。",
       "relief",
       1,
       "洛夫克拉夫特資料庫・作品發表年表",
       "https://www.hplovecraft.com/writings/fiction/publish.aspx"
      ],
      [
       1929,
       "發表年",
       "敦威治恐怖事件",
       "農舍為誰一再增建？",
       "四月刊出的短篇先讓讀者看見不斷變樣的房屋，才慢慢交代裡面住著什麼。",
       "twin",
       1,
       "洛夫克拉夫特資料庫・作品發表年表",
       "https://www.hplovecraft.com/writings/fiction/publish.aspx"
      ],
      [
       1931,
       "發表年",
       "暗夜呢喃",
       "能把思想帶到多遠的地方？",
       "八月發表的小說借書信、錄音與來訪，把遙遠星際的許諾帶進一間屋子。",
       "braincase",
       2,
       "洛夫克拉夫特資料庫・作品發表年表",
       "https://www.hplovecraft.com/writings/fiction/publish.aspx"
      ],
      [
       1933,
       "發表年",
       "魔女屋中之夢",
       "閣樓怎麼量都對不上",
       "七月登上雜誌的故事，把房間的斜角和夢裡走過的路放在一起，請讀者試著對照。",
       "witchangle",
       1,
       "洛夫克拉夫特資料庫・作品發表年表",
       "https://www.hplovecraft.com/writings/fiction/publish.aspx"
      ],
      [
       1936,
       "連載年",
       "瘋狂山脈",
       "十四具標本去了哪裡？",
       "這一年二月至四月，南極探險的故事分期刊出。從失聯後的營地讀起，再去看石牆上的另一種歷史。",
       "snowmounds",
       3,
       "洛夫克拉夫特資料庫・作品發表年表",
       "https://www.hplovecraft.com/writings/fiction/publish.aspx"
      ],
      [
       1943,
       "收錄年",
       "尋夢祕境",
       "黃昏裡的城如何找回？",
       "這部夢境旅程於本年收入《超越睡牆》一書。從卡特的夢出發，跟著他尋找通往卡達斯的路。",
       "moonwine",
       1,
       "洛夫克拉夫特資料庫・作品發表年表",
       "https://www.hplovecraft.com/writings/fiction/publish.aspx"
      ],
      [
       1950,
       "英譯出版",
       "波波爾・烏",
       "譯本裡的第一代人",
       "戈茲與莫利以雷西諾斯的版本為基礎出版英文譯本。本站故事另依克里斯滕森譯本改寫，可比較不同年代如何把基切敘事帶給讀者。",
       "cornsight",
       2,
       "美國國會圖書館藏書・1950年譯本書目",
       "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/22/01/37/97/2022013797/2022013797.pdf#page=306"
      ],
      [
       1969,
       "史詩整理",
       "姆溫多史詩",
       "一面鼓能帶著孩子逃到哪裡？",
       "比布伊克與馬特內・卡亨博整理的尼揚加史詩由加州大學出版社出版。這裡標出書本問世的年份，口傳故事已有更長的生命。",
       "river",
       2,
       "加州大學出版社・1969年版書目",
       "https://books.google.com/books/about/The_Mwindo_Epic_from_the_Banyanga_Congo.html?id=skq5AAAAIAAJ"
      ],
      [
       1996,
       "修訂版",
       "基切雙子",
       "誰把球具藏上屋頂？",
       "特德洛克英譯《波波爾・烏》的修訂版在這年出版。沿著老鼠的消息重訪雙子故事，正文保留本站實際使用的譯本。",
       "roofball",
       2,
       "美國國會圖書館藏書・1996年修訂版書目",
       "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/19/00/96/77/2019009677/2019009677.pdf#page=192"
      ]
     ],
     "refs": [
      ["澳洲聯邦議會教育處・聯邦成立","https://peo.gov.au/understand-our-parliament/history-of-parliament/federation/federation"],
      ["紐西蘭文化與遺產部・自治領","https://nzhistory.govt.nz/page/dominion-status"],
      ["紐西蘭文化與遺產部・立法自主","https://nzhistory.govt.nz/page/what-changed"],
      ["南非政府・歷史","https://www.gov.za/about-sa/history"],
      ["迦納獨立法・英國法規","https://www.legislation.gov.uk/ukpga/Eliz2/5-6/6/data.html"],
      ["紐芬蘭與拉布拉多・加拿大政府","https://www.canada.ca/en/canadian-heritage/services/provincial-territorial-symbols-canada/newfoundland-and-labrador.html"],
      ["印度國家入口・共和國日","https://www.india.gov.in/explore-india/facts-of-india/republic-day"],
      ["辛亥革命・美國國務院史家辦公室","https://history.state.gov/milestones/1899-1913/chinese-rev"],
      ["1949・美國國務院史家辦公室","https://history.state.gov/milestones/1945-1952/chinese-rev"]
     ],
     "note": "本期以出版、英譯與口傳整理年索引作品。色帶各取一條政制或歷史主線，迦納沿海以黃金海岸為線索，南非同時標示政體與選舉制度。中華民國政府於 1949 年遷臺，此列只追蹤中國大陸。"
    };
  const deep={
    first:-13000,
    last:-5001,
    entry:-9600,
    name:"史前聚落",
    regions:[
      ["日本北部",[[-13000,"繩文遺址群"]]],
      ["伊比利北部",[[-13000,"舊石器時代洞窟藝術"],[-10999]]],
      ["安納托利亞東南",[[-9600,"哥貝克力巨石建築"],[-8199]]],
      ["約旦河谷",[[-9000,"蘇丹丘聚落與大型建築"],[-7000]]],
      ["安納托利亞中部",[[-7400,"加泰土丘東丘聚落"],[-6199]]],
      ["巴塔哥尼亞",[[-7300,"平圖拉斯河岩畫"]]],
      ["塞浦路斯",[[-7000,"喬伊羅科蒂亞聚落"]]]
    ],
    anchors:[
      [-13000,"考古分期","北日本繩文","從島上看出去，海有多寬？","北日本的繩文遺址群把採集、漁獵與定居生活的線索留在海岸和河流附近。試把視角交給因幡故事裡的白兔，看看牠為了過海，想出怎樣一座橋。","inaba",1,"聯合國教科文組織・北日本繩文遺址群","https://whc.unesco.org/en/list/1632/"],
      [-11000,"分期下限","北西班牙洞窟","誰站在洞裡，誰又在洞外？","北西班牙這組舊石器時代洞窟藝術跨越約公元前 35000 至 11000 年。從洞壁上留存的圖像，轉讀天岩戶裡向外看的一雙眼睛。兩地相隔遙遠，只借取觀看的角度。","iwato",3,"聯合國教科文組織・阿爾塔米拉與北西班牙洞窟","https://whc.unesco.org/en/list/310"],
      [-9600,"遺址年代","哥貝克力石陣","一根石柱，能讓人站多久？","安納托利亞東南部的狩獵採集者立起巨大的 T 形石柱，有些柱面刻著動物。愛爾蘭的庫丘林另有一個使用柱石的理由。他受了致命傷，卻堅持站著面對敵人。","uprightsigh",3,"聯合國教科文組織・哥貝克力石陣","https://whc.unesco.org/en/list/1572/"],
      [-8500,"千紀中點","古耶利哥","何時需要為聚落築牆？","在公元前第九至第八千紀，蘇丹丘的大型定居聚落已有牆、壕溝和石塔。選取第九千紀中點，對照北歐故事裡神族請工匠築牆時，最先談妥的工期與代價。","wallhorse",1,"聯合國教科文組織・古耶利哥・蘇丹丘","https://whc.unesco.org/en/list/1687/"],
      [-7400,"遺址年代","加泰土丘","牆壁能替人記住什麼？","東丘約有十八層新石器時代聚落遺存，屋內留下壁畫與浮雕。讀古德露恩的故事時，換一種材料想想這件事。她把再也見不到的人與船，一針一線繡了出來。","stitchedshore",1,"聯合國教科文組織・加泰土丘新石器時代遺址","https://whc.unesco.org/en/list/1405"],
      [-7300,"距今約數","巴塔哥尼亞手洞","人走了，牆上怎麼還留著手？","阿根廷平圖拉斯河畔，顏料勾出一隻隻手的輪廓，附近還有獵人與原駝。此處按距今約九千三百年粗略換算。另讀努阿達的銀手，想想輪廓、動作和血肉，何者最能代表一隻手。","silverhand",1,"聯合國教科文組織・平圖拉斯河手洞","https://whc.unesco.org/en/list/936"],
      [-6500,"千紀中點","塞浦路斯村落","一座聚落，從哪裡進去？","喬伊羅科蒂亞的村落坐落在河灣旁的山坡上。這裡取居住期內第七千紀的中點，借村落的出入口，讀魯格抵達塔拉時，守門人怎麼問一個陌生人能為大家做什麼。","manyarts",1,"聯合國教科文組織・喬伊羅科蒂亞","https://whc.unesco.org/en/list/848/"]
    ],
    refs:[
      ["聯合國教科文組織・北日本繩文遺址群","https://whc.unesco.org/en/list/1632/"],
      ["聯合國教科文組織・阿爾塔米拉與北西班牙洞窟","https://whc.unesco.org/en/list/310"],
      ["聯合國教科文組織・哥貝克力石陣","https://whc.unesco.org/en/list/1572/"],
      ["聯合國教科文組織・古耶利哥・蘇丹丘","https://whc.unesco.org/en/list/1687/"],
      ["聯合國教科文組織・加泰土丘新石器時代遺址","https://whc.unesco.org/en/list/1405"],
      ["聯合國教科文組織・平圖拉斯河手洞","https://whc.unesco.org/en/list/936"],
      ["聯合國教科文組織・喬伊羅科蒂亞","https://whc.unesco.org/en/list/848/"]
    ],
    note:"色帶只畫出所列遺址或作品群在本期的時間範圍。年份為約數，空白處不表示當地無人居住。下方故事借相似物件或場景引導閱讀，年代只屬於遺址，無從據此推論傳說的起源或彼此傳播。"
  };
  const contemporary={
    first:2001,
    last:2025,
    name:"當代傳承",
    entry:2019,
    regions:[
      ["日本",[[2001,"平成"],[2019,"令和"]]],
      ["英國",[[2001,"伊莉莎白二世"],[2022,"查爾斯三世"]]],
      ["尼泊爾國名",[[2001,"尼泊爾王國"],[2006,"尼泊爾"],[2008,"尼泊爾聯邦民主共和國"],[2020,"尼泊爾"]]],
      ["東帝汶",[[2001,"聯合國過渡行政"],[2002,"恢復獨立"]]],
      ["南蘇丹地區",[[2001,"蘇丹境內"],[2011,"南蘇丹獨立"]]],
      ["克羅埃西亞",[[2001,"加入歐盟前"],[2013,"歐盟成員"]]]
    ],
    anchors:[
      [2001,"世界記憶","漢都亞傳鈔本","三艘海盜船，五個孩子怎麼應付？","馬來西亞國家圖書館所藏的《漢都亞傳》鈔本列入世界記憶名錄。從漢都亞還是少年時讀起，看看他怎麼把海上人少的劣勢，換成岸上的機會。","island",1,"聯合國教科文組織・漢都亞傳","https://www.unesco.org/en/memory-world/hikayat-hang-tuah"],
      [2008,"表演傳統","羅摩戲","跨海的一幕，能在地上怎麼演？","印度羅摩戲透過歌唱、講述與表演，分段重現《羅摩衍那》。這項傳統於 2005 年獲宣布，2008 年列入代表名錄。從猴軍造橋一節，想像如何讓觀眾看見大海。","oceanroad",2,"聯合國教科文組織・羅摩戲","https://ich.unesco.org/en/RL/ramlila-the-traditional-performance-of-the-ramayana-00110?lang=en"],
      [2009,"口傳史詩","格薩爾史詩","說唱者何時才讓觀眾看見贏家？","格薩爾史詩的傳唱傳統列入代表名錄。回到嶺國的賽馬場，先看那位落在隊伍後面的騎手。要是由你說唱，會在哪一刻加快節奏？","race",2,"聯合國教科文組織・格薩爾史詩傳統","https://ich.unesco.org/en/RL/gesar-epic-tradition-00204"],
      [2010,"戲曲傳承","京劇","一個姓，怎麼在台上拆成兩半？","京劇列入代表名錄。這裡選讀《楊家將》小說裡四郎改名的片段，試想一句答話前該停多久。所連篇章是小說敘事，京劇各本另有演法。","splitfamilyname",3,"聯合國教科文組織・京劇","https://ich.unesco.org/en/lists?RL=00418"],
      [2011,"急需保護","伊朗說書","觀眾會比父親更早認出兒子嗎？","伊朗說書藝術 Naqqāli 列入急需保護名錄。表演者能用聲音、手勢，有時也用畫卷帶人入戲。魯斯塔姆解開鎧甲看見信物的瞬間，哪一個動作就足夠了？","son",3,"聯合國教科文組織・伊朗說書藝術","https://ich.unesco.org/en/USL/naqqli-iranian-dramatic-story-telling-00535"],
      [2013,"口傳史詩","瑪納斯三部曲","三代英雄，從誰的夢開始？","吉爾吉斯的《瑪納斯》《賽麥台》《賽依鐵克》三部曲列入代表名錄。沿著祖孫三代的長篇傳唱，先回到第一代尚未出世、家人開始做夢的夜晚。","birth",1,"聯合國教科文組織・吉爾吉斯史詩三部曲","https://ich.unesco.org/en/RL/kyrgyz-epic-trilogy-manas-semetey-seytek-00876"],
      [2017,"世界記憶","潘吉故事鈔本","換了名字，愛人還認得出來嗎？","多國珍藏的潘吉故事鈔本一起登錄。這類源於爪哇的故事跟著旅行者遠行，主人公也常改換身分。試著記下公主沿途用過的名字。","semirang",1,"聯合國教科文組織・潘吉故事鈔本","https://www.unesco.org/en/memory-world/panji-tales-manuscripts"],
      [2018,"史詩與音樂","科爾庫特傳承","誰有資格替少年取名？","亞塞拜然、哈薩克與土耳其共同傳承的科爾庫特史詩、故事和音樂列入代表名錄。看看一個還沒名字的孩子怎樣面對公牛，又是誰把這場遭遇說成他的名字。","bull",2,"聯合國教科文組織・科爾庫特傳承","https://ich.unesco.org/en/RL/heritage-of-dede-qorqud-korkyt-ata-dede-korkut-epic-culture-folk-tales-and-music-01399?lang=en"],
      [2019,"音樂傳承","愛爾蘭豎琴","一把琴能改變整座大廳嗎？","愛爾蘭豎琴演奏傳統列入代表名錄。回到魯格入殿的故事，他才試過力氣，轉手便用琴聲使人笑、哭、入睡。現存技藝與文學裡的神奇效果可分開欣賞。","manyarts",3,"聯合國教科文組織・愛爾蘭豎琴","https://ich.unesco.org/en/RL/irish-harping-01461"],
      [2021,"工藝傳承","北歐疊板船","把國王送向大海，船要載多少東西？","北歐造船匠讓薄木板邊緣彼此搭疊，逐層構成船身。讀《貝奧武夫》開篇的送葬船，看看桅杆旁放了哪些東西。詩中的船隻構造仍留給讀者想像。","goldensail",3,"聯合國教科文組織・北歐疊板造船傳統","https://ich.unesco.org/en/RL/nordic-clinker-boat-traditions-01686"],
      [2025,"世界記憶","薄伽梵歌寫本","兩軍之間，為何要先把車停下？","《薄伽梵歌》寫本集列入世界記憶名錄。在史詩裡，阿周那請御者把車駛到陣前。直到認出對面的人，他才開始追問自己究竟為誰而戰。","stillchariot",2,"聯合國教科文組織・世界記憶・2025 年登錄項目","https://www.unesco.org/en/memory-world/register2025"]
    ],
    refs:[
      ["日本外務省・改元","https://www.mofa.go.jp/files/100150747.pdf#page=13"],
      ["英國王室・國王生平","https://www.royal.uk/the-king"],
      ["聯合國術語庫・尼泊爾國名沿革","https://unterm.un.org/unterm2/en/view/3922e336-a0f8-4780-b597-d9485555160e"],
      ["聯合國・東帝汶獨立","https://www.un.org/sites/un2.un.org/files/quick_guide_un_and_decolonization.pdf#page=6"],
      ["聯合國・南蘇丹入會","https://www.un.org/en/about-us/member-states/south-sudan"],
      ["歐盟執委會・歷次擴大","https://enlargement.ec.europa.eu/enlargement-policy/history-enlargement-6-27-members_en"]
    ],
    note:"本期挑選手稿、說唱、戲曲、音樂與工藝列入國際名錄的年份。讀到的是相關的故事選段，並不代表登錄指定版本。各地色帶以變動當年起算，尼泊爾一列依聯合國所記正式國名。"
  };
  const ice={first:-41000,last:-13001,entry:-20000,name:'冰期足跡',
    regions:[
    ["德國西南",[[-41000,"施瓦本山地洞穴"],[-30999]]],
    ["澳洲東南",[[-40000,"威蘭德拉湖區人類活動"]]],
    ["伊比利北部",[[-35000,"舊石器時代洞窟藝術"]]],
    ["法國南部",[[-30000,"肖維早期岩畫"],[-27999]]],
    ["北美西南",[[-21000,"奧特羅湖足跡"],[-18999]]]
  ],anchors:[
    [-41000,"冰期遺物","施瓦本山地","小小的雕像如何容得下長毛象？","德國南部洞穴的奧瑞納文化層，年代約距今四萬三千至三萬三千年。有人把洞獅、長毛象和鳥做成立體小像。對讀皮格馬利翁雕刻的雙手，看看詩人怎麼寫材料與生命之間的分界。","ivorywish",1,"聯合國教科文組織・施瓦本汝拉山洞穴","https://whc.unesco.org/en/list/1527"],
    [-40000,"人類活動","威蘭德拉湖群","湖底能留住什麼？","澳洲威蘭德拉的堆積層顯示，至少約四萬二千年前人群已到這裡。今日乾燥的湖床保留過往環境的證據。換讀威爾斯的老魚，聽故事裡的人怎麼追問一個比森林還老的見證者。","salmonwall",2,"聯合國教科文組織・威蘭德拉湖區","https://whc.unesco.org/en/list/167/"],
    [-35000,"藝術分期","北西班牙洞窟","隔著幾萬年，還能讀到一個場面嗎？","北西班牙這組洞窟藝術的分期上溯至約公元前三萬五千年，後面還有漫長的創作歷程。讀荷馬筆下那面刻滿生活場景的盾牌，試著找出圖像裡哪些動作需要聽眾自己補完。","shieldworld",3,"聯合國教科文組織・阿爾塔米拉與北西班牙洞窟","https://whc.unesco.org/en/list/310"],
    [-30000,"岩畫年代","肖維洞穴","遇見獅子，人會記住什麼？","法國阿爾代什河谷洞壁留下犀牛、洞獅與熊等動物。這裡取距今三萬二千年左右的畫作為例。再讀赫拉克勒斯接近獅子的故事，比較畫下獵物與講述一場狩獵要留意的不同細節。","liondeadline",2,"聯合國教科文組織・肖維洞穴","https://whc.unesco.org/en/list/1426"],
    [-20000,"足跡年代","白沙古湖","腳印能說出行走的方向嗎？","北美奧特羅湖畔的濕泥留下人與冰期大型動物的足跡，約距今二萬一千至二萬三千年。選區間中點，對讀年幼的赫密士如何故意讓追蹤者把線索讀反。","cattleshoes",1,"美國國家公園管理局・冰期步道","https://www.nps.gov/thingstodo/hiking-the-ice-age-trail.htm"],
    [-16500,"環境變遷","湖泊乾涸","當河流不再流向原來的地方","約一萬八千五百年前，威蘭德拉湖群原有的湖泊生態系停止運作。水的去留也決定城市能否耕作。另讀迪爾穆恩的城主，聽她怎麼向神指出一座城還缺少什麼。","freshwell",2,"聯合國教科文組織・威蘭德拉湖區","https://whc.unesco.org/en/list/167/"]
  ],note:'史前資料依距今年數約略換算，年份只用來定位年代範圍。遺跡與故事依題材對讀，不能用來替傳說定年。'};
  ice.refs=ice.anchors.slice(0,5).map(a=>a.slice(7));
  const extraDates=[
    [-1400,"文明時段","邁錫尼與梯林斯","城牆裡的人，如何招待一位陌生客？","阿爾戈利斯的兩座重鎮見證邁錫尼文明。取其在東地中海影響深遠的公元前十五至十二世紀中一年，讀格勞科斯回溯祖先的宴席。九天的款待是史詩情節，並無出土菜單作證。","ninetables",2,"世界遺產・邁錫尼與梯林斯","https://whc.unesco.org/en/list/941/"],
    [-950,"祭祀時段","奧林匹亞的宙斯崇拜","競技開場以前，人先向誰致意？","奧林匹亞在公元前十世紀成為宙斯崇拜的中心。以世紀中點定位，另見前 776 年的競技傳統。讀阿塔蘭忒的婚約，辨認設在終點之外的另一處宙斯聖域。","armedfoot",3,"世界遺產・奧林匹亞的宙斯崇拜","https://whc.unesco.org/en/list/517/"],
    [-776,"傳統紀年","古代奧林匹克競技會","四年一會，和一場決定婚姻的賽跑有何不同？","世界遺產中心以公元前 776 年為古代奧運四年一屆傳統的起點。神話裡阿塔蘭忒另訂勝負條件。請留心誰先起跑，誰還得帶著兵器。","armedfoot",2,"世界遺產・古代奧林匹克競技會","https://whc.unesco.org/en/list/517/"],
    [-550,"聖地盛期","德爾菲神諭所","一個問題，向什麼人問才算數？","公元前六世紀，德爾菲是希臘各地共享的宗教中心，人們到這裡請示阿波羅。以世紀中點定位。試把聖地的神諭和底比斯先知的個人遭遇分開看，後者用什麼方式聽見別人聽不懂的事？","earstaff",3,"世界遺產・德爾菲神諭所","https://whc.unesco.org/en/list/393/"],
    [-450,"約略年代","巴賽的阿波羅神廟","阿卡迪亞的山地藏著哪幾種故事？","巴賽的阿波羅神廟坐落在阿卡迪亞山區，約建於公元前五世紀中葉。把這片山地對照卡利斯托故事裡孩子的去處，看看故事把誰留在人間，又把誰送上天。","bearward",3,"世界遺產・巴賽的阿波羅神廟","https://whc.unesco.org/en/list/392/"],
    [-430,"城市時段","雅典衛城","一座城市的守護者，也能收回自己的懲罰嗎？","取公元前五世紀後半的一年。雅典在城邦間居於重要地位，衛城留下祭祀守護神雅典娜的建築。轉讀另一地的傳說，當母親為失明的兒子求情時，雅典娜能改變什麼？","earstaff",2,"世界遺產・雅典衛城","https://whc.unesco.org/en/list/404/"],
    [-370,"聚落時段","赫瓦爾島的農田","航過海峽，什麼會在新土地上留下來？","公元前四世紀，來自帕羅斯島的希臘人在今天克羅埃西亞的斯塔里格勒平原定居，農地格局保存至今。此年僅作定位。再看酒神的航程，乘客和船員各打算在哪裡上岸？","serpentoars",1,"世界遺產・赫瓦爾島的農田","https://whc.unesco.org/en/list/1240/"],
    [-340,"建築時段","埃皮達魯斯療癒聖地","尋醫的人要走多遠？","以公元前四世紀的一年定位。醫神阿斯克勒庇俄斯的神廟、圓形建築與劇場同見於這處聖地。俄里翁求光明的故事走的是另一條路，替他指路的是工坊裡的一名少年。","eastshoulder",2,"世界遺產・埃皮達魯斯療癒聖地","https://whc.unesco.org/en/list/491/"],
    [550,"建築時段","君士坦丁堡的聖索菲亞","海峽旁的建築，怎麼讓人想起海上的救援？","取六世紀中點，標示今日伊斯坦堡歷史區內聖索菲亞大教堂的建築年代。博斯普魯斯海峽連接不同海域。另讀希臘水手的守護神，留意他們在風浪中呼喊的兩個名字。","boilingsea",3,"世界遺產・君士坦丁堡的聖索菲亞","https://whc.unesco.org/en/list/356/"],
    [690,"聚落時段","奇琴伊察的早期建築","看見水面的人，為何會留在這裡？","奇琴伊察靠近能取得地下水的天然井。此處選六至十世紀早期建築群發展時段內的一年，不指定建城日。另讀基切人的玉米故事，兩地的馬雅傳統各有自己的地理背景。","cornsight",1,"世界遺產・奇琴伊察的早期建築","https://whc.unesco.org/en/list/483/"],
    [880,"商貿時段","多瑙河畔的雷根斯堡","沿河到來的是貨物，還是消息？","從九世紀起，雷根斯堡作為貿易城市影響周邊地區。這裡選九世紀內一年。換到故事中的王宮，接待一名遠來的客人時，誰最先看過他攜帶的信件？","wingedletter",1,"世界遺產・多瑙河畔的雷根斯堡","https://whc.unesco.org/en/list/1155/"],
    [1120,"王都時段","吳哥諸都城","一座城能靠哪一條水路維生？","取高棉帝國九至十五世紀在吳哥一帶營建多座都城的時段。遺址中既有寺廟也有水利設施。另看商人聽見石下水聲的那一段，比較一座城和一支商隊尋水的尺度。","sandflag",2,"世界遺產・吳哥諸都城","https://whc.unesco.org/en/list/668/"],
    [1220,"建築時段","拉利貝拉岩鑿教堂","石頭挖走後，剩下的是什麼？","衣索比亞高地的拉利貝拉有十一座中世紀岩鑿教堂。此處選十三世紀內一年定位。對讀愚公移山的故事，開工前家人最先追問的正是挖出來的土石要往哪裡送。","movinghill",1,"世界遺產・拉利貝拉岩鑿教堂","https://whc.unesco.org/en/list/18/"],
    [1240,"建築時段","亞美尼亞格加爾德修道院","洞穴裡可以容納什麼？","十三世紀，格加爾德修道院的主要建築群完成，部分教堂與墓室直接鑿入岩體。選世紀內一年，另讀喀戎洞中那尊獵人像，分辨實際遺構與敘事中的紀念物。","houndimage",3,"世界遺產・亞美尼亞格加爾德修道院","https://whc.unesco.org/en/list/960/"],
    [1280,"建築時段","布爾日主教座堂","長時間的協作，要怎樣傳下共同的故事？","法國布爾日的聖艾蒂安主教座堂約從十二世紀末建至十三世紀末，這裡取其後段。轉讀《羅蘭之歌》，從後衛山口的呼聲聽見另一種法國中世紀敘事。","horn",1,"世界遺產・布爾日主教座堂","https://whc.unesco.org/en/list/635/"],
    [1420,"地景時段","奧爾恰谷的田界","田野裡的一條線，如何成為共同約定？","義大利奧爾恰谷在十四至十五世紀納入西恩納城邦後重新規劃。以十五世紀初的一年定位，對讀鹿王和農人的約定，看看沒有圍牆的田界怎麼被認出來。","leafborder",3,"世界遺產・奧爾恰谷的田界","https://whc.unesco.org/en/list/1026/"],
    [1460,"交通時段","安地斯山路網","遠行的人需要哪些中途站？","印加道路連起高山與海岸，部分路段承接更早的基礎。路網在十五世紀達到最大規模，取該世紀一年供比較。另讀商隊在井旁留下的旗幟，想想下一批人靠什麼辨路。","sandflag",3,"世界遺產・安地斯山路網","https://whc.unesco.org/en/list/1459/"],
    [1495,"文化時段","文藝復興的佛羅倫斯","怎樣把一段悲劇留在一件作品裡？","梅迪奇家族主導下的佛羅倫斯在十五至十六世紀成為重要文化中心。以時段內一年提示讀者回看奧維德的敘事，看一朵短命的花如何成為長久的追念。","windpetal",3,"世界遺產・文藝復興的佛羅倫斯","https://whc.unesco.org/en/list/174/"],
    [1570,"建築紀年","德里的胡馬雍陵","花園可以如何保存對逝者的記憶？","世界遺產中心以 1570 年標示胡馬雍陵。這座蒙兀兒花園陵墓影響後來的建築。另讀特洛斯的悲傷，父親究竟要收到什麼消息，才能停止為兒子服喪？","cupbearerwind",3,"世界遺產・德里的胡馬雍陵","https://whc.unesco.org/en/list/232/"],
    [1640,"營建期間","阿格拉的泰姬瑪哈陵","把對一個人的哀悼交給一座建築，和交給一朵花有何差別？","沙賈汗為紀念愛妻下令興建白色大理石陵墓。此處取 1631 至 1648 年營建期間的一年，並非落成年。對照維納斯年年重現的哀悼，兩種紀念如何處理時間？","windpetal",3,"世界遺產・阿格拉的泰姬瑪哈陵","https://whc.unesco.org/en/list/252/"],
    [1973,"啟用紀年","雪梨歌劇院","誰決定一段故事該從哪個聲音唱起？","雪梨歌劇院在這一年啟用。從現代表演空間轉回《變形記》，聽奧菲斯怎麼向聽眾預告換一種曲調。這是表演形式的比較，不表示這首歌在啟用典禮演出。","eaglecup",1,"世界遺產・雪梨歌劇院","https://whc.unesco.org/en/list/166/"],
    [-2900,"遺址時段","卡拉爾聖城","沙地裡的聚落，從何處找水？","秘魯的卡拉爾位於蘇佩河谷旁的乾燥台地。這裡用安地斯晚期古風期內的一年定位，並非定都之年。換讀沙路上的商人，看看他憑著哪一小片綠色決定往下挖。","sandflag",2,"世界遺產・卡拉爾聖城","https://whc.unesco.org/en/list/1269/"],
    [-2500,"城市考古","摩亨佐達羅","誰決定道路要在哪裡轉彎？","印度河流域這座公元前第三千紀的古城，街道與下城布局留下規劃的痕跡。用千紀中點定位。對讀估價官口中的波羅奈，看看一座城要連同哪些地方一起計價。","ricecity",3,"世界遺產・摩亨佐達羅","https://whc.unesco.org/en/list/138/"],
    [-2300,"聚落時段","多拉維拉","大家知道哪裡有水以後呢？","古吉拉特的多拉維拉約在公元前 3000 至 1500 年間有人居住，留下為乾旱環境設計的蓄水系統。選取區間內的一年，與商隊在井邊留下的記號並讀，想想水如何留給下一群人。","secondhammer",3,"世界遺產・多拉維拉","https://whc.unesco.org/en/list/1645"],
    [-260,"建築時段","桑奇佛塔","繞著塔走，怎麼把一則故事讀完？","桑奇的佛教遺存可以上溯至公元前三世紀。這裡用該世紀定位，後來擴建的塔、欄杆和塔門並非同年完成。先讀鹿王代死的一段，試想若只留一個畫面，怎樣讓人認出牠在代誰赴約。","leafborder",1,"世界遺產・桑奇佛教遺跡","https://whc.unesco.org/en/list/524"],
    [-230,"傳承時段","阿努拉德普勒","一根樹枝能把什麼帶過海？","世界遺產資料把僧伽蜜多攜菩提樹枝來到斯里蘭卡的傳承放在公元前三世紀。此處以世紀內一年定位。再看鹿王請人用樹葉標出田界，樹木在兩段敘述裡各承載了什麼約定？","leafborder",3,"世界遺產・阿努拉德普勒聖城","https://whc.unesco.org/en/list/200/"],
    [-50,"藏品約年","巴爾胡特的雙蓮","同是蓮花，商隊看見的又是什麼？","大都會藝術博物館將巴爾胡特佛塔的一件雙蓮浮雕定在約公元前一世紀。這件雕刻可用來認識蓮花圖樣。另讀夜叉手上的蓮花，商隊為何把它當作附近有水的證據？","rainproof",2,"大都會藝術博物館・雙蓮","https://www.metmuseum.org/art/collection/search/38364"],
    [366,"開鑿起點","敦煌莫高窟","一面牆能裝下幾次選擇？","莫高窟的開鑿傳統上追溯至這一年。石窟藝術延續許多世紀，不能把每一幅壁畫都放在開窟當年。帶著分場的眼光讀三王子，試著找出同一個水塘先後出現的三個時刻。","sundebt",2,"世界遺產・莫高窟","https://whc.unesco.org/en/list/440/"],
    [480,"繪畫時段","阿旃陀石窟","看畫的人怎麼知道主角又出現了？","阿旃陀第二期開鑿約在公元五至六世紀，壁畫題材包括佛陀前生故事。取此期一個年份作閱讀入口，試著從兩群鹿回家時身後的同伴辨認領隊。這是讀圖練習，不指定某幅畫的創作年。","midnightdeer",3,"世界遺產・阿旃陀石窟","https://whc.unesco.org/en/list/242/"],
    [825,"浮雕時段","婆羅浮屠","走過迴廊，前一幕的角色還認得嗎？","爪哇的婆羅浮屠建於八至九世紀，塔身和欄牆浮雕有本生故事等題材。選九世紀內一年定位。以水邊的鶴為例，若把送魚看池和送魚上樹分開，哪一幕才看得出牠的用意？","craneclaw",1,"世界遺產・婆羅浮屠寺廟群","https://whc.unesco.org/en/list/592/"],
    [900,"聚落時段","查科峽谷","道路把人帶向聚落，也讓誰更容易找到他們？","約 850 到 1250 年，查科峽谷是普韋布洛先民舉行儀式、從事交易和政治活動的中心。以這段時期的早段定位。轉讀鹿群如何避開村口，比較同一條路對來客與獵人的意義。","fielddetour",2,"世界遺產・查科文化","https://whc.unesco.org/en/list/353"],
    [922,"宗教史","伏爾加保加爾","一個年份能記住信仰的哪些變化？","這一年伏爾加保加爾正式接受伊斯蘭教。今日的博爾加爾遺址還保存其他時代的文化交流痕跡。轉讀《古蘭經》中的使者、國書與回禮，分清傳說中的王廷和伏爾加河畔的歷史事件。","glassfloor",1,"世界遺產・博爾加爾歷史與考古遺址","https://whc.unesco.org/en/list/981"],
    [1100,"聚落高峰","卡霍基亞","幾千人一同生活，要如何約定界線？","密西西比河流域的卡霍基亞在約 1050 至 1150 年間達到高峰，留下大型土丘和農業社會聚落。選時段中點，對讀鹿王如何在農人和鹿群之間訂出一條不必築牆的界線。","leafborder",3,"世界遺產・卡霍基亞土丘","https://whc.unesco.org/en/list/198"],
    [1150,"王都時段","蒲甘的塔林","一座座寺塔如何留下布施者的選擇？","緬甸蒲甘在十一至十三世紀是王國中心，寺塔群見證以布施累積功德的傳統。這裡取十二世紀中段。對讀另一種捨出的決定，鹿王能替帶著幼鹿的母親讓出什麼？","fawnturn",3,"世界遺產・蒲甘","https://whc.unesco.org/en/list/1588"],
    [1320,"港市時段","基爾瓦島城","金、銀、珍珠和瓷器，在哪裡換手？","十三至十六世紀，東非海岸的基爾瓦商人經手多地貨物，包括黃金與中國瓷器。選交易活躍期內的一年，另讀金碗買賣，看認得材質的人手邊若沒有足夠現金，會怎麼出價。","goldscale",2,"世界遺產・基爾瓦與松戈姆納拉遺址","https://whc.unesco.org/en/list/144"],
    [1440,"王國時段","昌昌城","說到一座城，應該從哪裡算起？","奇穆王國在十五世紀達到鼎盛，首都昌昌城保留隔牆和多組建築空間。取該世紀內一年作定位。把這樣的城市尺度放回估價官的笑話，再聽一回大臣們為何笑出聲來。","ricecourt",3,"世界遺產・昌昌考古區","https://whc.unesco.org/en/list/366"],
    [1490,"文化交流","廷巴克圖","一條路能同時帶來生意和學問嗎？","廷巴克圖位在撒哈拉沙漠邊緣與河流附近，經濟與文化在十五至十六世紀達到高峰。此處選其中一年，轉讀兩隊商人如何決定先後出發，看看他們願意讓同行先帶走什麼消息。","mudwagon",1,"世界遺產・廷巴克圖","https://whc.unesco.org/en/list/119"],
    [1880,"譯本出版","巴利本生英譯","最後幾句，為何突然回到佛陀身邊？","戴維斯這部英譯本的書名頁標著 1880 年。讀到年輕人挖出水以後，還有一段將人物與說法現場連起來的結尾。此年標示譯本的出版，與故事的起源年代分開。","sandflag",3,"《Buddhist Birth Stories》書名頁","https://www.gutenberg.org/cache/epub/51880/pg51880-images.html"],
    [1912,"改寫本出版","巴比特的故事集","從黑牛變成大象，還能認出小黑嗎？","巴比特這一冊《本生故事》在 1912 年出版。第十六篇保留替老婦人過河掙工錢的情節，工作交給了一頭大象。從這裡進入故事，再選異本對讀，可以看見黑牛如何自己討薪。","grannyelephant",1,"《Jataka Tales》版權頁","https://www.gutenberg.org/cache/epub/62514/pg62514-images.html"],
    [1922,"續集出版","大象與狗的再會","國王決定出錢，那條狗還需要人牽回家嗎？","美國國會圖書館著錄巴比特的《本生故事續集》於 1922 年在紐約出版。最後一篇把國王的告示寫成退款的承諾。讀過狗衝回象舍的場面後，可以比較另一版的告示。","dogrefund",3,"美國國會圖書館・《More Jataka Tales》","https://www.loc.gov/item/22009163/"],
    [-2200,"墓葬年代","迪爾穆恩墓丘","一座墓在人群中有多醒目？","巴林西部的迪爾穆恩墓丘約建於公元前二二〇〇至一七五〇年。把成片的墓丘和希臘史詩中一座讓後世航海人看見的墓並讀，想想兩種地景會讓誰被記住。","seamarker",3,"聯合國教科文組織・迪爾穆恩墓丘","https://whc.unesco.org/en/list/1542/"],
    [-1250,"世紀中點","哈圖沙大神廟","王城的守護者住在哪裡？","赫梯首都哈圖沙下城保留一座公元前十三世紀大神廟的遺跡。由這處城市聖域轉讀特洛伊王宮裡的祭壇，留意老王最後尋求庇護的地方。兩座城不能直接畫上等號。","weakspear",1,"聯合國教科文組織・赫梯首都哈圖沙","https://whc.unesco.org/en/list/377/"],
    [-415,"推定演出年","特洛伊婦女","雅典觀眾聽見的是誰的戰爭？","歐里庇得斯的悲劇很可能在這一年上演。攻城的英雄退居幕後，傳令官把勝利者的決議帶給俘虜。試從安德洛瑪刻等他把話說完的時間，感受這齣戲的節奏。","littleshield",1,"加州大學柏克萊分校・劇本導言","https://tdps.berkeley.edu/sites/default/files/introduction_to_the_trojan_women_by_mark_griffith_and_glenn_most_-_university_of_chicago_press_-_2013.pdf#page=1"],
    [-409,"演出年","菲羅克忒忒斯","觀眾何時知道少年說了謊？","索福克勒斯的這齣戲在雅典上演。觀眾從開場便知道奧德修斯的安排，弓手卻聽見一個願意接他回家的承諾。重讀交弓的那一刻，留意知道內情的人比弓手多看見了什麼。","bowchoice",1,"Eric Dugdale・索福克勒斯研究","https://archives.gac.edu/digital/api/collection/ir/id/1266/download#page=1"],
    [350,"世紀中點","阿克蘇姆碑銘","一位國王的話能傳多遠？","衣索比亞高地的阿克蘇姆連接非洲、阿拉伯與希臘羅馬世界。以四世紀埃扎納王的碑銘為定位，另讀兩河流域傳說裡，一道命令怎麼從使者口中搬到泥板上。","claymessage",3,"聯合國教科文組織・阿克蘇姆","https://whc.unesco.org/en/list/15"],
    [850,"世紀中點","高棉的吳哥","一座城要怎樣留住水？","吳哥遺址保留九至十五世紀高棉不同都城的痕跡。從水庫和渠道開始看城市，再到蘇美故事中找給迪爾穆恩帶來淡水的辦法。此處取第九世紀中點，沒有把各時期的建築都放進同一年。","freshwell",3,"聯合國教科文組織・吳哥","https://whc.unesco.org/en/list/668/"],
    [950,"世紀中點","拉帕努伊","一塊立起的石頭如何讓人記住一個人？","世界遺產資料以十至十六世紀概述當地祭祀空間與大型石像的營造。以區間首個世紀的中點定位，並讀庫丘林靠石而立的最後身影，兩者各有自身的文化意義。","uprightsigh",3,"聯合國教科文組織・拉帕努伊國家公園","https://whc.unesco.org/en/list/715/"],
    [1021,"木材定年","紐芬蘭北歐聚落","一截木頭能把航程定到哪一年？","研究者利用樹輪中的放射性碳變化，辨認出蘭塞奧茲牧草地遺址的北歐人曾於這一年砍伐木材。這只能確定一次活動的年份。詩歌裡斯基爾德乘船而去，連終點都留給聽眾。","goldensail",3,"Nature・Kuitems 等人","https://www.nature.com/articles/s41586-021-03972-8"],
    [1050,"世紀中點","大辛巴威","城牆可以替女王的傳說作證嗎？","大辛巴威的遺構見證十一至十五世紀的紹納文明。舊傳曾把這座城附會為示巴女王的首都。分開閱讀遺址與傳說，再看《古蘭經》如何讓女王辨認一張被搬動的寶座。","glassfloor",2,"聯合國教科文組織・大辛巴威國家紀念地","https://whc.unesco.org/en/list/00364"],
    [1200,"營造期起點","南馬都爾","小島之間如何往來？","波納佩島外海，上百座小島分布著石造宮殿、祭祀空間、住宅與墓地。世界遺產資料將主要營造期放在一二〇〇至一五〇〇年。對讀另一段把每一次撐篙都算得清清楚楚的水路。","lastpole",3,"聯合國教科文組織・南馬都爾","https://whc.unesco.org/en/list/1503/"],
    [1270,"遷徙時段","東玻里尼西亞遠航","當目的地不在視線內，怎麼知道能不能往前？","紐西蘭百科全書把東玻里尼西亞先民最早抵達的時段列在一二五〇至一三〇〇年間。此年只作區間內的定位。延伸閱讀阿爾戈船上的人如何靠一隻鳥判斷航道，航海傳統各自獨立。","dovetail",2,"紐西蘭百科全書 Te Ara","https://teara.govt.nz/en/history/page-1"],
    [1300,"時期選點","太平洋兩端的石造建築","海島上的石頭留下了哪些活動？","這時仍在南馬都爾的營造期內。與同欄拉帕努伊的石造遺跡比較時，先分清宮室、墓地和祭祀場所。再把視線轉向威爾斯故事，讀那塊成為防具的石頭。","stonecast",3,"聯合國教科文組織・南馬都爾","https://whc.unesco.org/en/list/1503/"],
    [1870,"考古發掘","希薩爾勒克丘","從哪一層開始找特洛伊？","施里曼在此展開發掘，後世面對的是不同時期人群疊起的聚落。回到埃涅阿斯描述的城門前，聽木馬中傳出的聲音。考古層位和英雄的第一人稱敘述各能回答哪些問題？","bronzerattle",1,"聯合國教科文組織・特洛伊考古遺址","https://whc.unesco.org/en/list/849"],
    [1873,"考古發現","普里阿摩斯的寶藏","借用國王的名字，寶物就屬於他嗎？","施里曼把這批出土品冠上老王的名字。大英博物館的介紹將其年代放在約公元前二五五〇至二三〇〇年。名稱記錄了發掘者的推想，無法證明物主。另讀老王在城破時真正惦記的事。","lastrequest",2,"大英博物館・特洛伊展覽手冊","https://www.britishmuseum.org/sites/default/files/2019-12/Large%20print%20guide_Troy.pdf#page=128"],
    [-3600,"時期起點","馬爾他巨石神廟","把石頭立起來，入口就有了分量","馬爾他文資局把 Ġgantija 階段的起點約定在此時。從巨大的門框想像工地上的搬運，再讀阿斯嘉特城牆的承造者怎樣為自己爭取一名幫手。巨石建築的分期不能用來推算北歐故事的年代。","wallhorse",1,"馬爾他文資局・巨石建築分期","https://heritagemalta.mt/news/mgarr-walking-tour-on-sunday-15th-april/"],
    [-3100,"聚落年代","奧克尼群島石屋","回到家，生活留下了什麼？","斯卡拉布雷聚落約在此時開始有人居住，延續到西元前二千五百年左右。石砌屋舍保留了日常生活的空間。換到伊西斯尋人的故事，宮中的一根柱子又怎麼藏住了她的家人？","swallowwing",3,"世界遺產中心・奧克尼聚落調查","https://whc.unesco.org/document/101862#page=19"],
    [-490,"時期選點","舒什塔爾的水道","河水走上岔路，誰得到好處？","伊朗舒什塔爾水利系統的歷史可上溯到西元前五世紀的大流士時代。這裡選一個時點看引水與灌溉，整套設施歷經多代增建。對讀赫拉克勒斯為卡呂冬人開闢新河床的故事。","riverharvest",1,"世界遺產中心・舒什塔爾的水道","https://whc.unesco.org/en/list/1315/"],
    [-310,"墓葬斷代","卡贊勒克墓室","告別的一刻，如何留在牆上？","色雷斯墓葬約建於西元前四世紀末。墓室壁畫讓人看見一對男女與送行的隊伍。再讀赫拉克勒斯的友人翻遍灰燼後，如何為一位找不到遺骨的人立墓。","emptyashes",2,"世界遺產中心・卡贊勒克墓室","https://whc.unesco.org/en/list/44/"],
    [50,"時期選點","加爾水道橋","水怎樣越過山谷？","約在西元一世紀中葉，羅馬人為尼姆城修築長約五十公里的引水道。今天看見的石拱橋只負責其中一段。在故事裡，清理牛舍的英雄也得想辦法，讓水去到原本到不了的地方。","onecurrent",2,"世界遺產中心・加爾水道橋","https://whc.unesco.org/en/list/344/"],
    [106,"政權更替","佩特拉併入羅馬","換了統治者，往來的條件也會變嗎？","羅馬將佩特拉納入阿拉伯行省，納巴泰王統至此結束。轉讀底比斯與奧爾科墨諾斯的戰事，看看希臘故事怎樣用條約裡一個方向的改變，交代勝負的後果。","doublecattle",3,"世界遺產中心・佩特拉登錄資料","https://whc.unesco.org/document/443#page=9"],
    [1340,"時期選點","波蘭王家鹽礦","地底下也有禮拜堂？","維利奇卡與博赫尼亞的岩鹽開採始自十三世紀。往後數百年間，礦工在坑道中留下雕像與禮拜堂。選十四世紀作為進入礦史的入口，再讀希臘英雄下行前做了哪些準備。","chainreturn",1,"世界遺產中心・波蘭王家鹽礦","https://whc.unesco.org/en/list/32/"],
    [1636,"建都","衣索比亞貢德爾","王廷決定留下以後","法西勒德斯把貢德爾定為常設首都。後繼者陸續興建宮廷建築，今天所見的王城記下了幾代人的選擇。翻到希臘故事，看看流亡的一家起初靠誰在異地落腳。","templearms",1,"世界遺產中心・衣索比亞貢德爾","https://whc.unesco.org/en/list/19/"],
    [1650,"時期選點","科爾多瓦與莊園","城裡的學校，怎麼連到鄉間？","今阿根廷科爾多瓦的耶穌會街區與鄉間莊園合在一起，才看得見教育、信仰和生產如何相互支援。這裡取十七世紀中葉作觀察點。另讀遠征結束後留在當地的牛群。","threecamps",3,"世界遺產中心・科爾多瓦與莊園","https://whc.unesco.org/en/list/995/"],
    [1794,"動工","朝鮮水原華城","一座城的工期要怎麼算？","水原華城在一月動工，到一七九六年九月完成。先記住這兩個端點，再去看北歐築城故事的交易。為什麼原先開出的期限，經過一場商議便縮成了短短一冬？","wallhorse",1,"世界遺產中心・朝鮮水原華城","https://whc.unesco.org/en/list/817/"],
    [1796,"完工","水原華城竣工","當最後一段城牆接起來","經過兩年多的營造，水原華城在九月竣工。另一場文學中的築城競賽停在最後三天，諸神看著幾乎完成的城門，才察覺必須付出的報酬有多高。","wallhorse",2,"世界遺產中心・水原華城竣工","https://whc.unesco.org/en/list/817/"],
    [1801,"文獻刊行","《華城城役儀軌》","城築好了，怎樣留下蓋城的方法？","華城的營造紀錄刊行，設計與施工細節得以傳下。換一種紀錄來看，荷馬筆下的海神聽見新牆落成，最怕後人忘記的是哪一座舊牆？","wallwithoutgifts",2,"世界遺產中心・《華城城役儀軌》","https://whc.unesco.org/en/list/817/"],
    [1802,"建都","阮朝定都順化","王城從哪裡開始？","在阮朝治下，順化成為統一後越南的首都，直到一九四五年。從城牆與宮殿看王權的所在，再回到希臘故事，讀兩名流亡者爭取返鄉時，誰取得了王位。","arbitrator",3,"世界遺產中心・阮朝定都順化","https://whc.unesco.org/en/list/678/"],
    [1813,"落成","海地無憂宮","為什麼在山腳建宮殿？","海地北部米洛的無憂宮正式啟用。把宮殿與山上的堡壘放在一起看，便能從兩處建築讀到王廷生活和防衛的不同需求。另讀騎士在一座魔宮裡反覆繞行的情景。","thresholdspell",1,"世界遺產中心・海地無憂宮","https://whc.unesco.org/en/list/180/"],
    [1826,"動工","里多運河開工","船遇到高低不同的水面怎麼辦？","英屬北美開始修築連接渥太華與安大略湖方向的水道。沿線利用河湖、壩與船閘，六年後才貫通。對讀改道的河神，想想為什麼詩人會把水流比作牛角。","riverharvest",2,"世界遺產中心・里多運河開工","https://whc.unesco.org/en/list/1221/"],
    [1832,"通航","里多運河完工","把一段段河湖接成一條路","從一八二六年開工算起，里多運河的工程走過六年。若把一項水利工程壓縮到一天內，故事會留下哪些步驟？看看赫拉克勒斯交差時，國王面對的是什麼結果。","onecurrent",3,"世界遺產中心・里多運河完工","https://whc.unesco.org/en/list/1221/"],
    [1865,"貿易紀錄","烏拉圭河畔的肉品工廠","一頭牛怎樣渡過大西洋？","弗賴本托斯的利比希公司開始向歐洲出口肉精與罐裝牛肉。把取得、加工、運送分開來看，再讀赫拉克勒斯帶著一頭活牛離開克里特時，誰才是誰的坐騎。","bullpassage",3,"世界遺產中心・烏拉圭河畔的肉品工廠","https://whc.unesco.org/en/list/1464/"],
    [1924,"產業紀錄","弗賴本托斯冷凍肉","同一座港口，貨物換了樣子","安格魯肉品加工廠開始出口冷凍肉。沿著烏拉圭河岸回看一八六五年的肉精與罐頭，保存技術改變了產品的樣貌。另讀希臘故事裡遠征得來的牛群怎麼成了回禮。","threecamps",3,"世界遺產中心・弗賴本托斯冷凍肉","https://whc.unesco.org/en/list/1464/"],
    [1944,"考古發現","重見天日的色雷斯墓","發現一座墓，等於知道墓主是誰嗎？","卡贊勒克墓在這一年被發現。把發現年與西元前四世紀末的斷代分開，還能再問一層，壁畫可以讓人認出哪種儀式？另讀赫拉克勒斯的同伴如何解釋空空的火葬堆。","emptyashes",2,"世界遺產中心・重見天日的色雷斯墓","https://whc.unesco.org/en/list/44/"],
    [1945,"都城史","順化的王朝年代落幕","王廷離開後，城裡還留著什麼？","從一八〇二年開始的阮朝都城時期到此結束。順化的城垣、宮殿與陵墓仍能讓人辨認昔日都城的布局。回到《伊里亞德》，聽詩人描述一座城牆被水沖去的結局。","wallwithoutgifts",3,"世界遺產中心・順化的王朝年代落幕","https://whc.unesco.org/en/list/678/"]
  ];
  const extraRegions=[
    [-1500,-1101,"阿爾戈利斯","邁錫尼文明","https://whc.unesco.org/en/list/941/"],
    [-1000,-901,"奧林匹亞","宙斯祭祀中心","https://whc.unesco.org/en/list/517/"],
    [-600,-501,"中希臘","德爾菲聖地","https://whc.unesco.org/en/list/393/"],
    [-400,-301,"亞得里亞海","赫瓦爾島希臘聚落","https://whc.unesco.org/en/list/1240/"],
    [-400,-301,"伯羅奔尼撒","埃皮達魯斯聖地建築","https://whc.unesco.org/en/list/491/"],
    [501,600,"博斯普魯斯","聖索菲亞大教堂","https://whc.unesco.org/en/list/356/"],
    [501,1000,"猶加敦半島","奇琴伊察早期建築","https://whc.unesco.org/en/list/483/"],
    [801,1500,"柬埔寨","吳哥諸都城","https://whc.unesco.org/en/list/668/"],
    [1201,1300,"衣索比亞高地","拉利貝拉岩鑿教堂","https://whc.unesco.org/en/list/18/"],
    [1201,1300,"南高加索","格加爾德主要建築群","https://whc.unesco.org/en/list/960/"],
    [1301,1500,"托斯卡尼","奧爾恰谷農地重整","https://whc.unesco.org/en/list/1026/"],
    [1401,1500,"安地斯山脈","印加路網高峰","https://whc.unesco.org/en/list/1459/"],
    [1631,1648,"蒙兀兒帝國","泰姬瑪哈陵營建","https://whc.unesco.org/en/list/252/"],
    [-3000,-1800,"秘魯海岸","卡拉爾・古風期","https://whc.unesco.org/en/list/1269/"],
    [-3000,-1500,"古吉拉特","多拉維拉聚落","https://whc.unesco.org/en/list/1645"],
    [-300,1200,"印度中部","桑奇佛教遺跡","https://whc.unesco.org/en/list/524"],
    [366,1400,"河西走廊","莫高窟石窟藝術","https://whc.unesco.org/en/list/440/"],
    [401,600,"德干高原","阿旃陀第二期","https://whc.unesco.org/en/list/242/"],
    [701,900,"爪哇中部","婆羅浮屠營建期","https://whc.unesco.org/en/list/592/"],
    [850,1250,"北美西南","查科文化中心","https://whc.unesco.org/en/list/353"],
    [922,1200,"伏爾加河中游","保加爾人的伊斯蘭傳統","https://whc.unesco.org/en/list/981"],
    [1050,1150,"密西西比河流域","卡霍基亞高峰","https://whc.unesco.org/en/list/198"],
    [1001,1300,"緬甸","蒲甘王國盛期","https://whc.unesco.org/en/list/1588"],
    [1201,1600,"東非海岸","基爾瓦貿易港","https://whc.unesco.org/en/list/144"],
    [1401,1500,"秘魯北岸","昌昌城鼎盛期","https://whc.unesco.org/en/list/366"],
    [1401,1600,"撒哈拉南緣","廷巴克圖鼎盛期","https://whc.unesco.org/en/list/119"],
    [-2200,-1750,"波斯灣・巴林","迪爾穆恩墓丘","https://whc.unesco.org/en/list/1542/"],
    [-1300,-1201,"安納托利亞","哈圖沙大神廟","https://whc.unesco.org/en/list/377/"],
    [1,800,"非洲之角","阿克蘇姆王國","https://whc.unesco.org/en/list/15"],
    [801,1500,"高棉","吳哥諸都","https://whc.unesco.org/en/list/668/"],
    [901,1600,"東太平洋","拉帕努伊石像營造","https://whc.unesco.org/en/list/715/"],
    [1001,1500,"南部非洲","大辛巴威山區聚落","https://whc.unesco.org/en/list/00364"],
    [1200,1500,"密克羅尼西亞","南馬都爾營造","https://whc.unesco.org/en/list/1503/"],
    [1250,1300,"紐西蘭","玻里尼西亞先民抵達期","https://teara.govt.nz/en/history/page-1"],
    [-3600,-3200,"馬爾他","巨石神廟早期營造","https://whc.unesco.org/en/list/132/"],
    [-3100,-2500,"蘇格蘭北方","斯卡拉布雷聚落","https://whc.unesco.org/en/list/514/"],
    [-490,-401,"伊朗西南","舒什塔爾水利早期歷史","https://whc.unesco.org/en/list/1315/"],
    [-310,-301,"巴爾幹東部","色雷斯墓葬藝術","https://whc.unesco.org/en/list/44/"],
    [50,50,"高盧南部","尼姆引水道","https://whc.unesco.org/en/list/344/"],
    [106,106,"約旦南部","佩特拉併入阿拉伯行省","https://whc.unesco.org/en/list/326/"],
    [1201,1990,"波蘭南部","王家岩鹽開採","https://whc.unesco.org/en/list/32/"],
    [1636,1750,"衣索比亞","貢德爾王廷","https://whc.unesco.org/en/list/19/"],
    [1601,1800,"南美洲南部","科爾多瓦耶穌會建築與莊園","https://whc.unesco.org/en/list/995/"],
    [1794,1796,"朝鮮半島","水原華城營造","https://whc.unesco.org/en/list/817/"],
    [1801,1801,"朝鮮半島","《華城城役儀軌》刊行","https://whc.unesco.org/en/list/817/"],
    [1802,1945,"越南中部","阮朝首都順化","https://whc.unesco.org/en/list/678/"],
    [1813,1820,"加勒比海","海地北部無憂宮","https://whc.unesco.org/en/list/180/"],
    [1826,1832,"北美洲東部","里多運河工程","https://whc.unesco.org/en/list/1221/"],
    [1865,1923,"烏拉圭","弗賴本托斯肉品出口","https://whc.unesco.org/en/list/1464/"],
    [1924,1924,"烏拉圭","冷凍肉出口","https://whc.unesco.org/en/list/1464/"],
    [1944,1944,"保加利亞","卡贊勒克墓出土","https://whc.unesco.org/en/list/44/"]
  ];
  return [
    ice,deep,early,
    ...epochs.map(([first,last,name,entry,regions,keys])=>({
      first,last,name,entry,regions,refs:keys.map(k=>refs[k]).concat(first===-3000?[early.refs[4]]:[]),
      anchors:dates.filter(([y])=>y>=first&&y<=last)
    })),
    {...eraAtlas,name:'中古',entry:778,regions:[...eraAtlas.regions,maya,korea],refs:[...eraAtlas.refs,refs.ma4,laterRefs.korea]},
    latePeriod(1201,1500,1485,'中世紀後期',[east,korea,islands,ayutthaya,south,mali,songhay,mexico,andes,england],
      'chin kaz korea njer thaim india af amer ande eng tud'),
    latePeriod(1501,1900,1592,'近世與近代',[east,korea,islands,ayutthaya,south,iranLater,england,mali,songhay,segu,mexico,andes],
      'chin kaz korea kor2 njer thaim india mugh suri indp pers tud euro civil han af amer ande ince mex'),
    modern,contemporary
  ].map(w=>{
    const regions=[...w.regions],refs=[...w.refs];
    for(const [begin,end,place,label,link] of extraRegions){
      if(end<w.first||begin>w.last)continue;
      const points=[[Math.max(begin,w.first),label]];
      if(end<w.last)points.push([end+1]);
      regions.push([place,points]);
      if(!refs.some(r=>r[1]===link))refs.push([(place==='紐西蘭'?'紐西蘭百科':'世界遺產')+'・'+label,link]);
    }
    if(w.first<=1873&&w.last>=1873)refs.push(['哈利福特美術館・特洛伊出土品與發掘者照片','https://library.willamette.edu/hfma/omeka/exhibits/show/coinsofthegreekandromanworld/item/38']);
    if(w.first<=1270&&w.last>=1270)refs.push(['紐西蘭史・太平洋航行與定居','https://nzhistory.govt.nz/culture/explorers/polynesian-explorers']);
    const anchors=w.anchors.concat(extraDates.filter(([y])=>y>=w.first&&y<=w.last)).sort((a,b)=>a[0]-b[0]);
    return {...w,regions,refs,anchors};
  });
})();
