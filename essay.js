// Each pair contains an English paragraph and its Chinese reading version.
const chapters = [
{
 id:'price', year:'1945', page:261, title:['Where the line ends','折线的尽头'],
 quote:'米市每石伪币七万元，起〔近〕半月中，竟狂涨至七十万元，尚有价无货。',
 text:[
 ['Zhouzhuang is a water town in Kunshan County, eastern China. During the Japanese occupation, a resident named Zhu Runcang recorded what he saw and heard. Among accounts of raids and requisitions, he kept writing down the price of rice.',
 '周庄是江苏昆山县南部的一座水乡小镇。日军占领期间，住在镇上的朱润苍记下了自己的见闻。在一段又一段关于搜掠与征收的文字之间，他总会停下来，记一笔米价。'],
 ['For my first digital edition of his account, I plotted those prices. I liked being able to click a point and find its source. But my favorite feature had a blind spot, one comma beyond the highest point.',
 '我第一次把《贞丰八年血泪录》做成网站时，把这些数字画成了折线。最让我得意的是，点一下就能找到数字的出处。可这个功能漏掉了一件事，就在最高点之后的那个逗号后面。'],
 ['On page 261, the price of a <i>dan</i> (石, pronounced dàn), a traditional unit of grain volume, climbs from 70,000 to 700,000 yuan in roughly half a month. Then come five characters, <span lang="zh">尚有价无货</span>. I would translate them as “even then, there was a price but no rice to be had.” My chart had room for both numbers. Where could I put “even then”?',
 '第261页写道，近半个月里，每石米从七万元暴涨到七十万元。接着是五个字，“尚有价无货”。我把它译作“even then, there was a price but no rice to be had”。两个数字在图上都有位置，可是“尚”字该放在哪里？'],
 ['A price invites me to imagine an exchange. Someone brings money and leaves with rice. Reading back from that comma, I find a town where officials could still collect grain while a customer with cash could leave empty-handed.',
 '一个价格让我想象一次买卖。有人带够钱，买了米回家。从那个逗号往前读，我看到一个仍有人能征到米、手持钱币的人却可能空手回家的镇子。']
 ]},
{
 id:'ledger', year:'1937–45', page:238, title:['What counts as a price?','哪些数字算米价？'],
 text:[
 ['In the winter of 1937 Zhu calls things cheap. Rice, he says, was especially cheap, about four yuan and six or seven <i>jiao</i> per <i>dan</i>. My first chart put the dot at 4.65. That extra decimal place belonged to me. Zhu had left a little space between six and seven.',
 '1937年冬天，朱润苍写物价很低，米尤其便宜，每石不过“四元六七角左右”。我的第一张图把点放在4.65。多出来的那一位小数是我加的。原文在六角和七角之间留了一点余地。'],
 ['In 1938 he specifies brown japonica rice. In 1939 he names white rice. Later he labels money with the character <span lang="zh">伪</span>, a judgment on the issuing authority that disappears when every entry ends in “yuan.” The last two dots come from one sentence. The line made them look like separate observations.',
 '一条线还藏着别的决定。1938年他写糙粳，1939年写白米。后来他用“伪”字标记货币。如果每项都只写“元”，他对发行当局的判断就不见了。曲线最陡的一段，两端的数字甚至出自同一句话。画成线，它们就像两次独立记录。'],
 ['My first chart left 1942 blank. On page 254 I found the number I had missed, tucked into an account of extortion. Rice had reached 500 yuan per <i>dan</i>. Further down the page, Zhu records an order to exchange <i>fabi</i> for reserve notes.',
 '第一版图表里，1942年是空的。翻到第254页，我在一段关于勒索的记述末尾，找到了被漏掉的数字。“米市价已涨至五百元一石。”沿着同一页再往下读，朱润苍又写到禁用法币、改用储备券的命令。'],
 ['In 1943, about 500 again. The earlier sentence leaves the currency unnamed. The later one specifies <span lang="zh">伪币</span>. If I joined those dots, a reader might see a year of stable prices. I have left them separate.',
 '1943年，又是五百元左右。前一句没写币种，后一句明写“伪币”。连起这两个点，读者很可能看到一整年的价格平稳。于是，这一版我把点分开了。']
 ]},
{
 id:'orders', year:'1943', page:256, title:['Two prices on one page','同一页上的两个价格'],
 quote:'米价上涨不已，每石伪币五百元左右。<br>⋯⋯<br>指定本区应勒解二万石，每石规定贬价一百七十元',
 text:[
 ['Page 256 offers a choice that the ledger conceals. A short entry puts rice at around 500 yuan per <i>dan</i>. A few lines down, another figure appears, 170 yuan per <i>dan</i>. I entered only the first. Why leave out a price that Zhu gives so precisely?',
 '第256页有一个账簿没有呈现的选择。一则短记说每石米约五百元。往下几行，又出现了每石一百七十元。我只录了前一个。为什么偏偏舍掉那个写得这么准确的价格？'],
 ['The verb beside 170 is <span lang="zh">规定</span>, “to stipulate.” The occupation authorities ordered the district to deliver 20,000 <i>dan</i> of military rice. Local officials divided the quota among administrative units. The same measure that let Zhu report what rice cost now let an office specify what it would pay. Subtracting the two figures would give a satisfyingly exact answer to a question the page leaves open. We have no matched pair of transactions on the same day.',
 '一百七十元旁边的动词是“规定”。占领当局要求本区缴纳两万石军米，地方官员按保摊派。同一个“石”，既能用来记一地的行情，也能用来规定当局支付的价钱。把两数相减可以得到一个很精确的答案，可这一页并没有给我们同一天可以配对的两笔交易。'],
 ['A grain control notice in <i>Shen Bao</i> lists Yifeng and Hengsheng under “Wujiang, Zhouzhuang Town.” I can now name two businesses in a town where Zhu often writes simply “rice merchants.” I cannot say that either firm collected this quota. The notice lists names. Zhu describes an order. Even their Octobers require care, since the newspaper uses the Gregorian calendar and Zhu dates his account by the lunar calendar.',
 '《申报》一则米粮统制通告在“吴江周庄镇”名下列有义丰、恒昇。朱润苍往往只写“米行”，现在我知道了两个商号的名字。至于是否有哪一家承办了这次征收，我无从断定。通告列出商号，朱润苍记下命令。即使同为十月，也要留心报纸用公历，朱的记述用农历。']
 ]},
{
 id:'passage', year:'1944', page:258, title:['What the map lets through','图上通行的水路'],
 quote:'迫令米行不许买卖米粮，专事采办军米，民间食米不准搬运，四栅进出口船只带有米粮，被敌伪军查见，即予没收，或作军米价解行。',
 text:[
 ['In the lower left corner of a 1934 Kunshan guide map, the legend teaches the traveler to distinguish a railway from a large river and a large river from a small one. Trace a line with a finger. Nothing on the paper asks what the traveler is carrying.',
 '1934年《崑山》交通图的左下角，图例教旅行者辨别铁路、大河和小河。手指沿着一条线走，纸上没有任何地方会问旅客带了什么。'],
 ['On page 258, the contents of a boat matter. Zhu reports that rice merchants had to procure military grain exclusively. He follows the prohibition on civilian transport with a sentence about boats passing through the town’s four barriers. If inspectors found rice aboard, they could confiscate it or take it at the military grain rate. The price set in an office has followed us onto the water.',
 '到了第258页，船里装的东西却至关重要。朱润苍写米行只能采办军米。“民间食米不准搬运”之后，写的是经过四栅的船。若被查出带米，米可能被没收，也可能按军米价处理。先前在公文里读到的定价方式，就这样跟到了水面上。'],
 ['I cannot locate those four barriers on this regional map. Drawing them in would make the guide look more knowledgeable about wartime Zhouzhuang than it is. What I can compare is the question each document answers. The guide helps a traveler ask where a route goes. Zhu makes me ask whether the rice will arrive with the boat.',
 '我无法用这张区域图定位四栅。把它们标上去，会让这本指南显得比实际更了解战时周庄。可以比较的是两份材料各自回答的问题。指南帮助旅客找到路通往哪里；朱润苍让我追问，船到了，米还在不在船上？']
 ]},
{
 id:'measure', year:'1945', page:262, title:['Money in hand','持钱欲求升米'],
 quote:'结果凑集四十余石交付了事。其时米行全部停业，各粮食铺亦皆乏货应市，持钱欲求升米，往往难以购到。',
 text:[
 ['A page after the figure of 700,000, a demand for fifty <i>dan</i> arrives. An appeal to prosperous households falls short. Under renewed threats, local leaders collect from households across the town and hand over more than forty <i>dan</i>. In the very next sentence, the rice shops are closed.',
 '七十万元之后翻过一页，有人索要五十石白米。向殷实人家筹募未能如愿。再次受到威逼后，地方上按户收取，交出四十余石。紧接着的下一句，米行全部停业。'],
 ['Zhu changes the unit. Someone holding money wants a <i>sheng</i>, a much smaller measure, and often cannot buy even that. I want to keep his “often.” It leaves room for occasions on which someone did find rice. It also prevents me from turning “no rice to be had” into a claim that every grain had disappeared from Zhouzhuang.',
 '朱润苍换了单位。一个手里拿着钱的人想买一升，小得多的量，却“往往”买不到。我想留下“往往”二字。它为偶尔有人买到米留下余地，也提醒我不能把“有价无货”读成周庄连一粒米都没有了。'],
 ['Zhu explains in his 1946 preface that he went back through his wartime records after the surrender and put them in order. I read his account in a printing from 1984. Now I have made another arrangement, lifting sentences out of their years and putting them beside a map and a list of prices. My choices are easiest to see in what I ask a reader to do last.',
 '朱润苍在1946年的自序中说，战后他把八年见闻“逐帙考订成篇”。我读到的是1984年的刊印本。现在，我又做了一次编排，从不同年份抽出句子，放在地图和价目旁。我做了什么选择，看最后请读者做什么就很清楚。'],
 ['Turn back one page. Read past the price, past the comma, to the households eating wheat and husks. Zhu ends that entry with <span lang="zh">笔之心酸</span>. “It hurts to write this down.” At the end of my graph there was a number. At the end of his entry there is a hand trying to write.',
 '往回翻一页。读过价格，读过逗号，读到那些靠面麦和糠粞充饥的人家。朱润苍在这则记述的末尾写下“笔之心酸”。我的图画到最后，是一个数字。他的这段话写到最后，我们看见一只还在努力写下去的手。']
 ]}
];
