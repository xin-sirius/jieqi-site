/* ============================================================
   节气拾遗 · 公共脚本 script.js
   作者：李昕
   内容：① 二十四节气数据源 ② 首页（当前节气/倒计时/圆盘/四季）
        ③ 图鉴页（搜索、筛选、收藏、弹窗） ④ 文化长廊（诗词、农谚、七十二候表）
        ⑤ 民俗互动页（投票、留言本地保存） ⑥ 通用（导航高亮、返回顶部、滚动出现）
   ============================================================ */

/* ---------------------------------------------------------
   一、数据源：二十四节气（黄经 / 三候 / 习俗 / 食单 / 养生 / 农事 / 农谚 / 诗）
   --------------------------------------------------------- */
var JQ = [
{n:'立春',s:'spring',d:'2月3-5日',j:315,h:['东风解冻','蛰虫始振','鱼陟负冰'],c:'东风送暖，寒意未消。春天的第一声号角，从土里开始吹。',x:['咬春（吃春饼、春卷）','打春牛','贴宜春二字'],f:'春饼、春卷、萝卜、豆芽',y:'疏肝理气，早睡早起，忌恼怒',g:'备耕、整地、修农具',p:'一年之计在于春，一日之计在于晨。',po:{t:'《咏柳》',a:'唐 · 贺知章',l:'碧玉妆成一树高，万条垂下绿丝绦。<br>不知细叶谁裁出，二月春风似剪刀。'}},
{n:'雨水',s:'spring',d:'2月18-20日',j:330,h:['獭祭鱼','候雁北','草木萌动'],c:'冰雪消融，降水渐多。空气开始变得潮湿而软。',x:['回娘屋（川西）','拉保保','占稻色'],f:'罐罐肉、雨水茶、春笋',y:'健脾祛湿，少食生冷，注意春捂',g:'小麦返青，春灌保墒',p:'雨水落了雨，阴阴雨雨到清明。'},
{n:'惊蛰',s:'spring',d:'3月5-7日',j:345,h:['桃始华','仓庚鸣','鹰化为鸠'],c:'春雷初响，蛰伏的虫兽被惊醒。天地忽然有了声音。',x:['吃梨','蒙鼓皮','祭白虎'],f:'梨、炒豆、鸡蛋',y:'顺时养阳，防春困',g:'春耕大忙，防治虫害',p:'惊蛰不耕田，不过三五天。',po:{t:'《观田家》',a:'唐 · 韦应物',l:'微雨众卉新，一雷惊蛰始。<br>田家几日闲，耕种从此起。'}},
{n:'春分',s:'spring',d:'3月20-22日',j:0,h:['玄鸟至','雷乃发声','始电'],c:'昼夜等长，寒暑平分。一年中天地最公平的一天。',x:['竖蛋','吃春菜','送春牛图'],f:'春菜、春汤、太阳糕',y:'调畅情志，饮食寒热均衡',g:'春播关键期，水稻育秧',p:'春分麦起身，一刻值千金。',po:{t:'《春分日》',a:'唐 · 徐铉',l:'仲春初四日，春色正中分。<br>绿野徘徊月，晴天断续云。'}},
{n:'清明',s:'spring',d:'4月4-6日',j:15,h:['桐始华','田鼠化为鴽','虹始见'],c:'气清景明，万物皆显。既是节气，也是节日。',x:['扫墓祭祖','踏青','插柳、放风筝'],f:'青团、寒食、明前茶',y:'疏肝健脾，慎防过敏与湿气',g:'播种、栽树、采茶',p:'清明前后，种瓜点豆。',po:{t:'《清明》',a:'唐 · 杜牧',l:'清明时节雨纷纷，路上行人欲断魂。<br>借问酒家何处有，牧童遥指杏花村。'}},
{n:'谷雨',s:'spring',d:'4月19-21日',j:30,h:['萍始生','鸣鸠拂其羽','戴胜降于桑'],c:'雨生百谷。春天的最后一个节气，雨水最丰。',x:['走谷雨','赏牡丹','祭仓颉'],f:'谷雨茶、香椿、牡丹饼',y:'健脾祛湿，护肝养胃',g:'播种移苗，水稻插秧',p:'谷雨前后，种瓜种豆。',po:{t:'《晚春田园杂兴》',a:'宋 · 范成大',l:'谷雨如丝复似尘，煮瓶浮蜡正尝新。<br>牡丹破萼樱桃熟，未许飞花减却春。'}},
{n:'立夏',s:'summer',d:'5月5-7日',j:45,h:['蝼蝈鸣','蚯蚓出','王瓜生'],c:'夏季开始，日照渐长。万物由生转入长。',x:['斗蛋','称人','尝新'],f:'立夏蛋、蚕豆、苋菜',y:'养心为先，午间小憩，忌贪凉',g:'夏收准备，中耕除草',p:'立夏不下雨，犁耙高挂起。',po:{t:'《立夏》',a:'宋 · 赵友直',l:'四时天气促相催，一夜薰风带暑来。<br>陇亩日长蒸翠麦，园林雨过熟黄梅。'}},
{n:'小满',s:'summer',d:'5月20-22日',j:60,h:['苦菜秀','靡草死','麦秋至'],c:'麦粒渐满而未熟。中国人偏爱这个将满未满的状态。',x:['祭车神','蚕神诞','抢水'],f:'苦菜、新麦、樱桃',y:'清利湿热，防皮肤病',g:'麦收准备，稻田管理',p:'小满不满，芒种不管。'},
{n:'芒种',s:'summer',d:'6月5-7日',j:75,h:['螳螂生','鵙始鸣','反舌无声'],c:'有芒的麦子快收，有芒的稻子该种。一年最忙的时节。',x:['送花神','安苗','煮梅'],f:'青梅、煮梅酒、新麦饭',y:'清热解暑，防暑湿伤脾',g:'抢收抢种，双抢大忙',p:'芒种不种，再种无用。'},
{n:'夏至',s:'summer',d:'6月21-22日',j:90,h:['鹿角解','蜩始鸣','半夏生'],c:'白昼最长，阳气至极。过了今天，日影就开始变长了。',x:['吃夏至面','祭地','消夏避伏'],f:'过水面、凉面、夏至饼',y:'养心安神，晚睡早起，适度午休',g:'夏管关键期，防洪防涝',p:'夏至东风摇，麦子水里捞。',po:{t:'《夏至避暑北池》',a:'唐 · 韦应物',l:'昼晷已云极，宵漏自此长。<br>未及施政教，所忧变炎凉。'}},
{n:'小暑',s:'summer',d:'7月6-8日',j:105,h:['温风至','蟋蟀居壁','鹰始挚'],c:'天气渐热，但还不是最热。风里开始带着热气。',x:['食新','晒书画、晒衣','封斋'],f:'新米、藕、绿豆汤',y:'清心除烦，少动多静',g:'早稻收割，晚稻插秧',p:'小暑一声雷，倒转做黄梅。'},
{n:'大暑',s:'summer',d:'7月22-24日',j:120,h:['腐草为萤','土润溽暑','大雨行时'],c:'一年最热，雷雨频繁。热到极致，也正是秋的伏笔。',x:['饮伏茶','烧伏香','送大暑船'],f:'伏茶、仙草、冬瓜汤',y:'防暑降温，护心养胃，忌暴晒',g:'抗旱防涝，秋作物管理',p:'大暑热不透，大热在秋后。'},
{n:'立秋',s:'autumn',d:'8月7-9日',j:135,h:['凉风至','白露降','寒蝉鸣'],c:'名义上入秋，暑气未尽。秋老虎仍在，但风已经转向。',x:['贴秋膘','啃秋','晒秋'],f:'炖肉、西瓜、茄子',y:'润肺防燥，收敛阳气',g:'秋收准备，夏粮入库',p:'立秋十天遍地黄。',po:{t:'《立秋》',a:'宋 · 刘翰',l:'乳鸦啼散玉屏空，一枕新凉一扇风。<br>睡起秋声无觅处，满阶梧叶月明中。'}},
{n:'处暑',s:'autumn',d:'8月22-24日',j:150,h:['鹰乃祭鸟','天地始肃','禾乃登'],c:'暑气至此而止。天地开始收敛，空气里有了一丝清肃。',x:['出游迎秋','放河灯','开渔节'],f:'鸭子、莲藕、百合',y:'润燥养肺，早卧早起',g:'作物成熟，收割晾晒',p:'处暑不出头，割谷喂老牛。'},
{n:'白露',s:'autumn',d:'9月7-9日',j:165,h:['鸿雁来','玄鸟归','群鸟养羞'],c:'昼夜温差变大，清晨草叶上凝出白色的露。',x:['收清露','饮白露茶','吃龙眼'],f:'白露茶、米酒、龙眼',y:'养肺润燥，注意保暖勿露身',g:'秋收秋种，棉花采摘',p:'白露白迷迷，秋分稻秀齐。',po:{t:'《诗经 · 蒹葭》',a:'先秦',l:'蒹葭苍苍，白露为霜。<br>所谓伊人，在水一方。'}},
{n:'秋分',s:'autumn',d:'9月22-24日',j:180,h:['雷始收声','蛰虫坯户','水始涸'],c:'昼夜再次等长。此后昼短夜长，秋意开始变重。',x:['祭月','吃秋菜','竖蛋'],f:'秋菜、月饼、桂花酒',y:'阴阳平衡，饮食宜平补',g:'秋收秋种，冬麦播种',p:'白露早，寒露迟，秋分种麦正当时。'},
{n:'寒露',s:'autumn',d:'10月8-9日',j:195,h:['鸿雁来宾','雀入大水为蛤','菊有黄华'],c:'露水已凉，将要凝结。菊花开了，秋天最美的段落。',x:['赏菊','登高','饮菊花酒'],f:'菊花茶、柿子、芝麻',y:'养阴防燥，注意足部保暖',g:'晚稻收割，油菜播种',p:'寒露不摘棉，霜打莫怨天。'},
{n:'霜降',s:'autumn',d:'10月23-24日',j:210,h:['豺乃祭兽','草木黄落','蛰虫咸俯'],c:'天气渐冷，开始降霜。秋天的最后一个节气。',x:['吃柿子','赏红叶','扫墓祭祖'],f:'柿子、栗子、萝卜、鸭肉',y:'平补脾胃，防寒保暖',g:'秋收扫尾，冬小麦管理',p:'霜降不冷，冬天不宁。'},
{n:'立冬',s:'winter',d:'11月7-8日',j:225,h:['水始冰','地始冻','雉入大水为蜃'],c:'冬季开始，万物收藏。天地进入一种安静的状态。',x:['吃饺子','贺冬','补冬'],f:'饺子、羊肉汤、姜母鸭',y:'早卧晚起，藏精养肾',g:'冬耕、积肥、兴修水利',p:'立冬晴，一冬凌；立冬阴，一冬温。',po:{t:'《立冬》',a:'唐 · 李白',l:'冻笔新诗懒写，寒炉美酒时温。<br>醉看墨花月白，恍疑雪满前村。'}},
{n:'小雪',s:'winter',d:'11月22-23日',j:240,h:['虹藏不见','天气上升地气下降','闭塞而成冬'],c:'气温降到零度上下，开始飘雪，但雪量还小。',x:['腌腊肉','吃糍粑','晒鱼干'],f:'腊肉、糍粑、刨汤',y:'温补养阳，早睡晚起',g:'农闲整修，储藏越冬',p:'小雪雪满天，来年必丰年。'},
{n:'大雪',s:'winter',d:'12月6-8日',j:255,h:['鹖鴠不鸣','虎始交','荔挺出'],c:'降雪增多，地面积雪。天地被一层白覆盖，声音也变轻了。',x:['观赏封河','腌肉','进补'],f:'羊肉、红薯、腊味',y:'温阳补肾，防寒护头颈',g:'积肥造肥，牲畜保暖',p:'大雪兆丰年，无雪要遭殃。'},
{n:'冬至',s:'winter',d:'12月21-23日',j:270,h:['蚯蚓结','麋角解','水泉动'],c:'白昼最短，数九寒天开始。阴极之至，阳气始生。',x:['吃饺子（北）','吃汤圆（南）','祭祖、数九'],f:'饺子、汤圆、羊肉汤',y:'护阳藏精，早睡晚起，忌大汗',g:'农事暂歇，修整备耕',p:'冬至晴，年必雨；冬至雨，年必晴。',po:{t:'《邯郸冬至夜思家》',a:'唐 · 白居易',l:'邯郸驿里逢冬至，抱膝灯前影伴身。<br>想得家中夜深坐，还应说着远行人。'}},
{n:'小寒',s:'winter',d:'1月5-7日',j:285,h:['雁北乡','鹊始巢','雉始雊'],c:'天气寒冷，尚未到极点。三九就在这个节气里。',x:['吃腊八粥','探梅','腌腊味'],f:'腊八粥、腊味、菜饭',y:'温补防寒，护腰膝',g:'防冻保苗，果树修剪',p:'小寒大寒，冷成冰团。'},
{n:'大寒',s:'winter',d:'1月20-21日',j:300,h:['鸡始乳','征鸟厉疾','水泽腹坚'],c:'一年最冷的时候，也是二十四节气的终点。冷到尽头，就是春。',x:['除尘','备年货','尾牙祭'],f:'八宝饭、年糕、炖菜',y:'防风御寒，养精蓄锐',g:'农事收尾，准备春耕',p:'大寒到顶点，日后天渐暖。'}
];

/* 四季说明文字 */
var SEASON_META = {
  spring:{cn:'春',word:'生',desc:'立春、雨水、惊蛰、春分、清明、谷雨。万物复苏，草长莺飞，风里有土的味道。',note:'春季六气，主“生”。天地由藏转发，人也该舒展筋骨、疏泄肝气。',img:'images/spring.jpg'},
  summer:{cn:'夏',word:'长',desc:'立夏、小满、芒种、夏至、小暑、大暑。骄阳似火，万物繁茂，雷雨来得急去得也快。',note:'夏季六气，主“长”。阳气最盛，宜养心、宜出汗，但忌贪凉伤脾。',img:'images/summer.jpg'},
  autumn:{cn:'秋',word:'收',desc:'立秋、处暑、白露、秋分、寒露、霜降。金风送爽，露凝为霜，天地开始收拢。',note:'秋季六气，主“收”。燥气当令，宜润肺、宜收敛，情绪也该跟着静下来。',img:'images/autumn.jpg'},
  winter:{cn:'冬',word:'藏',desc:'立冬、小雪、大雪、冬至、小寒、大寒。瑞雪封河，万物蛰伏，一年在此收束。',note:'冬季六气，主“藏”。宜早卧晚起，藏精蓄锐，把力气留给来年的春天。',img:'images/winter.jpg'}
};
var SEASON_CN = {spring:'春',summer:'夏',autumn:'秋',winter:'冬'};

/* 各年节气公历日期（用于定位当前节气与倒计时） */
var DATES = {
  2025:[['小寒','01-05'],['大寒','01-20'],['立春','02-03'],['雨水','02-18'],['惊蛰','03-05'],['春分','03-20'],['清明','04-04'],['谷雨','04-20'],['立夏','05-05'],['小满','05-21'],['芒种','06-05'],['夏至','06-21'],['小暑','07-07'],['大暑','07-22'],['立秋','08-07'],['处暑','08-23'],['白露','09-07'],['秋分','09-23'],['寒露','10-08'],['霜降','10-23'],['立冬','11-07'],['小雪','11-22'],['大雪','12-07'],['冬至','12-21']],
  2026:[['小寒','01-05'],['大寒','01-20'],['立春','02-04'],['雨水','02-18'],['惊蛰','03-05'],['春分','03-20'],['清明','04-05'],['谷雨','04-20'],['立夏','05-05'],['小满','05-21'],['芒种','06-05'],['夏至','06-21'],['小暑','07-07'],['大暑','07-23'],['立秋','08-07'],['处暑','08-23'],['白露','09-07'],['秋分','09-23'],['寒露','10-08'],['霜降','10-23'],['立冬','11-07'],['小雪','11-22'],['大雪','12-07'],['冬至','12-22']],
  2027:[['小寒','01-05'],['大寒','01-20'],['立春','02-04'],['雨水','02-19'],['惊蛰','03-06'],['春分','03-21'],['清明','04-05'],['谷雨','04-20'],['立夏','05-06'],['小满','05-21'],['芒种','06-06'],['夏至','06-21'],['小暑','07-07'],['大暑','07-23'],['立秋','08-08'],['处暑','08-23'],['白露','09-08'],['秋分','09-23'],['寒露','10-08'],['霜降','10-24'],['立冬','11-07'],['小雪','11-22'],['大雪','12-07'],['冬至','12-22']]
};

/* ---------------------------------------------------------
   二、工具函数
   --------------------------------------------------------- */
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function idxOf(name){ for(var i=0;i<JQ.length;i++){ if(JQ[i].n===name) return i; } return -1; }
var store = {
  get:function(k,def){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):def; }catch(e){ return def; } },
  set:function(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
function pad(n){ return n<10?'0'+n:''+n; }

/* 生成某年的节气日期表 */
function dateTable(year){
  var t = DATES[year] || DATES[2026];
  return t.map(function(o){
    var md = o[1].split('-');
    return { name:o[0], date:new Date(year, parseInt(md[0],10)-1, parseInt(md[1],10)) };
  });
}

/* 计算当前所处节气与下一个节气 */
function locate(now){
  var year = now.getFullYear();
  var all = dateTable(year).concat(dateTable(year+1).map(function(o){
    return { name:o.name, date:new Date(year+1, o.date.getMonth(), o.date.getDate()) };
  }));
  var current = all[0], next = null;
  for(var i=0;i<all.length;i++){
    if(all[i].date <= now){ current = all[i]; } else { next = all[i]; break; }
  }
  var days = next ? Math.ceil((next.date - now)/86400000) : 0;
  return { current:current, next:next, days:days };
}

/* 当前节气所属季节 */
function currentSeason(){
  var name = locate(new Date()).current.name;
  var o = JQ[idxOf(name)];
  return o ? o.s : 'winter';
}

/* 全局状态 */
var state = {
  season:'spring',
  filter:'all',
  query:'',
  fav: store.get('jq_fav',[]),
  hyFilter:'all',
  hyQuery:'',
  houFilter:'all',
  messages: store.get('jq_messages',[]),
  nowIndex: 0
};
var ringNodes = [];

/* ---------------------------------------------------------
   二·五、养生数据：二十四节气起居 / 饮食 / 运动 / 情志
   --------------------------------------------------------- */
var HY = [
['立春','夜卧早起，春捂勿骤减衣，重点护颈背','辛甘发散：春饼、韭菜、豆芽、萝卜，少酸多甘','缓步、八段锦「两手托天理三焦」，微汗即止','忌恼怒，多舒展；听角调木音，去户外看新绿'],
['雨水','防倒春寒，室内除湿，睡足七小时','健脾祛湿：山药、薏米、茯苓粥，少生冷','快走、太极推手；雨雾天改室内拉伸','湿冷易郁闷，多晒太阳，多与人说话'],
['惊蛰','早睡早起防春困，晨起开窗换气','梨、百合、菠菜，清肝润燥，忌辛辣燥热','慢跑、放风筝，活动关节；先热身再发力','肝气升发，戒急躁，可练「嘘」字诀'],
['春分','昼夜均，作息也宜均，尽量 23 点前入睡','寒热均衡：香椿、荠菜、春笋，少大寒大热','踏青、拉伸，注意防风；不宜一次走太远','保持平和，春分宜静心，少做重大决定'],
['清明','早睡早起，外出戴口罩防花粉','青团适量（糯米难消化），多食绿叶菜、荠菜','踏青、登高、放风筝，量力而行','追思有度，不过度悲伤，多与家人说话'],
['谷雨','湿度大，被褥常晒，防湿邪困脾','薏米、赤小豆、香椿、谷雨茶，少油腻','出汗排湿：快走、羽毛球，练完及时擦干','春末易倦，保持规律作息，别熬夜补觉'],
['立夏','晚睡早起，午间小憩 20 分钟以护心','苦味入心：苦瓜、莲子心少许，蚕豆、苋菜','清晨或傍晚运动，避免大汗淋漓','心静自然凉，忌大喜大怒，午后少争论'],
['小满','勤换衣防湿热皮肤病，居室常通风','清热利湿：冬瓜、丝瓜、绿豆、苦菜','适度出汗，游泳、慢跑；汗后勿立刻冲凉','防情绪中暑，午后别做重大决定'],
['芒种','晚睡早起，午休补觉，勤洗澡换衣','清补：青梅、绿豆汤、薏米水，少吃冰','避开正午，清晨或傍晚散步、慢骑','忙而不乱，把活分段做，一次只做一件'],
['夏至','晚睡早起，午睡半小时，忌空调直吹','面食为主，苦瓜、绿豆、冬瓜，饮食温热','清晨太极、傍晚散步，不追求大汗','静养，听羽调水音，睡前不看激烈内容'],
['小暑','防暑降温，室内外温差不超过 7℃','绿豆汤、莲子、藕、鸭肉，少辛辣','清晨以静制动：八段锦、站桩','心火易旺，饮茶、写字，给自己留白'],
['大暑','避开 11—15 点户外，及时补水与电解质','冬瓜汤、仙草、酸梅汤，少量多餐','室内为宜，游泳最宜；避开闷热时段','防暴怒，午后静坐十分钟再做事'],
['立秋','早卧早起，空调渐减，注意肩颈受凉','润燥：银耳、百合、梨、蜂蜜；贴秋膘要适度','慢跑、登山，循序渐进；先走再跑','秋气易悲，多晒太阳、多和朋友见面'],
['处暑','早睡早起，夜里关窗防凉，护好肚子','润肺：鸭子、莲藕、百合、梨','晨练为主，避开「秋老虎」高温时段','收敛心神，减少熬夜与连轴转'],
['白露','早晚添衣，「白露不露身」，护腹与足','山药、龙眼、白露茶；米酒浅尝即止','慢跑、太极，微汗即可，汗后加衣','秋燥易烦，多喝温水，做几次深呼吸'],
['秋分','作息与昼夜同步，早卧早起','平补：芝麻、核桃、糯米、秋菜','登高、骑行，注意保护膝关节','阴阳平衡，情绪也宜平稳，不偏激'],
['寒露','足部保暖，睡前泡脚 15 分钟','芝麻、核桃、蜂蜜、菊花茶，少辛辣','快走、八段锦，避开晨雾时段','秋深易低落，多与人交流，去看菊花'],
['霜降','保暖关节，防「老寒腿」，早睡不熬夜','平补脾胃：山药、栗子、萝卜、鸭肉','登高赏红叶，量力而行，别硬撑','秋末收敛，把节奏慢下来，少熬夜赶工'],
['立冬','早卧晚起，必待日光，护头颈与腰','温补：羊肉、饺子、姜母鸭，适量不贪多','日照后进行，避免大汗；汗出当风最伤','藏神，少思少虑，把手机放远一点'],
['小雪','早睡晚起，室温 18—22℃，适当加湿','腊味、糍粑适量，配萝卜消滞','室内伸展、散步，雪天注意防滑','天短易抑郁，白天尽量多见自然光'],
['大雪','早卧晚起必待日光，护头、颈、足三处','羊肉、红薯、黑豆、核桃，温阳不燥','午后阳光好时散步 30 分钟','静养，读书、听琴，早一点放下工作'],
['冬至','早睡晚起，避寒就温，睡前泡脚','饺子或汤圆；羊肉汤、当归生姜羊肉汤适量','室内舒缓活动，忌大汗伤阳','数九静心，蓄养精神，为一春做准备'],
['小寒','三九最冷，护腰膝，室温不宜过高','腊八粥、羊肉、桂圆、红枣','室内为主，出门前充分热身','防冬季抑郁，多晒太阳，多照见人'],
['大寒','早睡晚起，防寒防风，围巾护住后颈','八宝饭、年糕、炖菜，温补而不过腻','室内活动为主，天好就出去晒背','年关易焦虑，理清顺序，静待春来']
];

/* 四季养生总纲 */
var SEASON_HEALTH = {
  spring:{organ:'肝',img:'images/health-spring.jpg',title:'春 · 养肝',sub:'夜卧早起，被发缓形',
    quote:'春三月，此谓发陈。夜卧早起，广步于庭，被发缓形，以使志生。',src:'《素问 · 四气调神大论》',
    eat:'荠菜、香椿、韭菜、豆芽、春笋、山药',avoid:'过酸、过腻、生冷，久坐不动',
    act:'晨起散步，拉伸两胁；八段锦「两手托天理三焦」'},
  summer:{organ:'心',img:'images/health-summer.jpg',title:'夏 · 养心',sub:'夜卧早起，无厌于日',
    quote:'夏三月，此谓蕃秀。夜卧早起，无厌于日，使志无怒，使华英成秀。',src:'《素问 · 四气调神大论》',
    eat:'绿豆、苦瓜、莲子、冬瓜、鸭肉、绿豆汤',avoid:'冰饮、暴晒、大汗后立刻冲凉',
    act:'清晨或傍晚运动；正午小憩二十分钟养心'},
  autumn:{organ:'肺',img:'images/health-autumn.jpg',title:'秋 · 养肺',sub:'早卧早起，与鸡俱兴',
    quote:'秋三月，此谓容平。早卧早起，与鸡俱兴，使志安宁，以缓秋刑。',src:'《素问 · 四气调神大论》',
    eat:'银耳、百合、梨、蜂蜜、芝麻、核桃',avoid:'辛辣烧烤、熬夜、悲忧过度',
    act:'登高、慢跑、深呼吸；晨起叩齿咽津'},
  winter:{organ:'肾',img:'images/health-winter.jpg',title:'冬 · 养肾',sub:'早卧晚起，必待日光',
    quote:'冬三月，此谓闭藏。早卧晚起，必待日光，去寒就温，无泄皮肤。',src:'《素问 · 四气调神大论》',
    eat:'羊肉、黑豆、核桃、山药、桂圆、红枣',avoid:'大汗、熬夜、清晨空腹外出',
    act:'午后晒太阳散步；睡前泡脚，按揉涌泉'}
};

/* 十二时辰与脏腑当令 */
var SHICHEN = [
['子','23—1','胆','必须熟睡，胆汁更新在此时'],
['丑','1—3','肝','深睡养肝血，熬夜最伤这一段'],
['寅','3—5','肺','睡得最沉的时候，肺在排浊'],
['卯','5—7','大肠','起床、喝一杯温水、按时排便'],
['辰','7—9','胃','吃早饭，胃经当令，吃得暖一点'],
['巳','9—11','脾','头脑最清醒，做最难的活'],
['午','11—13','心','午饭七分饱，小憩二十分钟'],
['未','13—15','小肠','多喝水，让身体慢慢消化'],
['申','15—17','膀胱','补水、起身走动，别一直坐着'],
['酉','17—19','肾','晚餐宜少宜淡，别吃太晚'],
['戌','19—21','心包','散步、聊天，让情绪落地'],
['亥','21—23','三焦','泡脚、放下手机，准备入睡']
];

/* 体质与建议 */
var TIZHI = {
  pinghe:{n:'平和质',tip:'饮食有节、五谷为养，保持现在的节奏即可，不必刻意进补。'},
  qixu:{n:'气虚质',tip:'容易疲乏、说话没劲：黄芪、山药、小米粥；忌大汗淋漓，运动以微汗为度。'},
  yangxu:{n:'阳虚质',tip:'畏寒怕冷、手脚凉：生姜、羊肉、桂圆；忌生冷瓜果与冰饮，可艾灸关元。'},
  yinxu:{n:'阴虚质',tip:'口干、手足心热：银耳、百合、梨、麦冬；忌辛辣与熬夜，睡够比补品管用。'},
  tanshi:{n:'痰湿质',tip:'身重、舌苔厚：薏米、赤小豆、冬瓜；少甜少油，每天多走两千步。'},
  shire:{n:'湿热质',tip:'易长痘、口苦：绿豆、苦瓜、冬瓜；忌烧烤与酒，早睡是第一味药。'},
  xueyu:{n:'血瘀质',tip:'面色暗、易瘀青：山楂、玫瑰花茶；忌久坐，每小时起身活动三分钟。'},
  qiyu:{n:'气郁质',tip:'情绪闷、爱叹气：陈皮、佛手、玫瑰花；多做扩胸与户外快走。'}
};
var ZUOXI = {
  zao:{n:'早睡早起',tip:'这个作息在节气里最省力——顺着天光走，阳气不用额外消耗。'},
  wan:{n:'晚睡晚起',tip:'先固定起床时间，再往前挪入睡；睡前一小时把屏幕关掉，比任何补品都有效。'},
  luan:{n:'作息不规律',tip:'先把三餐与起床时间固定下来，生物钟稳了，节气的建议才落得下去。'}
};
var CHANGJING = {
  jiu:{n:'久坐办公',tip:'每小时起身一次，做「双手托天」与转颈；久坐伤脾，下午那杯甜饮可以换成一盏温水。'},
  hu:{n:'经常户外',tip:'户外多的人重点在防风与补水：出汗后及时擦干加衣，别让风直接吹到后颈。'},
  ye:{n:'常熬夜赶工',tip:'熬夜最伤肝血。若不得不熬，第二天中午务必补觉二十分钟，晚餐清淡、少油少辣。'}
};

/* ---------------------------------------------------------
   三、通用：导航高亮 / 滚动进度 / 返回顶部 / 滚动出现
   --------------------------------------------------------- */
/* ---------------------------------------------------------
   全站背景乐：切页续播（记录播放位置与开关状态）
   --------------------------------------------------------- */
var BGM = { el:null, want:false, closed:false, seekTo:0, timer:null };

function bgmSaved(){
  return {
    pos: parseFloat(store.get('jq_bgm_pos', 0)) || 0,
    on: store.get('jq_bgm_on', 0) === 1,
    closed: store.get('jq_bgm_closed', 0) === 1
  };
}

function initBgm(){
  var st = bgmSaved();
  BGM.closed = st.closed;

  // 首页本身有一个可见的 <audio id="bgmNative">，直接用它；其它页面新建隐藏的加悬浮播放器
  BGM.want = st.on;
  var native = document.getElementById('bgmNative');
  var a = native;
  if(!a && !BGM.closed && BGM.want){
    a = document.createElement('audio');
    a.id = 'bgmAudio';
    a.src = 'audio/bgm.mp3';
    a.loop = true;
    a.preload = 'auto';
    a.volume = 0.5;
    a.style.display = 'none';
    document.body.appendChild(a);
  }
  if(!a) return;

  BGM.el = a;
  BGM.native = !!native;
  BGM.want = st.on;
  if(native){ a.loop = true; a.volume = 0.5; }

  a.addEventListener('loadedmetadata', function(){
    if(BGM.seekTo > 0 && BGM.seekTo < (a.duration || 48) - 1.2){
      try{ a.currentTime = BGM.seekTo; }catch(e){}
    }
    paintBgm();
  });
  var lastSave = 0;
  a.addEventListener('timeupdate', function(){
    paintBgm();
    var now = Date.now();
    if(!a.paused && now - lastSave > 300){ lastSave = now; save(); }
  });
  a.addEventListener('play', function(){
    if(BGM.closed){ BGM.closed = false; store.set('jq_bgm_closed', 0); }
    var b = document.getElementById('bgmBar'); if(b) b.classList.add('on');
    paintBgm();
  });
  a.addEventListener('pause', function(){
    var b = document.getElementById('bgmBar'); if(b) b.classList.remove('on');
    paintBgm();
  });

  // 记住位置：离开页面 / 切到后台时写一次
  function save(){
    if(!BGM.el) return;
    store.set('jq_bgm_pos', Math.round(BGM.el.currentTime * 10) / 10);
    store.set('jq_bgm_on', BGM.el.paused ? 0 : 1);
  }
  window.addEventListener('pagehide', save);
  window.addEventListener('beforeunload', save);
  document.addEventListener('visibilitychange', function(){ if(document.hidden) save(); });
  BGM.timer = setInterval(function(){ if(BGM.el && !BGM.el.paused) save(); }, 1000);

  // 页面里任何视频播放时，先暂停背景乐，避免两条声音打架
  document.addEventListener('play', function(e){
    if(e.target && e.target.tagName === 'VIDEO' && BGM.el && !BGM.el.paused) bgmPause();
  }, true);

  if(BGM.closed){ paintBgm(); return; }

  if(!native && BGM.want){
    var bar = document.createElement('div');
    bar.className = 'bgm-bar';
    bar.id = 'bgmBar';
    bar.innerHTML =
        '<button class="bgm-btn" type="button" id="bgmBtn" title="播放 / 暂停背景乐" aria-label="播放背景乐"><span>♪</span></button>'
      + '<div class="bgm-info"><b>背景乐</b><span id="bgmTime">0:00 / 0:48</span>'
      +   '<i class="bgm-prog"><em id="bgmProg"></em></i></div>'
      + '<button class="bgm-x" type="button" id="bgmX" title="关闭背景乐（会记住）" aria-label="关闭背景乐">×</button>';
    document.body.appendChild(bar);
    document.getElementById('bgmBtn').addEventListener('click', bgmToggle);
    document.getElementById('bgmX').addEventListener('click', bgmClose);
  }

  // 若上次是播放状态，尝试自动续播；被浏览器拦下就等第一次点击
  function applySeek(){
    if(!BGM.seekTo || BGM.seeked) return;
    if(a.readyState < 1) return;
    if(BGM.seekTo < (a.duration || 48) - 1.2){
      try{ a.currentTime = BGM.seekTo; }catch(e){ return; }
    }
    BGM.seeked = true;
  }
  if(BGM.want){
    BGM.seekTo = st.pos;
    setTimeout(function(){
      applySeek();
      var pr = a.play();
      if(pr && pr.catch) pr.catch(function(){ armGesture(); });
    }, 60);
  }
  paintBgm();
}

function armGesture(){/* 浏览器要求“用户先交互”时，等页面第一次点击/按键再接着放 */
  if(BGM.armed) return;
  BGM.armed = true;
  var bar = document.getElementById('bgmBar');
  if(bar){ bar.classList.add('pending'); var lab = bar.querySelector('.bgm-info b'); if(lab) lab.textContent = '点一下接着听'; }
  function go(){
    document.removeEventListener('pointerdown', go, true);
    document.removeEventListener('keydown', go, true);
    if(!BGM.el || !BGM.want) return;
    if(BGM.seekTo && !BGM.seeked && BGM.el.readyState >= 1 && BGM.el.currentTime < 0.5){
      try{ BGM.el.currentTime = BGM.seekTo; BGM.seeked = true; }catch(e){}
    }
    var p2 = BGM.el.play();
    if(p2 && p2.catch) p2.catch(function(){});
    if(bar){ bar.classList.remove('pending'); var lb = bar.querySelector('.bgm-info b'); if(lb) lb.textContent = '背景乐'; }
  }
  document.addEventListener('pointerdown', go, true);
  document.addEventListener('keydown', go, true);
}

function bgmToggle(){
  if(!BGM.el){ bgmOpen(true); return; }
  if(BGM.el.paused){
    BGM.want = true;
    var pr = BGM.el.play();
    if(pr && pr.catch) pr.catch(function(){});
    store.set('jq_bgm_on', 1);
  } else {
    bgmPause();
  }
}
function bgmPause(){
  if(!BGM.el) return;
  BGM.el.pause();
  BGM.want = false;
  store.set('jq_bgm_on', 0);
  store.set('jq_bgm_pos', Math.round(BGM.el.currentTime * 10) / 10);
}
function bgmClose(){
  if(BGM.el) BGM.el.pause();
  store.set('jq_bgm_closed', 1);
  store.set('jq_bgm_on', 0);
  var bar = document.getElementById('bgmBar');
  if(bar) bar.classList.add('off');
  setTimeout(function(){ if(bar) bar.remove(); }, 320);
  toast('背景乐已关闭，可在首页「听一段古风」重新开启');
}
function bgmOpen(autoplay){
  store.set('jq_bgm_closed', 0);
  BGM.closed = false;
  if(!BGM.el) initBgm();
  if(autoplay && BGM.el){ BGM.want = true; var pr = BGM.el.play(); if(pr && pr.catch) pr.catch(function(){}); store.set('jq_bgm_on',1); }
}

function fmtTime(t){
  t = Math.max(0, Math.floor(t || 0));
  return Math.floor(t/60) + ':' + pad(t%60);
}
function paintBgm(){
  var a = BGM.el, bar = document.getElementById('bgmBar');
  if(!a || !bar) return;
  var dur = a.duration && isFinite(a.duration) ? a.duration : 48;
  var tm = document.getElementById('bgmTime');
  if(tm) tm.textContent = fmtTime(a.currentTime) + ' / ' + fmtTime(dur);
  var pg = document.getElementById('bgmProg');
  if(pg) pg.style.width = Math.min(100, (a.currentTime / dur) * 100) + '%';
  var btn = document.getElementById('bgmBtn');
  if(btn) btn.querySelector('span').textContent = a.paused ? '♪' : '❚❚';
  bar.classList.toggle('on', !a.paused);
}

function initCommon(){
  // 页脚补一条「看演示」的入口（每页都有，方便第一次来的人）
  var ft = document.querySelector('footer');
  if(ft && !ft.querySelector('.f-demo')){
    var p = document.createElement('p');
    p.className = 'f-demo';
    p.innerHTML = '<a href="customs.html#video">▶ 3 分钟看懂这个站怎么用</a>';
    ft.appendChild(p);
  }

  // 导航高亮：按当前文件名判断
  var file = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(function(a){
    var href = a.getAttribute('href');
    if(href === file || (file === '' && href === 'index.html')) a.classList.add('active');
  });

  // 滚动进度条与返回顶部
  var bar = $('#progress'), top = $('#backTop');
  window.addEventListener('scroll', function(){
    var st = document.documentElement.scrollTop || document.body.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if(bar) bar.style.width = (h>0 ? (st/h*100) : 0) + '%';
    if(top) top.classList.toggle('on', st>420);
  });
  if(top) top.onclick = function(){ window.scrollTo({top:0,behavior:'smooth'}); };

  // 滚动出现动画
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12});
    $$('.reveal').forEach(function(el){ io.observe(el); });
  } else {
    $$('.reveal').forEach(function(el){ el.classList.add('in'); });
  }

  // 抽屉：ESC 关闭、左右方向键翻节气
  document.addEventListener('keydown', function(e){
    var dr = $('#jqDrawer');
    if(e.key === 'Escape'){ closeModal(); return; }
    if(dr && dr.classList.contains('on')){
      if(e.key === 'ArrowLeft')  stepModal(-1);
      if(e.key === 'ArrowRight') stepModal(1);
    }
  });

  // 顶部季节按钮：手动切换主题色
  var btn = $('#seasonBtn');
  if(btn){
    btn.onclick = function(){
      var order = ['spring','summer','autumn','winter'];
      var next = order[(order.indexOf(state.season)+1)%4];
      applySeason(next);
      if(location.pathname.indexOf('index')>-1){
        changeSeason(next, $$('.season-tabs button').filter(function(b){ return b.dataset.s===next; })[0]);
      }
    };
  }
}
function applySeason(s){
  state.season = s;
  document.documentElement.setAttribute('data-season', s);
  var btn = $('#seasonBtn');
  if(btn) btn.textContent = SEASON_META[s].cn + ' · ' + SEASON_META[s].word;
  if(typeof refreshMotif === 'function') refreshMotif();   // 飘落物候同步换季
  if(typeof paintHero === 'function' && $('#heroBg1')) paintHero(s);   // 首页整幅山水换季
}

/* ---------------------------------------------------------
   四季 Hero：点「春生 / 夏长 / 秋收 / 冬藏」切换整幅山水
   --------------------------------------------------------- */
var HERO_IMG = {
  spring:'images/hero-spring.jpg',
  summer:'images/hero-summer.jpg',
  autumn:'images/hero-autumn.jpg',
  winter:'images/hero-winter.jpg'
};
var HERO_LINE = {
  spring:'东风解冻，草木蔓发',
  summer:'草木繁茂，蝉鸣荷开',
  autumn:'金风送爽，禾黍登场',
  winter:'水泽腹坚，雪落无声'
};
var heroLayer = 0, heroCur = '';
function preloadHero(){
  Object.keys(HERO_IMG).forEach(function(k){
    var im = new Image(); im.src = HERO_IMG[k];
  });
}
function paintHero(s, instant){
  if(!$('#heroBg1')) return;
  if(heroCur === s && !instant) return;
  heroCur = s;
  var showEl = $('#heroBg' + (heroLayer+1));
  var hideEl = $('#heroBg' + ((heroLayer+1)%2 + 1));
  var img = HERO_IMG[s];
  if(hideEl.style.backgroundImage === 'url("' + img + '")' && !instant){
    // 已经在另一层上，只需切换
    hideEl.classList.add('show'); showEl.classList.remove('show');
  } else {
    if(instant){
      showEl.style.transition = 'none';
      showEl.style.backgroundImage = 'url("' + img + '")';
      showEl.classList.add('show');
      hideEl.classList.remove('show');
      void showEl.offsetWidth;
      showEl.style.transition = '';
    } else {
      hideEl.classList.remove('show');
      showEl.style.backgroundImage = 'url("' + img + '")';
      showEl.classList.add('show');
    }
  }
  heroLayer = (heroLayer + 1) % 2;
  var line = $('#heroLine');
  if(line){ line.textContent = HERO_LINE[s]; }
  $$('.hw').forEach(function(b){
    var on = b.dataset.season === s;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}
function initHero(){
  if(!$('#heroBg1')) return;
  preloadHero();
  paintHero(state.season, true);

  $$('.hw').forEach(function(b){
    b.addEventListener('click', function(){
      var s = b.dataset.season;
      applySeason(s);                 // 纸色 / 墨晕 / 飘落物候一起换
      paintHero(s);                   // 山水本身换季
      var card = $('#seasonCard');
      if(card){
        var tab = $$('.season-tabs button').filter(function(x){ return x.dataset.s === s; })[0];
        if(tab) changeSeason(s, tab);
      }
      var tap = $('.hero-tap');
      if(tap) tap.style.opacity = '0';
      toast(SEASON_META[s].cn + '季 · ' + SEASON_META[s].word + ' ｜ ' + HERO_LINE[s]);
    });
  });
}

/* ---------------------------------------------------------
   四、首页：当前节气 / 倒计时 / 圆盘 / 四季
   --------------------------------------------------------- */
function initHome(){
  if(!$('#nowName')) return;
  var now = new Date();
  var loc = locate(now);
  state.nowIndex = idxOf(loc.current.name);
  var o = JQ[state.nowIndex], meta = SEASON_META[o.s];

  $('#todayPill').innerHTML = '今天是 <b>' + now.getFullYear() + '年' + (now.getMonth()+1) + '月' + now.getDate() + '日</b> · 所在节气 <b>' + o.n + '</b>';
  $('#nextPill').innerHTML = loc.next ? ('下一个节气 <b>' + loc.next.name + '</b>') : '下一个节气 <b>—</b>';
  $('#solarPill').innerHTML = '太阳黄经 <b>' + o.j + '°</b>';

  $('#nowName').textContent = o.n;
  $('#nowSeason').textContent = meta.cn + ' · ' + meta.word;
  $('#nowDate').textContent = o.d + ' · 太阳黄经 ' + o.j + '°';
  $('#nowDesc').textContent = o.c + '　习俗：' + o.x.join('、') + '。';
  $('#nowHou').innerHTML = o.h.map(function(h,i){
    return '<div class="hou"><i>' + ['初候','二候','三候'][i] + '</i><span>' + h + '</span></div>';
  }).join('');
  $('#countdown-day').textContent = loc.days;
  $('#nextName').textContent = loc.next ? (loc.next.name + ' · ' + (loc.next.date.getMonth()+1) + '月' + loc.next.date.getDate() + '日') : '';

  applySeason(o.s);
  buildRing();
  $('#ringName').textContent = o.n;
  $('#ringSub').textContent = meta.cn + '季 · 黄经 ' + o.j + '°';
  renderRingSide(state.nowIndex);

  changeSeason(o.s, $$('.season-tabs button').filter(function(b){ return b.dataset.s===o.s; })[0]);

  // 圆盘点击：按坐标就近命中
  $('#ringSvg').addEventListener('click', function(e){
    var svg = e.currentTarget, rect = svg.getBoundingClientRect();
    var k = 440 / rect.width;
    var px = (e.clientX - rect.left) * k, py = (e.clientY - rect.top) * k;
    var best = null, bd = Infinity;
    ringNodes.forEach(function(n){
      var d = Math.min(Math.hypot(px-n.x, py-n.y), Math.hypot(px-n.tx, py-n.ty));
      if(d < bd){ bd = d; best = n.i; }
    });
    if(bd < 90) ringClick(best);
  });
}

/* 绘制二十四节气圆盘：四季弧环 + 24 刻度 + 切向节气名 */
function buildRing(){
  var svg = $('#ringSvg');
  if(!svg) return;
  var cx=230, cy=230;
  var rOut=216, rArc=152, rTickA=133, rTickB=146, rDot=140, rLab=186, rSeason=98;
  var SP = Math.PI/180;
  ringNodes = [];
  function pt(rad, a){ return [ (cx + Math.cos(a*SP)*rad), (cy + Math.sin(a*SP)*rad) ]; }
  function arc(rad, a1, a2){
    var p1 = pt(rad, a1), p2 = pt(rad, a2);
    var large = (a2 - a1) > 180 ? 1 : 0;
    return 'M' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1)
         + ' A' + rad + ',' + rad + ' 0 ' + large + ' 1 '
         + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
  }
  var COL = {spring:'#4f7a52', summer:'#a8342c', autumn:'#a8792b', winter:'#3c5a72'};
  var html = '';

  // ① 外圈细虚线圈 + 内圈
  html += '<circle cx="'+cx+'" cy="'+cy+'" r="'+rOut+'" fill="none" stroke="rgba(140,43,43,.13)" stroke-width="1" stroke-dasharray="1 8"/>';
  html += '<circle cx="'+cx+'" cy="'+cy+'" r="112" fill="none" stroke="rgba(140,43,43,.12)" stroke-width="1" stroke-dasharray="2 6"/>';

  // ② 四季弧环（每季 90°，留 4° 缝）
  ['spring','summer','autumn','winter'].forEach(function(k, si){
    var a1 = -90 + si*90 + 2.4, a2 = a1 + 85.2;
    html += '<path d="' + arc(rArc, a1, a2) + '" pointer-events="none" fill="none" stroke="' + COL[k]
         + '" stroke-opacity=".30" stroke-width="9" stroke-linecap="round"/>';
    var mid = -90 + si*90 + 45, m = pt(rSeason, mid);
    html += '<text class="season-word" x="'+m[0].toFixed(1)+'" y="'+(m[1]+10).toFixed(1)
         + '" text-anchor="middle" fill="' + COL[k] + '">' + SEASON_CN[k] + '</text>';
  });

  // ③ 指针（从中心指向所选节气）
  html += '<g id="ringPtr" transform="rotate(0 '+cx+' '+cy+')" pointer-events="none">'
       +   '<line x1="'+cx+'" y1="'+(cy-46)+'" x2="'+cx+'" y2="'+(cy-124)+'" stroke="rgba(140,43,43,.28)" stroke-width="1" stroke-dasharray="3 4"/>'
       +   '<circle cx="'+cx+'" cy="'+(cy-46)+'" r="2.6" fill="rgba(140,43,43,.4)"/>'
       + '</g>';

  // ④ 二十四刻度 + 节点 + 横向节气名
  JQ.forEach(function(o,i){
    var a = i*15 - 90, big = i % 3 === 0;
    var t1 = pt(rTickA, a), t2 = pt(rTickB, a);
    html += '<line x1="'+t1[0].toFixed(1)+'" y1="'+t1[1].toFixed(1)+'" x2="'+t2[0].toFixed(1)+'" y2="'+t2[1].toFixed(1)
         + '" pointer-events="none" stroke="' + (big ? 'rgba(140,43,43,.52)' : 'rgba(140,43,43,.20)')
         + '" stroke-width="' + (big ? 2 : 1) + '"/>';

    var nx = pt(rDot, a), lx = pt(rLab, a);
    var cos = Math.cos(a*SP);
    var anchor = cos > 0.24 ? 'start' : (cos < -0.24 ? 'end' : 'middle');
    var dx = cos > 0.24 ? 5 : (cos < -0.24 ? -5 : 0);
    html += '<g class="node" data-i="'+i+'" onclick="ringClick('+i+')">'
         +   '<circle class="halo" cx="'+nx[0].toFixed(1)+'" cy="'+nx[1].toFixed(1)+'" r="17" fill="transparent"/>'
         +   '<circle class="halo2" cx="'+nx[0].toFixed(1)+'" cy="'+nx[1].toFixed(1)+'" r="10.5" fill="none" stroke="transparent" stroke-width="1" stroke-dasharray="2 3"/>'
         +   '<circle class="dot" cx="'+nx[0].toFixed(1)+'" cy="'+nx[1].toFixed(1)+'" r="'+(big?4.4:3.2)+'" fill="'+COL[o.s]+'" opacity=".85"/>'
         +   '<text class="lb" x="'+(lx[0]+dx).toFixed(1)+'" y="'+(lx[1]+5).toFixed(1)
         +     '" text-anchor="'+anchor+'">'+o.n+'</text>'
         + '</g>';
    ringNodes.push({i:i, x:nx[0], y:nx[1], tx:lx[0], ty:lx[1]});
  });

  // ⑤ 今天所在节气的虚线圈
  var ta = state.nowIndex*15 - 90, tp = pt(rDot, ta);
  html += '<circle cx="'+tp[0].toFixed(1)+'" cy="'+tp[1].toFixed(1)+'" r="13" fill="none"'
       +  ' stroke="rgba(140,43,43,.42)" stroke-width="1" stroke-dasharray="2 3" pointer-events="none"/>';

  svg.innerHTML = html;
  var on = svg.querySelector('.node[data-i="'+state.nowIndex+'"]');
  if(on) on.classList.add('on');
  var ptr = $('#ringPtr');
  if(ptr) ptr.setAttribute('transform','rotate('+(state.nowIndex*15)+' '+cx+' '+cy+')');
}

function ringClick(i){
  $$('#ringSvg .node').forEach(function(g){ g.classList.remove('on'); });
  var g = $('#ringSvg .node[data-i="'+i+'"]');
  if(g) g.classList.add('on');
  $('#ringName').textContent = JQ[i].n;
  $('#ringSub').textContent = SEASON_CN[JQ[i].s] + '季 · 黄经 ' + JQ[i].j + '°';
  if($('#ringNo')) $('#ringNo').textContent = '第 ' + (i+1) + ' 个节气';
  var ptr = $('#ringPtr');
  if(ptr) ptr.setAttribute('transform','rotate(' + (i*15) + ' 230 230)');
  renderRingSide(i);
  setFocus(JQ[i].n);
}
function renderRingSide(i){
  var o = JQ[i], box = $('#ringSide');
  if(!box) return;
  box.innerHTML =
    '<div class="item"><b>候</b><div><h5>' + o.h[0] + ' · ' + o.h[1] + ' · ' + o.h[2] + '</h5><p>' + o.c + '</p></div></div>'
  + '<div class="item"><b>俗</b><div><h5>' + o.x.slice(0,2).join(' · ') + '</h5><p>食单：' + o.f + '</p></div></div>'
  + '<div class="item"><b>谚</b><div><h5>' + o.p + '</h5><p>太阳黄经 ' + o.j + '°，交节于' + o.d + '</p></div></div>'
  + '<div class="item"><b>开</b><div><h5><button type="button" class="ring-open" onclick="openModal(' + i + ')">展开完整卡片 →</button></h5>'
  +   '<p>三候、农谚、习俗、养生、诗词都在这一张卡里，五个标签页原地翻看。</p></div></div>';
}

/* 四季切换 */
function changeSeason(s, btn){
  if(!$('#seasonCard')) return;
  state.season = s;
  $$('.season-tabs button').forEach(function(b){ b.classList.remove('active'); });
  if(btn) btn.classList.add('active');
  var meta = SEASON_META[s];
  $('#sTitle').textContent = meta.cn;
  $('#sDesc').innerHTML = meta.desc + '<br><span style="font-size:13px;color:var(--accent)">' + meta.note + '</span>';
  $('#sImg').src = meta.img;
  $('#sImg').alt = meta.cn + '季 · ' + meta.word;
  $('#sWord').textContent = meta.cn + ' · ' + meta.word;
  $('#sGrid').innerHTML = JQ.filter(function(o){ return o.s===s; }).map(function(o){
    return '<div class="mini" onclick="openModal(' + idxOf(o.n) + ')"><b>' + o.n + '</b><span>' + o.d + '</span></div>';
  }).join('');
}

/* ---------------------------------------------------------
   五、图鉴页：渲染 / 筛选 / 搜索 / 收藏
   --------------------------------------------------------- */
function currentList(){
  var list = JQ;
  if(state.filter==='fav') list = JQ.filter(function(o){ return state.fav.indexOf(o.n)>-1; });
  else if(state.filter!=='all') list = JQ.filter(function(o){ return o.s===state.filter; });
  if(state.query.trim()){
    var q = state.query.trim();
    list = list.filter(function(o){
      return o.n.indexOf(q)>-1 || o.c.indexOf(q)>-1
        || o.h.some(function(h){ return h.indexOf(q)>-1; })
        || o.x.some(function(x){ return x.indexOf(q)>-1; });
    });
  }
  return list;
}
function renderGrid(){
  var grid = $('#grid');
  if(!grid) return;
  var list = currentList();
  $('#countHint').textContent = list.length ? ('共 ' + list.length + ' 个节气') : '';
  if(!list.length){ grid.innerHTML = '<div class="empty" style="grid-column:1/-1">没有匹配的节气，换个名字试试。</div>'; return; }
  grid.innerHTML = list.map(function(o){
    var i = idxOf(o.n);
    return '<article class="card s-'+o.s+'" onclick="openModal(' + i + ')">'
      + '<button class="fav ' + (state.fav.indexOf(o.n)>-1?'on':'') + '" onclick="toggleFav(event,\'' + o.n + '\')" title="收藏">★</button>'
      + '<div class="card-thumb" style="background-image:url(images/' + o.s + '.jpg)" aria-hidden="true"></div>'
      + '<div class="name">' + o.n + '</div>'
      + '<div class="d">' + SEASON_CN[o.s] + ' · ' + o.d + ' · 黄经 ' + o.j + '°</div>'
      + '<div class="desc">' + o.c + '</div>'
      + '<div class="hous">' + o.h.map(function(h){ return '<span>' + h + '</span>'; }).join('') + '</div>'
      + '</article>';
  }).join('');
}
function toggleFav(e,name){
  e.stopPropagation();
  var i = state.fav.indexOf(name);
  if(i>-1) state.fav.splice(i,1); else state.fav.push(name);
  store.set('jq_fav', state.fav);
  renderGrid();
}
function filterJQ(f, btn){
  state.filter = f;
  $$('.chip').forEach(function(b){ b.classList.remove('active'); });
  if(btn) btn.classList.add('active');
  renderGrid();
}
function onSearch(v){ state.query = v; renderGrid(); }

/* 表格：节气速览 */
function renderTable(){
  var tb = $('#tbody');
  if(!tb) return;
  tb.innerHTML = JQ.map(function(o){
    return '<tr><td>' + SEASON_CN[o.s] + '</td>'
      + '<td style="font-family:var(--brush);font-size:18px;color:var(--red)">' + o.n + '</td>'
      + '<td>' + o.d + '</td><td>' + o.j + '°</td>'
      + '<td style="font-size:12.5px">' + o.x.join('、') + '</td></tr>';
  }).join('');
}

/* ---------------------------------------------------------
   六、文化长廊：七十二候表 / 诗词 / 农谚
   --------------------------------------------------------- */
function renderHouTable(){
  var tb = $('#houBody');
  if(!tb) return;
  var f = state.houFilter || 'all';
  var rows = JQ.filter(function(o){ return f === 'all' || o.s === f; });
  tb.innerHTML = rows.map(function(o){
    return '<tr class="linkable" data-jq="' + o.n + '" data-s="' + o.s + '" onclick="openHou(' + idxOf(o.n) + ')" title="点开 ' + o.n + ' 的物候与习俗">'
      + '<td style="font-family:var(--brush);font-size:17px;color:var(--red);white-space:nowrap">' + o.n + '</td>'
      + '<td>' + o.h[0] + '</td><td>' + o.h[1] + '</td><td>' + o.h[2] + '</td>'
      + '<td style="font-size:12.5px;color:var(--ink-2);white-space:nowrap">' + o.d + '</td></tr>';
  }).join('');
  if($('#houCount')) $('#houCount').textContent = '当前显示 ' + rows.length + ' / 24 条';
}
function filterHou(f, btn){
  state.houFilter = f;
  $$('.toolbar .chip').forEach(function(b){ if(b.dataset.h) b.classList.remove('active'); });
  if(btn) btn.classList.add('active');
  renderHouTable();
}
function openHou(i){
  openModal(i);
  switchTab(0);
}
function renderPoems(){
  var box = $('#poemGrid');
  if(!box) return;
  box.innerHTML = JQ.filter(function(o){ return o.po; }).map(function(o){
    return '<div class="poem"><span class="tag">' + o.n + '</span>'
      + '<h4>' + o.po.t + '</h4><div class="author">' + o.po.a + '</div>'
      + '<div class="lines">' + o.po.l + '</div></div>';
  }).join('');
}
function renderProverbs(){
  var box = $('#provGrid');
  if(!box) return;
  box.innerHTML = JQ.map(function(o){
    return '<div class="proverb"><b>' + o.n + '</b>　' + o.p + '</div>';
  }).join('');
}

/* ---------------------------------------------------------
   七、民俗互动：习俗卡 / 投票 / 留言
   --------------------------------------------------------- */
var CUSTOMS = [
  {t:'立春咬春',jq:'立春',p:'一张薄饼卷起豆芽、韭黄与酱肉，咬下去是青草的味道。古人还会打春牛，用彩鞭抽打泥牛，把沉睡的春天叫醒。'},
  {t:'清明踏青',jq:'清明',p:'扫墓之后顺势走进田野。哀思与春游并不冲突——中国人向来懂得在告别之后继续好好生活。'},
  {t:'立夏称人',jq:'立夏',p:'在树下支一杆大秤，称一称这一夏会不会瘦。司秤人要说吉利话：秤花八十七，活到九十一。'},
  {t:'夏至吃面',jq:'夏至',p:'冬至饺子夏至面。新麦登场，一碗过水凉面，是北方人对夏天最基本的尊重。'},
  {t:'立秋贴秋膘',jq:'立秋',p:'苦夏掉了的分量，要在秋天补回来。一锅炖肉，是给自己的一场正当补偿。'},
  {t:'霜降吃柿',jq:'霜降',p:'霜降吃柿子，不会流鼻涕。红透的柿子挂在枝头，是秋天最后一点甜。'},
  {t:'冬至饺子',jq:'冬至',p:'冬至不端饺子碗，冻掉耳朵没人管。北方包饺子，南方搓汤圆，团圆的方式不同，念的都一样。'},
  {t:'大寒备年',jq:'大寒',p:'扫尘、写春联、腌腊味、蒸年糕。最冷的日子反而最热闹，因为年就在前面。'}
];
function renderCustoms(){
  var box = $('#customGrid');
  if(!box) return;
  box.innerHTML = CUSTOMS.map(function(c,i){
    return '<div class="custom linkable" data-jq="' + c.jq + '" onclick="openModal(' + idxOf(c.jq) + ')"'
      + ' title="点击在图鉴里查看 ' + c.jq + '"><span class="num">' + pad(i+1) + '</span>'
      + '<h4>' + c.t + '</h4><p>' + c.p + '</p>'
      + '<div class="hint" style="margin-top:10px;font-size:12px;color:var(--accent)">关联节气：' + c.jq + ' →</div></div>';
  }).join('');
}
function initVoteSelect(){
  var sel = $('#jieqiSelect');
  if(!sel) return;
  sel.innerHTML = JQ.map(function(o){
    return '<option value="' + o.n + '">' + o.n + '　' + o.d + '</option>';
  }).join('');
  var loc = locate(new Date());
  sel.value = loc.current.name;
}
function renderStats(){
  var box = $('#statBox');
  if(!box) return;
  var total = state.messages.length;
  if(!total){ box.innerHTML = '<div class="empty">还没有人投票，来做第一个。</div>'; return; }
  var map = {};
  state.messages.forEach(function(m){ map[m.jieqi] = (map[m.jieqi]||0)+1; });
  var keys = Object.keys(map).sort(function(a,b){ return map[b]-map[a]; });
  box.innerHTML = keys.map(function(k){
    var pct = Math.round(map[k]/total*100);
    return '<div class="stat"><div class="row"><span>' + k + '</span><b>' + map[k] + ' 票 · ' + pct + '%</b></div>'
      + '<div class="bar"><i style="width:' + pct + '%"></i></div></div>';
  }).join('') + '<div class="empty" style="padding:14px 0 0">共 ' + total + ' 人参与</div>';
}
function renderMessages(){
  var box = $('#msgBoard');
  if(!box) return;
  if(!state.messages.length){ box.innerHTML = '<div class="empty">留言墙还是空的，写一句吧。</div>'; return; }
  box.innerHTML = state.messages.map(function(m,i){
    var want = (m.wants && m.wants.length) ? ' ｜ 想看到：' + m.wants.map(escapeHtml).join('、') : '';
    return '<div class="msg"><div class="av">' + escapeHtml(m.name).slice(0,1) + '</div>'
      + '<div class="body"><strong>' + escapeHtml(m.name) + '</strong> 最喜爱的节气是 <span class="jx">' + escapeHtml(m.jieqi) + '</span>' + want
      + '<br><span style="font-size:12px;color:#9a8f80">' + (m.time||'') + '</span></div>'
      + '<button class="del" onclick="delMsg(' + i + ')" title="删除">×</button></div>';
  }).join('');
}
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function delMsg(i){
  state.messages.splice(i,1);
  store.set('jq_messages', state.messages);
  renderMessages(); renderStats();
}
function submitVote(){
  var input = $('#userName');
  if(!input) return;
  var name = input.value.trim();
  var jq = $('#jieqiSelect').value;
  if(!name){ toast('先给自己起个昵称吧'); input.focus(); return; }
  var wants = $$('input[name="want"]:checked').map(function(x){ return x.value; });
  var t = new Date();
  state.messages.unshift({ name:name, jieqi:jq, wants:wants, time:(t.getMonth()+1) + '月' + t.getDate() + '日 ' + pad(t.getHours()) + ':' + pad(t.getMinutes()) });
  store.set('jq_messages', state.messages);
  input.value = '';
  $$('input[name="want"]:checked').forEach(function(x){ x.checked = false; });
  renderMessages(); renderStats();
  toast('已记录：' + name + ' · ' + jq);
}
function toast(txt){
  var el = document.createElement('div');
  el.textContent = txt;
  el.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#221e1a;color:#f4ecdd;padding:10px 22px;border-radius:24px;font-size:14px;letter-spacing:1px;z-index:2000;box-shadow:0 10px 26px rgba(0,0,0,.3);opacity:0;transition:.3s';
  document.body.appendChild(el);
  requestAnimationFrame(function(){ el.style.opacity='1'; el.style.bottom='112px'; });
  setTimeout(function(){ el.style.opacity='0'; el.style.bottom='96px'; setTimeout(function(){ el.remove(); },320); }, 2000);
}

/* ---------------------------------------------------------
   八、节气抽屉：全站唯一的详情入口（二十四节气轮盘式导航）
   --------------------------------------------------------- */
var curModal = 0;

/* 生成右侧节气抽屉（每页由 JS 注入，保证六页一致） */
function buildLinkage(){
  if($('#jqDrawer')) return;

  // 右侧抽屉
  var mask = document.createElement('div');
  mask.className = 'drawer-mask';
  mask.id = 'drawerMask';
  document.body.appendChild(mask);
  mask.addEventListener('click', closeModal);

  var dr = document.createElement('aside');
  dr.className = 'drawer';
  dr.id = 'jqDrawer';
  dr.setAttribute('role','dialog');
  dr.setAttribute('aria-modal','true');
  dr.innerHTML =
      '<button class="dw-x" type="button" onclick="closeModal()" aria-label="关闭">×</button>'
    + '<div class="dw-head">'
    +   '<div class="dw-seal" id="dwSeal">大</div>'
    +   '<div class="dw-tt"><h2 id="dwName">大雪</h2><div class="dw-meta" id="dwMeta"></div></div>'
    + '</div>'
    + '<div class="dw-axis" id="dwAxis"></div>'
    + '<div class="dw-tabs" id="dwTabs">'
    +   ['物候','农谚','习俗','养生','诗词'].map(function(t,k){
          return '<button type="button" class="dw-tab'+(k===dwTab?' on':'')+'" data-k="'+k+'" onclick="switchTab('+k+')">'+t+'</button>';
        }).join('')
    + '</div>'
    + '<div class="dw-body" id="dwBody"></div>'
    + '<div class="dw-acts" id="dwActs"></div>'
    + '<div class="dw-nav">'
    +   '<button type="button" onclick="stepModal(-1)">‹ 上一节气</button>'
    +   '<span id="dwPos">1 / 24</span>'
    +   '<button type="button" onclick="stepModal(1)">下一节气 ›</button>'
    + '</div>';
  document.body.appendChild(dr);
  $('#dwAxis').innerHTML = JQ.map(function(o,i){
    return '<button type="button" class="' + (i===state.nowIndex?'cur':'') + '" data-i="'+i+'" title="'+o.n+'"></button>';
  }).join('');
  $('#dwAxis').addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('button') : null;
    if(b) openModal(+b.dataset.i);
  });

  markAxis(state.nowIndex);
}

/* 抽屉内小轴的高亮 */
function markAxis(i){
  $$('#dwAxis button').forEach(function(b){
    b.classList.toggle('on', +b.dataset.i === i);
  });
}

/* 抽屉内的标签页切换 */
var dwTab = 0;
function switchTab(k){
  dwTab = k;
  $$('#dwTabs .dw-tab').forEach(function(b){ b.classList.toggle('on', +b.dataset.k === k); });
  $$('#dwBody .dw-pane').forEach(function(b){ b.classList.toggle('on', +b.dataset.k === k); });
  var body = $('#dwBody'); if(body) body.scrollTop = 0;
}

function openModal(i){
  if(i<0 || !JQ[i]) return;
  curModal = i;
  var o = JQ[i], meta = SEASON_META[o.s], hy = HY[i];
  var isNow = (i === state.nowIndex);
  if(!$('#jqDrawer')) buildLinkage();

  $('#dwSeal').textContent = o.n.slice(0,1);
  $('#dwSeal').className = 'dw-seal s-' + o.s;
  $('#dwName').textContent = o.n;
  $('#dwMeta').innerHTML = meta.cn + '季 · 第 ' + (i+1) + ' 节 ｜ ' + o.d + ' ｜ 黄经 ' + o.j + '°'
    + (isNow ? ' <em class="now-tag">此刻</em>' : '');

  // 典籍里与本节气相关的一条
  var q = QUOTES.filter(function(x){ return x.jq === o.n; })[0];

  $('#dwBody').innerHTML =
    // ① 物候
      '<div class="dw-pane'+(dwTab===0?' on':'')+'" data-k="0">'
    +   '<div class="dw-block"><h6>三候 <small>每候五日</small></h6><div class="dw-hou">'
    +     o.h.map(function(h,k){ return '<i><em>'+['初','二','三'][k]+'</em>'+h+'</i>'; }).join('')
    +   '</div></div>'
    +   '<div class="dw-block"><h6>气候</h6><p>' + o.c + '</p></div>'
    +   '<div class="dw-block"><h6>交节</h6><p>' + o.d + '　｜　太阳黄经 ' + o.j + '°　｜　' + meta.cn + '季第 ' + ((i%6)+1) + ' 节</p></div>'
    +   '<div class="dw-block"><h6>怎么读三候</h6><p style="font-size:13.5px">一个节气十五天，五天为一候，三候合起来就是这一节的完整物候序列：先看什么、再看什么、最后看什么。</p></div>'
    +   '<div class="dw-hint">七十二候取自《月令七十二候集解》通行本，各地物候会差三五天。</div>'
    + '</div>'
    // ② 农谚
    + '<div class="dw-pane'+(dwTab===1?' on':'')+'" data-k="1">'
    +   '<div class="dw-block"><h6>农事</h6><p>' + o.g + '</p></div>'
    +   '<div class="dw-block"><h6>农谚</h6><p class="dw-proverb">' + o.p + '</p></div>'
    +   (q ? '<div class="dw-block"><h6>典籍</h6><p style="font-family:var(--serif);font-size:15.5px;letter-spacing:1px;color:#3d3730">' + q.text + '</p>'
        + '<p style="margin-top:6px;font-size:13px;color:var(--ink-2)">' + q.trans + '</p>'
        + '<p style="margin-top:6px;font-size:11.5px;color:var(--ink-2);letter-spacing:1px">—— ' + q.src + '</p></div>' : '')
    + '</div>'
    // ③ 习俗
    + '<div class="dw-pane'+(dwTab===2?' on':'')+'" data-k="2">'
    +   '<div class="dw-block"><h6>习俗</h6><div class="dw-chips">'
    +     o.x.map(function(x){ return '<i>'+x+'</i>'; }).join('')
    +   '</div></div>'
    +   '<div class="dw-block"><h6>食单 <small>不时不食</small></h6><div class="dw-chips food">'
    +     o.f.split(/[、，,]/).filter(function(x){return x;}).map(function(x){ return '<i>'+x+'</i>'; }).join('')
    +   '</div></div>'
    +   '<div class="dw-hint">这一节的吃食与讲究，在「民俗互动」里有完整卡片与投票，这里先看个大概。</div>'
    + '</div>'
    // ④ 养生
    + '<div class="dw-pane'+(dwTab===3?' on':'')+'" data-k="3">'
    +   '<div class="dw-block"><h6>顺时养生 <small>' + meta.cn + '季 · 养' + SEASON_HEALTH[o.s].organ + '</small></h6><dl class="dw-life">'
    +     '<div><dt>起居</dt><dd>' + hy[1] + '</dd></div>'
    +     '<div><dt>饮食</dt><dd>' + hy[2] + '</dd></div>'
    +     '<div><dt>运动</dt><dd>' + hy[3] + '</dd></div>'
    +     '<div><dt>情志</dt><dd>' + hy[4] + '</dd></div>'
    +   '</dl></div>'
    +   '<div class="dw-block"><h6>时令食材</h6><div class="dw-chips food">'
    +     o.f.split(/[、，,]/).filter(function(x){return x;}).map(function(x){ return '<i>'+x+'</i>'; }).join('')
    +   '</div></div>'
    +   '<div class="dw-poem" style="text-align:left"><div class="l">「' + SEASON_HEALTH[o.s].quote + '」</div>'
    +     '<div class="t" style="margin:6px 0 0;text-align:right">' + SEASON_HEALTH[o.s].src + '</div></div>'
    +   '<div class="dw-hint">养生页里还有今天这一节的清单、二十四节气速查与体质小测。</div>'
    + '</div>'
    // ⑤ 诗词
    + '<div class="dw-pane'+(dwTab===4?' on':'')+'" data-k="4">'
    +   (o.po
        ? '<div class="dw-poem"><div class="t">' + o.po.t + '</div><div class="l">' + o.po.l + '</div>'
          + '<div class="t" style="margin:8px 0 0;font-size:11.5px;opacity:.8">' + o.po.a + '</div></div>'
        : '<div class="dw-block"><p>这一节暂时没有收录诗作，翻到「文化长廊 · 诗里的节气」能看全年的选诗。</p></div>')
    +   '<div class="dw-hint">二十四节气入诗，最早成规模的是元稹《咏廿四气诗》，一节一首。</div>'
    + '</div>'
    + '<div class="dw-season"><h6>同季六节 <small>点名字原地换</small></h6><div class="dw-chips">'
    +   JQ.filter(function(x){ return x.s === o.s; }).map(function(x){
          return '<i class="jumpto'+(x.n===o.n?' cur':'')+'" onclick="openModal('+idxOf(x.n)+')">'+x.n+'</i>';
        }).join('')
    + '</div></div>';

  var isFav = state.fav.indexOf(o.n) > -1;
  $('#dwActs').innerHTML =
      '<button class="btn primary" type="button" onclick="toggleFavFromModal(\'' + o.n + '\')" id="favBtn">'
    +   (isFav ? '★ 已收藏这一节' : '☆ 收藏这一节') + '</button>';

  $('#dwPos').textContent = (i+1) + ' / 24';
  $$('#dwTabs .dw-tab').forEach(function(b){ b.classList.toggle('on', +b.dataset.k === dwTab); });
  markAxis(i);
  setFocus(o.n);
  $('#drawerMask').classList.add('on');
  $('#jqDrawer').classList.add('on');
  document.body.classList.add('drawer-open');
  var body = $('#dwBody'); if(body) body.scrollTop = 0;
}

function toggleFavFromModal(name){
  var i = state.fav.indexOf(name);
  if(i>-1) state.fav.splice(i,1); else state.fav.push(name);
  store.set('jq_fav', state.fav);
  var b = $('#favBtn');
  if(b) b.textContent = state.fav.indexOf(name) > -1 ? '★ 已收藏' : '☆ 收藏';
  renderGrid();
}
function stepModal(d){
  openModal((curModal + d + JQ.length) % JQ.length);
}
function closeModal(){
  var m = $('#jqDrawer'), mask = $('#drawerMask');
  if(m) m.classList.remove('on');
  if(mask) mask.classList.remove('on');
  document.body.classList.remove('drawer-open');
}

/* ---------------------------------------------------------
   八·四、典籍引证 / 今日一笺 / 跨页联动
   --------------------------------------------------------- */
var QUOTES = [
  {src:'《周礼 · 地官 · 大司徒》',
   text:'以土圭之法测土深，<em>正日景，以求地中</em>。',
   trans:'用土圭测量日影：日影最长的日子是冬至，最短的日子是夏至，正午影长一样的两天是春分与秋分。',
   note:'这是二十四节气最早的技术来源——先有两个极点，才有后来的二十四个刻度。',
   jq:'冬至'},
  {src:'《淮南子 · 天文训》',
   text:'日行一度，<em>十五日为一节</em>，以生二十四时之变。',
   trans:'太阳每走一度为一日，走十五度多为一节，一年下来正好生成二十四节气的变化。',
   note:'西汉淮南王刘安主持编撰，第一次把二十四节气的名称与次序完整写定。',
   jq:'春分'},
  {src:'《夏小正》',
   text:'正月：<em>启蛰</em>。',
   trans:'正月，蛰伏的虫兽开始苏醒。',
   note:'现存最早的物候农事文献，比二十四节气的定型更早，是"候"的源头。',
   jq:'惊蛰'},
  {src:'《礼记 · 月令》',
   text:'孟春之月……<em>东风解冻，蛰虫始振</em>。',
   trans:'初春正月，东风化开冻土，蛰伏的虫豸开始活动。',
   note:'七十二候的前身：按月记物候，后来才细分成五日一候。',
   jq:'立春'},
  {src:'《月令七十二候集解》（旧题元 · 吴澄）',
   text:'立春，初候，<em>东风解冻</em>。',
   trans:'立春的第一个五天，东风送暖，冰雪开始消融。',
   note:'今天通行的七十二候版本，每一候都有一句注解，读起来像一部自然笔记。',
   jq:'立春'},
  {src:'《诗经 · 豳风 · 七月》',
   text:'<em>七月流火，九月授衣</em>。',
   trans:'七月心宿向西下沉，暑气渐退；九月就该准备御寒的衣裳了。',
   note:'先秦人用星象与物候定季节，"流火"就是他们看到的时间。',
   jq:'立秋'},
  {src:'《论语 · 乡党》',
   text:'<em>不时不食</em>。',
   trans:'不到该吃的时令，就不吃那样东西。',
   note:'四个字，说尽了中国人的节令饮食观，也是本页"食单"一栏的来处。',
   jq:'谷雨'},
  {src:'《黄帝内经 · 素问 · 四气调神大论》',
   text:'春三月，此谓<em>发陈</em>，天地俱生，万物以荣。',
   trans:'春季三个月叫"发陈"：推陈出新，天地一起生发，万物因此繁荣。',
   note:'四时养生的总纲：春天养肝、夏天养心、秋天养肺、冬天养肾，都从这段文字来。',
   jq:'春分'},
  {src:'《齐民要术 · 种谷》',
   text:'<em>顺天时，量地利</em>，则用力少而成功多。',
   trans:'顺应天时、衡量地力，用的力气少，收成却多。',
   note:'北魏贾思勰的农书，把节气从"看天"落实成"怎么种"。',
   jq:'芒种'}
];

/* 跨页联动：记住"我正在看哪个节气"，并同步到其他页面 */
var focusName = store.get('jq_focus','');
var urlJQ = function(){
  var m = location.search.match(/jq=([^&]+)/);
  return m ? decodeURIComponent(m[1]) : '';
};
function setFocus(name){
  if(!name || idxOf(name) < 0) return;
  focusName = name;
  store.set('jq_focus', name);
  markAxis(idxOf(name));
}

/* 今日一笺：按一年中的第几天轮换一条典籍 */
function initDaily(){
  var box = $('#daily');
  if(!box) return;
  var day = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0).getTime())/86400000);
  var cur = day % QUOTES.length;
  function paint(){
    var q = QUOTES[cur];
    $('#dailyText').innerHTML = q.text + '<small>' + q.src + '</small>';
    var link = $('#dailyLink');
    link.href = 'culture.html?jq=' + encodeURIComponent(q.jq);
    link.textContent = '读《' + q.jq + '》→';
  }
  $('#dailyPrev').onclick = function(){ cur = (cur-1+QUOTES.length)%QUOTES.length; paint(); };
  $('#dailyNext').onclick = function(){ cur = (cur+1)%QUOTES.length; paint(); };
  paint();
}

/* 文化长廊：左侧目录随滚动高亮 */
function initToc(){
  var toc = $('#toc');
  if(!toc) return;
  var links = $$('#toc a');
  var secs = links.map(function(a){ return document.getElementById(a.dataset.t); }).filter(Boolean);
  function sync(){
    var cur = secs[0];
    secs.forEach(function(sec){ if(sec.getBoundingClientRect().top <= 150) cur = sec; });
    links.forEach(function(a){ a.classList.toggle('on', a.dataset.t === cur.id); });
  }
  window.addEventListener('scroll', sync, {passive:true});
  links.forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      var el = document.getElementById(a.dataset.t);
      if(el) window.scrollTo({top: el.offsetTop - 92, behavior:'smooth'});
    });
  });
  sync();
}

/* 文化长廊：典籍卡片 */
function renderQuotes(){
  var box = $('#quoteGrid');
  if(!box) return;
  box.innerHTML = QUOTES.map(function(q){
    return '<article class="quote-card" onclick="this.classList.toggle(\'open\')">'
      + '<div class="src">' + q.src + '</div>'
      + '<div class="text">' + q.text + '</div>'
      + '<div class="hint"><span class="fold">展开译文与它说了什么</span>'
      +   '<a href="gallery.html?jq=' + encodeURIComponent(q.jq) + '" onclick="event.stopPropagation()">关联节气：' + q.jq + ' →</a></div>'
      + '<div class="trans"><p>' + q.trans + '</p>'
      +   '<p style="font-size:12.5px;color:var(--ink-2);text-indent:0">' + q.note + '</p></div>'
      + '</article>';
  }).join('');
}

/* ---------------------------------------------------------
   八·五、背景层：季相飘落粒子（春瓣 / 夏萤 / 秋叶 / 冬雪）
   --------------------------------------------------------- */
var refreshMotif = function(){};
function initBackdrop(){
  var cv = $('#motif');
  if(!cv) return;
  var ctx = cv.getContext('2d');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, parts = [], raf = null;

  function resize(){
    W = cv.clientWidth || window.innerWidth;
    H = cv.clientHeight || window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function tint(){
    switch(state.season){
      case 'spring': return '196,140,150';   // 淡粉花瓣
      case 'summer': return '214,176,96';    // 流萤
      case 'autumn': return '166,86,52';     // 枫叶
      default:       return '96,116,132';    // 淡墨（雪）
    }
  }
  function make(){
    var n = window.innerWidth < 680 ? 14 : 30;
    parts = [];
    for(var i=0;i<n;i++){
      parts.push({
        x: Math.random()*W, y: Math.random()*H,
        r: state.season==='winter' ? 1.2+Math.random()*2.2 : 2+Math.random()*3.4,
        vy: .16+Math.random()*.5,
        vx: (Math.random()-.5)*.32,
        a: .08+Math.random()*.26,
        rot: Math.random()*Math.PI*2,
        vr: (Math.random()-.5)*.02,
        ph: Math.random()*Math.PI*2
      });
    }
  }
  function paint(){
    ctx.clearRect(0,0,W,H);
    var c = tint(), s = state.season;
    for(var i=0;i<parts.length;i++){
      var p = parts[i];
      p.ph += .012; p.rot += p.vr;
      p.x += p.vx + Math.sin(p.ph)*.28;
      p.y += p.vy;
      if(p.y > H+14){ p.y = -14; p.x = Math.random()*W; }
      if(p.x > W+14) p.x = -14;
      if(p.x < -14) p.x = W+14;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.a;
      if(s === 'spring'){
        ctx.rotate(p.rot); ctx.fillStyle = 'rgba('+c+',.95)';
        ctx.beginPath(); ctx.ellipse(0,0,p.r*1.7,p.r*.72,0,0,Math.PI*2); ctx.fill();
      } else if(s === 'autumn'){
        ctx.rotate(p.rot); ctx.fillStyle = 'rgba('+c+',.85)';
        ctx.beginPath();
        ctx.moveTo(0,-p.r*1.8); ctx.lineTo(p.r*1.15,0);
        ctx.lineTo(0,p.r*1.8); ctx.lineTo(-p.r*1.15,0);
        ctx.closePath(); ctx.fill();
      } else if(s === 'winter'){
        ctx.fillStyle = 'rgba('+c+',.9)';
        ctx.beginPath(); ctx.arc(0,0,p.r,0,Math.PI*2); ctx.fill();
      } else {
        var g = ctx.createRadialGradient(0,0,0,0,0,p.r*3);
        g.addColorStop(0,'rgba('+c+',.85)'); g.addColorStop(1,'rgba('+c+',0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(0,0,p.r*3,0,Math.PI*2); ctx.fill();
      }
      ctx.restore();
    }
  }
  function loop(){
    paint();
    raf = requestAnimationFrame(loop);
  }
  function restart(){
    resize(); make();
    cancelAnimationFrame(raf);
    if(reduce){ paint(); return; }   // 尊重「减少动态效果」：只画静态一帧
    raf = requestAnimationFrame(loop);
  }
  refreshMotif = restart;
  window.addEventListener('resize', function(){ restart(); });
  document.addEventListener('visibilitychange', function(){
    if(document.hidden){ cancelAnimationFrame(raf); }
    else if(!reduce){ cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
  });
  restart();
}

/* ---------------------------------------------------------
   八·六、首页三联卡图示：黄经刻度盘 / 七十二候格阵
   --------------------------------------------------------- */
var EIGHT = [   // 八节：八个最早被确定的节点
  {n:'立春',j:315,mean:'春季开始'},
  {n:'春分',j:0,  mean:'昼夜平分'},
  {n:'立夏',j:45, mean:'夏季开始'},
  {n:'夏至',j:90, mean:'白昼最长'},
  {n:'立秋',j:135,mean:'秋季开始'},
  {n:'秋分',j:180,mean:'昼夜再平分'},
  {n:'立冬',j:225,mean:'冬季开始'},
  {n:'冬至',j:270,mean:'白昼最短'}
];
function polar(cx, cy, r, deg){
  var a = (deg - 90) * Math.PI/180;
  return { x: cx + Math.cos(a)*r, y: cy + Math.sin(a)*r };
}
/* 小黄经盘：24 根刻度 + 八节标注 + 一段 15° 高亮 */
function buildMiniWheel(){
  var svg = $('#miniWheel');
  if(!svg) return;
  var cx=100, cy=100, r=62, R=76, html='';
  html += '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="rgba(140,43,43,.18)"/>';
  for(var i=0;i<24;i++){
    var deg = i*15;
    var a = polar(cx,cy,r-7,deg), b = polar(cx,cy,i%3===0?r+2:r+1,deg);
    html += '<line x1="'+a.x.toFixed(1)+'" y1="'+a.y.toFixed(1)+'" x2="'+b.x.toFixed(1)+'" y2="'+b.y.toFixed(1)+'"'
         +  ' stroke="'+(i%3===0?'rgba(140,43,43,.55)':'rgba(140,43,43,.28)')+'" stroke-width="'+(i%3===0?1.6:1)+'"/>';
  }
  // 春分(0°) 到 清明(15°) 之间的 15° 弧，示意一个节气
  var p1 = polar(cx,cy,r+12,0), p2 = polar(cx,cy,r+12,15);
  html += '<path d="M'+p1.x.toFixed(1)+' '+p1.y.toFixed(1)+' A'+(r+12)+' '+(r+12)+' 0 0 1 '+p2.x.toFixed(1)+' '+p2.y.toFixed(1)+'"'
       +  ' fill="none" stroke="var(--gold)" stroke-width="3" stroke-linecap="round"/>';
  EIGHT.forEach(function(e){
    var t = polar(cx,cy,r+24,e.j);
    html += '<circle cx="'+polar(cx,cy,r,e.j).x.toFixed(1)+'" cy="'+polar(cx,cy,r,e.j).y.toFixed(1)+'" r="2.4" fill="var(--red)"/>';
    html += '<text x="'+t.x.toFixed(1)+'" y="'+(t.y+3).toFixed(1)+'" text-anchor="middle"'
         +  ' font-size="9.5" fill="var(--ink-2)">'+e.n+'</text>';
  });
  html += '<text x="'+cx+'" y="'+(cy-2)+'" text-anchor="middle" font-size="26" fill="var(--red)"'
       +  ' font-family="var(--brush)">15°</text>';
  html += '<text x="'+cx+'" y="'+(cy+15)+'" text-anchor="middle" font-size="9" fill="var(--ink-2)" letter-spacing="1">一节气</text>';
  svg.innerHTML = html;
}
/* 七十二候格阵：3 行 × 24 列，一行即全年的初候/二候/三候 */
function buildHouMatrix(){
  var box = $('#miniHou');
  if(!box) return;
  var color = {spring:'#4f7a52',summer:'#a8342c',autumn:'#a8792b',winter:'#3c5a72'};
  var order = ['初候','二候','三候'], html='';
  for(var k=0;k<3;k++){
    for(var i=0;i<24;i++){
      var o = JQ[i];
      html += '<i style="--c:'+color[o.s]+'" title="'+o.n+' · '+order[k]+'：'+o.h[k]+'"></i>';
    }
  }
  box.innerHTML = html;
}

/* ---------------------------------------------------------
   八·七、文化长廊：大黄道盘 + 八节表
   --------------------------------------------------------- */
function buildAstroWheel(){
  var svg = $('#astroWheel');
  if(!svg) return;
  var cx=150, cy=150, r=96, html='';
  html += '<circle cx="'+cx+'" cy="'+cy+'" r="'+(r+18)+'" fill="none" stroke="rgba(184,134,47,.35)" stroke-dasharray="3 6"/>';
  html += '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="rgba(140,43,43,.3)"/>';
  html += '<circle cx="'+cx+'" cy="'+cy+'" r="'+(r-26)+'" fill="none" stroke="rgba(140,43,43,.12)"/>';
  // 四季象限色
  var quad = [['spring',0,90],['summer',90,180],['autumn',180,270],['winter',270,360]];
  var qc = {spring:'rgba(79,122,82,.16)',summer:'rgba(168,52,44,.16)',autumn:'rgba(168,121,43,.18)',winter:'rgba(60,90,114,.16)'};
  quad.forEach(function(q){
    var a = polar(cx,cy,r-26,q[1]), b = polar(cx,cy,r-26,q[2]);
    html += '<path d="M'+cx+' '+cy+' L'+a.x.toFixed(1)+' '+a.y.toFixed(1)
         +  ' A'+(r-26)+' '+(r-26)+' 0 0 1 '+b.x.toFixed(1)+' '+b.y.toFixed(1)+' Z"'
         +  ' fill="'+qc[q[0]]+'" stroke="none"/>';
  });
  // 四季分界（0/90/180/270）四条细线
  [0,90,180,270].forEach(function(dg){
    var p1 = polar(cx,cy,0,dg), p2 = polar(cx,cy,r-26,dg);
    html += '<line x1="'+p1.x.toFixed(1)+'" y1="'+p1.y.toFixed(1)+'" x2="'+p2.x.toFixed(1)+'" y2="'+p2.y.toFixed(1)+'" stroke="rgba(140,43,43,.18)" stroke-dasharray="2 4"/>';
  });
  for(var i=0;i<24;i++){
    var deg = i*15;
    var a = polar(cx,cy,r-10,deg), b = polar(cx,cy,i%3===0?r+4:r+1,deg);
    html += '<line x1="'+a.x.toFixed(1)+'" y1="'+a.y.toFixed(1)+'" x2="'+b.x.toFixed(1)+'" y2="'+b.y.toFixed(1)+'"'
         +  ' stroke="'+(i%3===0?'rgba(140,43,43,.6)':'rgba(140,43,43,.25)')+'" stroke-width="'+(i%3===0?1.6:1)+'"/>';
  }
  EIGHT.forEach(function(e){
    var pt = polar(cx,cy,r,e.j), t = polar(cx,cy,r+30,e.j);
    html += '<circle cx="'+pt.x.toFixed(1)+'" cy="'+pt.y.toFixed(1)+'" r="3" fill="var(--red)"/>';
    html += '<text x="'+t.x.toFixed(1)+'" y="'+(t.y+3.5).toFixed(1)+'" text-anchor="middle" font-size="11"'
         +  ' fill="var(--red)" font-family="var(--serif)">'+e.n+'</text>';
  });
  html += '<text x="'+cx+'" y="'+(cy-4)+'" text-anchor="middle" font-size="20" fill="var(--ink)"'
       +  ' font-family="var(--brush)" letter-spacing="2">黄道</text>';
  html += '<text x="'+cx+'" y="'+(cy+16)+'" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">24 等分 · 每份 15°</text>';
  svg.innerHTML = html;
}
function renderEightTable(){
  var tb = $('#eightBody');
  if(!tb) return;
  tb.innerHTML = EIGHT.map(function(e){
    return '<tr><td style="font-family:var(--brush);font-size:16px;color:var(--red)">'+e.n+'</td>'
      + '<td>'+e.j+'°</td><td>'+e.mean+'</td>'
      + '<td>'+JQ[idxOf(e.n)].d+'</td></tr>';
  }).join('');
}

/* ---------------------------------------------------------
   八·六、养生页：此刻的养生笺 / 四季总纲 / 二十四节气速查 / 十二时辰 / 小测
   --------------------------------------------------------- */
function nowHealthIndex(){
  return idxOf(locate(new Date()).current.name);
}

function todayKey(){ return new Date().toDateString(); }

/* 今日清单：{t:文本, d:是否完成}，按天重置 */
function getTodo(){
  var list = store.get('jq_todo', null);
  if(!list || store.get('jq_todo_date','') !== todayKey()){
    // 兼容旧数据 jq_today（字符串数组）
    var old = store.get('jq_today', []);
    list = (store.get('jq_today_date','') === todayKey() && old && old.length)
      ? old.map(function(t){ return {t:t, d:false}; }) : [];
    store.set('jq_todo', list); store.set('jq_todo_date', todayKey());
  }
  return list;
}
function saveTodo(list){ store.set('jq_todo', list); store.set('jq_todo_date', todayKey()); }

function renderNowHealth(){
  var box = $('#nowHealth');
  if(!box) return;
  var i = nowHealthIndex(), o = JQ[i], hy = HY[i], meta = SEASON_META[o.s];
  var loc = locate(new Date());
  var todo = getTodo();

  box.innerHTML =
      '<div class="nh-top">'
    +   '<div class="nh-seal s-'+o.s+'"><b>' + o.n.slice(0,1) + '</b><span>' + o.n.slice(1) + '</span></div>'
    +   '<div class="nh-tt">'
    +     '<div class="nh-eyebrow">TODAY · ' + new Date().getFullYear() + ' 年 ' + (new Date().getMonth()+1) + ' 月 ' + new Date().getDate() + ' 日</div>'
    +     '<h3>' + o.n + ' · ' + meta.cn + '季第 ' + ((i % 6) + 1) + ' 个节气</h3>'
    +     '<p>' + o.c + ' 距下一个节气 <b>' + (loc.next ? loc.next.name : '—') + '</b> 还有 <b>' + loc.days + '</b> 天。</p>'
    +   '</div>'
    +   '<div class="nh-huang">太阳黄经<br><b>' + o.j + '°</b></div>'
    + '</div>'
    + '<div class="nh-grid">'
    +   ['起居','饮食','运动','情志'].map(function(t,k){
          var txt = hy[k+1];
          var has = todo.some(function(x){ return x.t === txt; });
          return '<div class="nh-item'+(has?' picked':'')+'" data-t="'+t+'"><h5>'+t+'</h5><p>'+txt+'</p>'
               + '<button type="button" class="nh-add'+(has?' done':'')+'" onclick="toggleAdvice(\''+k+'\',this)">'
               +   (has ? '✓ 已在清单' : '＋ 加入清单') + '</button></div>';
        }).join('')
    + '</div>'
    + '<div class="nh-quote">'
    +   '<p>「' + (SEASON_HEALTH[o.s].quote) + '」</p>'
    +   '<cite>' + SEASON_HEALTH[o.s].src + '</cite>'
    + '</div>'
    + '<div class="nh-foot">'
    +   '<div class="nh-eat"><span>时令食材</span>' + o.f.split(/[、，,]/).map(function(x){ return '<i>'+x+'</i>'; }).join('') + '</div>'
    +   '<div class="nh-todo" id="nhTodo"></div>'
    + '</div>';

  renderTodo();
}

function renderTodo(){
  var box = $('#nhTodo');
  if(!box) return;
  var list = getTodo();
  var done = list.filter(function(x){ return x.d; }).length;
  var pct = list.length ? Math.round(done/list.length*100) : 0;

  var head = '<div class="td-head"><b>我的今日清单</b>'
    + '<span>' + (list.length ? done + ' / ' + list.length + ' 已完成' : '还没有条目') + '</span></div>';
  var bar = '<div class="td-bar"><i style="width:' + pct + '%"></i></div>';

  var body;
  if(!list.length){
    body = '<p class="td-empty">上面四条里点「加入清单」，或者自己在下面写一条。清单只存在本机，第二天自动清空。</p>';
  } else {
    body = '<ul class="td-list">' + list.map(function(x,k){
      return '<li class="' + (x.d?'done':'') + '">'
        + '<button type="button" class="ck" onclick="toggleTodo(' + k + ')" aria-label="勾选完成">' + (x.d?'✓':'') + '</button>'
        + '<span>' + escapeHtml(x.t) + '</span>'
        + '<button type="button" class="x" onclick="delTodo(' + k + ')" aria-label="删除">×</button></li>';
    }).join('') + '</ul>';
  }

  box.innerHTML = head + bar + body
    + '<form class="td-add" onsubmit="return addCustom(event)">'
    +   '<input type="text" id="tdInput" maxlength="40" placeholder="自己加一条，例如：晚上十一点前放下手机" autocomplete="off">'
    +   '<button type="submit">＋ 加</button>'
    + '</form>'
    + (list.length ? '<button type="button" class="td-clear" onclick="clearTodo()">清空今日清单</button>' : '');

  if(list.length && done === list.length){
    var tip = document.createElement('p');
    tip.className = 'td-done-tip';
    tip.textContent = '今天的条目都做完了，剩下的事是早点睡。';
    box.appendChild(tip);
  }
  syncAdviceButtons();
}

/* 让四张建议卡的按钮状态与清单保持一致 */
function syncAdviceButtons(){
  var i = nowHealthIndex(), list = getTodo();
  $$('.nh-add').forEach(function(b, idx){
    var txt = HY[i][idx+1];
    var has = list.some(function(x){ return x.t === txt; });
    b.textContent = has ? '✓ 已在清单' : '＋ 加入清单';
    b.classList.toggle('done', has);
    if(b.closest('.nh-item')) b.closest('.nh-item').classList.toggle('picked', has);
  });
}

function toggleAdvice(k, btn){
  var i = nowHealthIndex(), txt = HY[i][+k+1];
  var list = getTodo(), at = -1;
  list.forEach(function(x,n){ if(x.t === txt) at = n; });
  if(at > -1){ list.splice(at,1); toast('已从清单移除'); }
  else { list.push({t:txt, d:false}); toast('已加入今日清单'); }
  saveTodo(list);
  renderTodo();
  if(btn){
    var has = list.some(function(x){ return x.t === txt; });
    btn.textContent = has ? '✓ 已在清单' : '＋ 加入清单';
    btn.classList.toggle('done', has);
    btn.closest('.nh-item').classList.toggle('picked', has);
  }
}

function toggleTodo(k){
  var list = getTodo();
  if(!list[k]) return;
  list[k].d = !list[k].d;
  saveTodo(list); renderTodo();
}

function delTodo(k){
  var list = getTodo();
  list.splice(k,1);
  saveTodo(list); renderTodo();
}

function addCustom(e){
  if(e) e.preventDefault();
  var inp = $('#tdInput');
  var v = (inp.value || '').trim();
  if(!v){ toast('先写一句要做什么'); return false; }
  var list = getTodo();
  if(list.some(function(x){ return x.t === v; })){ toast('清单里已经有了'); return false; }
  list.push({t:v, d:false});
  saveTodo(list);
  inp.value = '';
  renderTodo();
  toast('已加入：' + v);
  return false;
}

function clearTodo(){
  if(!getTodo().length) return;
  saveTodo([]);
  renderTodo();
  toast('今日清单已清空');
}

function renderSeasonHealth(){
  var box = $('#seasonHealth');
  if(!box) return;
  box.innerHTML = ['spring','summer','autumn','winter'].map(function(k,idx){
    var m = SEASON_HEALTH[k], cn = SEASON_CN[k];
    return '<article class="sh-card reveal" data-season="'+k+'">'
      + '<div class="sh-photo"><img src="'+m.img+'" alt="'+cn+'季养生：'+m.title+'" loading="lazy">'
      +   '<span class="sh-word">'+cn+'</span></div>'
      + '<div class="sh-body">'
      +   '<div class="sh-eyebrow">0'+(idx+1)+' · 养'+m.organ+'</div>'
      +   '<h4>'+m.title+'</h4>'
      +   '<p class="sh-sub">'+m.sub+'</p>'
      +   '<p class="sh-quote">「'+m.quote+'」<cite>'+m.src+'</cite></p>'
      +   '<dl class="sh-list">'
      +     '<div><dt>宜</dt><dd>'+m.eat+'</dd></div>'
      +     '<div><dt>忌</dt><dd>'+m.avoid+'</dd></div>'
      +     '<div><dt>动</dt><dd>'+m.act+'</dd></div>'
      +   '</dl>'
      + '</div></article>';
  }).join('');
  if('IntersectionObserver' in window){
    $$('.reveal', box).forEach(function(el){
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
      },{threshold:.1});
      io.observe(el);
    });
  } else {
    $$('.reveal', box).forEach(function(el){ el.classList.add('in'); });
  }
}

function renderHyTable(){
  var tb = $('#hyBody');
  if(!tb) return;
  var f = state.hyFilter || 'all', q = (state.hyQuery || '').trim();
  var rows = JQ.map(function(o,i){ return {o:o,i:i,hy:HY[i]}; }).filter(function(r){
    if(f !== 'all' && r.o.s !== f) return false;
    if(q && (r.o.n + r.hy.join('')).indexOf(q) < 0) return false;
    return true;
  });
  tb.innerHTML = rows.map(function(r){
    return '<tr class="linkable" data-jq="'+r.o.n+'" onclick="openModal('+r.i+')" title="点开 '+r.o.n+' 的完整卡片">'
      + '<td class="hy-name">'+r.o.n+'</td>'
      + '<td>'+r.hy[1]+'</td><td>'+r.hy[2]+'</td><td>'+r.hy[3]+'</td><td>'+r.hy[4]+'</td></tr>';
  }).join('') || '<tr><td colspan="5" class="hy-empty">没有匹配的节气，换个词试试。</td></tr>';
  var cnt = $('#hyCount');
  if(cnt) cnt.textContent = '当前显示 ' + rows.length + ' / 24 条';
}
function initHyTable(){
  var bar = $('#hyChips');
  if(bar){
    bar.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('button') : null;
      if(!b) return;
      $$('button', bar).forEach(function(x){ x.classList.remove('active'); });
      b.classList.add('active');
      state.hyFilter = b.dataset.f;
      renderHyTable();
    });
  }
  var inp = $('#hySearch');
  if(inp){
    inp.addEventListener('input', function(){ state.hyQuery = inp.value; renderHyTable(); });
  }
  renderHyTable();
}

function renderShichen(){
  var box = $('#shichen');
  if(!box) return;
  var cur = new Date().getHours();
  var curZhi = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'][Math.floor(((cur + 1) % 24) / 2)];
  box.innerHTML = SHICHEN.map(function(t){
    var on = (t[0] === curZhi);
    return '<div class="sc' + (on ? ' on' : '') + '">'
      + '<div class="sc-zhi">' + t[0] + '</div>'
      + '<div class="sc-h">' + t[1] + '</div>'
      + '<div class="sc-organ">' + t[2] + '经</div>'
      + '<p>' + t[3] + '</p>'
      + (on ? '<span class="sc-now">此刻</span>' : '')
      + '</div>';
  }).join('');
}

function initQuiz(){
  var btn = $('#quizBtn');
  if(!btn) return;
  btn.onclick = function(){
    var tz = $('#qTizhi').value, zx = $('#qZuoxi').value, cj = $('#qChangjing').value;
    var i = nowHealthIndex(), o = JQ[i], hy = HY[i];
    var out = $('#quizOut');
    out.innerHTML =
        '<div class="qo-head">给「' + TIZHI[tz].n + ' + ' + ZUOXI[zx].n + ' + ' + CHANGJING[cj].n + '」的今日建议</div>'
      + '<ol class="qo-list">'
      +   '<li><b>先顺节气</b>：今天是 ' + o.n + '，' + hy[1] + '；饮食上' + hy[2] + '。</li>'
      +   '<li><b>再对体质</b>：' + TIZHI[tz].tip + '</li>'
      +   '<li><b>调作息</b>：' + ZUOXI[zx].tip + '</li>'
      +   '<li><b>看场景</b>：' + CHANGJING[cj].tip + '</li>'
      +   '<li><b>今天只做一件</b>：从上面四条里挑最容易做到的一条，先做七天，比一次全改更管用。</li>'
      + '</ol>'
      + '<p class="qo-note">本页内容来自公开的中医养生常识与节气资料，仅作文化科普，不替代医生诊断。身体不适请就医。</p>';
    out.classList.add('on');
  };
}

/* ---------------------------------------------------------
   九、初始化入口（按页面加载对应模块）
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function(){
  initCommon();
  initBgm();
  initBackdrop();
  state.nowIndex = idxOf(locate(new Date()).current.name);
  buildLinkage();

  var want = urlJQ();          // 来自其他页面的 ?jq=节气名
  if(want && idxOf(want) > -1){ setFocus(want); markAxis(idxOf(want)); }

  if(document.body.dataset.page === 'home'){
    initHome();
    initHero();
    buildMiniWheel();
    buildHouMatrix();
    initDaily();
    if(want) openModal(idxOf(want));
  }
  if(document.body.dataset.page === 'gallery'){
    applySeason(currentSeason());          // 图鉴页也跟随当前节气的主题色
    renderGrid(); renderTable(); renderHouTable();
    if(want && idxOf(want) > -1){
      openModal(idxOf(want));
      var card = $$('.card').filter(function(c){ return c.textContent.indexOf(want) > -1; })[0];
      if(card) setTimeout(function(){ card.scrollIntoView({block:'center',behavior:'smooth'}); }, 300);
    }
  }
  if(document.body.dataset.page === 'culture'){
    applySeason(currentSeason());
    renderPoems(); renderProverbs();
    buildAstroWheel(); renderEightTable(); renderQuotes();
    initToc();
    if(want && idxOf(want) > -1) openModal(idxOf(want));
  }
  if(document.body.dataset.page === 'health'){
    applySeason(currentSeason());
    renderNowHealth();
    renderSeasonHealth();
    initHyTable();
    renderShichen();
    initQuiz();
    if(want && idxOf(want) > -1){ openModal(idxOf(want)); }
  }
  if(document.body.dataset.page === 'cosmos'){
    applySeason(currentSeason());
    buildLulu();
    buildSky();
    initLeap();
    initGz();
    buildWuyin();
    if(want && idxOf(want) > -1) openModal(idxOf(want));
  }
  if(document.body.dataset.page === 'customs'){
    applySeason(currentSeason());
    renderCustoms(); initVoteSelect(); renderMessages(); renderStats();
    if(want){
      var card2 = $$('.custom').filter(function(c){ return c.getAttribute('data-jq') === want; })[0];
      if(card2){
        card2.classList.add('hl');
        setTimeout(function(){ card2.scrollIntoView({block:'center',behavior:'smooth'}); }, 400);
      }
    }
    $('#voteBtn').onclick = submitVote;
    $('#userName').addEventListener('keydown', function(e){ if(e.key==='Enter') submitVote(); });
    $('#clearBtn').onclick = function(){
      if(!state.messages.length){ toast('本来就没有留言'); return; }
      state.messages = []; store.set('jq_messages', state.messages);
      renderMessages(); renderStats(); toast('已清空本地留言');
    };
  }
});

/* =========================================================
   七、节气万象：律吕调阳 / 斗柄星空
   ========================================================= */
var LULV = [
  {n:'黄钟', yin:0, len:81,    ord:0,  month:'十一月', zhi:'子', shi:'子时 23–1',  jie:'大雪', qi:'冬至', wy:'羽', wx:'水'},
  {n:'大吕', yin:1, len:75.85, ord:7,  month:'十二月', zhi:'丑', shi:'丑时 1–3',   jie:'小寒', qi:'大寒', wy:'羽', wx:'水'},
  {n:'太簇', yin:0, len:72,    ord:2,  month:'正月',   zhi:'寅', shi:'寅时 3–5',   jie:'立春', qi:'雨水', wy:'角', wx:'木'},
  {n:'夹钟', yin:1, len:67.42, ord:9,  month:'二月',   zhi:'卯', shi:'卯时 5–7',   jie:'惊蛰', qi:'春分', wy:'角', wx:'木'},
  {n:'姑洗', yin:0, len:64,    ord:4,  month:'三月',   zhi:'辰', shi:'辰时 7–9',   jie:'清明', qi:'谷雨', wy:'角', wx:'木'},
  {n:'仲吕', yin:1, len:59.93, ord:11, month:'四月',   zhi:'巳', shi:'巳时 9–11',  jie:'立夏', qi:'小满', wy:'徵', wx:'火'},
  {n:'蕤宾', yin:0, len:56.89, ord:6,  month:'五月',   zhi:'午', shi:'午时 11–13', jie:'芒种', qi:'夏至', wy:'徵', wx:'火'},
  {n:'林钟', yin:1, len:54,    ord:1,  month:'六月',   zhi:'未', shi:'未时 13–15', jie:'小暑', qi:'大暑', wy:'宫', wx:'土'},
  {n:'夷则', yin:0, len:50.57, ord:8,  month:'七月',   zhi:'申', shi:'申时 15–17', jie:'立秋', qi:'处暑', wy:'商', wx:'金'},
  {n:'南吕', yin:1, len:48,    ord:3,  month:'八月',   zhi:'酉', shi:'酉时 17–19', jie:'白露', qi:'秋分', wy:'商', wx:'金'},
  {n:'无射', yin:0, len:44.95, ord:10, month:'九月',   zhi:'戌', shi:'戌时 19–21', jie:'寒露', qi:'霜降', wy:'商', wx:'金'},
  {n:'应钟', yin:1, len:42.67, ord:5,  month:'十月',   zhi:'亥', shi:'亥时 21–23', jie:'立冬', qi:'小雪', wy:'羽', wx:'水'}
];
LULV.forEach(function(o){ o.hz = Math.round(261.63 * 81 / o.len * 10) / 10; });

var luCur = 0, luTimer = null, luCtx = null, luDry = null, luConv = null;

function luAudio(){
  if(luCtx){ if(luCtx.state === 'suspended') luCtx.resume(); return luCtx; }
  var AC = window.AudioContext || window.webkitAudioContext;
  if(!AC) return null;
  luCtx = new AC();
  var bus = luCtx.createGain(); bus.gain.value = 0.6; bus.connect(luCtx.destination);
  luDry = luCtx.createGain(); luDry.gain.value = 0.72; luDry.connect(bus);

  // 简易混响：用衰减噪声当脉冲响应，给一点厅堂感
  var len = Math.floor(luCtx.sampleRate * 1.7);
  var buf = luCtx.createBuffer(2, len, luCtx.sampleRate);
  for(var c = 0; c < 2; c++){
    var d = buf.getChannelData(c);
    for(var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  }
  luConv = luCtx.createConvolver(); luConv.buffer = buf;
  var wet = luCtx.createGain(); wet.gain.value = 0.3;
  luConv.connect(wet); wet.connect(bus);
  return luCtx;
}

/* 编钟式的音：基频 + 几个非整数倍分音，快速起音、长衰减，再叠一记槌声 */
function luTone(hz){
  var ctx = luAudio(); if(!ctx) return;
  var t = ctx.currentTime + 0.01;
  var partials = [[1, 0.50, 2.9], [2.01, 0.22, 1.9], [2.98, 0.12, 1.3], [4.05, 0.07, 0.85], [5.42, 0.04, 0.55]];
  partials.forEach(function(p){
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = hz * p[0];
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.19 * p[1], t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + p[2]);
    o.connect(g); g.connect(luDry); g.connect(luConv);
    o.start(t); o.stop(t + p[2] + 0.06);
  });
  var n = Math.floor(ctx.sampleRate * 0.05), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for(var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 6);
  var src = ctx.createBufferSource(); src.buffer = b;
  var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 1.1;
  var ng = ctx.createGain(); ng.gain.value = 0.09;
  src.connect(bp); bp.connect(ng); ng.connect(luDry); src.start(t);
}

var luOrder = LULV.slice().sort(function(a, b){ return a.ord - b.ord; });

function buildLulu(){
  var box = document.getElementById('luPipes');
  if(!box) return;

  box.innerHTML = LULV.map(function(o, i){
    var k = (o.len / 81).toFixed(3);
    return '<button class="pipe' + (i === 0 ? ' on' : '') + '" type="button" data-i="' + i + '" aria-label="' + o.n + '">'
      + '<span class="tube" style="--k:' + k + '"><span class="pn">' + o.n + '</span></span>'
      + '<span class="pm">' + o.month + '</span>'
      + '</button>';
  }).join('');
  box.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('.pipe') : null;
    if(b) luSelect(+b.dataset.i, true);
  });

  var track = document.getElementById('luChain');
  if(track){
    track.innerHTML = luOrder.map(function(o, k){
      var gap = k ? '<span class="lu-op"><b>' + (k % 2 ? '损' : '益') + '</b><i>' + (k % 2 ? '×2/3' : '×4/3') + '</i></span>' : '';
      return gap + '<button class="lu-chip" type="button" data-i="' + LULV.indexOf(o) + '">'
        + o.n + '<em>' + o.len + '</em></button>';
    }).join('');
    track.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('.lu-chip') : null;
      if(b) luSelect(+b.dataset.i, true);
    });
  }

  var termBox = document.getElementById('luTerms');
  if(termBox){
    termBox.innerHTML = LULV.map(function(o, i){
      return '<div class="lt-group" data-i="' + i + '">'
        + '<button type="button" class="lt" data-i="' + i + '" data-k="0">' + o.jie + '</button>'
        + '<button type="button" class="lt" data-i="' + i + '" data-k="1">' + o.qi + '</button>'
        + '</div>';
    }).join('');
    termBox.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('.lt') : null;
      if(b) luSelect(+b.dataset.i, true);
    });
  }

  var gen = document.getElementById('luGen');
  if(gen) gen.onclick = luGenerate;

  luSelect(0, false);
}

function luSelect(i, play){
  luCur = i;
  var o = LULV[i];

  $$('#luPipes .pipe').forEach(function(b){ b.classList.toggle('on', +b.dataset.i === i); });
  $$('#luChain .lu-chip').forEach(function(b){ b.classList.toggle('on', +b.dataset.i === i); });
  $$('#luTerms .lt').forEach(function(b){ b.classList.toggle('on', +b.dataset.i === i); });
  $$('#luTerms .lt-group').forEach(function(g){ g.classList.toggle('on', +g.dataset.i === i); });
  $$('#wuRow .wu-btn').forEach(function(b){ b.classList.toggle('on', +b.dataset.lu === i); });

  var ro = document.getElementById('luReadout');
  if(ro){
    ro.innerHTML =
        '<div><dt>律吕</dt><dd>' + o.n + '<em>' + (o.yin ? '六吕 · 阴声' : '六律 · 阳声') + '</em></dd></div>'
      + '<div><dt>月建</dt><dd>' + o.month + ' · ' + o.zhi + '<em>一律一月</em></dd></div>'
      + '<div><dt>节</dt><dd>' + o.jie + '<em>月首为节</em></dd></div>'
      + '<div><dt>中气</dt><dd>' + o.qi + '<em>月中为气</em></dd></div>'
      + '<div><dt>时辰</dt><dd>' + o.shi + '<em>十二辰相配</em></dd></div>'
      + '<div><dt>五音</dt><dd>' + o.wy + ' · ' + o.wx + '<em>《礼记 · 月令》</em></dd></div>'
      + '<div><dt>律数</dt><dd>' + o.len + '<em>黄钟起点 81</em></dd></div>'
      + '<div><dt>频率</dt><dd>' + o.hz + ' Hz<em>现代对照值</em></dd></div>';
  }
  if(play) luTone(o.hz);
}

function luGenerate(){
  var btn = document.getElementById('luGen');
  if(luTimer){
    clearInterval(luTimer); luTimer = null;
    if(btn) btn.textContent = '▶ 生律一遍';
    return;
  }
  var step = 0;
  luSelect(LULV.indexOf(luOrder[0]), true);
  if(btn) btn.textContent = '生律中 1 / 12';
  luTimer = setInterval(function(){
    step++;
    if(step >= luOrder.length){
      clearInterval(luTimer); luTimer = null;
      if(btn) btn.textContent = '▶ 生律一遍';
      return;
    }
    luSelect(LULV.indexOf(luOrder[step]), true);
    if(btn) btn.textContent = '生律中 ' + (step + 1) + ' / 12';
  }, 820);
}

/* ---------------- 二十四节气盘 × 北斗 ---------------- */
var skyMonth = 0, skyTerm = 0, skyMob = null, skyInited = false, skyYearTimer = null;
var SKY_CX = 0, SKY_CY = 0, SKY_R = null;

var SEASON_SKY = [
  '斗柄东指，天下皆春 —— 黄昏时斗柄指东，立春到立夏。',
  '斗柄南指，天下皆夏 —— 斗柄转南，日影最短，暑气蒸腾。',
  '斗柄西指，天下皆秋 —— 斗柄转西，禾黍登场，白露为霜。',
  '斗柄北指，天下皆冬 —— 斗柄转北，水泽腹坚，万物收藏。'
];

function skyAng(i){ return 45 + i * 15; }
function skyPt(r, deg){
  var a = deg * Math.PI / 180;
  return [SKY_CX + r * Math.sin(a), SKY_CY - r * Math.cos(a)];
}

function buildSky(){
  var svg = document.getElementById('skySvg');
  if(!svg) return;

  var mob = window.innerWidth <= 760;
  skyMob = mob;
  var W = mob ? 470 : 1180, H = mob ? 530 : 680;
  var cx = W / 2, cy = mob ? 268 : 330;
  var R = mob
    ? {ring:166, tickIn:172, tickOut:186, lab:198, sec:162, tip:146, zhi:134}
    : {ring:248, tickIn:252, tickOut:266, lab:288, sec:244, tip:224, zhi:206};
  SKY_CX = cx; SKY_CY = cy; SKY_R = R;

  var fs = mob ? 12.5 : 13.5;

  var s = '';
  s += '<defs>'
    + '<radialGradient id="skyStar"><stop offset="0%" stop-color="#fff6dd" stop-opacity=".95"/><stop offset="38%" stop-color="#e8c27a" stop-opacity=".38"/><stop offset="100%" stop-color="#e8c27a" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="skyNeb"><stop offset="0%" stop-color="#3b5177" stop-opacity=".55"/><stop offset="100%" stop-color="#3b5177" stop-opacity="0"/></radialGradient>'
    + '</defs>';

  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0a0e15"/>';
  s += '<ellipse cx="' + (W * 0.3) + '" cy="' + (H * 0.38) + '" rx="' + (W * 0.3) + '" ry="' + (H * 0.25) + '" fill="url(#skyNeb)" opacity=".55"/>';
  s += '<ellipse cx="' + (W * 0.78) + '" cy="' + (H * 0.68) + '" rx="' + (W * 0.24) + '" ry="' + (H * 0.2) + '" fill="url(#skyNeb)" opacity=".35"/>';

  var rnd = function(n){ var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  var nStar = mob ? 80 : 160;
  for(var k = 0; k < nStar; k++){
    var sx = (rnd(k) * W).toFixed(1);
    var sy = (rnd(k + 400) * H).toFixed(1);
    var sr = (0.45 + rnd(k + 800) * 1.3).toFixed(1);
    var so = (0.12 + rnd(k + 1200) * 0.55).toFixed(2);
    s += '<circle cx="' + sx + '" cy="' + sy + '" r="' + sr + '" fill="#dfe6f2" opacity="' + so + '"/>';
  }

  // 节气盘
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R.ring + '" fill="none" stroke="rgba(232,194,122,.12)" stroke-width="1"/>';
  // 四季弧：把一圈二十四格分成四段，颜色极淡
  [['#6f9a7e', 60, 150], ['#b5654a', 150, 240], ['#c9a05a', 240, 330], ['#7d93b2', 330, 420]].forEach(function(q){
    var q1 = skyPt(R.ring, q[1]), q2 = skyPt(R.ring, q[2]);
    s += '<path d="M' + q1[0].toFixed(1) + ' ' + q1[1].toFixed(1) + ' A' + R.ring + ' ' + R.ring + ' 0 0 1 ' + q2[0].toFixed(1) + ' ' + q2[1].toFixed(1) + '" fill="none" stroke="' + q[0] + '" stroke-width="2.4" opacity=".42" stroke-linecap="round"/>';
  });
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R.ring - 9) + '" fill="none" stroke="rgba(232,194,122,.07)" stroke-width="1" stroke-dasharray="1 7"/>';
  s += '<path id="skySector" fill="rgba(232,194,122,.06)" stroke="rgba(232,194,122,.24)" stroke-width="1" d=""/>';

  for(var i = 0; i < 24; i++){
    var a = skyAng(i), major = i % 3 === 0;
    var p1 = skyPt(major ? R.tickIn - 7 : R.tickIn, a);
    var p2 = skyPt(R.tickOut, a);
    s += '<line class="sky-tick' + (major ? ' major' : '') + '" data-i="' + i + '" x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="' + (major ? 'rgba(232,194,122,.55)' : 'rgba(232,194,122,.26)') + '" stroke-width="' + (major ? 1.6 : 1) + '"/>';
    var lp = skyPt(R.lab, a);
    s += '<text class="sky-lab' + (major ? ' major' : '') + '" data-i="' + i + '" x="' + lp[0].toFixed(1) + '" y="' + (lp[1] + 4).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" fill="' + (major ? '#cfc2a4' : '#8b93a2') + '">' + JQ[i].n + '</text>';
  }

  // 十二辰内圈（月建）
  if(!mob){
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R.zhi + '" fill="none" stroke="rgba(232,194,122,.16)" stroke-width="1" stroke-dasharray="2 6"/>';
    for(var z = 0; z < 12; z++){
      var zp = skyPt(R.zhi, 45 + 30 * z + 15);
      s += '<text class="sky-zhi" data-m="' + z + '" x="' + zp[0].toFixed(1) + '" y="' + (zp[1] + 4.5).toFixed(1)
        + '" text-anchor="middle" font-size="13.5" fill="rgba(201,160,90,.68)">' + ZHI[(z + 2) % 12] + '</text>';
    }
  }

  // 北斗：基准指向东，按月份旋转
  var sc = R.tip / 192;
  var base = [[-14, -50], [10, 14], [68, 18], [82, -46], [118, -32], [154, -18], [192, -2]];
  var pts = base.map(function(p){ return [(cx + p[0] * sc).toFixed(1), (cy + p[1] * sc).toFixed(1)]; });
  var poly = pts.map(function(p){ return p[0] + ',' + p[1]; }).join(' ');
  s += '<g id="skyG" transform="rotate(-30 ' + cx + ' ' + cy + ')">';
  s += '<polyline points="' + poly + '" fill="none" stroke="rgba(232,194,122,.32)" stroke-width="1.2" stroke-dasharray="2 5"/>';
  pts.forEach(function(p, idx){
    var rr = (idx === 6 ? 7.8 : (idx < 4 ? 6 : 5.5)) * (mob ? 0.85 : 1);
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (rr * 3.4).toFixed(1) + '" fill="url(#skyStar)" opacity=".65"/>';
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + rr.toFixed(1) + '" fill="#f4e3c0"/>';
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (rr * 0.36).toFixed(1) + '" fill="#fffaf0"/>';
  });
  s += '<line x1="' + (cx + 192 * sc).toFixed(1) + '" y1="' + (cy - 2 * sc).toFixed(1) + '" x2="' + (cx + (R.ring - 8)).toFixed(1) + '" y2="' + (cy - 2 * sc).toFixed(1) + '" stroke="rgba(232,194,122,.4)" stroke-width="1" stroke-dasharray="2 6"/>';
  s += '</g>';

  // 北极星
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (mob ? 12 : 14) + '" fill="url(#skyStar)" opacity=".5"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#e6cb92"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (mob ? 16 : 19) + '" fill="none" stroke="rgba(230,203,146,.35)" stroke-width="1"/>';
  s += '<text x="' + cx + '" y="' + (cy + (mob ? 44 : 52)) + '" text-anchor="middle" font-size="' + (mob ? 11 : 11.5) + '" letter-spacing="2" fill="#7c8798">北极星</text>';

  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svg.innerHTML = s;

  if(!skyInited){
    skyMonth = Math.max(0, Math.min(11, Math.floor(state.nowIndex / 2)));
    skyTerm = state.nowIndex;
    skyInited = true;
  }

  svg.onclick = function(e){
    var t = e.target.closest ? e.target.closest('[data-i],[data-m]') : null;
    if(!t) return;
    if(t.dataset.i != null){ skySet(Math.floor(+t.dataset.i / 2), +t.dataset.i); }
    else if(t.dataset.m != null){ skySet(+t.dataset.m, +t.dataset.m * 2); }
  };

  var pick = document.getElementById('skyPick');
  if(pick) pick.onclick = function(e){
    var b = e.target.closest ? e.target.closest('button') : null;
    if(b) skySet(+b.dataset.m, +b.dataset.m * 2);
  };

  var go = document.getElementById('skyGo');
  if(go) go.onclick = function(){
    var idx = (skyMonth + 2) % 12;
    luSelect(idx, true);
    toast('已在「律吕调阳」选中 ' + LULV[idx].n + '，可听这一律');
  };

  var yr = document.getElementById('skyYear');
  if(yr) yr.onclick = function(){
    if(skyYearTimer){
      clearInterval(skyYearTimer); skyYearTimer = null;
      yr.classList.remove('on'); yr.textContent = '斗转一年 ↻';
      return;
    }
    var from = skyMonth, k = 0;
    yr.classList.add('on'); yr.textContent = '斗转中 0 / 12';
    skyYearTimer = setInterval(function(){
      k++;
      skySet((from + k) % 12, ((from + k) % 12) * 2);
      yr.textContent = '斗转中 ' + k + ' / 12';
      if(k >= 12){
        clearInterval(skyYearTimer); skyYearTimer = null;
        yr.classList.remove('on'); yr.textContent = '斗转一年 ↻';
      }
    }, 460);
  };

  skySet(skyMonth, skyTerm);
}

function skySet(m, term){
  skyMonth = m;
  if(term == null) term = m * 2;
  skyTerm = term;

  var g = document.getElementById('skyG');
  if(g) g.setAttribute('transform', 'rotate(' + (30 * m - 30) + ' ' + SKY_CX + ' ' + SKY_CY + ')');

  var sec = document.getElementById('skySector');
  if(sec && SKY_R){
    var a1 = 45 + 30 * m, a2 = 75 + 30 * m;
    var p1 = skyPt(SKY_R.sec, a1), p2 = skyPt(SKY_R.sec, a2);
    sec.setAttribute('d', 'M' + SKY_CX + ' ' + SKY_CY + ' L' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1)
      + ' A' + SKY_R.sec + ' ' + SKY_R.sec + ' 0 0 1 ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1) + ' Z');
  }

  $$('#skySvg .sky-tick').forEach(function(t){ t.classList.toggle('on', +t.dataset.i === 2 * m || +t.dataset.i === 2 * m + 1); });
  $$('#skySvg .sky-lab').forEach(function(t){ t.classList.toggle('on', +t.dataset.i === 2 * m || +t.dataset.i === 2 * m + 1); });
  $$('#skySvg .sky-zhi').forEach(function(t){ t.classList.toggle('on', +t.dataset.m === m); });

  var pick = document.getElementById('skyPick');
  if(pick) $$('#skyPick button').forEach(function(b){ b.classList.toggle('on', Math.floor(+b.dataset.m / 3) === Math.floor(m / 3)); });

  var zhi = ZHI[(m + 2) % 12], mname = MONTH_CN[m], j1 = JQ[2 * m], j2 = JQ[2 * m + 1], lu = LULV[(m + 2) % 12];
  var cap = document.getElementById('skyCap');
  if(cap){
    cap.innerHTML = '<div class="sc-line">'
      + '<span class="sc-big">斗柄指' + zhi + ' · ' + mname + '</span>'
      + '<span class="sc-terms">' + j1.n + ' · ' + j2.n + '</span>'
      + '<span class="sc-lu">律应' + lu.n + '</span>'
      + '</div><p class="sc-note">' + SEASON_SKY[Math.floor(m / 3)] + '</p>';
  }

  var go = document.getElementById('skyGo');
  if(go) go.textContent = '试听本月律 · ' + lu.n;
}

var skyRz = null;
window.addEventListener('resize', function(){
  if(!document.getElementById('skySvg')) return;
  if((window.innerWidth <= 760) === skyMob) return;
  clearTimeout(skyRz);
  skyRz = setTimeout(buildSky, 220);
});


/* ---------------- 十二辰通用 ---------------- */
var ZHI = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
var MONTH_CN = ['正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];

/* ---------------- 闰月：农历月 × 二十四节气 ---------------- */
var LEAP = {"2025":[{"name":"正月","leap":false,"start":"01-29","end":"02-27","terms":[{"n":"立春","t":"jie"},{"n":"雨水","t":"qi"}]},{"name":"二月","leap":false,"start":"02-28","end":"03-28","terms":[{"n":"惊蛰","t":"jie"},{"n":"春分","t":"qi"}]},{"name":"三月","leap":false,"start":"03-29","end":"04-27","terms":[{"n":"清明","t":"jie"},{"n":"谷雨","t":"qi"}]},{"name":"四月","leap":false,"start":"04-28","end":"05-26","terms":[{"n":"立夏","t":"jie"},{"n":"小满","t":"qi"}]},{"name":"五月","leap":false,"start":"05-27","end":"06-24","terms":[{"n":"芒种","t":"jie"},{"n":"夏至","t":"qi"}]},{"name":"六月","leap":false,"start":"06-25","end":"07-24","terms":[{"n":"小暑","t":"jie"},{"n":"大暑","t":"qi"}]},{"name":"闰六月","leap":true,"start":"07-25","end":"08-22","terms":[{"n":"立秋","t":"jie"}]},{"name":"七月","leap":false,"start":"08-23","end":"09-21","terms":[{"n":"处暑","t":"qi"},{"n":"白露","t":"jie"}]},{"name":"八月","leap":false,"start":"09-22","end":"10-20","terms":[{"n":"秋分","t":"qi"},{"n":"寒露","t":"jie"}]},{"name":"九月","leap":false,"start":"10-21","end":"11-19","terms":[{"n":"霜降","t":"qi"},{"n":"立冬","t":"jie"}]},{"name":"十月","leap":false,"start":"11-20","end":"12-19","terms":[{"n":"小雪","t":"qi"},{"n":"大雪","t":"jie"}]},{"name":"十一月","leap":false,"start":"12-20","end":"01-18","terms":[{"n":"冬至","t":"qi"},{"n":"小寒","t":"jie"}]},{"name":"十二月","leap":false,"start":"01-19","end":"02-16","terms":[{"n":"大寒","t":"qi"},{"n":"立春","t":"jie"}]}],"2026":[{"name":"正月","leap":false,"start":"02-17","end":"03-18","terms":[{"n":"雨水","t":"qi"},{"n":"惊蛰","t":"jie"}]},{"name":"二月","leap":false,"start":"03-19","end":"04-16","terms":[{"n":"春分","t":"qi"},{"n":"清明","t":"jie"}]},{"name":"三月","leap":false,"start":"04-17","end":"05-16","terms":[{"n":"谷雨","t":"qi"},{"n":"立夏","t":"jie"}]},{"name":"四月","leap":false,"start":"05-17","end":"06-14","terms":[{"n":"小满","t":"qi"},{"n":"芒种","t":"jie"}]},{"name":"五月","leap":false,"start":"06-15","end":"07-13","terms":[{"n":"夏至","t":"qi"},{"n":"小暑","t":"jie"}]},{"name":"六月","leap":false,"start":"07-14","end":"08-12","terms":[{"n":"大暑","t":"qi"},{"n":"立秋","t":"jie"}]},{"name":"七月","leap":false,"start":"08-13","end":"09-10","terms":[{"n":"处暑","t":"qi"},{"n":"白露","t":"jie"}]},{"name":"八月","leap":false,"start":"09-11","end":"10-09","terms":[{"n":"秋分","t":"qi"},{"n":"寒露","t":"jie"}]},{"name":"九月","leap":false,"start":"10-10","end":"11-08","terms":[{"n":"霜降","t":"qi"},{"n":"立冬","t":"jie"}]},{"name":"十月","leap":false,"start":"11-09","end":"12-08","terms":[{"n":"小雪","t":"qi"},{"n":"大雪","t":"jie"}]},{"name":"十一月","leap":false,"start":"12-09","end":"01-07","terms":[{"n":"冬至","t":"qi"},{"n":"小寒","t":"jie"}]},{"name":"十二月","leap":false,"start":"01-08","end":"02-05","terms":[{"n":"大寒","t":"qi"},{"n":"立春","t":"jie"}]}],"2028":[{"name":"正月","leap":false,"start":"01-26","end":"02-23","terms":[{"n":"立春","t":"jie"},{"n":"雨水","t":"qi"}]},{"name":"二月","leap":false,"start":"02-24","end":"03-24","terms":[{"n":"惊蛰","t":"jie"},{"n":"春分","t":"qi"}]},{"name":"三月","leap":false,"start":"03-25","end":"04-23","terms":[{"n":"清明","t":"jie"},{"n":"谷雨","t":"qi"}]},{"name":"四月","leap":false,"start":"04-24","end":"05-22","terms":[{"n":"立夏","t":"jie"},{"n":"小满","t":"qi"}]},{"name":"五月","leap":false,"start":"05-23","end":"06-20","terms":[{"n":"芒种","t":"jie"},{"n":"夏至","t":"qi"}]},{"name":"闰五月","leap":true,"start":"06-21","end":"07-19","terms":[{"n":"小暑","t":"jie"}]},{"name":"六月","leap":false,"start":"07-20","end":"08-18","terms":[{"n":"大暑","t":"qi"},{"n":"立秋","t":"jie"}]},{"name":"七月","leap":false,"start":"08-19","end":"09-16","terms":[{"n":"处暑","t":"qi"},{"n":"白露","t":"jie"}]},{"name":"八月","leap":false,"start":"09-17","end":"10-16","terms":[{"n":"秋分","t":"qi"},{"n":"寒露","t":"jie"}]},{"name":"九月","leap":false,"start":"10-17","end":"11-14","terms":[{"n":"霜降","t":"qi"},{"n":"立冬","t":"jie"}]},{"name":"十月","leap":false,"start":"11-15","end":"12-14","terms":[{"n":"小雪","t":"qi"},{"n":"大雪","t":"jie"}]},{"name":"十一月","leap":false,"start":"12-15","end":"01-13","terms":[{"n":"冬至","t":"qi"},{"n":"小寒","t":"jie"}]},{"name":"十二月","leap":false,"start":"01-14","end":"02-12","terms":[{"n":"大寒","t":"qi"},{"n":"立春","t":"jie"}]}],"2031":[{"name":"正月","leap":false,"start":"01-23","end":"02-20","terms":[{"n":"立春","t":"jie"},{"n":"雨水","t":"qi"}]},{"name":"二月","leap":false,"start":"02-21","end":"03-22","terms":[{"n":"惊蛰","t":"jie"},{"n":"春分","t":"qi"}]},{"name":"三月","leap":false,"start":"03-23","end":"04-20","terms":[{"n":"清明","t":"jie"},{"n":"谷雨","t":"qi"}]},{"name":"闰三月","leap":true,"start":"04-21","end":"05-19","terms":[{"n":"立夏","t":"jie"}]},{"name":"四月","leap":false,"start":"05-20","end":"06-18","terms":[{"n":"小满","t":"qi"},{"n":"芒种","t":"jie"}]},{"name":"五月","leap":false,"start":"06-19","end":"07-17","terms":[{"n":"夏至","t":"qi"},{"n":"小暑","t":"jie"}]},{"name":"六月","leap":false,"start":"07-18","end":"08-16","terms":[{"n":"大暑","t":"qi"},{"n":"立秋","t":"jie"}]},{"name":"七月","leap":false,"start":"08-17","end":"09-15","terms":[{"n":"处暑","t":"qi"},{"n":"白露","t":"jie"}]},{"name":"八月","leap":false,"start":"09-16","end":"10-14","terms":[{"n":"秋分","t":"qi"},{"n":"寒露","t":"jie"}]},{"name":"九月","leap":false,"start":"10-15","end":"11-13","terms":[{"n":"霜降","t":"qi"},{"n":"立冬","t":"jie"}]},{"name":"十月","leap":false,"start":"11-14","end":"12-13","terms":[{"n":"小雪","t":"qi"},{"n":"大雪","t":"jie"}]},{"name":"十一月","leap":false,"start":"12-14","end":"01-12","terms":[{"n":"冬至","t":"qi"},{"n":"小寒","t":"jie"}]},{"name":"十二月","leap":false,"start":"01-13","end":"02-10","terms":[{"n":"大寒","t":"qi"},{"n":"立春","t":"jie"}]}]};

var LEAP_CAP = {
  "2025": '乙巳年从 2025-01-29 到 2026-02-16，共 13 个月。闰六月里只有立秋、没有处暑，所以闰在六月之后；这一年还跨了两个立春，是「双春年」。',
  "2026": '丙午年从 2026-02-17 到 2027-02-05，12 个月，没有闰月——每个农历月都分到了一个中气。',
  "2028": '戊申年从 2028-01-26 到 2029-02-12，共 13 个月。闰五月里只有小暑、没有大暑，所以闰在五月之后；这一年同样跨了两个立春。',
  "2031": '辛亥年从 2031-01-23 到 2032-02-10，共 13 个月。闰三月里只有立夏、没有小满，所以闰在三月之后。'
};

function renderLeap(y){
  var data = LEAP[y], strip = document.getElementById('leapStrip'), cap = document.getElementById('leapCap');
  if(!strip || !data) return;
  strip.innerHTML = data.map(function(m){
    var tags = m.terms.map(function(t){
      return '<span class="' + (t.t === 'qi' ? 'qi' : '') + '">' + t.n + '</span>';
    }).join('');
    return '<div class="lm' + (m.leap ? ' leap' : '') + '">'
      + (m.leap ? '<span class="lm-flag">无中气 · 置闰</span>' : '')
      + '<div class="lm-name">' + m.name + '</div>'
      + '<div class="lm-date">' + m.start + ' — ' + m.end + '</div>'
      + '<div class="lm-terms">' + tags + '</div></div>';
  }).join('');
  cap.innerHTML = LEAP_CAP[y] || '';
}

function initLeap(){
  var sw = document.getElementById('leapSwitch');
  if(!sw) return;
  renderLeap(2025);
  if(sw.dataset.bound) return;
  sw.dataset.bound = '1';
  sw.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('button') : null;
    if(!b) return;
    $$('#leapSwitch button').forEach(function(x){ x.classList.toggle('on', x === b); });
    renderLeap(+b.dataset.y);
  });
}

/* ---------------- 干支：立春换年 ---------------- */
var GZ = {
  2024:{sf:21, lc:15, a:{gz:'癸卯',z:'兔'}, b:{gz:'甲辰',z:'龙'}, def:17},
  2025:{sf:9,  lc:14, a:{gz:'甲辰',z:'龙'}, b:{gz:'乙巳',z:'蛇'}, def:11},
  2026:{sf:28, lc:15, a:{gz:'乙巳',z:'蛇'}, b:{gz:'丙午',z:'马'}, def:20},
  2027:{sf:17, lc:15, a:{gz:'丙午',z:'马'}, b:{gz:'丁未',z:'羊'}, def:16},
  2028:{sf:6,  lc:15, a:{gz:'丁未',z:'羊'}, b:{gz:'戊申',z:'猴'}, def:10},
  2029:{sf:24, lc:15, a:{gz:'戊申',z:'猴'}, b:{gz:'己酉',z:'鸡'}, def:20}
};
var gzYear = 2024;

function gzDate(off){ return new Date(2020, 0, 20 + off); }

function renderGz(y, off){
  var d = GZ[y];
  if(!d) return;
  gzYear = y;
  var total = 29;
  var range = document.getElementById('gzRange');
  if(range) range.value = off;

  var lunarB = d.sf / total * 100, gzB = d.lc / total * 100;
  var bl = document.getElementById('gzBarLunar'), bg = document.getElementById('gzBarGz');
  if(bl) bl.innerHTML = '<i style="left:0;width:' + lunarB + '%">' + d.a.gz + d.a.z + '年</i>'
    + '<i class="nx" style="left:' + lunarB + '%;width:' + (100 - lunarB) + '%">' + d.b.gz + d.b.z + '年</i>';
  if(bg) bg.innerHTML = '<i style="left:0;width:' + gzB + '%">' + d.a.gz + d.a.z + '年</i>'
    + '<i class="nx" style="left:' + gzB + '%;width:' + (100 - gzB) + '%">' + d.b.gz + d.b.z + '年</i>';

  var ml = document.getElementById('gzMonths');
  if(ml){
    ml.innerHTML = [0,6,12,18,24,29].map(function(o){
      var t = gzDate(o);
      return '<span style="left:' + (o / total * 100) + '%">' + (t.getMonth() + 1) + '/' + t.getDate() + '</span>';
    }).join('');
  }

  var dt = gzDate(off);
  var lun = off >= d.sf ? d.b : d.a;
  var gz  = off >= d.lc ? d.b : d.a;
  var note = (lun.gz === gz.gz)
    ? '这天两套年历都还在 <em>' + lun.z + '年</em>，再拖几天就能看到它们分岔。'
    : '这天出生：按农历属 <em>' + lun.z + '</em>，按干支属 <em>' + gz.z + '</em>。';
  var rd = document.getElementById('gzRead');
  if(rd) rd.innerHTML = '<span class="gr-date">' + (dt.getMonth() + 1) + '月' + dt.getDate() + '日</span>'
    + '<span>农历 <b>' + lun.gz + lun.z + '年</b></span>'
    + '<span>干支 <b>' + gz.gz + gz.z + '年</b></span>'
    + '<p class="gr-note">' + note + '</p>';

  var axis = document.getElementById('gzAxis'), cur = document.getElementById('gzCursor');
  if(axis && cur){ var pad = parseFloat(getComputedStyle(axis).paddingLeft) || 72; cur.style.left = (pad + (off / total) * (axis.clientWidth - pad)) + 'px'; }
}

function initGz(){
  var sw = document.getElementById('gzSwitch');
  if(!sw) return;
  renderGz(2024, GZ[2024].def);
  if(sw.dataset.bound) return;
  sw.dataset.bound = '1';
  sw.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('button') : null;
    if(!b) return;
    $$('#gzSwitch button').forEach(function(x){ x.classList.toggle('on', x === b); });
    renderGz(+b.dataset.y, GZ[+b.dataset.y].def);
  });
  var range = document.getElementById('gzRange');
  if(range) range.addEventListener('input', function(){ renderGz(gzYear, +range.value); });
  window.addEventListener('resize', function(){
    var r = document.getElementById('gzRange');
    if(r) renderGz(gzYear, +r.value);
  });
}

/* ---------------- 五音：宫商角徵羽 ---------------- */
var WUYIN = [
  {n:'宫', lu:0, s:'1'},
  {n:'商', lu:2, s:'2'},
  {n:'角', lu:4, s:'3'},
  {n:'徵', lu:7, s:'5'},
  {n:'羽', lu:9, s:'6'}
];

function buildWuyin(){
  var row = document.getElementById('wuRow');
  if(!row) return;
  row.innerHTML = WUYIN.map(function(w){
    var o = LULV[w.lu];
    return '<button type="button" class="wu-btn" data-lu="' + w.lu + '">'
      + '<b>' + w.n + '</b><em>' + o.n + ' · 简谱 ' + w.s + '</em><i>' + o.hz + ' Hz</i></button>';
  }).join('');
  row.onclick = function(e){
    var b = e.target.closest ? e.target.closest('.wu-btn') : null;
    if(b) luSelect(+b.dataset.lu, true);
  };
  var pb = document.getElementById('wuPlay'), timers = [];
  if(pb) pb.onclick = function(){
    timers.forEach(function(t){ clearTimeout(t); });
    timers = [];
    WUYIN.forEach(function(w, k){
      timers.push(setTimeout(function(){ luSelect(w.lu, true); }, k * 560));
    });
  };
}
