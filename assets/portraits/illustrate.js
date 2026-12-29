/* 原創向量小像。固定取自初始資料，不隨使用者改名、語言或排序改變。
   只組合本檔的幾何路徑，任何節點欄位都不寫入 SVG。 */
function createMythIllustration(){
  const cache=new Map();
  const themes={
    egypt:['#197e9d','#fcc453','#10346a'],norse:['#337a93','#cadcf4','#284075'],
    china:['#af3d40','#ffe194','#196d71'],yang:['#9d293d','#ffbf54','#183c64'],
    yoshitsune:['#433581','#ffd191','#c04456'],india:['#98437a','#ffc458','#018899'],
    buddhism:['#cf6440','#ffe192','#198978'],maya:['#117b6c','#ffe18d','#ac492c'],
    aztec:['#007d8d','#f4c249','#b93734'],cthulhu:['#166660','#a8f4b1','#674686'],
    angels:['#5e95cb','#ffe18f','#666fba'],demons:['#852954','#ff9b4a','#583575'],
    persia:['#086990','#f7bf54','#c73d4e'],rostam:['#1c777a','#ffcc60','#934392'],
    celtic:['#277459','#ffe191','#574591'],fianna:['#338461','#f8c65b','#24547c'],
    ulster:['#377c54','#fcdc83','#b8413e'],kalevala:['#446aa1','#afecf5','#c95752'],
    mwindo:['#984128','#ffcf69','#087d83'],arthurian:['#3058aa','#ffcf64','#942c52'],
    gesar:['#99453b','#ffe598','#2165a5'],manas:['#ac3742','#ffd59b','#136680'],
    panji:['#00877a','#fbcc64','#a83154'],hangtuah:['#087571','#ffc656','#7a3885'],
    robinhood:['#366c45','#fcdb81','#9c412e'],tell:['#873e4c','#ffdda0','#53688e']
  };
  const motifs={
    'egypt:ra':'falcon','egypt:horus':'falcon','egypt:horus_elder':'falcon','egypt:montu':'falcon',
    'egypt:thoth':'ibis','egypt:anubis':'jackal','egypt:set':'set','egypt:wepwawet':'jackal',
    'egypt:apep':'snake','egypt:wadjet':'snake','egypt:renenutet':'snake','egypt:sobek':'croc',
    'egypt:sekhmet':'cat','egypt:bastet':'cat','egypt:apis':'bull','egypt:aten':'sun',
    'egypt:ankh':'ankh','egypt:eye_horus':'eye','egypt:eye_ra':'eye','egypt:khepri':'scarab',
    'egypt:book_dead':'book','egypt:was':'staff','egypt:benben':'mountain','egypt:djed':'pillar',
    'egypt:solar_barque':'ship','egypt:bennu':'bird','egypt:khnum':'bull','egypt:heket':'frog',
    'egypt:osiris':'king','egypt:isis':'queen','egypt:hathor':'queen','egypt:maat':'lady',
    'norse:odin':'odin','norse:thor':'thor','norse:loki':'trickster','norse:yggdrasil':'tree',
    'norse:audhumla':'bull','norse:ymir':'giant','norse:fenrir':'wolf','norse:jormungandr':'snake',
    'norse:mjolnir':'hammer','norse:gram':'blade','norse:fafnir':'dragon','norse:sigurd':'knight',
    'arthurian:excalibur':'blade','arthurian:sword_stone':'stone','arthurian:arthur':'king',
    'arthurian:round_table':'round','arthurian:merlin':'sage','arthurian:camelot':'city',
    'india:ganesha':'elephant','india:garuda':'falcon','india:hanuman':'monkey','india:shiva':'shiva',
    'india:krishna':'blue','india:vishnu':'blue','india:rama':'blue','india:brahma':'sage',
    'india:saraswati':'lady','india:lakshmi':'lady','india:kali':'blue','india:sita':'lady',
    'buddhism:garudas':'falcon','buddhism:avalokiteshvara':'lotus','buddhism:siddhartha':'buddha',
    'buddhism:sakka':'king','buddhism:xuanzang':'monk','china:tangsanzang_xiyou':'monk',
    'china:guanyin_xiyou':'lotus','china:lu_dongbin':'sage','china:zhongli_quan':'sage',
    'china:nuwa':'lady','china:pangu':'giant','china:houyi':'archer','china:yu':'king',
    'maya:my_plumed_serpent':'plume','aztec:az_quetzalcoatl':'plume','cthulhu:cthulhu':'cosmic',
    'cthulhu:necronomicon':'book','cthulhu:silver_key':'key','demons:goetia_note':'book',
    'angels:gabriel':'herald','angels:michael':'paladin','angels:seraphim':'seraph',
    'angels:dragon_revelation':'dragon','demons:satan':'fiend','demons:leviathan':'snake',
    'persia:simurgh':'bird','rostam:rs_simurgh':'bird','rostam:rs_feather':'feather',
    'rostam:rs_zal':'white','persia:zal':'white','rostam:rs_rostam':'knight',
    'tell:tl_apple':'apple','robinhood:rh_golden_arrow':'bow','robinhood:rh_robin':'archer',
    'roland:rl_durendal':'blade','roland:rl_gabriel':'herald','cid:cd_gabriel':'herald',
    'hangtuah:ht_keris':'keris','dede:dk_tepegoz':'cyclops','kalevala:kv_mother':'lady',
    'nibelungen:nb_siegfried':'knight','celtic:cu_chulainn':'knight','ulster:ul_cu':'knight',
    'fianna:fn_fionn':'archer','celtic:fionn':'archer','mwindo:mw_mwindo':'king',
    'panji:pj_candra':'lady','panji:pj_panji':'prince','yang:yj_guiying':'womanWarrior',
    'china:jiutian_xuannv':'womanWarrior','china:change':'moonLady','china:leigong':'storm',
    'china:jade_emperor':'emperor','china:guandi':'general','china:mazu':'queen','china:nezha':'nezha',
    'china:suiren':'firelord','china:shennong':'farmer','china:houtu':'queen','china:dianmu':'lady',
    'china:ruyi_staff':'staff','china:nezha_artifacts':'ring',
    'buddhism:deva_sarasvati':'lady','buddhism:deva_lakshmi':'lady','buddhism:deva_marici':'lady',
    'norse:gjallarhorn':'horn','norse:ginnungagap':'cosmos','norse:muspelheim':'flame',
    'norse:niflheim':'mountain','norse:helheim':'gate','norse:heimdall':'watch',
    'aztec:az_sun_stone':'sun','aztec:az_ehecatl':'storm','maya:my_heart_sky':'storm',
    'maya:my_twins':'twins','aztec:az_suns':'sun','maya:my_wood_people':'twins',
    'angels:tree_life':'tree','angels:seven_trumpets':'horn','angels:raphael':'healer',
    'angels:uriel':'lightbearer','angels:metatron':'scribe','demons:bael':'cat',
    'demons:agares':'sage','demons:paimon':'king','demons:barbatos':'archer',
    'demons:beelzebub':'scarab','demons:lucifer':'darkAngel','demons:lilith':'lady'
  };
  // 多個節點共享的圖像題材。只用明確的體系和節點識別碼修正題材，不靠不同頁面碰巧同名。
  const sets={
    norse:{
      city:'asgard midgard valhalla vanaheim',mountain:'alfheim jotunheim svartalfheim nidavellir',bridge:'bifrost',
      water:'hvergelmir',giant:'surtr thrym',sage:'mimir',staff:'gungnir',
      queen:'frigg freyja hel',lady:'sol nott jord idunn sif skadi',horse:'hrimfaxi skinfaxi sleipnir',
      wolf:'skoll hati garmr',bird:'vedrfolnir hraesvelgr',dragon:'nidhogg',beast:'ratatoskr',ship:'naglfar skidbladnir',
      boar:'gullinbursti',ring:'draupnir brisingamen gleipnir',
      knight:'tyr vidar',archer:'ullr',womanWarrior:'brynhild valkyrjur_note',battle:'ragnarok_note',
      twins:'askr_embla_note norns_note brokkr_eitri_note'
    },
    china:{
      monkey:'sun_wukong',boar:'bajie_xiyou',knight:'wujing_xiyou chiyou',sage:'daode_tianzun fuxi',
      firelord:'zhurong zaojun',storm:'gonggong',emperor:'huangdi',giant:'kuafu',dragon:'qinglong zhulong',
      bird:'zhuque jingwei',cat:'baihu',turtle:'xuanwu',fox:'daji_fengshen',watch:'erlang',cosmos:'sky_mending'
    },
    india:{
      archer:'arjuna karna',monkey:'sugriva vali',turtle:'kurma',boar:'varaha',cat:'narasimha',
      buddha:'buddha_avatar',bird:'jatayu',snake:'ananta vasuki mahapadma takshaka',bull:'nandi',
      elephant:'airavata',cup:'amrita',wheel:'sudarshana',staff:'trishula',bow:'gandiva brahmastra',
      tree:'sanjivani',flame:'sarpa_yajna',water:'samudra_manthana',book:'bhagavad_gita vedas_note upanishads_note puranas_note',
      lady:'sati draupadi kaushalya kaikeyi sumitra kunti gandhari subhadra vinata kadru mohini',
      knight:'lakshmana bhima bhishma abhimanyu',king:'dasharatha ravana dhritarashtra',sage:'drona kashyapa'
    },
    cthulhu:{
      cosmos:'azathoth yog_sothoth yuggoth colour_out_of_space',eye:'elder_sign',snake:'yig serpent_people',
      wolf:'hound_tindalos',fish:'deep_ones dagon_ct',fiend:'ghouls nightgaunt',frog:'tsathoggua',flame:'cthugha',
      moon:'dreamlands moon_beast',scarab:'mi_go',water:'rlyeh',mountain:'kadath mountains_madness_note',
      book:'pnakotic_manuscripts king_in_yellow_book',city:'arkham innsmouth dunwich miskatonic_u',
      sage:'alhazred armitage lovecraft_note derleth_note',prince:'herbert_west randolph_carter charles_dexter_ward wilbur_whateley'
    },
    arthurian:{cup:'holy_grail quest_grail',city:'corbenic',blade:'scabbard',water:'avalon',battle:'camlann',beast:'questing_beast'},
    buddhism:{
      monk:'nagarjuna asanga vasubandhu buddhaghosa bodhidharma zhiyi huineng shantideva atisha kukai',
      flower:'bodhicitta sravakayana pratyekabuddhayana bodhisattvayana hinayana_term',
      book:'sthavira_nikaya mahasamghika sarvastivada dharmaguptaka mulasarvastivada',
      cosmos:'triloka_note saha_world',mountain:'jambudvipa purvavideha aparagodaniya uttarakuru'
    }
  };
  for(const [page,groups] of Object.entries(sets)){
    for(const [kind,ids] of Object.entries(groups))for(const id of ids.split(' '))motifs[page+':'+id]=kind;
  }
  // 先按具體角色、物件和場景選題，再處理不同地區的服飾。
  function choose(page,[id,n,,role,,,desc,note],appearance){
    const key=page+':'+id, named=motifs[key];
    if(named) return named;
    const title=n.split(/[（／]/)[0], label=title+' '+role;
    if(appearance){
      const shape=appearance.split(/[，、或]/)[0];
      for(const [pattern,icon] of [[/獅|豹|貓/,'cat'],[/狼|犬/,'wolf'],[/牛/,'bull'],[/鳥|鴉|鶴|雀|鴿|鶇|鸛|鴞|鵝/,'bird'],[/鷹/,'falcon'],[/龍/,'dragon'],[/蛇/,'snake'],[/蛙|蟾/,'frog'],[/魚/,'fish'],[/老者/,'sage'],[/天使/,'darkAngel'],[/女子|女人/,'lady'],[/騎士|武士/,'knight'],[/馬|驢/,'horse']]){
        if(pattern.test(shape)&&!shape.startsWith('騎'))return icon;
      }
    }
    if(page==='angels'){
      if(id.startsWith('trumpet_'))return 'herald';
      if(/重天$|生命樹第|至高者|創世記/.test(label))return 'cosmos';
      if(/七美德|對照.*罪|對照色慾/.test(label))return 'flower';
    }
    if(page==='buddhism'){
      if(/^(trad|school|council)_/.test(id))return 'book';
      if(/^(nidana|path|power|bhumi|training|faculty|poison|jhana|fruit|precept|factor|effort|hindrance|satipatthana|paramita|iddhipada|immeasurable|concept)_/.test(id))return 'flower';
      if(/^(arupa|rupa|realm|plane|sense|object|elements|consciousness|truth|mark)_/.test(id))return 'wheel';
      if(/部・|第.+部眾/.test(title))return /天女|神母|女$/.test(title)?'lady':'knight';
      if(/天王|力士|神將|大將|護法武神/.test(label))return 'knight';
      if(/比丘尼|尼師/.test(label))return 'lady';
      if(/祖師|法師|高僧|羅漢|尊者|比丘|譯師|阿羅漢|禪師/.test(role))return 'monk';
      if(/院$/.test(title))return 'flower';
      if(/洲$|淨土$|佛國$|色界第|欲界第|禪天/.test(label))return 'mountain';
      if(/波羅蜜|覺支|解脫門|五根|五力|十地第|^正[念見語業定命思精]|四念處|^不.*戒$/.test(label))return 'flower';
      if(/第.+地|十善|十二因緣|緣起|煩惱|斷除|增上|無明|對覺悟|苦因|因果|無常|心所|修習|禪修|斷惑|四諦/.test(label))return 'wheel';
    }
    if(/號角|海螺|螺號/.test(title))return 'horn';
    if(/夢|入眠|夢境|夜行/.test(title)&&note)return 'moon';
    if(/競賽|球賽|球場|球戲|球具|蹴球|橡膠球/.test(title))return 'ball';
    if(/鐵匠|金工|鍛造/.test(title)&&note)return 'hammer';
    if(/曆法|年曆|日名|曆書|曆石|日期|金星|紀日|年承|占日|曆月|占卜|星象|彗星|銀河|星座/.test(label))return 'cosmos';
    if(/笛|歌者|說唱|吟唱|琴$|樂器|演奏|音樂|琵琶/.test(title))return 'lyre';
    if(/婚姻|婚禮|婚約|定情|結婚|成婚|夫妻|戀人|雙子|結盟|重逢|兄弟/.test(title))return 'twins';
    if(/島$|島嶼|岸邊|海岸|沿海/.test(title))return 'water';
    if(/天火|新火|燃燒|火祭|火攻|煉丹|香爐|獻祭|祭典|儀式|焚身|[月年]祭/.test(title))return 'flame';
    if(/前往|離開|啟程|追逐|流放|出使|遠行|遷徙|旅程|尋找|行旅|遷移|足跡|路線|穿越|逃亡|道路|出走|逃離|歸途|出發/.test(title))return 'trail';
    if(/天雷|閃電|[風雷]暴|雷擊|暴雨|龍捲風|打雷/.test(title))return 'storm';
    if(/國$|國（|城$|部落|城邦|王國$|城市|都城|城址|建築|要塞|聚落/.test(title))return 'city';
    if(/貓科|獸身|似豹|狀如豹|像豹|形如虎|虎形|豹形/.test(role))return 'cat';
    if(/神鳥|如鳥|似鳥|鳥類|鳥形|鳥身|猛禽|鳥首|鳥獸|禽鳥/.test(role))return 'bird';
    if(/水獸|魚身|神魚|異魚|魚類|怪魚/.test(role))return 'fish';
    if(/如犬|犬形|犬身|狗形|似狼/.test(role))return 'wolf';
    if(/異獸|獸類|奇獸|怪獸|神獸|獸形|想像動物/.test(role))return 'beast';
    if(/異草|植物|藥草|草木|樹木|食之|花草/.test(role))return 'tree';
    if(/大象|象頭/.test(title))return 'elephant';
    if(/老婦|女子|公主|少女|母親|太后|天妃|新娘|女神|織女|聖母|女王|皇后|祖母|女仙|伯母|仙姑|王妃|聖女|夫人|女將|女傑/.test(title)&&!note)return /女將|女傑/.test(title)?'womanWarrior':'lady';
    if(/爵士|戰士|武將|大將|將軍|勇士/.test(title)&&!note)return 'knight';
    if(/悟空|美猴王|六耳獼猴|哈奴曼/.test(title))return 'monkey';
    if(/《|典籍|手稿|抄本|經典|法典|文本|書籍|史詩版本|文獻|書卷|書目|卷宗|演述本|史料|詩集|之書|天書|[經論傳]$/.test(title)||/_root$|^text_|_sutra|_manuscript/.test(id))return 'book';
    if(/神劍|寶劍|名劍|聖劍|短劍|佩劍|[劍刀]$|兵刃/.test(title)||/武器・劍|傳說寶劍/.test(role))return 'blade';
    if(/之弓|寶弓|神弓|箭矢|弓箭|弓$|射日/.test(title))return 'bow';
    if(/[槍槊矛杖戟]$/.test(title))return 'staff';
    if(/[船舟艦筏]$|渡海|航海|出航|跨海出使|造船|遠航|海戰/.test(title))return 'ship';
    if(/羽毛|神羽|翎$/.test(title))return 'feather';
    if(/戒指|指環|魔戒|項鍊|項鏈|手鐲|耳環/.test(title))return 'ring';
    if(/杯$|酒器|聖杯|寶瓶|神釜|器皿|花瓶|坩堝/.test(title))return 'cup';
    if(/鑰匙/.test(title))return 'key';
    if(/石碑|石柱|天柱|紀念碑/.test(title))return 'pillar';
    if(/神樹|菩提樹|樹$|靈木|樹木|森林|桃林|竹林|榕樹|建木|扶桑樹|花園|巨木/.test(title))return 'tree';
    if(/玉米|農作|耕作|播種|五穀|稻穀/.test(title)&&!/神$/.test(title))return 'corn';
    if(/月食|月亮$|月球|月相|月蝕|月宮|月夜/.test(title))return 'moon';
    if(/太陽$|太陽：|太陽紀|日食|曆法|曆日|紀年|日月|星曆|曆書|星座|方位|星宿/.test(title))return 'sun';
    if(/洪水|大海$|河流|海域|河川|泉水|深淵|汪洋|水災|水域|湖泊|江河/.test(title))return 'water';
    if(/冥界|地府|地獄|地下世界|陰間|黃泉|陰曹|亡者之國|鬼門關/.test(title)&&!/神|王$|菩薩/.test(title))return 'gate';
    if(/古城|王城|宮殿|都城|聖殿|神殿|塔$|地點|城市|遺址|教堂|寺廟|神廟|村落|寺院|神社|宮廷地點|城鎮|寺$|修道院|城堡|王宮/.test(title)&&!/城主|祭司|女神|.*天使/.test(title))return 'city';
    if(/山$|山峰|山脈|山谷|山丘|山嶺|高山|山林|平原|山洞|洞穴|地景/.test(title))return 'mountain';
    if(/戰役|戰爭|決鬥|之戰|對決|大戰|征戰|攻城|衝突|決戰|遠征|伏擊|交鋒/.test(title))return 'battle';
    if(/死亡|遇害|墜落|末日|災難|焚燒|火災|獻祭|祭祀|火焰/.test(title))return 'flame';
    if(/神龍|巨龍|龍王|羽龍|惡龍|毒龍|蛟龍|龍$/.test(title))return 'dragon';
    if(/羽蛇|蛇王|巨蛇|蛇神|大蛇|蛇$|那伽|毒蛇|蟒/.test(title)||/蛇王|蛇神|神蛇/.test(role))return 'snake';
    if(/神馬|白馬$|愛馬|戰馬|駿馬|神駒|坐騎|八足馬/.test(label)&&!/御者|主人|馬夫/.test(label))return 'horse';
    if(/神牛|公牛|野牛|乳牛|牛頭|水牛|牛魔王/.test(label))return 'bull';
    if(/狼$|狼神|巨狼|犬$|獵犬|神犬|獒犬|犬神|狼形/.test(title))return 'wolf';
    if(/黑貓|老虎|美洲豹|虎$|獅子|雄獅|獅頭|獅身|豹$|貓$/.test(title))return 'cat';
    if(/狐|狐狸/.test(title))return 'fox';
    if(/神鷹|大鵬|鷹$|神鳥|烏鴉|金烏|太陽鳥|鸚鵡|鴿子|天鵝|烏鵲|孔雀|鳳凰|翠鳥|鶴$|鳥$/.test(title))return 'bird';
    if(/巨魚|大魚|魚類|魚化身|鮭魚|魚$/.test(title))return 'fish';
    if(/蝴蝶|蜜蜂|甲蟲|蝗蟲/.test(title))return 'scarab';
    if(/生靈|生物|種族|獸群|動物|怪物|怪獸|異獸/.test(title))return 'beast';
    if(/故事群|說唱|祭典|典禮|儀式|節慶|傳播|演出|慶典|歌唱|傳承|祭禮|篇章|戲曲|音樂/.test(title))return 'scroll';
    if(/蓮花|蓮華|曼荼羅|法界|修行|悟道|菩提心|涅槃|成道/.test(title))return 'flower';
    if(page==='buddhism'&&/菩薩|明王|如來|佛$|尊者|比丘|羅漢|天王/.test(title))return /佛$|如來/.test(title)?'buddha':/比丘|尊者|羅漢/.test(title)?'monk':'lotus';
    if(note||/諸界|時代|境界|教義|宗派|部派|教派|教法|[識蘊處界諦]$|禪定|空性|輪迴|觀想|教團/.test(title))return page==='buddhism'?'wheel':/世界|天地|宇宙|創世|混沌/.test(title)?'cosmos':/守護|聯盟|團體|眾人|家族|氏族|部眾|將士|人物|同伴|百姓|子孫|後代/.test(label)?'twins':/方位|地理|境內|四方|地區|荒野|山川/.test(label)?'trail':'scroll';
    if(page==='cthulhu')return /學者|作家|畫家|調查|教授|醫師|偵探/.test(role)?'sage':/眼|球體/.test(label)?'eye':'cosmic';
    if(page==='angels' || /天使/.test(role)&&!/墮天使/.test(role))return 'angel';
    if(page==='demons')return /鳥首|鳥頭|烏鴉形|夜鴉|孔雀形/.test(desc)?'bird':/獅首|獅頭|獅子形/.test(desc)?'cat':'fiend';
    if(/女將|女戰士|女騎士/.test(label))return 'womanWarrior';
    if(/王后|皇后|女王|王妃|女皇/.test(label))return 'queen';
    if(/女神|天女|女兒|女仙|夫人|姊姊|母親|公主|少女|女妖|新娘|姊妹|之母|之妻|妹妹|妻子|妻室|之女|女兒|女巫|女性|女傑|娘娘|女王|姑娘|仙女|聖女|母神|女祖|夫人|婆婆|姊$|姬$|妃$|女$/.test(label)||/[姬妃娘妹母女后]$/.test(title))return 'lady';
    if(/皇帝|國王|君王|王者|統治者|大帝|領主|天帝|帝王|君主/.test(role)||/[皇帝王]$/.test(title))return 'king';
    if(/先知|老者|老人|智者|道士|詩人|巫師|仙人|祖師|大師|長老|祭司|聖人|預言者/.test(role))return 'sage';
    if(/騎士|戰士|武士|戰神|武將|名將|勇士|將軍|將領|勇者|武人|元帥|武神/.test(role))return 'knight';
    return 'prince';
  }
  function draw(page,def,appearance){
    const id=def[0], k=choose(page,def,appearance);
    let seed=19;
    for(const ch of page+':'+id)seed=(Math.imul(seed,31)+ch.codePointAt(0))>>>0;
    const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296);};
    const any=a=>a[random(a.length)],rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
    const [a,g,b]=themes[page]||['#265387','#ffcf77','#aa425c'];
    const ink='#141b35',light='#fff5cf',ice='#b3efff',dark='#10162b',red='#e35b4c';
    const accent='hsl('+random(360)+',68%,60%)', jewel=any([accent,'#41dad4','#ff7756','#b89bff']);
    const fg='url(#a)',gold='url(#g)',face='url(#f)',hair='url(#h)';
    const p=(d,c,w=2.3,s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
    const line=(d,c=g,w=2)=>p(d,'none',w,c);
    const e=(x,y,rx,ry,c,w=0,s=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
    const dot=(x,y,r,c,w=0,s=ink)=>e(x,y,r,r,c,w,s);
    const tr=(s,t)=>`<g transform="${t}">${s}</g>`;
    const spin=(s,n,o=0)=>rep(n,i=>tr(s,'rotate('+(o+i*360/n)+' 80 80)'));
    const pair=s=>s+tr(s,'translate(160 0) scale(-1 1)');
    const gem=(x,y,r=8)=>p(`M${x} ${y-r}l${r*.75} ${r} -${r*.75} ${r} -${r*.75} -${r}Z`,jewel,2,g)+dot(x-1,y-2,1.5,light);
    const star=(x,y,r)=>p(`M${x} ${y-r}l2 ${r-2} ${r-2} 2 ${2-r} 2 -2 ${r-2} -2 ${2-r} ${2-r} -2 ${r-2} -2Z`,light,0);
    const hot=/^(fiend|gate|flame|battle)$/.test(k);
    const skin=page==='mwindo'?'#a95e3f':k==='blue'?'#58bde5':k==='fiend'?'#c28daa':any(/india|egypt|maya|aztec|panji|hangtuah/.test(page)?['#d8945f','#ad6843','#c67b4a']:['#f7c38f','#efae7b','#ffd5a7','#e79669']);
    const h=/^(odin|sage|white)$/.test(k)?'#ebedf5':k==='thor'?'#d65736':any(/china|india|maya|aztec|egypt|mwindo|buddhism|yoshitsune|yang/.test(page)?['#3d2f39','#2c3c5c','#282841']:['#e8ae58','#433753','#713e31','#ba5d36','#455584']);
    const grad=(id,c,d)=>`<linearGradient id="${id}" x2=".25" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
    const defs=`<defs><clipPath id="rim"><circle cx="80" cy="80" r="75"/></clipPath>${grad('a',a,b)+grad('g',light,g)+grad('f',skin,skin)+grad('h',h,ink)+grad('sky',hot?'#742848':b,dark)}</defs>`;
    const moon=dot(80,70,53,g,2,light)+dot(84,72,49,fg)+dot(83,72,45,'none',1,g);
    const bg=dot(80,80,78,ink,2,g)+dot(80,80,75,'url(#sky)')+
      spin(line('M80 7L80 15',g,1.5),12+random(13),random(36))+
      tr(moon,'translate('+(random(17)-8)+' '+random(8)+')')+
      rep(14,()=>dot(9+random(143),8+random(133),.6+random(2),light))+
      spin(p('M77 15L80 5 83 15 80 19Z',accent,1,g),4+random(6),random(45));
    const wing=pair(p('M64 119Q14 124 7 55Q19 69 28 66Q4 50 9 24Q25 41 46 42L69 70Z',light)+line('M12 41Q20 53 39 56M14 76L35 82M21 94L43 98',g,3));
    const crown=p('M41 56L33 21 59 36 80 10 101 36 127 21 119 56Q80 43 41 56Z',gold)+
      line('M43 49Q80 37 117 49',a,4)+gem(80,35,11)+pair(dot(36,22,4,gold,1));
    const plumes=rep(7,i=>tr(p('M76 58Q60 30 80 4Q100 30 84 58Z',i%2?jewel:'#1cb595',1.8)+line('M80 55V17',gold,2),'rotate('+(i-3)*19+' 80 63)'));
    const horn=pair(p('M42 69Q6 56 24 10Q28 38 55 37Z',hot?b:gold)+line('M24 37L34 31M29 48L42 38',g,1.8));
    const ray=spin(p('M76 42L80 8 84 42Z',g,1,light),16);
    const blade=p('M80 10L93 36 85 104H75L67 36Z',ice,3)+p('M80 14V104L91 36Z','#5177a6',0)+line('M73 36L79 21',light,3)+
      p('M73 100H87V139H73Z',b)+line('M74 118L86 114M74 126L86 122M74 134L86 130',g)+
      p('M40 94L72 99 80 91 88 99 120 94 115 109 89 109 80 115 71 109 45 109Z',gold)+gem(80,104)+dot(80,140,7,gold,2);
    const feather=p('M34 131Q15 51 125 15Q139 52 119 77L102 78 110 86Q90 116 34 131Z',fg)+line('M21 144Q61 91 113 34M57 101L50 67M67 88L69 48M78 78L104 71M51 109L85 101',gold,3);
    const orb=(x,y,r)=>dot(x,y,r,gold,2)+dot(x,y,r*.75,fg)+gem(x,y,r*.54);
    const openBook=pair(p('M80 127Q51 115 18 122V40Q52 29 80 46Z',b,3)+p('M80 118Q54 106 23 113V32Q55 24 80 40Z',gold)+
      rep(5,i=>line('M32 '+(47+i*12)+'q19 -4 '+(27+random(10))+' 4','#884c3e',2.5)))+
      p('M64 46V113L58 106 52 113V42Z',red,1)+orb(80,84,18);
    const sea=rep(4,i=>tr(p('M0 106Q20 86 40 106T80 106T120 106T160 106V160H0Z',i%2?'#2e77a3':'#145674',2,ice),'translate(0 '+i*13+')'));
    const peaks=pair(p('M-7 123L33 47 97 125Z',b))+p('M14 129L83 25 151 131Z',a,3)+p('M83 25L151 131H95L78 79Z',ink,0)+p('M55 69L83 25 112 69 87 58 77 73 71 59Z',light,1);
    const lotus=rep(7,i=>tr(p('M80 124Q48 89 80 44Q112 89 80 124Z',i%2?jewel:gold,2)+line('M80 114V73',light),'rotate('+(i-3)*25+' 80 124)'))+orb(80,117,13);
    const ring=dot(80,80,46,'none',9,g)+dot(80,80,37,'none',2,light);
    const wheel=ring+spin(line('M80 80V17',gold,6)+dot(80,20,5,jewel,2,g),8,random(30))+orb(80,80,18);
    const sun=ray+dot(80,80,40,gold,3)+dot(80,80,32,'#ef8142',2,light)+spin(p('M76 70L80 46 84 70Z',gold,1),8)+orb(80,80,14);
    const flame=p('M82 146Q17 135 40 65Q47 76 55 80Q45 51 87 12Q80 39 105 64L117 48Q146 114 82 146Z',red,3)+p('M82 140Q45 122 73 83L84 60Q82 80 96 90Q121 121 82 140Z',gold,1)+star(83,113,12);
    const eye=p('M14 77Q71 15 146 77Q84 143 14 77Z',light,5)+dot(80,76,27,fg,3)+e(80,76,9,24,ink)+dot(72,68,6,light)+line('M64 109V133L76 122M91 108Q117 142 132 110',gold,6);
    const world=rep(3,i=>tr(e(80,80,26,67,'none',2,g),'rotate('+(i*60+random(20))+' 80 80)'))+dot(80,80,27,fg,3,g)+star(80,80,20);
    const tower=p('M34 132V53H126V132Z',a,3)+p('M54 132V93Q80 62 106 93V132Z',dark)+p('M12 61Q54 47 80 17Q106 47 148 61L133 72H27Z',fg,3)+line('M16 60H144M25 70H135M44 76V129M116 76V129M22 132H138',gold,5)+gem(80,49,10);
    const hornCall=p('M25 42Q48 88 120 53L138 93Q45 137 25 42Z',gold,3)+line('M60 75L64 99M107 61L120 99',b,6)+e(124,71,12,24,ink,4,g)+gem(87,85,12);
    const storm=p('M19 71Q7 49 36 42Q37 20 66 27Q89 3 107 32Q140 30 137 56Q155 73 120 78H36Z',fg,3,ice)+p('M78 54L45 103H73L52 147 119 80H86L109 54Z',gold,3);
    const scroll=p('M40 21H120V139H40Z',gold,2)+rep(2,i=>tr(p('M30 16H130V32H30Z',b,2)+line('M32 19H128',g,3)+pair(dot(28,24,8,gold,2)),'translate(0 '+i*110+')'))+
      pair(line('M48 42V115',b,1.5))+tr(any([world,wheel,lotus,tower,eye,sun,flame,feather]),'translate(44 42) scale(.45)');
    const glyphs={
      book:openBook,scroll,blade,stone:blade+p('M13 155L34 116 111 107 146 148Z','#617585'),battle:pair(tr(blade,'rotate(-39 80 85)')),feather,
      horn:hornCall,storm,
      bridge:rep(5,i=>line('M9 113Q80 '+(i*15-55)+' 151 113',['#ed745e',g,'#6ad4ae','#66c6ec','#cfb2ff'][i],7))+sea,
      lyre:pair(p('M80 129Q17 127 37 43Q13 21 46 28L57 41Q37 112 80 105Z',gold,3)+line('M57 46V106M68 46V108',light,2))+line('M48 45H112',gold,6)+orb(80,116,12),
      ball:pair(p('M9 131V50L30 67V113H48V131Z',fg,2,g))+line('M37 129H123',gold,6)+dot(80,78,36,ink,4,g)+spin(p('M72 46Q77 65 57 84Q59 55 72 46Z',jewel,1),4)+gem(80,78,12),
      trail:peaks+p('M38 152Q156 124 74 112Q36 103 89 86Q60 100 88 103Q183 121 105 152Z',gold,2)+star(81,34,13),
      twins:pair(dot(50,74,27,fg,3,g)+p('M8 140Q46 70 89 140Z',b,2,g)+e(50,78,20,18,skin)+pairEyes(50)+p('M26 76L33 44 47 57 69 46 75 76 60 63Z',gold,1.5))+gem(80,110,14),
      keris:p('M92 16Q51 34 74 54Q85 68 68 78Q52 91 75 110H89Q68 93 89 75Q103 62 87 51Q72 37 92 16Z',ice)+p('M50 100H110L99 113H82V142H70V114H54Z',gold)+gem(80,108),
      hammer:p('M73 42H87V139H73Z',b)+p('M25 39H136V88H25Z',ice,4)+line('M37 41V85M123 41V85',a,7)+orb(80,64,20),
      staff:line('M80 42V144',ink,13)+line('M80 42V144',gold,8)+orb(80,44,23)+gem(80,98),
      key:dot(80,48,26,'none',11,g)+line('M80 73V136H104V124M80 113H98',gold,10),
      eye,ankh:e(80,49,20,29,'none',10,g)+line('M80 76V135M49 81H111',gold,10)+gem(80,81),
      pillar:line('M80 47V128',gold,32)+rep(4,i=>line('M44 '+(33+i*11)+'h72',gold,7))+line('M48 130H112',gold,12)+gem(80,99),
      wheel,round:wheel,ring:ring+gem(80,34,20),cosmos:world,sun,moon:dot(72,70,48,light)+dot(95,54,44,b)+star(114,83,13)+star(85,55,9),
      flame,flower:lotus,city:tower,gate:tower+tr(flame,'translate(43 64) scale(.46)'),mountain:peaks+sea,
      water:peaks+tr(sea,'translate(0 -29)')+sea,
      tree:p('M48 142Q77 114 69 78L35 47 79 67 119 45 91 80Q87 114 114 142Z',gold)+rep(9,i=>{const x=26+random(107),y=31+random(45);return dot(x,y,14+random(12),i%2?fg:'#228566',2)+dot(x-6,y-8,4,jewel);})+line('M81 132V78L53 60M81 93L115 67',gold,5),
      corn:e(80,75,28,55,'#efa73d',3)+rep(6,i=>rep(3,j=>dot(66+j*14,36+i*14,6,gold,1)))+pair(p('M80 142Q34 139 28 73Q67 88 80 142Z','#4d9b60')),
      cup:p('M41 28H119Q116 78 89 91L87 122 115 131H45L73 122 71 91Q44 78 41 28Z',gold,3)+line('M44 44H116',a,7)+gem(80,66,13),
      apple:line('M80 58L89 28',gold,7)+p('M82 46Q53 50 52 24Q79 24 82 46Z','#8dcc62')+p('M80 54Q20 31 38 96Q58 143 80 126Q109 140 123 96Q142 32 80 54Z',red,3)+e(53,72,7,11,light)+line('M14 93L145 68',gold,4),
      bow:line('M40 20Q151 80 40 140',ink,12)+line('M40 20Q151 80 40 140',gold,8)+line('M40 20L33 80 40 140M17 80H131',light,3)+p('M113 64L147 80 113 96 120 80Z',gold,1),
      ship:line('M80 30V117',gold,5)+p('M75 29L27 94 75 88Z',light)+p('M86 33Q122 48 128 92L86 89Z',jewel)+p('M9 92Q80 117 151 92L120 132H38Z',b,4,g)+tr(sea,'translate(0 19)'),
      scarab:wing+e(80,84,33,46,fg,4,g)+dot(80,43,19,ink,3,g)+line('M81 67V125M51 69H109',g,4)+gem(80,83)
    };
    function pairEyes(x){return dot(x-8,78,3,ink)+dot(x+8,78,3,ink)+line(`M${x-5} 86q5 4 10 0`,ink,1.6);}
    function animal(){
      const beak=['bird','falcon','ibis'].includes(k);
      const reptile=['plume','snake','dragon','croc'].includes(k);
      const fur=({jackal:ink,cat:page==='egypt'?ink:'#f6a34e',set:'#a24838',wolf:'#718196',fox:'#e77631',bull:'#dfc588',elephant:'#93a5d1',monkey:'#b06339',horse:'#934b32',frog:'#489965',plume:'#0aad93',dragon:'#39a387',snake:'#1f8593',croc:'#689960',bird:jewel,ibis:light,falcon:'#9b673f'})[k]||fg;
      const ears=pair(p(k==='set'?'M38 61L21 14 43 12 60 55Z':k==='elephant'?'M57 58Q-5 18 11 84Q18 125 49 100Z':k==='cat'?'M29 81L34 25 69 61Z':'M36 73Q17 42 32 15L66 54Z',fur,3)+p('M36 37L40 58 54 55Z',gold,1));
      const snout=pair(e(70,103,17,14,'#f9d9aa'))+p('M67 94Q80 89 93 94L80 104Z',ink)+line('M80 103V111',ink,2);
      const iris=pair(p('M42 69Q49 57 68 77Q56 94 42 69Z',light,3)+dot(55,74,7,jewel,1)+e(55,74,3,7,ink)+dot(52,71,2,light));
      const necklace=p('M24 152L39 103 116 103 139 155Z',gold)+line('M37 117Q80 162 123 117',a,6)+gem(80,134,10);
      if(k==='cosmic')return pair(p('M57 136Q6 111 12 44Q34 41 65 75Z',fg))+e(80,63,44,51,fg,3)+
        rep(7,i=>{const x=47+i*11,dx=random(35)-17;return line(`M${x} 82q${dx} 17 0 38t${dx} 30`,ink,13)+line(`M${x} 82q${dx} 17 0 38t${dx} 30`,'#379586',9);})+iris+gem(80,46);
      if(k==='fish')return p('M24 78Q63 15 117 72L147 46V116L117 91Q52 143 24 78Z',fg,3,g)+dot(49,74,9,light)+dot(47,72,6,ink)+line('M73 53Q95 83 73 109M88 65Q105 86 88 103',gold,3);
      if(k==='turtle')return pair(e(32,73,16,27,a,2)+e(51,117,15,21,a,2))+e(80,33,18,20,a,3)+pair(dot(71,30,4,ink))+dot(80,88,46,fg,4,g)+tr(spin(p('M65 59L80 37 95 59 80 79Z','#217470',2,g),6),'translate(0 8)')+orb(80,88,13);
      return necklace+(beak?wing:'')+(k==='plume'?plumes:beak||reptile||k==='frog'?'':ears)+
        (['bull','dragon','beast'].includes(k)?horn:'')+
        p(reptile?'M27 68Q37 35 80 43Q123 35 133 68L120 108Q80 154 40 108Z':'M32 70Q35 34 80 35Q125 34 128 70L118 105 80 130 42 105Z',fur,3)+
        pair(p('M34 84L56 92 61 109Z',gold,1))+iris+
        (beak?p(k==='ibis'?'M66 84L80 74Q118 83 104 133L94 100Z':'M62 86L80 74 98 86Q87 92 83 114Z',k==='ibis'?ink:gold,2)+line('M68 86L80 83 88 88',light):
          reptile?e(80,98,29,18,fur,2)+pair(dot(71,94,3,ink)+p('M54 103L68 108 61 120Z',light,1))+line('M60 103Q80 114 100 103',ink):
          k==='elephant'?pair(p('M53 93L58 123 72 94Z',light))+line('M80 89Q72 144 107 121',ink,21)+line('M80 88Q72 143 107 120',fur,16):
          k==='boar'?e(80,100,22,16,'#df9979',3)+pair(dot(72,100,4,ink)+p('M51 91L58 117 67 110Z',light)):
          k==='horse'||k==='set'?e(80,105,20,23,fur,2)+pair(dot(71,115,3,ink)):
          k==='frog'?line('M51 96Q80 117 109 96',ink,4):snout)+
        (page==='egypt'?p('M33 55Q80 22 127 55L123 64Q80 42 37 64Z',gold)+gem(80,49,9):gem(80,57))+
        (id==='ra'?dot(80,29,21,red,3,g):'');
    }
    function person(){
      const lady=['lady','queen','womanWarrior','lotus','moonLady'].includes(k);
      const bald=k==='monk',winged=['angel','herald','paladin','seraph','healer','lightbearer','scribe','darkAngel'].includes(k);
      const war=['womanWarrior','knight','paladin','watch','general'].includes(k),nile=page==='egypt';
      const east=/^(china|yang|yoshitsune)$/.test(page);
      const beard=['odin','sage','thor','giant','emperor','general','farmer','firelord'].includes(k)||(!lady&&!bald&&(k==='king'||war)&&random(3)===1);
      const tunic=any([a,b,fg]);
      const robe=p('M13 161Q17 118 69 111L90 111Q143 118 147 161Z',tunic,3)+
        pair(p('M51 116L80 138 77 157 26 124Z',gold,2)+line('M37 128L58 148',jewel,4))+
        (east?line('M56 119L91 154M104 119L69 154',light,6):'')+orb(80,139,11);
      const lock=pair(p('M49 48Q25 54 29 97Q30 119 17 128Q54 129 56 101Z',hair));
      const head=pair(e(36,90,9,12,skin,2))+p('M37 72Q39 34 81 34Q123 34 123 76L120 96Q115 119 80 123Q45 119 40 96Z',face,2.8);
      const bang=any(['M32 87Q18 32 80 27Q134 18 128 86L109 73 103 57Q89 72 61 72L69 60Q55 62 32 87Z',
        'M31 87Q24 24 77 28Q132 20 128 93Q109 85 100 54Q68 77 48 69Z',
        'M30 92Q23 29 74 27Q136 20 127 89L108 62 88 72 91 59 76 72 56 60Z',
        'M33 88Q24 28 80 24Q132 24 128 82Q93 78 82 52Q70 71 33 88Z']);
      const fringe=bald?'':p(bang,hair,2)+line('M43 59Q55 35 76 36',h,4);
      const eyeY=83+random(6),eyeX=58+random(4);
      const eyes=pair(e(eyeX,eyeY,7.5,10.5,ink)+e(eyeX,eyeY+3,5.5,6,jewel)+dot(eyeX,eyeY,5,ink)+dot(eyeX-2,eyeY-4,3,'white')+
          line(war||beard?'M48 71L68 77':'M50 74Q60 68 67 73',ink,2.7)+
          (lady?line('M48 78L56 80',ink,3):'')+e(53,100,6,2.2,'#e08470'));
      const mouth=beard?p('M42 96Q54 111 68 103L80 101 92 103Q111 110 118 96L110 124 80 145 50 124Z',hair)+line('M74 111Q80 114 86 111',light,2):
        line(any(['M73 107Q80 114 87 107','M74 107Q80 111 86 107','M75 109Q80 106 85 109']),ink,2.3);
      let hat='',prop='';
      if(k==='nezha')hat=pair(dot(45,38,16,hair,2)+line('M29 44L55 51',red,6))+gem(80,66);
      else if(k==='farmer')hat=pair(p('M80 49Q47 48 40 16Q79 18 80 49Z','#56a964',2)+line('M50 25L80 49',gold,2));
      else if(k==='fiend'||k==='trickster')hat=horn+gem(80,63,12);
      else if(winged)hat=e(80,23,42,11,'none',4,g)+e(80,22,42,11,'none',1,light)+gem(80,53);
      else if(k==='odin')hat=p('M10 58L41 41 74 7 117 44 150 55Z',fg,3)+line('M35 55L109 95',ink,5)+dot(100,88,13,ink);
      else if(k==='archer')hat=p('M19 72L38 33 50 43Q75 2 124 48L139 68Q79 45 19 72Z','#276149')+tr(feather,'translate(82 6) scale(.44)')+gem(105,55);
      else if(k==='monk'||k==='buddha')hat=(bald?'':dot(80,29,15,hair,2)+rep(6,i=>dot(44+i*14,52-Math.sin(i*.63)*12,9,hair,1)))+dot(80,72,3,g);
      else if(nile)hat=p('M20 118L29 46 80 12 131 46 140 118 116 109 118 58 42 58 44 109Z',fg,3)+
         pair(rep(4,i=>line('M'+(30-i*2)+' '+(66+i*12)+'h12',gold,4)))+line('M31 54H129',gold,8)+gem(80,51,12);
      else if(/^(maya|aztec)$/.test(page))hat=plumes+p('M32 49Q80 28 128 49L125 65Q80 49 35 65Z',gold)+orb(80,48,12);
      else if(k==='shiva')hat=dot(80,25,21,hair,2)+e(87,26,10,8,gold)+e(84,22,10,8,h)+e(80,71,3,7,red);
      else if(/^(buddhism|india|panji|hangtuah)$/.test(page)||k==='lotus')hat=tr(lotus,'translate(39 -7) scale(.51)')+line('M39 54Q80 39 121 54',gold,6)+gem(80,52);
      else if(east)hat=dot(80,27,19,hair,2)+p('M56 29L80 9 104 29 98 40H62Z',gold)+line('M39 30H121',gold,4)+gem(80,28,10)+
        (k==='king'||k==='emperor'?p('M30 23H130L115 35H45Z',ink,2,g)+pair(rep(3,i=>line('M'+(37+i*7)+' 32v24',g,2))):'');
      else if(k==='king'||k==='queen'||k==='prince')hat=crown;
      else if(war||k==='thor')hat=p('M24 78Q24 21 80 17Q136 21 136 78L108 58Q80 48 52 58Z',fg,3)+line('M27 68Q80 29 133 68',gold,6)+gem(80,46,13);
      else if(k==='sage')hat=p('M17 64L50 29 97 7 121 41 145 61Q80 45 17 64Z',fg,2)+star(80,36,9);
      else hat=line('M39 52Q80 35 121 52',gold,6)+gem(80,45,10);
      if(war)prop=tr(blade,'translate(73 62) rotate(10 80 80) scale(.63)');
      if(k==='thor')prop=tr(glyphs.hammer,'translate(91 63) rotate(14 30 30) scale(.46)');
      if(k==='herald'||k==='watch')prop=tr(hornCall,'translate(56 73) scale(.66)');
      if(k==='scribe')prop=tr(openBook,'translate(45 91) scale(.45)');
      if(k==='healer')prop=tr(glyphs.staff,'translate(77 53) scale(.64)');
      if(k==='lightbearer'||k==='firelord')prop=tr(flame,'translate(77 61) scale(.58)');
      if(k==='moonLady')prop=tr(glyphs.moon,'translate(74 63) scale(.55)');
      if(k==='nezha')prop=tr(ring,'translate(81 64) scale(.54)');
      if(page==='china'&&id==='erlang')prop=e(80,67,5,10,gold,2)+e(80,67,2,5,ink);
      if(k==='darkAngel')prop=tr(star(80,80,22),'translate(48 96) scale(.44)');
      if(k==='seraph')return ray+wing+tr(wing,'rotate(180 80 80)')+tr(wing,'rotate(90 80 80)')+tr(eye,'translate(31 30) scale(.61)');
      return (winged||k==='fiend'?wing:page==='buddhism'?ray:'')+(bald?'':lock)+robe+head+
        (k==='cyclops'?tr(eye,'translate(42 49) scale(.48)'):eyes)+mouth+fringe+hat+
        (lady||nile||page==='india'?pair(gem(34,103,7)):'')+prop;
    }
    const creatures=['wolf','fox','set','cat','jackal','horse','croc','frog','snake','plume','dragon','falcon','ibis','bird','cosmic','bull','elephant','monkey','beast','fish','boar','turtle'];
    const subject=glyphs[k]?tr(glyphs[k],'rotate('+(random(11)-5)+' 80 80)'):creatures.includes(k)?animal():person();
    const art=bg+subject+star(20+random(15),24+random(20),7)+star(124+random(14),97+random(26),6);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 160 160" stroke-linejoin="round" stroke-linecap="round">${defs}<g clip-path="url(#rim)">${art}</g>${dot(80,80,76,'none',3,g)+dot(80,80,78,'none',1,ink)}</svg>`;
    return 'data:image/svg+xml,'+encodeURIComponent(svg);
  }
  return (page,def,appearance)=>{
    const key=page+':'+def[0];
    if(!cache.has(key)){
      if(cache.size>=384)cache.delete(cache.keys().next().value);
      cache.set(key,draw(page,def,appearance));
    }
    return cache.get(key);
  };
}
const mythIllustration=createMythIllustration();
