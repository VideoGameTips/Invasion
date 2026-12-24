// The Chinese words of this game. Every text it shows is looked up here while the language of
// sushigamelab.com is Chinese (docs/game-standard.md there). A line that is missing stays English.
(() => {
  const cities = {
    'Kinshasa': '金沙萨', 'Nairobi': '内罗毕', 'Lagos': '拉各斯', 'Cairo': '开罗', 'Istanbul': '伊斯坦布尔', 'Rome': '罗马',
    'Delhi': '德里', 'London': '伦敦', 'Tokyo': '东京', 'New York': '纽约', 'São Paulo': '圣保罗', 'Sydney': '悉尼',
  };
  for (const [name, zh] of Object.entries(cities)) cities[name.toUpperCase()] = zh;      // the game writes them both ways

  window.Sushi?.words({
    ...cities,
    'DR Congo': '刚果（金）', 'Kenya': '肯尼亚', 'Nigeria': '尼日利亚', 'Egypt': '埃及', 'Türkiye': '土耳其', 'Italy': '意大利',
    'India': '印度', 'UK': '英国', 'Japan': '日本', 'USA': '美国', 'Brazil': '巴西', 'Australia': '澳大利亚',
    '17 million': '1700 万', '4.9 million': '490 万', '15 million': '1500 万', '21 million': '2100 万', '2.8 million': '280 万', '33 million': '3300 万',
    '9 million': '900 万', '37 million': '3700 万', '8 million': '800 万', '12 million': '1200 万', '5 million': '500 万',

    // the story at the beginning: every line is a text of its own
    'Last Stand — A Zombie Outbreak Story': '丧尸入侵', 'LAST STAND': '丧尸入侵', 'A zombie outbreak story.': '守住最后的城市',
    'DAY {0}': '第 {0} 天', '[ click to continue ]': '[ 点一下继续 ]', '[ click to begin ]': '[ 点一下开始 ]', '[ click to go on with your war ]': '[ 点一下接着玩 ]',
    'Kinshasa, DR Congo': '刚果（金），金沙萨', 'A nurse at Mama Yemo Hospital reports patients': '医院里的一个护士报告说，', 'with unusual aggression and bite wounds.': '有些病人特别凶，身上还有咬伤。', 'She is the first victim.': '她成了第一个受害的人。',
    'Central Africa': '非洲中部', 'The WHO declares a Public Health Emergency.': '世界卫生组织宣布：情况紧急。', 'Hospitals overwhelmed. Communications failing.': '医院挤满了人，电话也打不通。', 'The dead do not stay dead.': '倒下的人，又站了起来。',
    'Worldwide': '全世界', 'The infection crosses every ocean.': '病毒越过了每一片大海。', 'Borders close. Governments collapse.': '国境关了，政府垮了。', 'Panic spreads faster than the virus.': '害怕比病毒跑得还快。',
    'UN Rapid Response Command': '联合国快速反应司令部', 'You command the last organized military force.': '你指挥着最后一支军队。', 'Deploy your soldiers. Defend the remaining cities.': '派出士兵，守住剩下的城市。', 'Save what can be saved.': '能救多少，就救多少。',

    // the world map
    'Fallen: {0} · Saved: {1} · Under Attack: {2}': '失守：{0} · 守住：{1} · 被攻击：{2}',
    'UNDER ATTACK': '正在被攻击', 'FALLEN': '失守了', 'SAVED': '守住了',
    '▼ Click the pulsing red city (Kinshasa) to defend it ▼': '▼ 点闪红光的城市（金沙萨），去守住它 ▼', '▼ Click a red city to defend it ▼': '▼ 点一座红色的城市，去守住它 ▼',
    'Quiet for now. The zombies reach {city} on day {0}.': '现在没事。丧尸第 {0} 天到{city}。', 'Click a fallen city to take it back': '点一座失守的城市，把它夺回来', 'Every city is saved': '每座城市都守住了',
    'Drag map to pan · Scroll to zoom': '拖动地图看别处 · 滚轮放大缩小',

    // a city, before you go in
    '{country} — Population: {people}': '{country} — 人口 {people}', 'DEPLOY FORCES': '派兵去守', 'BACK TO MAP': '回地图', 'TAKE IT BACK': '夺回来',
    'The outbreak started here. Three blocks from Mama Yemo Hospital.\nStreets choked with smoke. Screams from every alley.\nHold the line. Buy time for the evacuation.': '一切从这里开始，离那家医院只有三条街。\n街上全是烟，每条巷子里都有人在喊。\n守住防线，让大家有时间离开。',
    'The infected arrived from the south at dawn.\nThe Kenya Defence Force has set up checkpoints.\nProtect the evacuation corridor to the airport.': '天刚亮，丧尸从南边来了。\n肯尼亚军队已经设好了关卡。\n守住去机场的路。',
    '15 million souls crammed between lagoon and sea.\nThe horde came through the markets.\nStreets are narrow. Keep them bottlenecked.': '1500 万人挤在湖和海的中间。\n丧尸从市场冲了进来。\n街道很窄，把它们堵在路口。',
    'The pyramids watch over a dying city.\nAncient streets, narrow and winding, hide the infected.\nThe Nile cannot stop what is already across it.': '金字塔看着这座城市。\n老街又窄又弯，到处藏着丧尸。\n它们已经过了尼罗河。',
    'Where two continents meet, the dead do not stop.\nThe Bosphorus burns with abandoned ships.\nGuard the bridges. They are all that remains.': '这里连着两个大洲，丧尸不会停下。\n海峡里，没人的船在燃烧。\n守住大桥，只剩下它们了。',
    'The Eternal City. It was never meant to end like this.\nThe Vatican has fallen silent.\nHold them at the Colosseum.': '罗马叫「永恒之城」，不该这样结束。\n梵蒂冈已经没有声音了。\n在斗兽场挡住它们。',
    '33 million. No army can hold them all.\nEvery street, every rooftop. The infected are everywhere.\nMake them pay for each block.': '这里有 3300 万人，没有军队能全部挡住。\n每条街、每个屋顶都有丧尸。\n一条街也别白白让给它们。',
    'The Thames is full of the dead.\nParliament stands empty. The King was evacuated hours ago.\nHold the Tower Bridge perimeter until the ferries arrive.': '泰晤士河里全是丧尸。\n议会空了，国王几小时前就走了。\n守住塔桥，等渡船来。',
    'The most populous city on Earth — and it is all infected.\nNeon signs flicker over rivers of the dead.\nThe JSDF makes its final stand here.': '世界上人最多的城市，全被感染了。\n霓虹灯还在闪，下面都是丧尸。\n日本军队在这里守最后一道防线。',
    "Manhattan is an island of the dead.\nThe Statue of Liberty is silhouetted against burning skyscrapers.\nThis is humanity's last major city.": '曼哈顿成了丧尸岛。\n自由女神的后面，高楼在燃烧。\n这是人类最后一座大城市。',
    'The favelas were overrun in hours.\nHelicopters circle over a sea of infected.\nNo air evac. You hold, or you die.': '几个小时，山坡上的房子就全丢了。\n直升机在一大片丧尸上面转。\n飞机接不走人，只能守住。',
    'The last fortress. Oceans were supposed to protect us.\nThey did not.\nIf Sydney falls, humanity is finished.': '最后的堡垒。本来以为大海能保护我们，\n可是没有。\n悉尼要是丢了，人类就完了。',

    // defending it
    'Rifleman': '步枪兵', 'Standard infantry': '普通士兵', 'Sniper': '狙击手', 'Long range': '打得远', 'MG Nest': '机枪', 'Rapid fire': '打得快', 'Artillery': '大炮', 'AOE': '炸一大片', 'Cancel': '不放了', 'Key {0}': '按 {0} 键',
    'DEFENDING: {city}': '正在守：{city}', 'Select a soldier below, then click a building to deploy': '先在下面选士兵，再点一栋楼放上去', 'Placing: {who} (${0}) — ESC to cancel': '正在放：{who}（${0}）— 按 ESC 不放了',
    'Gold': '金币', 'Lives': '命', 'Wave': '第几波', 'Zombies': '丧尸', 'Next wave': '下一波', '{0}s': '{0} 秒', 'WAVE {0}': '第 {0} 波来了', 'WAVE {0} CLEARED': '第 {0} 波打完了',
    'Somebody stands here': '这里有人了', 'Pick a soldier below first': '先在下面选一个士兵', 'Not on the road': '不能放在路上', 'Not enough gold': '金币不够',
    '2× speed': '两倍速', 'Pause': '暂停', 'PAUSED': '暂停了', 'GO ON': '接着打', 'LEAVE THE CITY': '离开这里', 'Leave now and this city stays under attack.\nYou can come back and start it again.': '现在离开，这座城还会被攻击。\n你可以再回来，从头守它。',
    'SPAWN': '丧尸从这来', 'DANGER ZONE': '别让它们到这', 'BOSS': '大头目',

    // how it went
    'CITY SAVED': '城市守住了', 'CITY LOST': '城市失守了', '{city}, {country}': '{country}，{city}', 'RETURN TO WORLD MAP': '回世界地图', 'TRY AGAIN': '再来一次', 'Waves held: {0} of {1}': '守住了 {0} 波，一共 {1} 波',
    'Your forces held the line.\nThe survivors have been evacuated.\nOne more city stands against the tide.': '你的士兵守住了防线。\n活下来的人都离开了。\n又多了一座站着的城市。',
    'The city has fallen.\nThe infected pour through the streets.\nThe outbreak spreads further.': '城市丢了。\n丧尸冲进了大街。\n它们还会去更多的地方。',

    // every city has had its fight
    'THE WORLD IS SAVED': '世界得救了', 'THE LAST CITY HAS FOUGHT': '每座城都打过了', 'Cities saved: {0} of {1}': '守住了 {0} 座城，一共 {1} 座', 'LOOK AT THE MAP': '看看地图',
    'Twelve cities. Not one was given up.\nThe streets are quiet again.\nThank you, Commander.': '十二座城，一座也没丢。\n街上又安静了。\n谢谢你，指挥官。',
    'The cities you saved are still standing.\nThe others can be taken back:\nclick a fallen city on the map.': '你守住的城市都还在。\n丢掉的也能夺回来：\n在地图上点失守的城市。',
    'New war': '重新开始', 'START A NEW WAR': '重新开始', 'START A NEW WAR?': '重新开始吗？', 'NO, GO ON': '不，接着玩', 'START AGAIN': '重新开始',
    'All twelve cities begin again from day 0.\nYour places on the rankings stay.': '十二座城都从第 0 天重新来。\n排行榜上的成绩还在。',
  });
})();
