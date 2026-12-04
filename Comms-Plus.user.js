// ==UserScript==
// @name         Comms-Plus
// @namespace    eaglewing.torn.commsplus
// @version      0.14.0
// @description  emoji.gg emotes, ready-made blocks, templates and a pre-post check for the Torn forum and mail, and an emoji picker for every chat.
// @updateURL    https://raw.githubusercontent.com/Eaglewing91/comms-plus/main/Comms-Plus.user.js
// @downloadURL  https://raw.githubusercontent.com/Eaglewing91/comms-plus/main/Comms-Plus.user.js
// @author       Eaglewing [571041]
// @match        https://www.torn.com/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      raw.githubusercontent.com
// @connect      emoji.gg
// ==/UserScript==

/*
 * Terms of use
 * | Data Storage          | Only locally: recent emoji, your blocks and templates, and emoji.gg's list (daily).        |
 * | Data Sharing          | Nobody. Nothing about you is sent anywhere; GitHub / emoji.gg only see a plain request for the  |
 * |                       | public emote list, like visiting a site. emoji.gg terms: https://emoji.gg/terms            |
 * | Purpose of Use        | Public community tools [emoji for posts and messages]                                      |
 * | Key Storage & Sharing | No API key used.                                                                           |
 * | Key Access Level      | None.                                                                                      |
 *
 * Compliance notes
 * - No Torn API calls and no requests to Torn. Reads only the page you are viewing.
 * - Emoji: a press puts one emoji into the post, mail or chat box you are writing, like typing it. You post or
 *   send yourself. Nothing is ever submitted by the script.
 * - Blocks and Check: a press puts one styled block into the post, or checks / tidies the post's own HTML in the
 *   editor. Only the editor you are writing in changes; nothing is sent.
 * - Templates (mail only): save the mail (and its subject) you are writing and fill it back in later with one press.
 *   Shared template codes are cleaned to the HTML Torn allows before use. Nothing is sent.
 * - Outside sites (flag for review):
 *   - Emote list, at most once a day: a copy of emoji.gg's public list kept in this script's GitHub repo
 *     (raw.githubusercontent.com or cdn.jsdelivr.net), or emoji.gg itself (https://emoji.gg/api/) if that fails.
 *     No key, nothing sent. The emote pictures load from emoji.gg's own image server, and a
 *     picked emote goes into your post as a link to that picture. Emotes in emoji.gg's NSFW category are left out.
 *
 * Credits
 * - Emoji names and search words: gemoji by GitHub (MIT).
 * - Block designs and Torn's HTML rules: "The Torn HTML Handbook" forum guide by zachwozn.
 * - Emotes: emoji.gg and the people who made and submitted them. They stay on emoji.gg; the script only links to them.
 */

const DATA = {"every":{"Smileys & Emotion":"😀\tgrinning smile happy face\n😃\tsmiley happy joy haha grinning face with big eyes\n😄\tsmile happy joy laugh pleased grinning face with smiling eye\n😁\tgrin beaming face with smiling eyes\n😆\tlaughing satisfied happy haha grinning squinting face\n😅\tsweat smile hot grinning face with sweat\n🤣\trofl lol laughing rolling on the floor\n😂\tjoy tears face with of\n🙂\tslightly smiling face slightly smiling face\n🙃\tupside down face upside down face\n🫠\tmelting face sarcasm dread melting face\n😉\twink flirt winking face\n😊\tblush proud smiling face with eyes\n😇\tinnocent angel smiling face with halo\n🥰\tsmiling face with three hearts love smiling face with hearts\n😍\theart eyes love crush smiling face with heart eyes\n🤩\tstar struck eyes star struck\n😘\tkissing heart flirt face blowing kiss\n😗\tkissing face\n☺️\trelaxed blush pleased smiling face\n😚\tkissing closed eyes kissing face with closed eyes\n😙\tkissing smiling eyes kissing face with smiling eyes\n🥲\tsmiling face with tear smiling face with tear\n😋\tyum tongue lick face savoring food\n😛\tstuck out tongue face with tongue\n😜\tstuck out tongue winking eye prank silly winking face with t\n🤪\tzany face goofy wacky zany face\n😝\tstuck out tongue closed eyes prank squinting face with tongu\n🤑\tmoney mouth face rich money mouth face\n🤗\thugs smiling face with open hands\n🤭\thand over mouth quiet whoops face with hand over mouth\n🫢\tface with open eyes and hand over mouth gasp shock face with\n🫣\tface with peeking eye face with peeking eye\n🤫\tshushing face silence quiet shushing face\n🤔\tthinking face\n🫡\tsaluting face respect saluting face\n🤐\tzipper mouth face silence hush zipper mouth face\n🤨\traised eyebrow suspicious face with raised eyebrow\n😐\tneutral face meh neutral face\n😑\texpressionless face\n😶\tno mouth mute silence face without mouth\n🫥\tdotted line face invisible dotted line face\n😶‍🌫️\tface in clouds face in clouds\n😏\tsmirk smug smirking face\n😒\tunamused meh face\n🙄\troll eyes face with rolling eyes\n😬\tgrimacing face\n😮‍💨\tface exhaling face exhaling\n🤥\tlying face liar lying face\n🫨\tshaking face shock shaking face\n😌\trelieved whew face\n😔\tpensive face\n😪\tsleepy tired face\n🤤\tdrooling face drooling face\n😴\tsleeping zzz face\n😷\tmask sick ill face with medical\n🤒\tface with thermometer sick face with thermometer\n🤕\tface with head bandage hurt face with head bandage\n🤢\tnauseated face sick barf disgusted nauseated face\n🤮\tvomiting face barf sick face vomiting\n🤧\tsneezing face achoo sick sneezing face\n🥵\thot face heat sweating hot face\n🥶\tcold face freezing ice cold face\n🥴\twoozy face groggy woozy face\n😵\tdizzy face face with crossed out eyes\n😵‍💫\tface with spiral eyes face with spiral eyes\n🤯\texploding head mind blown exploding head\n🤠\tcowboy hat face cowboy hat face\n🥳\tpartying face celebration birthday partying face\n🥸\tdisguised face disguised face\n😎\tsunglasses cool smiling face with\n🤓\tnerd face geek glasses nerd face\n🧐\tmonocle face face with monocle\n😕\tconfused face\n🫤\tface with diagonal mouth confused face with diagonal mouth\n😟\tworried nervous face\n🙁\tslightly frowning face slightly frowning face\n☹️\tfrowning face frowning face\n😮\topen mouth surprise impressed wow face with open mouth\n😯\thushed silence speechless face\n😲\tastonished amazed gasp face\n😳\tflushed face\n🥺\tpleading face puppy eyes pleading face\n🥹\tface holding back tears tears gratitude face holding back\n😦\tfrowning face with open mouth\n😧\tanguished stunned face\n😨\tfearful scared shocked oops face\n😰\tcold sweat nervous anxious face with sweat\n😥\tdisappointed relieved phew sweat nervous sad but relieved fa\n😢\tcry sad tear crying face\n😭\tsob sad cry bawling loudly crying face\n😱\tscream horror shocked face screaming in fear\n😖\tconfounded face\n😣\tpersevere struggling persevering face\n😞\tdisappointed sad face\n😓\tsweat downcast face with\n😩\tweary tired face\n😫\ttired face upset whine tired face\n🥱\tyawning face yawning face\n😤\ttriumph smug face with steam from nose\n😡\trage pout angry enraged face\n😠\tangry mad annoyed face\n🤬\tcursing face foul face with symbols on mouth\n😈\tsmiling imp devil evil horns smiling face with\n👿\timp angry devil evil horns face with\n💀\tskull dead danger poison\n☠️\tskull and crossbones danger pirate skull and crossbones\n💩\thankey poop shit crap pile of poo\n🤡\tclown face clown face\n👹\tjapanese ogre monster ogre\n👺\tjapanese goblin goblin\n👻\tghost halloween\n👽\talien ufo\n👾\tspace invader game retro alien monster\n🤖\trobot\n😺\tsmiley cat grinning cat\n😸\tsmile cat grinning cat with smiling eyes\n😹\tjoy cat cat with tears of joy\n😻\theart eyes cat smiling cat with heart eyes\n😼\tsmirk cat cat with wry smile\n😽\tkissing cat kissing cat\n🙀\tscream cat horror weary cat\n😿\tcrying cat face sad tear crying cat\n😾\tpouting cat pouting cat\n🙈\tsee no evil monkey blind ignore see no evil\n🙉\thear no evil monkey deaf hear no evil\n🙊\tspeak no evil monkey mute hush speak no evil\n💌\tlove letter email envelope love letter\n💘\tcupid love heart with arrow\n💝\tgift heart chocolates heart with ribbon\n💖\tsparkling heart sparkling heart\n💗\theartpulse growing heart\n💓\theartbeat beating heart\n💞\trevolving hearts revolving hearts\n💕\ttwo hearts two hearts\n💟\theart decoration heart decoration\n❣️\theavy heart exclamation heart exclamation\n💔\tbroken heart broken heart\n❤️‍🔥\theart on fire heart on fire\n❤️‍🩹\tmending heart mending heart\n❤️\theart love red\n🩷\tpink heart pink heart\n🧡\torange heart orange heart\n💛\tyellow heart yellow heart\n💚\tgreen heart green heart\n💙\tblue heart blue heart\n🩵\tlight blue heart light blue heart\n💜\tpurple heart purple heart\n🤎\tbrown heart brown heart\n🖤\tblack heart black heart\n🩶\tgrey heart grey heart\n🤍\twhite heart white heart\n💋\tkiss lipstick mark\n💯\t100 score perfect hundred points\n💢\tanger angry symbol\n💥\tboom collision explode\n💫\tdizzy star\n💦\tsweat drops water workout sweat droplets\n💨\tdash wind blow fast dashing away\n🕳️\thole\n💬\tspeech balloon comment speech balloon\n👁️‍🗨️\teye speech bubble eye in speech bubble\n🗨️\tleft speech bubble left speech bubble\n🗯️\tright anger bubble right anger bubble\n💭\tthought balloon thinking thought balloon\n💤\tzzz sleeping","People & Body":"👋\twave goodbye waving hand\n🤚\traised back of hand raised back of hand\n🖐️\traised hand with fingers splayed hand with fingers splayed\n✋\thand raised hand highfive stop raised\n🖖\tvulcan salute prosper spock vulcan salute\n🫱\trightwards hand rightwards hand\n🫲\tleftwards hand leftwards hand\n🫳\tpalm down hand palm down hand\n🫴\tpalm up hand palm up hand\n🫷\tleftwards pushing hand leftwards pushing hand\n🫸\trightwards pushing hand rightwards pushing hand\n👌\tok hand ok hand\n🤌\tpinched fingers pinched fingers\n🤏\tpinching hand pinching hand\n✌️\tvictory peace hand\n🤞\tcrossed fingers luck hopeful crossed fingers\n🫰\thand with index finger and thumb crossed hand with index fin\n🤟\tlove you gesture love you gesture\n🤘\tmetal sign of the horns\n🤙\tcall me hand call me hand\n👈\tpoint left backhand index pointing left\n👉\tpoint right backhand index pointing right\n👆\tpoint up 2 backhand index pointing up\n🖕\tmiddle finger fu middle finger\n👇\tpoint down backhand index pointing down\n☝️\tpoint up index pointing up\n🫵\tindex pointing at the viewer index pointing at the viewer\n👍\t+1 thumbsup approve ok thumbs up\n👎\t-1 thumbsdown disapprove bury thumbs down\n✊\tfist raised fist power raised\n👊\tfist oncoming facepunch punch attack oncoming fist\n🤛\tfist left left facing fist\n🤜\tfist right right facing fist\n👏\tclap praise applause clapping hands\n🙌\traised hands hooray raising hands\n🫶\theart hands love heart hands\n👐\topen hands open hands\n🤲\tpalms up together palms up together\n🤝\thandshake deal\n🙏\tpray please hope wish folded hands\n✍️\twriting hand writing hand\n💅\tnail care beauty manicure nail polish\n🤳\tselfie\n💪\tmuscle flex bicep strong workout flexed biceps\n🦾\tmechanical arm mechanical arm\n🦿\tmechanical leg mechanical leg\n🦵\tleg\n🦶\tfoot\n👂\tear hear sound listen\n🦻\tear with hearing aid ear with hearing aid\n👃\tnose smell\n🧠\tbrain\n🫀\tanatomical heart anatomical heart\n🫁\tlungs\n🦷\ttooth\n🦴\tbone\n👀\teyes look see watch\n👁️\teye\n👅\ttongue taste\n👄\tlips kiss mouth\n🫦\tbiting lip biting lip\n👶\tbaby child newborn\n🧒\tchild\n👦\tboy child\n👧\tgirl child\n🧑\tadult person\n👱\tblond haired person person blond hair\n👨\tman mustache father dad\n🧔\tbearded person person beard\n🧔‍♂️\tman beard man beard\n🧔‍♀️\twoman beard woman beard\n👨‍🦰\tred haired man man red hair\n👨‍🦱\tcurly haired man man curly hair\n👨‍🦳\twhite haired man man white hair\n👨‍🦲\tbald man man bald\n👩\twoman girls\n👩‍🦰\tred haired woman woman red hair\n🧑‍🦰\tperson red hair person red hair\n👩‍🦱\tcurly haired woman woman curly hair\n🧑‍🦱\tperson curly hair person curly hair\n👩‍🦳\twhite haired woman woman white hair\n🧑‍🦳\tperson white hair person white hair\n👩‍🦲\tbald woman woman bald\n🧑‍🦲\tperson bald person bald\n👱‍♀️\tblond haired woman blonde woman woman blond hair\n👱‍♂️\tblond haired man man blond hair\n🧓\tolder adult older person\n👴\tolder man old man\n👵\tolder woman old woman\n🙍\tfrowning person person frowning\n🙍‍♂️\tfrowning man man frowning\n🙍‍♀️\tfrowning woman woman frowning\n🙎\tpouting face person pouting\n🙎‍♂️\tpouting man man pouting\n🙎‍♀️\tpouting woman woman pouting\n🙅\tno good stop halt denied person gesturing no\n🙅‍♂️\tno good man ng man stop halt denied man gesturing no\n🙅‍♀️\tno good woman ng woman stop halt denied woman gesturing no\n🙆\tok person person gesturing ok\n🙆‍♂️\tok man man gesturing ok\n🙆‍♀️\tok woman woman gesturing ok\n💁\ttipping hand person information desk person person tipping h\n💁‍♂️\ttipping hand man sassy man information man tipping hand\n💁‍♀️\ttipping hand woman sassy woman information woman tipping han\n🙋\traising hand person raising hand\n🙋‍♂️\traising hand man man raising hand\n🙋‍♀️\traising hand woman woman raising hand\n🧏\tdeaf person deaf person\n🧏‍♂️\tdeaf man deaf man\n🧏‍♀️\tdeaf woman deaf woman\n🙇\tbow respect thanks person bowing\n🙇‍♂️\tbowing man respect thanks man bowing\n🙇‍♀️\tbowing woman respect thanks woman bowing\n🤦\tfacepalm person facepalming\n🤦‍♂️\tman facepalming man facepalming\n🤦‍♀️\twoman facepalming woman facepalming\n🤷\tshrug person shrugging\n🤷‍♂️\tman shrugging man shrugging\n🤷‍♀️\twoman shrugging woman shrugging\n🧑‍⚕️\thealth worker health worker\n👨‍⚕️\tman health worker doctor nurse man health worker\n👩‍⚕️\twoman health worker doctor nurse woman health worker\n🧑‍🎓\tstudent\n👨‍🎓\tman student graduation man student\n👩‍🎓\twoman student graduation woman student\n🧑‍🏫\tteacher\n👨‍🏫\tman teacher school professor man teacher\n👩‍🏫\twoman teacher school professor woman teacher\n🧑‍⚖️\tjudge\n👨‍⚖️\tman judge justice man judge\n👩‍⚖️\twoman judge justice woman judge\n🧑‍🌾\tfarmer\n👨‍🌾\tman farmer man farmer\n👩‍🌾\twoman farmer woman farmer\n🧑‍🍳\tcook\n👨‍🍳\tman cook chef man cook\n👩‍🍳\twoman cook chef woman cook\n🧑‍🔧\tmechanic\n👨‍🔧\tman mechanic man mechanic\n👩‍🔧\twoman mechanic woman mechanic\n🧑‍🏭\tfactory worker factory worker\n👨‍🏭\tman factory worker man factory worker\n👩‍🏭\twoman factory worker woman factory worker\n🧑‍💼\toffice worker office worker\n👨‍💼\tman office worker business man office worker\n👩‍💼\twoman office worker business woman office worker\n🧑‍🔬\tscientist\n👨‍🔬\tman scientist research man scientist\n👩‍🔬\twoman scientist research woman scientist\n🧑‍💻\ttechnologist\n👨‍💻\tman technologist coder man technologist\n👩‍💻\twoman technologist coder woman technologist\n🧑‍🎤\tsinger\n👨‍🎤\tman singer rockstar man singer\n👩‍🎤\twoman singer rockstar woman singer\n🧑‍🎨\tartist\n👨‍🎨\tman artist painter man artist\n👩‍🎨\twoman artist painter woman artist\n🧑‍✈️\tpilot\n👨‍✈️\tman pilot man pilot\n👩‍✈️\twoman pilot woman pilot\n🧑‍🚀\tastronaut\n👨‍🚀\tman astronaut space man astronaut\n👩‍🚀\twoman astronaut space woman astronaut\n🧑‍🚒\tfirefighter\n👨‍🚒\tman firefighter man firefighter\n👩‍🚒\twoman firefighter woman firefighter\n👮\tpolice officer cop law police officer\n👮‍♂️\tpoliceman law cop man police officer\n👮‍♀️\tpolicewoman law cop woman police officer\n🕵️\tdetective sleuth\n🕵️‍♂️\tmale detective sleuth man detective\n🕵️‍♀️\tfemale detective sleuth woman detective\n💂\tguard\n💂‍♂️\tguardsman man guard\n💂‍♀️\tguardswoman woman guard\n🥷\tninja\n👷\tconstruction worker helmet construction worker\n👷‍♂️\tconstruction worker man helmet man construction worker\n👷‍♀️\tconstruction worker woman helmet woman construction worker\n🫅\tperson with crown person with crown\n🤴\tprince crown royal\n👸\tprincess crown royal\n👳\tperson with turban person wearing turban\n👳‍♂️\tman with turban man wearing turban\n👳‍♀️\twoman with turban woman wearing turban\n👲\tman with gua pi mao person with skullcap\n🧕\twoman with headscarf hijab woman with headscarf\n🤵\tperson in tuxedo groom marriage wedding person in tuxedo\n🤵‍♂️\tman in tuxedo man in tuxedo\n🤵‍♀️\twoman in tuxedo woman in tuxedo\n👰\tperson with veil marriage wedding person with veil\n👰‍♂️\tman with veil man with veil\n👰‍♀️\twoman with veil bride with veil woman with veil\n🤰\tpregnant woman pregnant woman\n🫃\tpregnant man pregnant man\n🫄\tpregnant person pregnant person\n🤱\tbreast feeding nursing breast feeding\n👩‍🍼\twoman feeding baby woman feeding baby\n👨‍🍼\tman feeding baby man feeding baby\n🧑‍🍼\tperson feeding baby person feeding baby\n👼\tangel baby\n🎅\tsanta christmas claus\n🤶\tmrs claus santa mrs claus\n🧑‍🎄\tmx claus mx claus\n🦸\tsuperhero\n🦸‍♂️\tsuperhero man man superhero\n🦸‍♀️\tsuperhero woman woman superhero\n🦹\tsupervillain\n🦹‍♂️\tsupervillain man man supervillain\n🦹‍♀️\tsupervillain woman woman supervillain\n🧙\tmage wizard\n🧙‍♂️\tmage man wizard man mage\n🧙‍♀️\tmage woman wizard woman mage\n🧚\tfairy\n🧚‍♂️\tfairy man man fairy\n🧚‍♀️\tfairy woman woman fairy\n🧛\tvampire\n🧛‍♂️\tvampire man man vampire\n🧛‍♀️\tvampire woman woman vampire\n🧜\tmerperson\n🧜‍♂️\tmerman\n🧜‍♀️\tmermaid\n🧝\telf\n🧝‍♂️\telf man man elf\n🧝‍♀️\telf woman woman elf\n🧞\tgenie\n🧞‍♂️\tgenie man man genie\n🧞‍♀️\tgenie woman woman genie\n🧟\tzombie\n🧟‍♂️\tzombie man man zombie\n🧟‍♀️\tzombie woman woman zombie\n🧌\ttroll\n💆\tmassage spa person getting\n💆‍♂️\tmassage man spa man getting massage\n💆‍♀️\tmassage woman spa woman getting massage\n💇\thaircut beauty person getting\n💇‍♂️\thaircut man man getting haircut\n💇‍♀️\thaircut woman woman getting haircut\n🚶\twalking person\n🚶‍♂️\twalking man man walking\n🚶‍♀️\twalking woman woman walking\n🧍\tstanding person person standing\n🧍‍♂️\tstanding man man standing\n🧍‍♀️\tstanding woman woman standing\n🧎\tkneeling person person kneeling\n🧎‍♂️\tkneeling man man kneeling\n🧎‍♀️\tkneeling woman woman kneeling\n🧑‍🦯\tperson with probing cane person with white cane\n👨‍🦯\tman with probing cane man with white cane\n👩‍🦯\twoman with probing cane woman with white cane\n🧑‍🦼\tperson in motorized wheelchair person in motorized wheelchai\n👨‍🦼\tman in motorized wheelchair man in motorized wheelchair\n👩‍🦼\twoman in motorized wheelchair woman in motorized wheelchair\n🧑‍🦽\tperson in manual wheelchair person in manual wheelchair\n👨‍🦽\tman in manual wheelchair man in manual wheelchair\n👩‍🦽\twoman in manual wheelchair woman in manual wheelchair\n🏃\trunner running exercise workout marathon person\n🏃‍♂️\trunning man exercise workout marathon man running\n🏃‍♀️\trunning woman exercise workout marathon woman running\n💃\twoman dancing dancer dress woman dancing\n🕺\tman dancing dancer man dancing\n🕴️\tbusiness suit levitating person in suit levitating\n👯\tdancers bunny people with ears\n👯‍♂️\tdancing men bunny men with ears\n👯‍♀️\tdancing women bunny women with ears\n🧖\tsauna person steamy person in room\n🧖‍♂️\tsauna man steamy man in room\n🧖‍♀️\tsauna woman steamy woman in room\n🧗\tclimbing bouldering person\n🧗‍♂️\tclimbing man bouldering man climbing\n🧗‍♀️\tclimbing woman bouldering woman climbing\n🤺\tperson fencing person fencing\n🏇\thorse racing horse racing\n⛷️\tskier\n🏂\tsnowboarder\n🏌️\tgolfing person\n🏌️‍♂️\tgolfing man man golfing\n🏌️‍♀️\tgolfing woman woman golfing\n🏄\tsurfer person surfing\n🏄‍♂️\tsurfing man man surfing\n🏄‍♀️\tsurfing woman woman surfing\n🚣\trowboat person rowing boat\n🚣‍♂️\trowing man man rowing boat\n🚣‍♀️\trowing woman woman rowing boat\n🏊\tswimmer person swimming\n🏊‍♂️\tswimming man man swimming\n🏊‍♀️\tswimming woman woman swimming\n⛹️\tbouncing ball person basketball person bouncing ball\n⛹️‍♂️\tbouncing ball man basketball man man bouncing ball\n⛹️‍♀️\tbouncing ball woman basketball woman woman bouncing ball\n🏋️\tweight lifting gym workout person lifting weights\n🏋️‍♂️\tweight lifting man gym workout man lifting weights\n🏋️‍♀️\tweight lifting woman gym workout woman lifting weights\n🚴\tbicyclist person biking\n🚴‍♂️\tbiking man man biking\n🚴‍♀️\tbiking woman woman biking\n🚵\tmountain bicyclist person mountain biking\n🚵‍♂️\tmountain biking man man mountain biking\n🚵‍♀️\tmountain biking woman woman mountain biking\n🤸\tcartwheeling person\n🤸‍♂️\tman cartwheeling man cartwheeling\n🤸‍♀️\twoman cartwheeling woman cartwheeling\n🤼\twrestling people\n🤼‍♂️\tmen wrestling men wrestling\n🤼‍♀️\twomen wrestling women wrestling\n🤽\twater polo person playing water polo\n🤽‍♂️\tman playing water polo man playing water polo\n🤽‍♀️\twoman playing water polo woman playing water polo\n🤾\thandball person person playing handball\n🤾‍♂️\tman playing handball man playing handball\n🤾‍♀️\twoman playing handball woman playing handball\n🤹\tjuggling person person juggling\n🤹‍♂️\tman juggling man juggling\n🤹‍♀️\twoman juggling woman juggling\n🧘\tlotus position meditation person in lotus position\n🧘‍♂️\tlotus position man meditation man in lotus position\n🧘‍♀️\tlotus position woman meditation woman in lotus position\n🛀\tbath shower person taking\n🛌\tsleeping bed person in bed\n🧑‍🤝‍🧑\tpeople holding hands couple date people holding hands\n👭\ttwo women holding hands couple date women holding hands\n👫\tcouple date woman and man holding hands\n👬\ttwo men holding hands couple date men holding hands\n💏\tcouplekiss kiss\n👩‍❤️‍💋‍👨\tcouplekiss man woman kiss woman man\n👨‍❤️‍💋‍👨\tcouplekiss man man kiss man\n👩‍❤️‍💋‍👩\tcouplekiss woman woman kiss woman\n💑\tcouple with heart couple with heart\n👩‍❤️‍👨\tcouple with heart woman man couple with heart woman man\n👨‍❤️‍👨\tcouple with heart man man couple with heart man\n👩‍❤️‍👩\tcouple with heart woman woman couple with heart woman\n👪\tfamily home parents child\n👨‍👩‍👦\tfamily man woman boy family man woman boy\n👨‍👩‍👧\tfamily man woman girl family man woman girl\n👨‍👩‍👧‍👦\tfamily man woman girl boy family man woman girl boy\n👨‍👩‍👦‍👦\tfamily man woman boy boy family man woman boy\n👨‍👩‍👧‍👧\tfamily man woman girl girl family man woman girl\n👨‍👨‍👦\tfamily man man boy family man boy\n👨‍👨‍👧\tfamily man man girl family man girl\n👨‍👨‍👧‍👦\tfamily man man girl boy family man girl boy\n👨‍👨‍👦‍👦\tfamily man man boy boy family man boy\n👨‍👨‍👧‍👧\tfamily man man girl girl family man girl\n👩‍👩‍👦\tfamily woman woman boy family woman boy\n👩‍👩‍👧\tfamily woman woman girl family woman girl\n👩‍👩‍👧‍👦\tfamily woman woman girl boy family woman girl boy\n👩‍👩‍👦‍👦\tfamily woman woman boy boy family woman boy\n👩‍👩‍👧‍👧\tfamily woman woman girl girl family woman girl\n👨‍👦\tfamily man boy family man boy\n👨‍👦‍👦\tfamily man boy boy family man boy\n👨‍👧\tfamily man girl family man girl\n👨‍👧‍👦\tfamily man girl boy family man girl boy\n👨‍👧‍👧\tfamily man girl girl family man girl\n👩‍👦\tfamily woman boy family woman boy\n👩‍👦‍👦\tfamily woman boy boy family woman boy\n👩‍👧\tfamily woman girl family woman girl\n👩‍👧‍👦\tfamily woman girl boy family woman girl boy\n👩‍👧‍👧\tfamily woman girl girl family woman girl\n🗣️\tspeaking head speaking head\n👤\tbust in silhouette user bust in silhouette\n👥\tbusts in silhouette users group team busts in silhouette\n🫂\tpeople hugging people hugging\n👣\tfootprints feet tracks","Animals & Nature":"🐵\tmonkey face monkey face\n🐒\tmonkey\n🦍\tgorilla\n🦧\torangutan\n🐶\tdog pet face\n🐕\tdog2 dog\n🦮\tguide dog guide dog\n🐕‍🦺\tservice dog service dog\n🐩\tpoodle dog\n🐺\twolf\n🦊\tfox face fox\n🦝\traccoon\n🐱\tcat pet face\n🐈\tcat2 cat\n🐈‍⬛\tblack cat black cat\n🦁\tlion\n🐯\ttiger face\n🐅\ttiger2 tiger\n🐆\tleopard\n🐴\thorse face\n🫎\tmoose canada\n🫏\tdonkey mule\n🐎\tracehorse speed horse\n🦄\tunicorn\n🦓\tzebra\n🦌\tdeer\n🦬\tbison\n🐮\tcow face\n🐂\tox\n🐃\twater buffalo water buffalo\n🐄\tcow2 cow\n🐷\tpig face\n🐖\tpig2 pig\n🐗\tboar\n🐽\tpig nose pig nose\n🐏\tram\n🐑\tsheep ewe\n🐐\tgoat\n🐪\tdromedary camel desert camel\n🐫\tcamel two hump\n🦙\tllama\n🦒\tgiraffe\n🐘\telephant\n🦣\tmammoth\n🦏\trhinoceros\n🦛\thippopotamus\n🐭\tmouse face\n🐁\tmouse2 mouse\n🐀\trat\n🐹\thamster pet\n🐰\trabbit bunny face\n🐇\trabbit2 rabbit\n🐿️\tchipmunk\n🦫\tbeaver\n🦔\thedgehog\n🦇\tbat\n🐻\tbear\n🐻‍❄️\tpolar bear polar bear\n🐨\tkoala\n🐼\tpanda face panda\n🦥\tsloth\n🦦\totter\n🦨\tskunk\n🦘\tkangaroo\n🦡\tbadger\n🐾\tfeet paw prints paw prints\n🦃\tturkey thanksgiving\n🐔\tchicken\n🐓\trooster\n🐣\thatching chick hatching chick\n🐤\tbaby chick baby chick\n🐥\thatched chick front facing baby chick\n🐦\tbird\n🐧\tpenguin\n🕊️\tdove peace\n🦅\teagle\n🦆\tduck\n🦢\tswan\n🦉\towl\n🦤\tdodo\n🪶\tfeather\n🦩\tflamingo\n🦚\tpeacock\n🦜\tparrot\n🪽\twing fly\n🐦‍⬛\tblack bird black bird\n🪿\tgoose honk\n🐸\tfrog\n🐊\tcrocodile\n🐢\tturtle slow\n🦎\tlizard\n🐍\tsnake\n🐲\tdragon face dragon face\n🐉\tdragon\n🦕\tsauropod dinosaur\n🦖\tt-rex dinosaur rex\n🐳\twhale sea spouting\n🐋\twhale2 whale\n🐬\tdolphin flipper\n🦭\tseal\n🐟\tfish\n🐠\ttropical fish tropical fish\n🐡\tblowfish\n🦈\tshark\n🐙\toctopus\n🐚\tshell sea beach spiral\n🪸\tcoral\n🪼\tjellyfish\n🐌\tsnail slow\n🦋\tbutterfly\n🐛\tbug\n🐜\tant\n🐝\tbee honeybee\n🪲\tbeetle\n🐞\tlady beetle bug lady beetle\n🦗\tcricket\n🪳\tcockroach\n🕷️\tspider\n🕸️\tspider web spider web\n🦂\tscorpion\n🦟\tmosquito\n🪰\tfly\n🪱\tworm\n🦠\tmicrobe germ\n💐\tbouquet flowers\n🌸\tcherry blossom flower spring cherry blossom\n💮\twhite flower white flower\n🪷\tlotus\n🏵️\trosette\n🌹\trose flower\n🥀\twilted flower wilted flower\n🌺\thibiscus\n🌻\tsunflower\n🌼\tblossom\n🌷\ttulip flower\n🪻\thyacinth\n🌱\tseedling plant\n🪴\tpotted plant potted plant\n🌲\tevergreen tree wood evergreen tree\n🌳\tdeciduous tree wood deciduous tree\n🌴\tpalm tree palm tree\n🌵\tcactus\n🌾\tear of rice sheaf of rice\n🌿\therb\n☘️\tshamrock\n🍀\tfour leaf clover luck four leaf clover\n🍁\tmaple leaf canada maple leaf\n🍂\tfallen leaf autumn fallen leaf\n🍃\tleaves leaf fluttering in wind\n🪹\tempty nest empty nest\n🪺\tnest with eggs nest with eggs\n🍄\tmushroom fungus","Food & Drink":"🍇\tgrapes\n🍈\tmelon\n🍉\twatermelon\n🍊\ttangerine orange mandarin\n🍋\tlemon\n🍌\tbanana fruit\n🍍\tpineapple\n🥭\tmango\n🍎\tapple red\n🍏\tgreen apple fruit green apple\n🍐\tpear\n🍑\tpeach\n🍒\tcherries fruit\n🍓\tstrawberry fruit\n🫐\tblueberries\n🥝\tkiwi fruit kiwi fruit\n🍅\ttomato\n🫒\tolive\n🥥\tcoconut\n🥑\tavocado\n🍆\teggplant aubergine\n🥔\tpotato\n🥕\tcarrot\n🌽\tcorn ear of\n🌶️\thot pepper spicy hot pepper\n🫑\tbell pepper bell pepper\n🥒\tcucumber\n🥬\tleafy green leafy green\n🥦\tbroccoli\n🧄\tgarlic\n🧅\tonion\n🥜\tpeanuts\n🫘\tbeans\n🌰\tchestnut\n🫚\tginger root ginger root\n🫛\tpea pod pea pod\n🍞\tbread toast\n🥐\tcroissant\n🥖\tbaguette bread baguette bread\n🫓\tflatbread\n🥨\tpretzel\n🥯\tbagel\n🥞\tpancakes\n🧇\twaffle\n🧀\tcheese wedge\n🍖\tmeat on bone meat on bone\n🍗\tpoultry leg meat chicken poultry leg\n🥩\tcut of meat cut of meat\n🥓\tbacon\n🍔\thamburger burger\n🍟\tfries french\n🍕\tpizza\n🌭\thotdog hot dog\n🥪\tsandwich\n🌮\ttaco\n🌯\tburrito\n🫔\ttamale\n🥙\tstuffed flatbread stuffed flatbread\n🧆\tfalafel\n🥚\tegg\n🍳\tfried egg breakfast cooking\n🥘\tshallow pan of food paella curry shallow pan of food\n🍲\tstew pot of food\n🫕\tfondue\n🥣\tbowl with spoon bowl with spoon\n🥗\tgreen salad green salad\n🍿\tpopcorn\n🧈\tbutter\n🧂\tsalt\n🥫\tcanned food canned food\n🍱\tbento box\n🍘\trice cracker rice cracker\n🍙\trice ball rice ball\n🍚\trice cooked\n🍛\tcurry rice\n🍜\tramen noodle steaming bowl\n🍝\tspaghetti pasta\n🍠\tsweet potato roasted sweet potato\n🍢\toden\n🍣\tsushi\n🍤\tfried shrimp tempura fried shrimp\n🍥\tfish cake fish cake with swirl\n🥮\tmoon cake moon cake\n🍡\tdango\n🥟\tdumpling\n🥠\tfortune cookie fortune cookie\n🥡\ttakeout box takeout box\n🦀\tcrab\n🦞\tlobster\n🦐\tshrimp\n🦑\tsquid\n🦪\toyster\n🍦\ticecream soft ice cream\n🍧\tshaved ice shaved ice\n🍨\tice cream ice cream\n🍩\tdoughnut\n🍪\tcookie\n🎂\tbirthday party cake\n🍰\tcake dessert shortcake\n🧁\tcupcake\n🥧\tpie\n🍫\tchocolate bar chocolate bar\n🍬\tcandy sweet\n🍭\tlollipop\n🍮\tcustard\n🍯\thoney pot honey pot\n🍼\tbaby bottle milk baby bottle\n🥛\tmilk glass glass of milk\n☕\tcoffee cafe espresso hot beverage\n🫖\tteapot\n🍵\ttea green breakfast teacup without handle\n🍶\tsake\n🍾\tchampagne bottle bubbly celebration with popping cork\n🍷\twine glass wine glass\n🍸\tcocktail drink glass\n🍹\ttropical drink summer vacation tropical drink\n🍺\tbeer drink mug\n🍻\tbeers drinks clinking beer mugs\n🥂\tclinking glasses cheers toast clinking glasses\n🥃\ttumbler glass whisky tumbler glass\n🫗\tpouring liquid pouring liquid\n🥤\tcup with straw cup with straw\n🧋\tbubble tea bubble tea\n🧃\tbeverage box beverage box\n🧉\tmate\n🧊\tice cube ice\n🥢\tchopsticks\n🍽️\tplate with cutlery dining dinner fork and knife with plate\n🍴\tfork and knife cutlery fork and knife\n🥄\tspoon\n🔪\thocho knife cut chop kitchen\n🫙\tjar\n🏺\tamphora","Activities":"🎃\tjack o lantern halloween jack lantern\n🎄\tchristmas tree christmas tree\n🎆\tfireworks festival celebration\n🎇\tsparkler\n🧨\tfirecracker\n✨\tsparkles shiny\n🎈\tballoon party birthday\n🎉\ttada hooray party popper\n🎊\tconfetti ball confetti ball\n🎋\ttanabata tree tanabata tree\n🎍\tbamboo pine decoration\n🎎\tdolls japanese\n🎏\tflags carp streamer\n🎐\twind chime wind chime\n🎑\trice scene moon viewing ceremony\n🧧\tred envelope red envelope\n🎀\tribbon\n🎁\tgift present birthday christmas wrapped\n🎗️\treminder ribbon reminder ribbon\n🎟️\ttickets admission\n🎫\tticket\n🎖️\tmedal military military medal\n🏆\ttrophy award contest winner\n🏅\tmedal sports gold winner sports medal\n🥇\t1st place medal gold 1st place medal\n🥈\t2nd place medal silver 2nd place medal\n🥉\t3rd place medal bronze 3rd place medal\n⚽\tsoccer sports ball\n⚾\tbaseball sports\n🥎\tsoftball\n🏀\tbasketball sports\n🏐\tvolleyball\n🏈\tfootball sports american\n🏉\trugby football rugby football\n🎾\ttennis sports\n🥏\tflying disc flying disc\n🎳\tbowling\n🏏\tcricket game cricket game\n🏑\tfield hockey field hockey\n🏒\tice hockey ice hockey\n🥍\tlacrosse\n🏓\tping pong ping pong\n🏸\tbadminton\n🥊\tboxing glove boxing glove\n🥋\tmartial arts uniform martial arts uniform\n🥅\tgoal net goal net\n⛳\tgolf flag in hole\n⛸️\tice skate skating ice skate\n🎣\tfishing pole and fish fishing pole\n🤿\tdiving mask diving mask\n🎽\trunning shirt with sash marathon running shirt\n🎿\tski skis\n🛷\tsled\n🥌\tcurling stone curling stone\n🎯\tdart target bullseye\n🪀\tyo yo yo\n🪁\tkite\n🔫\tgun shoot weapon water pistol\n🎱\t8ball pool billiards ball\n🔮\tcrystal ball fortune crystal ball\n🪄\tmagic wand magic wand\n🎮\tvideo game play controller console video game\n🕹️\tjoystick\n🎰\tslot machine slot machine\n🎲\tgame die dice gambling game die\n🧩\tjigsaw puzzle piece\n🧸\tteddy bear teddy bear\n🪅\tpinata pi ata\n🪩\tmirror ball disco party mirror ball\n🪆\tnesting dolls nesting dolls\n♠️\tspades spade suit\n♥️\thearts heart suit\n♦️\tdiamonds diamond suit\n♣️\tclubs club suit\n♟️\tchess pawn chess pawn\n🃏\tblack joker joker\n🀄\tmahjong red dragon\n🎴\tflower playing cards flower playing cards\n🎭\tperforming arts theater drama performing arts\n🖼️\tframed picture framed picture\n🎨\tart design paint artist palette\n🧵\tthread\n🪡\tsewing needle sewing needle\n🧶\tyarn\n🪢\tknot","Travel & Places":"🌍\tearth africa globe world international showing europe africa\n🌎\tearth americas globe world international showing americas\n🌏\tearth asia globe world international showing asia australia\n🌐\tglobe with meridians world global international globe with m\n🗺️\tworld map travel world map\n🗾\tjapan map of\n🧭\tcompass\n🏔️\tmountain snow snow capped mountain\n⛰️\tmountain\n🌋\tvolcano\n🗻\tmount fuji mount fuji\n🏕️\tcamping\n🏖️\tbeach umbrella beach with umbrella\n🏜️\tdesert\n🏝️\tdesert island desert island\n🏞️\tnational park national park\n🏟️\tstadium\n🏛️\tclassical building classical building\n🏗️\tbuilding construction building construction\n🧱\tbricks brick\n🪨\trock\n🪵\twood\n🛖\thut\n🏘️\thouses\n🏚️\tderelict house derelict house\n🏠\thouse\n🏡\thouse with garden house with garden\n🏢\toffice building\n🏣\tpost office japanese post office\n🏤\teuropean post office post office\n🏥\thospital\n🏦\tbank\n🏨\thotel\n🏩\tlove hotel love hotel\n🏪\tconvenience store convenience store\n🏫\tschool\n🏬\tdepartment store department store\n🏭\tfactory\n🏯\tjapanese castle japanese castle\n🏰\teuropean castle castle\n💒\twedding marriage\n🗼\ttokyo tower tokyo tower\n🗽\tstatue of liberty statue of liberty\n⛪\tchurch\n🕌\tmosque\n🛕\thindu temple hindu temple\n🕍\tsynagogue\n⛩️\tshinto shrine shinto shrine\n🕋\tkaaba\n⛲\tfountain\n⛺\ttent camping\n🌁\tfoggy karl\n🌃\tnight with stars night with stars\n🏙️\tcityscape skyline\n🌄\tsunrise over mountains sunrise over mountains\n🌅\tsunrise\n🌆\tcity sunset cityscape at dusk\n🌇\tcity sunrise sunset\n🌉\tbridge at night bridge at night\n♨️\thotsprings hot springs\n🎠\tcarousel horse carousel horse\n🛝\tplayground slide playground slide\n🎡\tferris wheel ferris wheel\n🎢\troller coaster roller coaster\n💈\tbarber pole\n🎪\tcircus tent circus tent\n🚂\tsteam locomotive train locomotive\n🚃\trailway car railway car\n🚄\tbullettrain side train high speed\n🚅\tbullettrain front train bullet\n🚆\ttrain2 train\n🚇\tmetro\n🚈\tlight rail light rail\n🚉\tstation\n🚊\ttram\n🚝\tmonorail\n🚞\tmountain railway mountain railway\n🚋\ttrain tram car\n🚌\tbus\n🚍\toncoming bus oncoming bus\n🚎\ttrolleybus\n🚐\tminibus\n🚑\tambulance\n🚒\tfire engine fire engine\n🚓\tpolice car police car\n🚔\toncoming police car oncoming police car\n🚕\ttaxi\n🚖\toncoming taxi oncoming taxi\n🚗\tcar red car automobile\n🚘\toncoming automobile oncoming automobile\n🚙\tblue car sport utility vehicle\n🛻\tpickup truck pickup truck\n🚚\ttruck delivery\n🚛\tarticulated lorry articulated lorry\n🚜\ttractor\n🏎️\tracing car racing car\n🏍️\tmotorcycle\n🛵\tmotor scooter motor scooter\n🦽\tmanual wheelchair manual wheelchair\n🦼\tmotorized wheelchair motorized wheelchair\n🛺\tauto rickshaw auto rickshaw\n🚲\tbike bicycle\n🛴\tkick scooter kick scooter\n🛹\tskateboard\n🛼\troller skate roller skate\n🚏\tbusstop bus stop\n🛣️\tmotorway\n🛤️\trailway track railway track\n🛢️\toil drum oil drum\n⛽\tfuelpump fuel pump\n🛞\twheel\n🚨\trotating light 911 emergency police car light\n🚥\ttraffic light horizontal traffic light\n🚦\tvertical traffic light semaphore vertical traffic light\n🛑\tstop sign stop sign\n🚧\tconstruction wip\n⚓\tanchor ship\n🛟\tring buoy life preserver ring buoy\n⛵\tboat sailboat\n🛶\tcanoe\n🚤\tspeedboat ship\n🛳️\tpassenger ship cruise passenger ship\n⛴️\tferry\n🛥️\tmotor boat motor boat\n🚢\tship\n✈️\tairplane flight\n🛩️\tsmall airplane flight small airplane\n🛫\tflight departure airplane departure\n🛬\tflight arrival airplane arrival\n🪂\tparachute\n💺\tseat\n🚁\thelicopter\n🚟\tsuspension railway suspension railway\n🚠\tmountain cableway mountain cableway\n🚡\taerial tramway aerial tramway\n🛰️\tartificial satellite orbit space satellite\n🚀\trocket ship launch\n🛸\tflying saucer ufo flying saucer\n🛎️\tbellhop bell bellhop bell\n🧳\tluggage\n⌛\thourglass time done\n⏳\thourglass flowing sand time hourglass not done\n⌚\twatch time\n⏰\talarm clock morning alarm clock\n⏱️\tstopwatch\n⏲️\ttimer clock timer clock\n🕰️\tmantelpiece clock mantelpiece clock\n🕛\tclock12 twelve clock\n🕧\tclock1230 twelve thirty\n🕐\tclock1 one clock\n🕜\tclock130 one thirty\n🕑\tclock2 two clock\n🕝\tclock230 two thirty\n🕒\tclock3 three clock\n🕞\tclock330 three thirty\n🕓\tclock4 four clock\n🕟\tclock430 four thirty\n🕔\tclock5 five clock\n🕠\tclock530 five thirty\n🕕\tclock6 six clock\n🕡\tclock630 six thirty\n🕖\tclock7 seven clock\n🕢\tclock730 seven thirty\n🕗\tclock8 eight clock\n🕣\tclock830 eight thirty\n🕘\tclock9 nine clock\n🕤\tclock930 nine thirty\n🕙\tclock10 ten clock\n🕥\tclock1030 ten thirty\n🕚\tclock11 eleven clock\n🕦\tclock1130 eleven thirty\n🌑\tnew moon new moon\n🌒\twaxing crescent moon waxing crescent moon\n🌓\tfirst quarter moon first quarter moon\n🌔\tmoon waxing gibbous moon waxing gibbous\n🌕\tfull moon full moon\n🌖\twaning gibbous moon waning gibbous moon\n🌗\tlast quarter moon last quarter moon\n🌘\twaning crescent moon waning crescent moon\n🌙\tcrescent moon night crescent moon\n🌚\tnew moon with face new moon face\n🌛\tfirst quarter moon with face first quarter moon face\n🌜\tlast quarter moon with face last quarter moon face\n🌡️\tthermometer\n☀️\tsunny weather sun\n🌝\tfull moon with face full moon face\n🌞\tsun with face summer sun with face\n🪐\tringed planet ringed planet\n⭐\tstar\n🌟\tstar2 glowing star\n🌠\tstars shooting star\n🌌\tmilky way milky way\n☁️\tcloud\n⛅\tpartly sunny weather cloud sun behind\n⛈️\tcloud with lightning and rain cloud with lightning and rain\n🌤️\tsun behind small cloud sun behind small cloud\n🌥️\tsun behind large cloud sun behind large cloud\n🌦️\tsun behind rain cloud sun behind rain cloud\n🌧️\tcloud with rain cloud with rain\n🌨️\tcloud with snow cloud with snow\n🌩️\tcloud with lightning cloud with lightning\n🌪️\ttornado\n🌫️\tfog\n🌬️\twind face wind face\n🌀\tcyclone swirl\n🌈\trainbow\n🌂\tclosed umbrella weather rain closed umbrella\n☂️\topen umbrella umbrella\n☔\tumbrella rain weather with drops\n⛱️\tparasol on ground beach umbrella umbrella on ground\n⚡\tzap lightning thunder high voltage\n❄️\tsnowflake winter cold weather\n☃️\tsnowman with snow winter christmas snowman\n⛄\tsnowman winter without snow\n☄️\tcomet\n🔥\tfire burn\n💧\tdroplet water\n🌊\tocean sea water wave","Objects":"👓\teyeglasses glasses\n🕶️\tdark sunglasses sunglasses\n🥽\tgoggles\n🥼\tlab coat lab coat\n🦺\tsafety vest safety vest\n👔\tnecktie shirt formal\n👕\tshirt tshirt\n👖\tjeans pants\n🧣\tscarf\n🧤\tgloves\n🧥\tcoat\n🧦\tsocks\n👗\tdress\n👘\tkimono\n🥻\tsari\n🩱\tone piece swimsuit one piece swimsuit\n🩲\tswim brief briefs\n🩳\tshorts\n👙\tbikini beach\n👚\twomans clothes woman clothes\n🪭\tfolding hand fan sensu folding hand fan\n👛\tpurse\n👜\thandbag bag\n👝\tpouch bag clutch\n🛍️\tshopping bags\n🎒\tschool satchel backpack\n🩴\tthong sandal thong sandal\n👞\tmans shoe shoe man\n👟\tathletic shoe sneaker sport running shoe\n🥾\thiking boot hiking boot\n🥿\tflat shoe flat shoe\n👠\thigh heel shoe high heeled\n👡\tsandal shoe woman\n🩰\tballet shoes ballet shoes\n👢\tboot woman\n🪮\thair pick hair pick\n👑\tcrown king queen royal\n👒\twomans hat woman hat\n🎩\ttophat hat classy top\n🎓\tmortar board education college university graduation cap\n🧢\tbilled cap billed cap\n🪖\tmilitary helmet military helmet\n⛑️\trescue worker helmet rescue worker helmet\n📿\tprayer beads prayer beads\n💄\tlipstick makeup\n💍\tring wedding marriage engaged\n💎\tgem diamond stone\n🔇\tmute sound volume muted speaker\n🔈\tspeaker low volume\n🔉\tsound volume speaker medium\n🔊\tloud sound volume speaker high\n📢\tloudspeaker announcement\n📣\tmega megaphone\n📯\tpostal horn postal horn\n🔔\tbell sound notification\n🔕\tno bell volume off bell with slash\n🎼\tmusical score musical score\n🎵\tmusical note musical note\n🎶\tnotes music musical\n🎙️\tstudio microphone podcast studio microphone\n🎚️\tlevel slider level slider\n🎛️\tcontrol knobs control knobs\n🎤\tmicrophone sing\n🎧\theadphones music earphones headphone\n📻\tradio podcast\n🎷\tsaxophone\n🪗\taccordion\n🎸\tguitar rock\n🎹\tmusical keyboard piano musical keyboard\n🎺\ttrumpet\n🎻\tviolin\n🪕\tbanjo\n🥁\tdrum\n🪘\tlong drum long drum\n🪇\tmaracas shaker\n🪈\tflute recorder\n📱\tiphone smartphone mobile phone\n📲\tcalling call incoming mobile phone with arrow\n☎️\tphone telephone\n📞\ttelephone receiver phone call telephone receiver\n📟\tpager\n📠\tfax machine\n🔋\tbattery power\n🪫\tlow battery low battery\n🔌\telectric plug electric plug\n💻\tcomputer desktop screen laptop\n🖥️\tdesktop computer desktop computer\n🖨️\tprinter\n⌨️\tkeyboard\n🖱️\tcomputer mouse computer mouse\n🖲️\ttrackball\n💽\tminidisc computer disk\n💾\tfloppy disk save floppy disk\n💿\tcd optical disk\n📀\tdvd\n🧮\tabacus\n🎥\tmovie camera film video movie camera\n🎞️\tfilm strip film frames\n📽️\tfilm projector film projector\n🎬\tclapper film board\n📺\ttv television\n📷\tcamera photo\n📸\tcamera flash photo camera with flash\n📹\tvideo camera video camera\n📼\tvhs videocassette\n🔍\tmag search zoom magnifying glass tilted left\n🔎\tmag right magnifying glass tilted right\n🕯️\tcandle\n💡\tbulb idea light\n🔦\tflashlight\n🏮\tizakaya lantern lantern red paper\n🪔\tdiya lamp diya lamp\n📔\tnotebook with decorative cover notebook with decorative cove\n📕\tclosed book closed book\n📖\tbook open book open\n📗\tgreen book green book\n📘\tblue book blue book\n📙\torange book orange book\n📚\tbooks library\n📓\tnotebook\n📒\tledger\n📃\tpage with curl page with curl\n📜\tscroll document\n📄\tpage facing up document page facing up\n📰\tnewspaper press\n🗞️\tnewspaper roll press rolled up newspaper\n📑\tbookmark tabs bookmark tabs\n🔖\tbookmark\n🏷️\tlabel tag\n💰\tmoneybag dollar cream money bag\n🪙\tcoin\n💴\tyen banknote\n💵\tdollar money banknote\n💶\teuro banknote\n💷\tpound banknote\n💸\tmoney with wings dollar money with wings\n💳\tcredit card subscription credit card\n🧾\treceipt\n💹\tchart increasing with yen\n✉️\tenvelope letter email\n📧\temail e-mail mail\n📨\tincoming envelope incoming envelope\n📩\tenvelope with arrow envelope with arrow\n📤\toutbox tray outbox tray\n📥\tinbox tray inbox tray\n📦\tpackage shipping\n📫\tmailbox closed with raised flag\n📪\tmailbox closed closed mailbox with lowered flag\n📬\tmailbox with mail open mailbox with raised flag\n📭\tmailbox with no mail open mailbox with lowered flag\n📮\tpostbox\n🗳️\tballot box ballot box with\n✏️\tpencil2 pencil\n✒️\tblack nib black nib\n🖋️\tfountain pen fountain pen\n🖊️\tpen\n🖌️\tpaintbrush\n🖍️\tcrayon\n📝\tmemo pencil document note\n💼\tbriefcase business\n📁\tfile folder directory file folder\n📂\topen file folder open file folder\n🗂️\tcard index dividers card index dividers\n📅\tdate calendar schedule\n📆\tcalendar schedule tear off\n🗒️\tspiral notepad spiral notepad\n🗓️\tspiral calendar spiral calendar\n📇\tcard index card index\n📈\tchart with upwards trend graph metrics chart increasing\n📉\tchart with downwards trend graph metrics chart decreasing\n📊\tbar chart stats metrics bar chart\n📋\tclipboard\n📌\tpushpin location\n📍\tround pushpin location round pushpin\n📎\tpaperclip\n🖇️\tpaperclips linked\n📏\tstraight ruler straight ruler\n📐\ttriangular ruler triangular ruler\n✂️\tscissors cut\n🗃️\tcard file box card file box\n🗄️\tfile cabinet file cabinet\n🗑️\twastebasket trash\n🔒\tlock security private locked\n🔓\tunlock security unlocked\n🔏\tlock with ink pen locked with pen\n🔐\tclosed lock with key security locked with key\n🔑\tkey lock password\n🗝️\told key old key\n🔨\thammer tool\n🪓\taxe\n⛏️\tpick\n⚒️\thammer and pick hammer and pick\n🛠️\thammer and wrench hammer and wrench\n🗡️\tdagger\n⚔️\tcrossed swords crossed swords\n💣\tbomb boom\n🪃\tboomerang\n🏹\tbow and arrow archery bow and arrow\n🛡️\tshield\n🪚\tcarpentry saw carpentry saw\n🔧\twrench tool\n🪛\tscrewdriver\n🔩\tnut and bolt nut and bolt\n⚙️\tgear\n🗜️\tclamp\n⚖️\tbalance scale balance scale\n🦯\tprobing cane white cane\n🔗\tlink\n⛓️\tchains\n🪝\thook\n🧰\ttoolbox\n🧲\tmagnet\n🪜\tladder\n⚗️\talembic\n🧪\ttest tube test tube\n🧫\tpetri dish petri dish\n🧬\tdna\n🔬\tmicroscope science laboratory investigate\n🔭\ttelescope\n📡\tsatellite signal antenna\n💉\tsyringe health hospital needle\n🩸\tdrop of blood drop of blood\n💊\tpill health medicine\n🩹\tadhesive bandage adhesive bandage\n🩼\tcrutch\n🩺\tstethoscope\n🩻\tx ray ray\n🚪\tdoor\n🛗\televator\n🪞\tmirror\n🪟\twindow\n🛏️\tbed\n🛋️\tcouch and lamp couch and lamp\n🪑\tchair\n🚽\ttoilet wc\n🪠\tplunger\n🚿\tshower bath\n🛁\tbathtub\n🪤\tmouse trap mouse trap\n🪒\trazor\n🧴\tlotion bottle lotion bottle\n🧷\tsafety pin safety pin\n🧹\tbroom\n🧺\tbasket\n🧻\troll of paper toilet roll of paper\n🪣\tbucket\n🧼\tsoap\n🫧\tbubbles\n🪥\ttoothbrush\n🧽\tsponge\n🧯\tfire extinguisher fire extinguisher\n🛒\tshopping cart shopping cart\n🚬\tsmoking cigarette\n⚰️\tcoffin funeral\n🪦\theadstone\n⚱️\tfuneral urn funeral urn\n🧿\tnazar amulet nazar amulet\n🪬\thamsa\n🗿\tmoyai stone moai\n🪧\tplacard\n🪪\tidentification card identification card","Symbols":"🏧\tatm sign\n🚮\tput litter in its place litter in bin sign\n🚰\tpotable water potable water\n♿\twheelchair accessibility symbol\n🚹\tmens men room\n🚺\twomens women room\n🚻\trestroom toilet\n🚼\tbaby symbol baby symbol\n🚾\twc toilet restroom water closet\n🛂\tpassport control passport control\n🛃\tcustoms\n🛄\tbaggage claim airport baggage claim\n🛅\tleft luggage left luggage\n⚠️\twarning wip\n🚸\tchildren crossing children crossing\n⛔\tno entry limit no entry\n🚫\tno entry sign block forbidden prohibited\n🚳\tno bicycles no bicycles\n🚭\tno smoking no smoking\n🚯\tdo not litter no littering\n🚱\tnon-potable water non potable water\n🚷\tno pedestrians no pedestrians\n📵\tno mobile phones no mobile phones\n🔞\tunderage no one under eighteen\n☢️\tradioactive\n☣️\tbiohazard\n⬆️\tarrow up up arrow\n↗️\tarrow upper right up right arrow\n➡️\tarrow right right arrow\n↘️\tarrow lower right down right arrow\n⬇️\tarrow down down arrow\n↙️\tarrow lower left down left arrow\n⬅️\tarrow left left arrow\n↖️\tarrow upper left up left arrow\n↕️\tarrow up down up down arrow\n↔️\tleft right arrow left right arrow\n↩️\tleftwards arrow with hook return right arrow curving left\n↪️\tarrow right hook left arrow curving right\n⤴️\tarrow heading up right arrow curving up\n⤵️\tarrow heading down right arrow curving down\n🔃\tarrows clockwise clockwise vertical arrows\n🔄\tarrows counterclockwise sync counterclockwise arrows button\n🔙\tback arrow\n🔚\tend arrow\n🔛\ton arrow\n🔜\tsoon arrow\n🔝\ttop arrow\n🛐\tplace of worship place of worship\n⚛️\tatom symbol atom symbol\n🕉️\tom\n✡️\tstar of david star of david\n☸️\twheel of dharma wheel of dharma\n☯️\tyin yang yin yang\n✝️\tlatin cross latin cross\n☦️\torthodox cross orthodox cross\n☪️\tstar and crescent star and crescent\n☮️\tpeace symbol peace symbol\n🕎\tmenorah\n🔯\tsix pointed star dotted six pointed star\n🪯\tkhanda\n♈\taries\n♉\ttaurus\n♊\tgemini\n♋\tcancer\n♌\tleo\n♍\tvirgo\n♎\tlibra\n♏\tscorpius scorpio\n♐\tsagittarius\n♑\tcapricorn\n♒\taquarius\n♓\tpisces\n⛎\tophiuchus\n🔀\ttwisted rightwards arrows shuffle tracks button\n🔁\trepeat loop button\n🔂\trepeat one repeat single button\n▶️\tarrow forward play button\n⏩\tfast forward fast forward button\n⏭️\tnext track button next track button\n⏯️\tplay or pause button play or pause button\n◀️\tarrow backward reverse button\n⏪\trewind fast reverse button\n⏮️\tprevious track button last track button\n🔼\tarrow up small upwards button\n⏫\tarrow double up fast up button\n🔽\tarrow down small downwards button\n⏬\tarrow double down fast down button\n⏸️\tpause button pause button\n⏹️\tstop button stop button\n⏺️\trecord button record button\n⏏️\teject button eject button\n🎦\tcinema film movie\n🔅\tlow brightness dim button\n🔆\thigh brightness bright button\n📶\tsignal strength wifi antenna bars\n🛜\twireless wifi\n📳\tvibration mode vibration mode\n📴\tmobile phone off mute off mobile phone\n♀️\tfemale sign female sign\n♂️\tmale sign male sign\n⚧️\ttransgender symbol transgender symbol\n✖️\theavy multiplication x multiply\n➕\theavy plus sign plus\n➖\theavy minus sign minus\n➗\theavy division sign divide\n🟰\theavy equals sign heavy equals sign\n♾️\tinfinity\n‼️\tbangbang double exclamation mark\n⁉️\tinterrobang exclamation question mark\n❓\tquestion confused red mark\n❔\tgrey question white question mark\n❕\tgrey exclamation white exclamation mark\n❗\texclamation heavy exclamation mark bang red mark\n〰️\twavy dash wavy dash\n💱\tcurrency exchange currency exchange\n💲\theavy dollar sign heavy dollar sign\n⚕️\tmedical symbol medical symbol\n♻️\trecycle environment green recycling symbol\n⚜️\tfleur de lis fleur de lis\n🔱\ttrident emblem\n📛\tname badge name badge\n🔰\tbeginner japanese symbol for\n⭕\thollow red circle\n✅\twhite check mark check mark button\n☑️\tballot box with check check box with\n✔️\theavy check mark check mark\n❌\tcross mark\n❎\tnegative squared cross mark cross mark button\n➰\tcurly loop curly loop\n➿\tloop double curly\n〽️\tpart alternation mark part alternation mark\n✳️\teight spoked asterisk eight spoked asterisk\n✴️\teight pointed black star eight pointed star\n❇️\tsparkle\n©️\tcopyright\n®️\tregistered\n™️\ttm trademark trade mark\n#️⃣\thash number keycap\n*️⃣\tasterisk keycap\n0️⃣\tzero keycap\n1️⃣\tone keycap\n2️⃣\ttwo keycap\n3️⃣\tthree keycap\n4️⃣\tfour keycap\n5️⃣\tfive keycap\n6️⃣\tsix keycap\n7️⃣\tseven keycap\n8️⃣\teight keycap\n9️⃣\tnine keycap\n🔟\tkeycap ten keycap 10\n🔠\tcapital abcd letters input latin uppercase\n🔡\tabcd input latin lowercase\n🔢\t1234 numbers input\n🔣\tsymbols input\n🔤\tabc alphabet input latin letters\n🅰️\tbutton blood type\n🆎\tab button blood type\n🅱️\tbutton blood type\n🆑\tcl button\n🆒\tcool button\n🆓\tfree button\nℹ️\tinformation source information\n🆔\tid button\nⓂ️\tcircled\n🆕\tnew fresh button\n🆖\tng button\n🅾️\to2 button blood type\n🆗\tok yes button\n🅿️\tparking button\n🆘\tsos help emergency button\n🆙\tup button\n🆚\tvs button\n🈁\tkoko japanese here button\n🈂️\tsa japanese service charge button\n🈷️\tu6708 japanese monthly amount button\n🈶\tu6709 japanese not free of charge button\n🈯\tu6307 japanese reserved button\n🉐\tideograph advantage japanese bargain button\n🈹\tu5272 japanese discount button\n🈚\tu7121 japanese free of charge button\n🈲\tu7981 japanese prohibited button\n🉑\taccept japanese acceptable button\n🈸\tu7533 japanese application button\n🈴\tu5408 japanese passing grade button\n🈳\tu7a7a japanese vacancy button\n㊗️\tcongratulations japanese button\n㊙️\tsecret japanese button\n🈺\tu55b6 japanese open for business button\n🈵\tu6e80 japanese no vacancy button\n🔴\tred circle red circle\n🟠\torange circle orange circle\n🟡\tyellow circle yellow circle\n🟢\tgreen circle green circle\n🔵\tlarge blue circle blue circle\n🟣\tpurple circle purple circle\n🟤\tbrown circle brown circle\n⚫\tblack circle black circle\n⚪\twhite circle white circle\n🟥\tred square red square\n🟧\torange square orange square\n🟨\tyellow square yellow square\n🟩\tgreen square green square\n🟦\tblue square blue square\n🟪\tpurple square purple square\n🟫\tbrown square brown square\n⬛\tblack large square black large square\n⬜\twhite large square white large square\n◼️\tblack medium square black medium square\n◻️\twhite medium square white medium square\n◾\tblack medium small square black medium small square\n◽\twhite medium small square white medium small square\n▪️\tblack small square black small square\n▫️\twhite small square white small square\n🔶\tlarge orange diamond large orange diamond\n🔷\tlarge blue diamond large blue diamond\n🔸\tsmall orange diamond small orange diamond\n🔹\tsmall blue diamond small blue diamond\n🔺\tsmall red triangle red triangle pointed up\n🔻\tsmall red triangle down red triangle pointed down\n💠\tdiamond shape with a dot inside diamond with dot\n🔘\tradio button radio button\n🔳\twhite square button white square button\n🔲\tblack square button black square button","Flags":"🏁\tcheckered flag milestone finish chequered flag\n🚩\ttriangular flag on post triangular flag\n🎌\tcrossed flags crossed flags\n🏴\tblack flag black flag\n🏳️\twhite flag white flag\n🏳️‍🌈\trainbow flag pride rainbow flag\n🏳️‍⚧️\ttransgender flag transgender flag\n🏴‍☠️\tpirate flag pirate flag\n🇦🇨\tascension island flag ascension island\n🇦🇩\tandorra flag\n🇦🇪\tunited arab emirates flag united arab emirates\n🇦🇫\tafghanistan flag\n🇦🇬\tantigua barbuda flag antigua barbuda\n🇦🇮\tanguilla flag\n🇦🇱\talbania flag\n🇦🇲\tarmenia flag\n🇦🇴\tangola flag\n🇦🇶\tantarctica flag\n🇦🇷\targentina flag\n🇦🇸\tamerican samoa flag american samoa\n🇦🇹\taustria flag\n🇦🇺\taustralia flag\n🇦🇼\taruba flag\n🇦🇽\taland islands flag land islands\n🇦🇿\tazerbaijan flag\n🇧🇦\tbosnia herzegovina flag bosnia herzegovina\n🇧🇧\tbarbados flag\n🇧🇩\tbangladesh flag\n🇧🇪\tbelgium flag\n🇧🇫\tburkina faso flag burkina faso\n🇧🇬\tbulgaria flag\n🇧🇭\tbahrain flag\n🇧🇮\tburundi flag\n🇧🇯\tbenin flag\n🇧🇱\tst barthelemy flag st barth lemy\n🇧🇲\tbermuda flag\n🇧🇳\tbrunei flag\n🇧🇴\tbolivia flag\n🇧🇶\tcaribbean netherlands flag caribbean netherlands\n🇧🇷\tbrazil flag\n🇧🇸\tbahamas flag\n🇧🇹\tbhutan flag\n🇧🇻\tbouvet island flag bouvet island\n🇧🇼\tbotswana flag\n🇧🇾\tbelarus flag\n🇧🇿\tbelize flag\n🇨🇦\tcanada flag\n🇨🇨\tcocos islands keeling flag cocos islands\n🇨🇩\tcongo kinshasa flag congo kinshasa\n🇨🇫\tcentral african republic flag central african republic\n🇨🇬\tcongo brazzaville flag congo brazzaville\n🇨🇭\tswitzerland flag\n🇨🇮\tcote divoire ivory flag te ivoire\n🇨🇰\tcook islands flag cook islands\n🇨🇱\tchile flag\n🇨🇲\tcameroon flag\n🇨🇳\tcn china flag\n🇨🇴\tcolombia flag\n🇨🇵\tclipperton island flag clipperton island\n🇨🇷\tcosta rica flag costa rica\n🇨🇺\tcuba flag\n🇨🇻\tcape verde flag cape verde\n🇨🇼\tcuracao flag cura ao\n🇨🇽\tchristmas island flag christmas island\n🇨🇾\tcyprus flag\n🇨🇿\tczech republic flag czechia\n🇩🇪\tde flag germany\n🇩🇬\tdiego garcia flag diego garcia\n🇩🇯\tdjibouti flag\n🇩🇰\tdenmark flag\n🇩🇲\tdominica flag\n🇩🇴\tdominican republic flag dominican republic\n🇩🇿\talgeria flag\n🇪🇦\tceuta melilla flag ceuta melilla\n🇪🇨\tecuador flag\n🇪🇪\testonia flag\n🇪🇬\tegypt flag\n🇪🇭\twestern sahara flag western sahara\n🇪🇷\teritrea flag\n🇪🇸\tes spain flag\n🇪🇹\tethiopia flag\n🇪🇺\teu european union flag european union\n🇫🇮\tfinland flag\n🇫🇯\tfiji flag\n🇫🇰\tfalkland islands flag falkland islands\n🇫🇲\tmicronesia flag\n🇫🇴\tfaroe islands flag faroe islands\n🇫🇷\tfr france french flag\n🇬🇦\tgabon flag\n🇬🇧\tgb uk flag british united kingdom\n🇬🇩\tgrenada flag\n🇬🇪\tgeorgia flag\n🇬🇫\tfrench guiana flag french guiana\n🇬🇬\tguernsey flag\n🇬🇭\tghana flag\n🇬🇮\tgibraltar flag\n🇬🇱\tgreenland flag\n🇬🇲\tgambia flag\n🇬🇳\tguinea flag\n🇬🇵\tguadeloupe flag\n🇬🇶\tequatorial guinea flag equatorial guinea\n🇬🇷\tgreece flag\n🇬🇸\tsouth georgia south sandwich islands flag south georgia sand\n🇬🇹\tguatemala flag\n🇬🇺\tguam flag\n🇬🇼\tguinea bissau flag guinea bissau\n🇬🇾\tguyana flag\n🇭🇰\thong kong flag hong kong sar china\n🇭🇲\theard mcdonald islands flag heard mcdonald islands\n🇭🇳\thonduras flag\n🇭🇷\tcroatia flag\n🇭🇹\thaiti flag\n🇭🇺\thungary flag\n🇮🇨\tcanary islands flag canary islands\n🇮🇩\tindonesia flag\n🇮🇪\tireland flag\n🇮🇱\tisrael flag\n🇮🇲\tisle of man flag isle of man\n🇮🇳\tindia flag\n🇮🇴\tbritish indian ocean territory flag british indian ocean ter\n🇮🇶\tiraq flag\n🇮🇷\tiran flag\n🇮🇸\ticeland flag\n🇮🇹\tit italy flag\n🇯🇪\tjersey flag\n🇯🇲\tjamaica flag\n🇯🇴\tjordan flag\n🇯🇵\tjp japan flag\n🇰🇪\tkenya flag\n🇰🇬\tkyrgyzstan flag\n🇰🇭\tcambodia flag\n🇰🇮\tkiribati flag\n🇰🇲\tcomoros flag\n🇰🇳\tst kitts nevis flag st kitts nevis\n🇰🇵\tnorth korea flag north korea\n🇰🇷\tkr korea flag south\n🇰🇼\tkuwait flag\n🇰🇾\tcayman islands flag cayman islands\n🇰🇿\tkazakhstan flag\n🇱🇦\tlaos flag\n🇱🇧\tlebanon flag\n🇱🇨\tst lucia flag st lucia\n🇱🇮\tliechtenstein flag\n🇱🇰\tsri lanka flag sri lanka\n🇱🇷\tliberia flag\n🇱🇸\tlesotho flag\n🇱🇹\tlithuania flag\n🇱🇺\tluxembourg flag\n🇱🇻\tlatvia flag\n🇱🇾\tlibya flag\n🇲🇦\tmorocco flag\n🇲🇨\tmonaco flag\n🇲🇩\tmoldova flag\n🇲🇪\tmontenegro flag\n🇲🇫\tst martin flag st martin\n🇲🇬\tmadagascar flag\n🇲🇭\tmarshall islands flag marshall islands\n🇲🇰\tmacedonia flag north\n🇲🇱\tmali flag\n🇲🇲\tmyanmar burma flag\n🇲🇳\tmongolia flag\n🇲🇴\tmacau flag macao sar china\n🇲🇵\tnorthern mariana islands flag northern mariana islands\n🇲🇶\tmartinique flag\n🇲🇷\tmauritania flag\n🇲🇸\tmontserrat flag\n🇲🇹\tmalta flag\n🇲🇺\tmauritius flag\n🇲🇻\tmaldives flag\n🇲🇼\tmalawi flag\n🇲🇽\tmexico flag\n🇲🇾\tmalaysia flag\n🇲🇿\tmozambique flag\n🇳🇦\tnamibia flag\n🇳🇨\tnew caledonia flag new caledonia\n🇳🇪\tniger flag\n🇳🇫\tnorfolk island flag norfolk island\n🇳🇬\tnigeria flag\n🇳🇮\tnicaragua flag\n🇳🇱\tnetherlands flag\n🇳🇴\tnorway flag\n🇳🇵\tnepal flag\n🇳🇷\tnauru flag\n🇳🇺\tniue flag\n🇳🇿\tnew zealand flag new zealand\n🇴🇲\toman flag\n🇵🇦\tpanama flag\n🇵🇪\tperu flag\n🇵🇫\tfrench polynesia flag french polynesia\n🇵🇬\tpapua new guinea flag papua new guinea\n🇵🇭\tphilippines flag\n🇵🇰\tpakistan flag\n🇵🇱\tpoland flag\n🇵🇲\tst pierre miquelon flag st pierre miquelon\n🇵🇳\tpitcairn islands flag pitcairn islands\n🇵🇷\tpuerto rico flag puerto rico\n🇵🇸\tpalestinian territories flag palestinian territories\n🇵🇹\tportugal flag\n🇵🇼\tpalau flag\n🇵🇾\tparaguay flag\n🇶🇦\tqatar flag\n🇷🇪\treunion flag union\n🇷🇴\tromania flag\n🇷🇸\tserbia flag\n🇷🇺\tru russia flag\n🇷🇼\trwanda flag\n🇸🇦\tsaudi arabia flag saudi arabia\n🇸🇧\tsolomon islands flag solomon islands\n🇸🇨\tseychelles flag\n🇸🇩\tsudan flag\n🇸🇪\tsweden flag\n🇸🇬\tsingapore flag\n🇸🇭\tst helena flag st helena\n🇸🇮\tslovenia flag\n🇸🇯\tsvalbard jan mayen flag svalbard jan mayen\n🇸🇰\tslovakia flag\n🇸🇱\tsierra leone flag sierra leone\n🇸🇲\tsan marino flag san marino\n🇸🇳\tsenegal flag\n🇸🇴\tsomalia flag\n🇸🇷\tsuriname flag\n🇸🇸\tsouth sudan flag south sudan\n🇸🇹\tsao tome principe flag tom pr ncipe\n🇸🇻\tel salvador flag el salvador\n🇸🇽\tsint maarten flag sint maarten\n🇸🇾\tsyria flag\n🇸🇿\tswaziland flag eswatini\n🇹🇦\ttristan da cunha flag tristan da cunha\n🇹🇨\tturks caicos islands flag turks caicos islands\n🇹🇩\tchad flag\n🇹🇫\tfrench southern territories flag french southern territories\n🇹🇬\ttogo flag\n🇹🇭\tthailand flag\n🇹🇯\ttajikistan flag\n🇹🇰\ttokelau flag\n🇹🇱\ttimor leste flag timor leste\n🇹🇲\tturkmenistan flag\n🇹🇳\ttunisia flag\n🇹🇴\ttonga flag\n🇹🇷\ttr turkey flag\n🇹🇹\ttrinidad tobago flag trinidad tobago\n🇹🇻\ttuvalu flag\n🇹🇼\ttaiwan flag\n🇹🇿\ttanzania flag\n🇺🇦\tukraine flag\n🇺🇬\tuganda flag\n🇺🇲\tus outlying islands flag outlying islands\n🇺🇳\tunited nations flag united nations\n🇺🇸\tus flag united america states\n🇺🇾\turuguay flag\n🇺🇿\tuzbekistan flag\n🇻🇦\tvatican city flag vatican city\n🇻🇨\tst vincent grenadines flag st vincent grenadines\n🇻🇪\tvenezuela flag\n🇻🇬\tbritish virgin islands flag british virgin islands\n🇻🇮\tus virgin islands flag virgin islands\n🇻🇳\tvietnam flag\n🇻🇺\tvanuatu flag\n🇼🇫\twallis futuna flag wallis futuna\n🇼🇸\tsamoa flag\n🇽🇰\tkosovo flag\n🇾🇪\tyemen flag\n🇾🇹\tmayotte flag\n🇿🇦\tsouth africa flag south africa\n🇿🇲\tzambia flag\n🇿🇼\tzimbabwe flag\n🏴󠁧󠁢󠁥󠁮󠁧󠁿\tengland flag\n🏴󠁧󠁢󠁳󠁣󠁴󠁿\tscotland flag\n🏴󠁧󠁢󠁷󠁬󠁳󠁿\twales flag"}};

(function () {
  'use strict';
  if (window.top !== window.self || window.__commsPlus) return;
  window.__commsPlus = true;

  let recent = GM_getValue('recent', []);

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const style = document.createElement('style');
  style.textContent = `
    .fcr-bar{display:flex;gap:4px;align-items:center;flex:none;margin:0 4px}
    .fcr-emo{flex:none;width:26px;height:26px;padding:0;border:1px solid #3f3f46;border-radius:50%;background:#27272a;font-size:15px;line-height:24px;cursor:pointer}
    .fcr-emo:focus-visible,.cp-pick button:focus-visible{outline:2px solid #fff;outline-offset:1px}
    .cp-tool{font-size:16px;line-height:1}
    .cp-pick{position:fixed;z-index:2147483000;width:min(340px,calc(100vw - 16px));height:360px;display:flex;flex-direction:column;background:#18181b;border:1px solid #3f3f46;border-radius:12px;box-shadow:0 18px 40px rgba(0,0,0,.6);color:#f4f4f5;font:13px/1.3 Arial,Helvetica,sans-serif;overflow:hidden}
    .cp-pick input{margin:8px 8px 4px;padding:6px 9px;border:1px solid #3f3f46;border-radius:8px;background:#0f0f11;color:#f4f4f5;font:13px Arial,Helvetica,sans-serif;outline:none}
    .cp-pick input:focus{border-color:#dc2626}
    .cp-tabs{display:flex;gap:2px;padding:0 6px 4px;border-bottom:1px solid #27272a;overflow-x:auto;flex:none}
    .cp-tabs button{flex:none;min-width:30px;height:28px;padding:0 6px;border:0;border-radius:6px;background:none;color:#a1a1aa;font-size:16px;cursor:pointer}
    .cp-tabs button.on{background:#7f1d1d;color:#fff}
    .cp-tabs button.txt{font:700 11px Arial,Helvetica,sans-serif}
    .cp-grid{flex:1;overflow-y:auto;padding:6px;display:grid;grid-template-columns:repeat(auto-fill,minmax(34px,1fr));gap:2px;align-content:start}
    .cp-grid button{height:34px;border:0;border-radius:6px;background:none;font-size:22px;line-height:34px;cursor:pointer;padding:0}
    .cp-grid button:hover{background:#27272a}
    .cp-grid img{width:28px;height:28px;vertical-align:middle}
    .cp-grid .cp-a img:not([src]){visibility:hidden}
    .cp-sub{display:flex;gap:4px;padding:5px 6px;overflow-x:auto;flex:none;border-bottom:1px solid #27272a}
    .cp-sub[hidden]{display:none}
    .cp-sub button{flex:none;padding:2px 8px;border:1px solid #3f3f46;border-radius:10px;background:none;color:#a1a1aa;font:11px Arial,Helvetica,sans-serif;cursor:pointer}
    .cp-sub button.on{background:#7f1d1d;border-color:#7f1d1d;color:#fff}
    .cp-none{grid-column:1/-1;color:#a1a1aa;text-align:center;padding:20px 0}
    .cp-hint{font-size:11px;color:#71717a}.cp-pick .cp-retry{margin-top:8px;padding:5px 14px;border:1px solid #7f1d1d;border-radius:8px;background:#7f1d1d;color:#fff;font:700 12px Arial,Helvetica,sans-serif;cursor:pointer}
    .cp-blk{height:auto;max-height:min(560px,calc(100vh - 16px));padding:6px}
    .cp-blk .cp-list{overflow-y:auto;max-height:inherit;display:flex;flex-direction:column;gap:3px}
    .cp-blk button{padding:7px 10px;border:0;border-radius:6px;background:none;color:#f4f4f5;font:13px Arial,Helvetica,sans-serif;text-align:left;cursor:pointer}
    .cp-blk button:hover{background:#27272a}
    .cp-blk .cp-chk{margin-top:4px;border-top:1px solid #27272a;border-radius:0 0 6px 6px;color:#fca5a5;font-weight:700}
    .cp-blk .cp-fix{background:#7f1d1d;color:#fff;text-align:center;font-weight:700;margin-top:4px}
    .cp-blk .cp-msg{padding:6px 10px;color:#d4d4d8;font-size:12px;line-height:1.4}
    .cp-blk .cp-msg b{color:#fca5a5}
    .cp-blk.wide{width:min(380px,calc(100vw - 16px));max-height:min(600px,calc(100vh - 16px));overflow-y:auto}
    .cp-form{display:flex;flex-direction:column;gap:8px}
    .cp-head{display:flex;align-items:center;gap:6px}.cp-head button{padding:2px 9px;font-size:16px}
    .cp-pv{padding:8px;border:1px dashed #3f3f46;border-radius:8px;background:#10131c;color:#d8dde8;font:14px/1.5 Arial,Helvetica,sans-serif;overflow:hidden}
    .cp-pv p{margin:0}.cp-pv details summary{cursor:pointer}
    .cp-pre{display:flex;flex-wrap:wrap;gap:4px}.cp-blk .cp-pre button{padding:3px 10px;border:1px solid #3f3f46;border-radius:10px;font-size:12px}
    .cp-fields{display:grid;grid-template-columns:1fr 1fr;gap:6px 10px}
    .cp-fields label{display:flex;flex-direction:column;gap:2px;font-size:11px;color:#a1a1aa}
    .cp-fields input[type=text],.cp-fields select{margin:0;padding:5px 7px;border:1px solid #3f3f46;border-radius:6px;background:#0f0f11;color:#f4f4f5;font:12px Arial,Helvetica,sans-serif}
    .cp-col{display:flex;align-items:center;gap:6px;padding:2px 4px 2px 2px;border:1px solid #3f3f46;border-radius:6px;background:#0f0f11}
    .cp-col.on{border-color:#dc2626;box-shadow:0 0 0 1px #dc2626}
    .cp-col i{flex:none;width:22px;height:22px;border-radius:4px;border:1px solid #52525b}
    .cp-fields .cp-col input{border:0;padding:4px 2px;background:none;font-family:Consolas,monospace}
    .cp-pal{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}
    .cp-blk .cp-pal button{height:22px;padding:0;border:1px solid #3f3f46;border-radius:4px}
    .cp-blk .cp-pal button:hover{outline:2px solid #fff}
    .cp-fields input,.cp-fields select,.cp-fields textarea{margin:0;box-sizing:border-box;width:100%;min-width:0}
    .cp-fields label.full{grid-column:1/-1}
    .cp-fields textarea{padding:5px 7px;border:1px solid #3f3f46;border-radius:6px;background:#0f0f11;color:#f4f4f5;font:12px Arial,Helvetica,sans-serif;resize:vertical}
    .cp-pv table{font-size:12px}.cp-empty{color:#71717a;text-align:center;padding:10px 0;font-size:12px}
    .cp-acts{display:flex;gap:6px}.cp-acts .cp-fix{flex:1;margin:0}.cp-blk .cp-sv{border:1px solid #3f3f46;text-align:center}
    .cp-saverow{display:flex;gap:6px}.cp-saverow[hidden]{display:none}.cp-saverow input{flex:1;margin:0;padding:6px 8px;border:1px solid #3f3f46;border-radius:6px;background:#0f0f11;color:#f4f4f5}.cp-saverow .cp-fix{margin:0;padding:6px 14px}
    .cp-tpl{width:min(320px,calc(100vw - 16px))}
    .cp-two{display:flex;gap:4px}.cp-two button{flex:1;text-align:center!important;border:1px solid #3f3f46!important}.cp-two button[disabled]{opacity:.4;cursor:default}
    .cp-code{font-family:Consolas,monospace!important;font-size:11px!important;word-break:break-all}
    .cp-sec{padding:6px 10px 2px;color:#71717a;font-size:11px;text-transform:uppercase;letter-spacing:1px;border-top:1px solid #27272a;margin-top:4px}
    .cp-mine{display:flex;gap:4px;align-items:center}.cp-rn{flex:1;min-width:0;margin:0!important;padding:6px 8px!important}.cp-mine button:first-child{flex:1}.cp-blk .cp-del{color:#71717a;padding:7px 10px}.cp-blk .cp-del[data-sure]{color:#fca5a5}
    .cp-fields input[type=range]{margin:6px 0 0}`;
  (document.head || document.documentElement).appendChild(style);

  /* ============ Chat: an emoji button in every chat window ============ */
  // Every open chat window (faction, company, private, group): its message box and Torn's own send button.
  const chatAreas = () => [...document.querySelectorAll('textarea[class*="textarea___"], textarea[placeholder="Type your message here..."]')].filter((ta) => !ta.closest('.cp-pick, #editor-form, [class*="editorRoot"]'));
  const boxOf = (ta) => ({ ta, row: ta.parentElement });
  function setArea(ta, text) {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(ta, text);
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function renderChat() {
    for (const ta of chatAreas()) {
      const c = boxOf(ta);
      let bar = c.row.querySelector(':scope > .fcr-bar');
      if (!bar) {
        bar = document.createElement('div'); bar.className = 'fcr-bar';
        bar.innerHTML = '<button type="button" class="fcr-emo" data-k="emo" title="Emoji" aria-label="Emoji">😀</button>';
        bar.addEventListener('mousedown', (e) => { if (e.target.closest('.fcr-emo')) e.preventDefault(); });
        bar.addEventListener('click', (e) => { const b = e.target.closest('.fcr-emo'); if (b) openPicker(b, { kind: 'area', el: ta }); });
        c.row.insertBefore(bar, ta);
      }
    }
  }

  /* ============ Emoji picker (forum and mail editors, faction chat) ============ */
  // Chat: emoji characters (each reader's own device draws them). Forum and mail: emoji.gg emotes, inserted as
  // small pictures (Torn turns emoji characters in posts into question marks).
  const CATS = [['😀', 'Smileys & Emotion'], ['👋', 'People & Body'], ['🐶', 'Animals & Nature'], ['🍔', 'Food & Drink'], ['⚽', 'Activities'], ['🚗', 'Travel & Places'], ['💡', 'Objects'], ['❤️', 'Symbols'], ['🏁', 'Flags']];
  const ALL = []; const BYCAT = {};
  for (const [, c] of CATS) BYCAT[c] = (DATA.every[c] || '').split('\n').filter(Boolean).map((l) => { const [ch, kw] = l.split('\t'); const o = { ch, kw }; ALL.push(o); return o; });

  // emoji.gg emotes: its public list, fetched when you open the tab, kept for a day. NSFW (category 9) left out.
  const GG_API = 'https://emoji.gg/api/', GG_IMG = 'https://cdn3.emoji.gg/emojis/', GG_DAY = 86400000;
  const GG_CATS = { 8: 'Animated', 3: 'Meme', 13: 'Pepe', 4: 'Anime', 10: 'Gaming', 6: 'Blobs', 7: 'Thinking', 22: 'Reactions', 17: 'Animals', 15: 'Cute', 2: 'TV / Movie', 5: 'Celebrity', 11: 'Letters', 14: 'Logos', 1: 'Original', 12: 'Other' };
  let GG = null, ggState = '', ggCat = 'all';
  const ggUrl = (u) => (u.startsWith('http') ? u : GG_IMG + u);
  function ggParse(txt) {
    return txt.split('\n').filter(Boolean).map((l) => { const [u, c, t] = l.split('\t'); return { gg: ggUrl(u), c, ch: t, kw: t.toLowerCase().replace(/_/g, ' ') }; });
  }
  // Where the emote list comes from, in order: this script's own repo (a copy of emoji.gg's list, updated daily),
  // then emoji.gg itself. Each is tried with the script manager's request first, then a plain fetch.
  const GG_SOURCES = [
    { gm: 'https://raw.githubusercontent.com/Eaglewing91/comms-plus/main/emotes.tsv', fetch: 'https://cdn.jsdelivr.net/gh/Eaglewing91/comms-plus@main/emotes.tsv', tsv: true },
    { gm: GG_API, fetch: GG_API, tsv: false },
  ];
  const ggTrim = (body) => JSON.parse(body)
    .filter((e) => String(e.category) !== '9' && /^https:\/\/[^\s"'<>]+\.(png|gif|webp|jpe?g)$/i.test(e.image || ''))
    .map((e) => [e.image.startsWith(GG_IMG) ? e.image.slice(GG_IMG.length) : e.image, e.category, String(e.title || e.slug || '').replace(/[\t\n]/g, ' ')].join('\t')).join('\n');
  // The repo copy is checked the same way: NSFW out, picture links only.
  const ggCheck = (tsv) => tsv.split('\n').filter((l) => { const [u, c] = l.split('\t'); return c !== '9' && /^([\w.-]+|https:\/\/[^\s"'<>]+)\.(png|gif|webp|jpe?g)$/i.test(u || ''); }).join('\n');
  function getText(url, viaGM) {
    return new Promise((res, rej) => {
      if (!viaGM) { fetch(url).then((r) => (r.ok ? r.text() : Promise.reject())).then(res, rej); return; }
      if (typeof GM_xmlhttpRequest !== 'function') { rej(); return; }
      try { GM_xmlhttpRequest({ method: 'GET', url, timeout: 20000, onload: (r) => (r.status >= 200 && r.status < 300 ? res(r.responseText) : rej()), onerror: rej, ontimeout: rej }); } catch (x) { rej(); }
    });
  }
  async function loadGG() {
    if (GG || ggState === 'loading') return;
    const c = GM_getValue('gg', null);
    if (c && Date.now() - c.at < GG_DAY && c.txt) { GG = ggParse(c.txt); return; }
    ggState = 'loading';
    for (const src of GG_SOURCES) {
      for (const viaGM of [true, false]) {
        try {
          const body = await getText(viaGM ? src.gm : src.fetch, viaGM);
          const txt = src.tsv ? ggCheck(body) : ggTrim(body);
          if (!txt) throw new Error('empty');
          GM_setValue('gg', { at: Date.now(), txt }); GG = ggParse(txt); ggState = ''; draw(); return;
        } catch (x) { /* next */ }
      }
    }
    // Nothing reachable: an older copy of the list is better than nothing.
    if (c && c.txt) { GG = ggParse(c.txt); ggState = ''; } else ggState = 'error';
    draw();
  }



  let pick = null, target = null, tab = 'recent', query = '';
  // Where your caret was in the post, so an emoji goes there even after you typed in the picker's search box.
  let caret = null;
  document.addEventListener('selectionchange', () => {
    const sel = window.getSelection(); if (!sel.rangeCount) return;
    const n = sel.anchorNode, ed = n && (n.nodeType === 1 ? n : n.parentElement)?.closest('[contenteditable="true"]');
    if (ed) caret = { ed, range: sel.getRangeAt(0).cloneRange() };
  });
  function closePicker() { if (pick) { pick.remove(); pick = null; } }
  function openPicker(anchor, tgt) {
    if (pick) { closePicker(); return; }
    target = tgt; query = '';
    pick = document.createElement('div'); pick.className = 'cp-pick'; pick.setAttribute('role', 'dialog'); pick.setAttribute('aria-label', 'Emoji');
    // Forum and mail: emoji.gg emotes only. Chat (text only): emoji characters.
    const tabs = tgt.kind === 'editor' ? [] : [['recent', '🕘']].concat(CATS.map(([ic, c]) => [c, ic]));
    pick.innerHTML = `<input type="search" placeholder="Search" aria-label="Search emoji"><div class="cp-tabs">${tabs.map(([k, ic]) => `<button type="button" data-tab="${esc(k)}" class="${ic === 'GG' ? 'txt' : ''}" title="${esc(k === 'recent' ? 'Recent' : k === 'anim' ? 'Animated' : k === 'gg' ? 'emoji.gg' : k)}">${ic}</button>`).join('')}</div><div class="cp-sub" hidden></div><div class="cp-grid"></div>`;
    document.body.appendChild(pick);
    const r = anchor.getBoundingClientRect(), w = pick.offsetWidth, h = pick.offsetHeight;
    pick.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left)) + 'px';
    pick.style.top = (r.top - h - 6 > 8 ? r.top - h - 6 : Math.min(window.innerHeight - h - 8, r.bottom + 6)) + 'px';
    if (tgt.kind === 'editor') { pick.querySelector('.cp-tabs').hidden = true; tab = 'gg'; loadGG(); if (ggCat === 'recent' && !recent.some((r) => r.gg)) ggCat = 'all'; }
    else { if (tab === 'gg') tab = 'recent'; if (tab === 'recent' && !recent.some((r) => r.ch)) tab = CATS[0][1]; }
    // Keep the caret where it is in the post: buttons in the picker don't take focus.
    pick.addEventListener('mousedown', (e) => { if (!e.target.closest('input')) e.preventDefault(); });
    pick.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; query = ''; pick.querySelector('input').value = ''; if (tab === 'gg') loadGG(); draw(); return; }
      if (e.target.closest('[data-retry]')) { ggState = ''; loadGG(); draw(); return; }
      const sc = e.target.closest('[data-gc]'); if (sc) { ggCat = sc.dataset.gc; draw(); return; }
      const b = e.target.closest('[data-e]'); if (!b) return;
      insert(b.dataset.e === 'g' ? { gg: b.dataset.src, ch: b.title } : { ch: b.dataset.v });
    });
    pick.querySelector('input').addEventListener('input', (e) => { query = e.target.value.trim().toLowerCase(); draw(); });
    draw();
  }
  // Animated emoji play only while they are in view in the picker; scrolled-off ones are unloaded (no lag).
  const cell = (o) => o.gg ? `<button type="button" data-e="g" class="cp-a" data-src="${esc(o.gg)}" title="${esc(o.ch)}" aria-label="${esc(o.kw)}"><img alt="${esc(o.ch)}"></button>`
    : `<button type="button" data-e="c" data-v="${esc(o.ch)}" title="${esc(o.kw)}" aria-label="${esc(o.kw)}">${esc(o.ch)}</button>`;
  function draw() {
    if (!pick) return;
    pick.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('on', !query && b.dataset.tab === tab));
    const ed = target.kind === 'editor', sub = pick.querySelector('.cp-sub');
    sub.hidden = !(tab === 'gg' && !query && GG);
    if (!sub.hidden) sub.innerHTML = [['recent', 'Recent'], ['all', 'All']].concat(Object.entries(GG_CATS)).map(([k, n]) => `<button type="button" data-gc="${k}" class="${String(ggCat) === k ? 'on' : ''}">${esc(n)}</button>`).join('');
    let list, empty = 'Nothing here yet';
    if (query) { const m = (o) => o.kw.includes(query); list = ed ? (GG ? GG.filter(m).slice(0, 300) : []) : ALL.filter(m).slice(0, 160); }
    else if (tab === 'recent') list = recent.filter((r) => r.ch).map((r) => ALL.find((a) => a.ch === r.ch) || { ch: r.ch, kw: '' });
    else if (tab === 'gg' && ggCat === 'recent') list = recent.filter((r) => r.gg).map((r) => ({ gg: r.gg, ch: r.t || '', kw: r.t || '' }));
    else if (tab === 'gg') { list = GG ? (ggCat === 'all' ? GG : GG.filter((o) => o.c === ggCat)) : []; if (!GG) empty = ggState === 'error' ? 'Couldn\'t load the emotes.<br><span class="cp-hint">If Tampermonkey asks to allow a site, choose Always allow.</span><br><button type="button" class="cp-retry" data-retry="1">Try again</button>' : 'Loading emoji.gg…'; }
    else list = BYCAT[tab] || [];
    const grid = pick.querySelector('.cp-grid');
    grid.innerHTML = list.length ? list.map(cell).join('') : `<div class="cp-none">${empty}</div>`;
    grid.scrollTop = 0;
    if (seen) seen.disconnect();
    seen = new IntersectionObserver((es) => es.forEach((x) => {
      const img = x.target.querySelector('img'); if (!img) return;
      if (x.isIntersecting) img.src = x.target.dataset.src; else img.removeAttribute('src');
    }), { root: grid, rootMargin: '40px' });
    grid.querySelectorAll('.cp-a').forEach((b) => seen.observe(b));
  }
  let seen = null;
  function remember(o) {
    const key = (r) => r.gg || r.ch;
    recent = [o.gg ? { gg: o.gg, t: o.ch } : { ch: o.ch }].concat(recent.filter((r) => key(r) !== key(o))).filter((r) => !r.hex).slice(0, 60);
    GM_setValue('recent', recent);
  }
  function insert(o) {
    if (!target) return;
    if (target.kind === 'area') {
      const ta = target.el; if (!ta) return;
      const s = ta.selectionStart == null ? ta.value.length : ta.selectionStart, e = ta.selectionEnd == null ? s : ta.selectionEnd;
      const t = o.ch;
      setArea(ta, ta.value.slice(0, s) + t + ta.value.slice(e));
      ta.focus(); try { ta.setSelectionRange(s + t.length, s + t.length); } catch (x) {}
    } else {
      const ed = target.el; if (!ed || !ed.isConnected) return;
      ed.focus();
      const sel = window.getSelection();
      let r = caret && caret.ed === ed && ed.contains(caret.range.startContainer) ? caret.range : null;
      if (!r) { r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); }
      sel.removeAllRanges(); sel.addRange(r);
      // Typed into the post as if from the keyboard (characters), or as one small picture (emoji.gg).
      if (o.gg) document.execCommand('insertHTML', false, `<img src="${esc(o.gg)}" alt="${esc(o.ch)}" width="32" height="32">`);
      else document.execCommand('insertText', false, o.ch);
    }
    remember(o);
  }
  /* ============ Blocks and Check (forum and mail editors) ============ */
  // Ready-made blocks that use only the HTML Torn keeps (from zachwozn's Torn HTML Handbook).
  // Each block: its fields (with defaults), colour presets, and the HTML it makes. Only HTML Torn keeps; colours are hex.
  const HEX = (c, d) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : d);
  const T = (v) => esc(v || '');
  const BLOCKS = [
    { name: 'Gradient banner',
      fields: [['title', 'Title', 'text', 'YOUR TITLE'], ['sub', 'Subtitle', 'text', 'subtitle'], ['c1', 'Colour 1', 'color', '#1d2b53'], ['c2', 'Colour 2', 'color', '#5b2a86'], ['c3', 'Colour 3', 'color', '#b8326b'],
        ['dir', 'Direction', 'select', '135deg', [['135deg', 'Diagonal'], ['90deg', 'Left to right'], ['180deg', 'Top to bottom']]], ['tc', 'Title colour', 'color', '#ffffff'], ['sc', 'Subtitle colour', 'color', '#ffd98a']],
      presets: [['Sunset', { c1: '#1d2b53', c2: '#5b2a86', c3: '#b8326b' }], ['Ocean', { c1: '#0f2027', c2: '#203a43', c3: '#2c5364' }], ['Toxic', { c1: '#0b3d0b', c2: '#16a34a', c3: '#a3e635' }], ['Gold', { c1: '#3a2a05', c2: '#b8860b', c3: '#ffd700' }]],
      make: (v) => `<div style="background:linear-gradient(${['135deg', '90deg', '180deg'].includes(v.dir) ? v.dir : '135deg'}, ${HEX(v.c1, '#1d2b53')}, ${HEX(v.c2, '#5b2a86')}, ${HEX(v.c3, '#b8326b')});border-radius:10px;padding:18px;text-align:center;"><div style="font-size:22px;font-weight:bold;color:${HEX(v.tc, '#ffffff')};letter-spacing:2px;">${T(v.title)}</div>${v.sub ? `<span style="color:${HEX(v.sc, '#ffd98a')};">${T(v.sub)}</span>` : ''}</div>` },
    { name: 'Heading',
      fields: [['text', 'Text', 'text', 'Section title'], ['up', 'Style', 'select', 'up', [['up', 'CAPITALS'], ['as', 'As typed']]], ['ac', 'Bar colour', 'color', '#b8326b'], ['tx', 'Text colour', 'color', '#ffd98a']],
      presets: [],
      make: (v) => `<div style="border-left:5px solid ${HEX(v.ac, '#b8326b')};padding:4px 10px;margin:14px 0 8px;"><span style="font-size:18px;font-weight:bold;color:${HEX(v.tx, '#ffd98a')};letter-spacing:1px;${v.up === 'up' ? 'text-transform:uppercase;' : ''}">${T(v.text)}</span></div>` },
    { name: 'Callout box',
      fields: [['label', 'Label', 'text', 'TIP:'], ['msg', 'Message', 'text', 'Your message here.'], ['ac', 'Accent', 'color', '#6bdc8a'], ['bg', 'Background', 'color', '#1d2a1f'], ['tx', 'Text colour', 'color', '#d8f5df']],
      presets: [['Tip', { label: 'TIP:', ac: '#6bdc8a', bg: '#1d2a1f', tx: '#d8f5df' }], ['Info', { label: 'INFO:', ac: '#5fd4e0', bg: '#16242f', tx: '#d6f3f7' }], ['Warning', { label: 'WARNING:', ac: '#ffb454', bg: '#2d2414', tx: '#fbe7c6' }], ['Danger', { label: 'DANGER:', ac: '#ff7b7b', bg: '#2d1717', tx: '#fde2e2' }]],
      make: (v) => `<div style="background:${HEX(v.bg, '#1d2a1f')};border:1px solid ${HEX(v.ac, '#6bdc8a')};border-radius:8px;padding:10px 14px;color:${HEX(v.tx, '#d8f5df')};">${v.label ? `<span style="font-weight:bold;color:${HEX(v.ac, '#6bdc8a')};">${T(v.label)}</span> ` : ''}${T(v.msg)}</div>` },
    { name: 'Quote box',
      fields: [['q', 'Quote', 'area', 'Something worth quoting.'], ['who', 'Who said it', 'text', ''], ['ac', 'Accent', 'color', '#5fd4e0'], ['bg', 'Background', 'color', '#171c2a'], ['tx', 'Text colour', 'color', '#d8dde8']],
      presets: [],
      make: (v) => `<div style="border-left:4px solid ${HEX(v.ac, '#5fd4e0')};background:${HEX(v.bg, '#171c2a')};border-radius:0 8px 8px 0;padding:10px 14px;color:${HEX(v.tx, '#d8dde8')};"><span style="font-style:italic;">“${T(v.q)}”</span>${v.who ? `<div style="color:${HEX(v.ac, '#5fd4e0')};font-size:12px;padding-top:4px;">— ${T(v.who)}</div>` : ''}</div>` },
    { name: 'Badges',
      fields: [['b1', 'Badge 1', 'text', 'Recruiting'], ['k1', 'Colour 1', 'color', '#5b2a86'], ['b2', 'Badge 2', 'text', 'Ranked War'], ['k2', 'Colour 2', 'color', '#b8326b'], ['b3', 'Badge 3', 'text', ''], ['k3', 'Colour 3', 'color', '#16a34a'], ['b4', 'Badge 4', 'text', ''], ['k4', 'Colour 4', 'color', '#b45309'], ['tx', 'Text colour', 'color', '#ffffff']],
      presets: [],
      make: (v) => `<p>${[1, 2, 3, 4].filter((i) => v['b' + i]).map((i) => `<span style="display:inline-block;padding:2px 10px;border-radius:12px;background:${HEX(v['k' + i], '#5b2a86')};color:${HEX(v.tx, '#ffffff')};font-size:12px;">${T(v['b' + i])}</span>`).join(' ')}</p>` },
    { name: 'Side-by-side boxes',
      fields: [['n', 'Boxes', 'select', '2', [['2', 'Two'], ['3', 'Three']]], ['t1', 'Box 1', 'text', 'Left'], ['t2', 'Box 2', 'text', 'Right'], ['t3', 'Box 3', 'text', 'Third'], ['bg', 'Box colour', 'color', '#222a40'], ['tx', 'Text colour', 'color', '#d8dde8']],
      presets: [],
      make: (v) => { const n = v.n === '3' ? 3 : 2, w = n === 3 ? 33 : 50; return `<div style="display:flex;gap:10px;justify-content:center;align-items:center;">${[1, 2, 3].slice(0, n).map((i) => `<div style="background:${HEX(v.bg, '#222a40')};color:${HEX(v.tx, '#d8dde8')};border-radius:8px;padding:10px;width:${w}%;">${T(v['t' + i])}</div>`).join('')}</div>`; } },
    { name: 'Table',
      fields: [['rows', 'Rows: one per line, cells split with |. The first line is the header.', 'area', 'Name | Hits | Respect\nPlayer one | 120 | 3,400\nPlayer two | 95 | 2,800'],
        ['hb', 'Header colour', 'color', '#5b2a86'], ['ht', 'Header text', 'color', '#ffffff'], ['cb', 'Cell colour', 'color', '#171c2a'], ['ct', 'Cell text', 'color', '#d8dde8'], ['bd', 'Lines', 'color', '#2b3452']],
      presets: [],
      make: (v) => {
        const rows = String(v.rows || '').split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 40).map((l) => l.split('|').map((c) => c.trim()).slice(0, 8));
        if (!rows.length) return '';
        const n = rows[0].length, cell = (tag, bg, tx) => (c) => `<${tag} style="border:1px solid ${HEX(v.bd, '#2b3452')};padding:6px 8px;background:${HEX(bg, '#171c2a')};color:${HEX(tx, '#d8dde8')};text-align:left;">${T(c)}</${tag}>`;
        const pad = (r) => r.concat(Array(Math.max(0, n - r.length)).fill('')).slice(0, n);
        return `<table style="border-collapse:collapse;width:100%;"><tr>${pad(rows[0]).map(cell('th', v.hb, v.ht)).join('')}</tr>${rows.slice(1).map((r) => `<tr>${pad(r).map(cell('td', v.cb, v.ct)).join('')}</tr>`).join('')}</table>`;
      } },
    { name: 'Divider',
      fields: [['c1', 'Colour 1', 'color', '#5b2a86'], ['c2', 'Colour 2', 'color', '#b8326b'], ['h', 'Thickness', 'select', '3', [['2', 'Thin'], ['3', 'Medium'], ['6', 'Thick']]]],
      presets: [],
      make: (v) => { const h = ['2', '3', '6'].includes(v.h) ? v.h : '3'; return `<div style="height:${h}px;line-height:${h}px;font-size:1px;background:linear-gradient(90deg, ${HEX(v.c1, '#5b2a86')}, ${HEX(v.c2, '#b8326b')});border-radius:3px;margin:14px 0;">&nbsp;</div>`; } },
    { name: 'Picture with caption',
      fields: [['url', 'Picture link (https)', 'url', ''], ['cap', 'Caption', 'text', ''], ['w', 'Size', 'select', 'full', [['full', 'Full width'], ['400', 'Medium'], ['250', 'Small']]], ['cc', 'Caption colour', 'color', '#9aa3b8']],
      presets: [],
      make: (v) => { const u = String(v.url || '').trim(); if (!/^https:\/\/[^\s"'<>]+$/i.test(u)) return ''; return `<div style="text-align:center;margin:10px 0;"><img src="${esc(u)}" alt="${T(v.cap)}"${v.w === 'full' ? '' : ` width="${v.w === '250' ? 250 : 400}"`} style="max-width:100%;border-radius:8px;">${v.cap ? `<div style="color:${HEX(v.cc, '#9aa3b8')};font-size:12px;">${T(v.cap)}</div>` : ''}</div>`; },
      empty: 'Paste a picture link' },
    { name: 'Video or music',
      fields: [['url', 'YouTube or SoundCloud link', 'url', '']],
      presets: [],
      make: (v) => { const m = media(v.url); return m ? `<div style="text-align:center;"><iframe src="${esc(m.src)}" width="560" height="${m.h}" frameborder="0"></iframe></div>` : ''; },
      pv: (v) => { const m = media(v.url); return m ? `<div style="padding:18px;border-radius:8px;background:#000;color:#fff;text-align:center;">▶ ${m.kind} player ready</div>` : ''; },
      empty: 'Paste a YouTube or SoundCloud link' },
    { name: 'Spoiler',
      fields: [['btn', 'Button text', 'text', 'Click to reveal'], ['bc', 'Button colour', 'color', '#ffd98a'], ['body', 'Hidden text', 'text', 'Hidden content goes here.']],
      presets: [],
      make: (v) => `<details><summary><span style="color:${HEX(v.bc, '#ffd98a')};font-weight:bold;">${T(v.btn)}</span></summary><p>${T(v.body)}</p></details>` },
  ];
  const PAL = ['#ffffff', '#d8dde8', '#9aa3b8', '#2b3452', '#10131c', '#000000', '#fca5a5', '#ff7b7b', '#dc2626', '#991b1b', '#2a0606', '#f97316', '#ffb454', '#ffd98a', '#ffd700', '#b8860b', '#a3e635', '#6bdc8a', '#16a34a', '#0b3d0b', '#5fd4e0', '#2c5364', '#1d2b53', '#93c5fd', '#2563eb', '#c4b5fd', '#5b2a86', '#f0abfc', '#b8326b', '#db2777'];
  // YouTube and SoundCloud are the only players Torn keeps (handbook section 5).
  function media(u) {
    u = String(u || '').trim(); let m;
    if ((m = u.match(/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i))) {
      const t = u.match(/[?&](?:t|start)=(\d+)s?(?:&|$)/);
      return { kind: 'YouTube', src: `https://www.youtube.com/embed/${m[1]}${t ? `?start=${t[1]}` : ''}`, h: 315 };
    }
    if (/^https:\/\/(?:www\.|m\.)?soundcloud\.com\/[\w-]+\/[\w-]+/i.test(u)) return { kind: 'SoundCloud', src: `https://w.soundcloud.com/player/?url=${encodeURIComponent(u.split(/[?#]/)[0].replace('://m.', '://'))}&color=%23ff5500&auto_play=false&show_comments=false`, h: 166 };
    return null;
  }
  // Blocks you save yourself (My blocks), kept on this device.
  let myBlocks = GM_getValue('myblocks', []);
  // Your last settings for each block are remembered.
  const blkSaved = GM_getValue('blocks', {});
  function putHTML(ed, html) {
    if (!ed || !ed.isConnected) return;
    ed.focus();
    const sel = window.getSelection();
    let r = caret && caret.ed === ed && ed.contains(caret.range.startContainer) ? caret.range : null;
    if (!r) { r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); }
    sel.removeAllRanges(); sel.addRange(r);
    document.execCommand('insertHTML', false, html);
  }

  // Blocks go in whole, after the paragraph you are in (typing them into a line would break them up).
  // Torn's editor also keeps a hidden copy of the post; keep it matching after we change the post directly.
  function sync(ed) {
    ed.dispatchEvent(new Event('input', { bubbles: true }));
    const root = ed.closest('#editor-form') || (ed.closest('[class*="editorRoot"]') || ed).parentElement; if (!root) return;
    const set = (el, proto) => { if (!el) return; Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, ed.innerHTML); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
    set(root.querySelector('textarea[class*="sourceArea"]'), HTMLTextAreaElement.prototype);
    if (ed.id) set(root.querySelector(`input[type="hidden"][name="${CSS.escape(ed.id)}"]`), HTMLInputElement.prototype);
  }
  function putBlock(ed, html) {
    if (!ed || !ed.isConnected) return;
    const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window, tm = W.tinymce, inst = tm && tm.get && ed.id ? tm.get(ed.id) : null;
    if (inst && inst.insertContent) { putHTML(ed, ''); inst.insertContent(html); return; }
    let n = caret && caret.ed === ed && ed.contains(caret.range.startContainer) ? caret.range.startContainer : null;
    while (n && n.parentNode !== ed) n = n.parentNode;
    const frag = document.createRange().createContextualFragment(html);
    if (n) n.after(frag); else ed.append(frag);
    sync(ed);
  }

  // What Torn's filter removes or blocks (from the handbook). Each problem: what, why, and a fix if there is one.
  const DROP = ['position', 'top', 'left', 'right', 'bottom', 'z-index', 'transform', 'transition', 'animation', 'filter', 'box-shadow', 'text-shadow', 'clip-path', 'pointer-events', 'cursor', 'direction', 'word-break', 'overflow-wrap', 'text-overflow', 'overflow-x', 'overflow-y', 'box-sizing', 'columns', 'grid-template-columns', 'flex-direction', 'flex', 'align-self'];
  const NOSTYLE = 'strong,em,i,u,s,del,sub,sup,code,pre,details,summary,hr,b';
  const EMOJI = /\p{Extended_Pictographic}/u;
  const hex = (c) => { const m = c.match(/\d+(\.\d+)?/g) || [0, 0, 0]; return '#' + m.slice(0, 3).map((n) => Math.round(+n).toString(16).padStart(2, '0')).join(''); };
  function hslToHex(v) { const t = document.createElement('i'); t.style.color = v; document.body.appendChild(t); const c = getComputedStyle(t).color; t.remove(); return hex(c); }
  const decl = (el) => (el.getAttribute('style') || '').split(';').map((d) => d.trim()).filter(Boolean);
  function checkPost(ed) {
    const P = [], add = (what, why, fix) => P.push({ what, why, fix });
    ed.querySelectorAll('embed').forEach((x) => add('embed tag', 'Torn blocks the whole save', () => x.remove()));
    ed.querySelectorAll('[style]').forEach((el) => {
      const d = decl(el), prop = (x) => x.split(':')[0].trim().toLowerCase();
      const bad = d.filter((x) => DROP.includes(prop(x)) || prop(x).startsWith('--'));
      if (bad.length) add(bad.map(prop).join(', '), 'removed by Torn', () => el.setAttribute('style', decl(el).filter((x) => !bad.includes(x)).join(';')));
      if (d.some((x) => /hsla?\(/i.test(x))) add('hsl() colour', 'can remove the whole style', () => el.setAttribute('style', decl(el).map((x) => x.replace(/hsla?\([^)]*\)/gi, hslToHex)).join(';')));
      if (d.some((x) => /!important/i.test(x))) add('!important', 'can remove the whole style', () => el.setAttribute('style', decl(el).map((x) => x.replace(/\s*!important/gi, '')).join(';')));
      if (d.some((x) => /calc\(/i.test(x))) add('calc()', 'not allowed; use a fixed size', null);
      if (el.matches(NOSTYLE) && el.closest('[contenteditable]') === ed) add(`style on <${el.tagName.toLowerCase()}>`, "won't stick", () => {
        const w = document.createElement(/^(PRE|DETAILS|HR)$/.test(el.tagName) ? 'div' : 'span');
        w.setAttribute('style', el.getAttribute('style')); el.removeAttribute('style'); el.replaceWith(w); w.appendChild(el);
      });
    });
    ed.querySelectorAll('iframe').forEach((x) => { const u = x.getAttribute('src') || ''; if (!/^(https?:)?\/\/(www\.)?(youtube\.com\/embed\/|w\.soundcloud\.com\/player)/i.test(u)) add('iframe', 'only YouTube and SoundCloud players are kept', null); });
    ed.querySelectorAll('img').forEach((x) => { if (/^data:/i.test(x.getAttribute('src') || '')) add('pasted-in image', 'data: images are removed; upload it instead', null); });
    ed.querySelectorAll('caption').forEach((x) => add('table caption', 'removed with its text', () => { const r = document.createElement('tr'), c = document.createElement('td'); c.innerHTML = x.innerHTML; r.appendChild(c); const t = x.closest('table'); x.remove(); (t.tBodies[0] || t).prepend(r); }));
    if (EMOJI.test(ed.textContent || '')) add('emoji characters', 'turn into question marks; use emotes from the 😀 button', null);
    return P;
  }
  function openBlocks(anchor, ed) {
    closePicker();
    pick = document.createElement('div'); pick.className = 'cp-pick cp-blk'; pick.setAttribute('role', 'dialog'); pick.setAttribute('aria-label', 'Blocks');
    let cur = null, vals = null;
    const place = () => {
      const r = anchor.getBoundingClientRect(), w = pick.offsetWidth, h = pick.offsetHeight;
      pick.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left)) + 'px';
      pick.style.top = (r.top - h - 6 > 8 ? r.top - h - 6 : Math.max(8, Math.min(window.innerHeight - h - 8, r.bottom + 6))) + 'px';
    };
    const show = () => {
      cur = null; pick.classList.remove('wide');
      pick.innerHTML = `<div class="cp-list">${BLOCKS.map((B, i) => `<button type="button" data-b="${i}">${esc(B.name)}</button>`).join('')}`
        + (myBlocks.length ? `<div class="cp-sec">My blocks</div>${myBlocks.map((m, i) => `<div class="cp-mine"><button type="button" data-m="${i}">${esc(m.n)}</button><button type="button" class="cp-del" data-del="${i}" aria-label="Delete ${esc(m.n)}">×</button></div>`).join('')}` : '')
        + `<button type="button" class="cp-chk" data-c="1">Check post</button></div>`;
      place();
    };
    const preview = () => { const pv = pick.querySelector('.cp-pv'); if (!pv || cur == null) return; const B = BLOCKS[cur]; pv.innerHTML = (B.pv || B.make)(vals) || `<div class="cp-empty">${esc(B.empty || 'Fill in the boxes')}</div>`; };
    const form = (i) => {
      cur = i; const B = BLOCKS[i]; pick.classList.add('wide');
      vals = {}; for (const f of B.fields) vals[f[0]] = f[3]; Object.assign(vals, blkSaved[B.name] || {});
      const ctl = ([k, , type, , opts]) => type === 'select' ? `<select data-k="${k}">${opts.map(([v, n]) => `<option value="${esc(v)}"${vals[k] === v ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>`
        : type === 'color' ? `<span class="cp-col"><i style="background:${HEX(vals[k], '#000000')}"></i><input type="text" data-k="${k}" data-col="1" value="${esc(vals[k])}" maxlength="7" spellcheck="false"></span>`
        : type === 'area' ? `<textarea data-k="${k}" rows="4" maxlength="4000">${esc(vals[k])}</textarea>`
        : `<input type="text" data-k="${k}" value="${esc(vals[k])}" maxlength="${type === 'url' ? 1000 : 300}"${type === 'url' ? ' inputmode="url" spellcheck="false"' : ''}>`;
      pick.innerHTML = `<div class="cp-form"><div class="cp-head"><button type="button" data-back="1" aria-label="Back">‹</button><b>${esc(B.name)}</b></div>`
        + `<div class="cp-pv"></div>`
        + (B.presets.length ? `<div class="cp-pre">${B.presets.map(([n], j) => `<button type="button" data-p="${j}">${esc(n)}</button>`).join('')}</div>` : '')
        + (B.fields.some((f) => f[2] === 'color') ? `<div class="cp-pal">${PAL.map((c) => `<button type="button" data-sw="${c}" style="background:${c}" title="${c}"></button>`).join('')}</div>` : '')
        + `<div class="cp-fields">${B.fields.map((f) => `<label${f[2] === 'area' || f[2] === 'url' ? ' class="full"' : ''}><span>${esc(f[1])}</span>${ctl(f)}</label>`).join('')}</div>`
        + `<div class="cp-acts"><button type="button" class="cp-fix" data-ins="1">Insert</button><button type="button" class="cp-sv" data-save="1">Save to My blocks</button></div>`
        + `<div class="cp-saverow" hidden><input type="text" class="cp-name" maxlength="40" placeholder="Name" aria-label="Name"><button type="button" class="cp-fix" data-dosave="1">Save</button></div></div>`;
      preview(); place();
      setCol(pick.querySelector('[data-col]'));
    };
    // Colours: tap a colour box, then a swatch (or type a hex code like #b91c1c). Works on phones and Torn PDA too.
    let colEl = null;
    const setCol = (el) => { if (!el) return; colEl = el; pick.querySelectorAll('.cp-col').forEach((c) => c.classList.toggle('on', c.contains(el))); };
    const setVal = (el, v) => { el.value = v; vals[el.dataset.k] = v; const i = el.previousElementSibling; if (i && i.tagName === 'I') i.style.background = HEX(v, '#000000'); preview(); };
    const report = () => {
      const P = checkPost(ed), fixable = P.filter((x) => x.fix).length;
      pick.innerHTML = `<div class="cp-list">${P.length ? P.map((x) => `<div class="cp-msg"><b>${esc(x.what)}</b>: ${esc(x.why)}</div>`).join('') : '<div class="cp-msg">All good. Nothing Torn will remove.</div>'}${fixable ? `<button type="button" class="cp-fix" data-f="1">Fix ${fixable}</button>` : ''}<button type="button" data-back="1">Back</button></div>`;
      place();
    };
    show();
    document.body.appendChild(pick); place();
    // Buttons don't take focus (keeps your place in the post); the form's own boxes do.
    pick.addEventListener('mousedown', (e) => { if (!e.target.closest('input, select, textarea, label') || e.target.matches('.cp-col i')) e.preventDefault(); });
    pick.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.classList.contains('cp-name')) { e.preventDefault(); pick.querySelector('[data-dosave]').click(); } });
    pick.addEventListener('input', (e) => { const k = e.target.dataset && e.target.dataset.k; if (k && vals) { if (e.target.dataset.col) setVal(e.target, e.target.value.trim()); else { vals[k] = e.target.value; preview(); } } });
    pick.addEventListener('focusin', (e) => { if (e.target.dataset && e.target.dataset.col) setCol(e.target); });
    pick.addEventListener('change', (e) => { const k = e.target.dataset && e.target.dataset.k; if (k && vals) { vals[k] = e.target.value; preview(); } });
    pick.addEventListener('click', (e) => {
      if (e.target.matches('.cp-col i')) { e.preventDefault(); setCol(e.target.nextElementSibling); return; }   // pick the box without opening the keyboard
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.b) form(+b.dataset.b);
      else if (b.dataset.sw) { if (colEl) setVal(colEl, b.dataset.sw); }
      else if (b.dataset.p) { Object.assign(vals, BLOCKS[cur].presets[+b.dataset.p][1]); for (const [k, v] of Object.entries(vals)) { const el = pick.querySelector(`[data-k="${k}"]`); if (el) { if (el.dataset.col) setVal(el, v); else el.value = v; } } preview(); }
      else if (b.dataset.ins) { const B = BLOCKS[cur], html = B.make(vals); if (!html) return; blkSaved[B.name] = vals; GM_setValue('blocks', blkSaved); putBlock(ed, html + '<p>&nbsp;</p>'); closePicker(); }
      else if (b.dataset.save) { if (!BLOCKS[cur].make(vals)) return; const row = pick.querySelector('.cp-saverow'); row.hidden = false; row.querySelector('input').focus(); place(); }
      else if (b.dataset.dosave) {
        const B = BLOCKS[cur], html = B.make(vals), n = (pick.querySelector('.cp-name').value || '').trim() || B.name; if (!html) return;
        blkSaved[B.name] = vals; GM_setValue('blocks', blkSaved);
        myBlocks = myBlocks.filter((m) => m.n !== n).concat([{ n, html }]).slice(-30); GM_setValue('myblocks', myBlocks); show();
      }
      else if (b.dataset.m) { const m = myBlocks[+b.dataset.m]; if (m) { putBlock(ed, m.html + '<p>&nbsp;</p>'); closePicker(); } }
      else if (b.dataset.del) {   // two taps to delete, so a slip doesn't lose it
        if (b.dataset.sure) { myBlocks.splice(+b.dataset.del, 1); GM_setValue('myblocks', myBlocks); show(); } else { b.dataset.sure = '1'; b.textContent = 'Delete?'; }
      }
      else if (b.dataset.c) report();
      else if (b.dataset.f) { checkPost(ed).forEach((x) => x.fix && x.fix()); sync(ed); report(); }
      else if (b.dataset.back) show();
    });
  }

  /* ============ Templates (forum and mail editors) ============ */
  // Only the tags, attributes and links Torn keeps (handbook sections 2, 4 and 5). Used on every template before it
  // goes into a post, so a shared code can't carry scripts or tricks.
  const OK_TAGS = new Set('p div br h1 h2 h3 h4 h5 h6 strong em i u s del sub sup code pre blockquote hr ul ol li table tbody thead tr td th a img iframe details summary center span b'.split(' '));
  const OK_ATTR = { a: ['href', 'title'], img: ['src', 'alt', 'title', 'width', 'height'], td: ['colspan', 'rowspan', 'width'], th: ['colspan', 'rowspan', 'width'], table: ['width'], iframe: ['src', 'width', 'height', 'frameborder'] };
  function clean(html) {
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html'), box = doc.body.firstChild;
    const walk = (el) => {
      for (const c of [...el.children]) {
        const t = c.tagName.toLowerCase();
        if (!OK_TAGS.has(t)) { if (/^(script|style|link|meta|object|embed|svg|math|template|noscript|form|input|button|textarea|select|video|audio)$/.test(t)) c.remove(); else { walk(c); c.replaceWith(...c.childNodes); } continue; }
        for (const a of [...c.attributes]) {
          const n = a.name.toLowerCase(), v = a.value.trim();
          const keep = (n === 'style' && t !== 'iframe' && !/url\s*\(|expression|javascript:|@import|[<>]/i.test(v)) || (OK_ATTR[t] || []).includes(n);
          const link = (n === 'href' || n === 'src') && !(t === 'iframe' ? /^https:\/\/(www\.youtube\.com\/embed\/|w\.soundcloud\.com\/player\/)/i.test(v) : n === 'src' ? /^https?:\/\//i.test(v) : /^(https?:\/\/|mailto:|\/|#)/i.test(v));
          if (!keep || link) c.removeAttribute(a.name);
        }
        if (t === 'iframe' && !c.getAttribute('src')) { c.remove(); continue; }
        walk(c);
      }
    };
    walk(box);
    return box.innerHTML;
  }
  let templates = GM_getValue('templates', []);
  const saveT = () => GM_setValue('templates', templates);
  const formOf = (ed) => ed.closest('#editor-form') || (ed.closest('[class*="editorRoot"]') || ed).parentElement;
  const subjectOf = (ed) => { const f = formOf(ed); return f ? f.querySelector('input[name="subject"]') : null; };
  const isEmpty = (ed) => !ed.textContent.trim() && !ed.querySelector('img, iframe, table, hr');
  // Share codes: "CPT1:" + the templates as text, so a faction can pass a set around in a mail or Discord.
  const toCode = (list) => 'CPT1:' + btoa(unescape(encodeURIComponent(JSON.stringify(list.map((t) => ({ n: t.n, s: t.s || '', h: t.h }))))));
  function fromCode(code) {
    try {
      // Forgiving: spaces, line breaks or extra text around the code (from mail, chat or Discord) are ignored.
      const raw = String(code || ''), m = raw.replace(/\s+/g, '').match(/CPT1:([A-Za-z0-9+/=_-]+)/);
      if (!m) {
        // Not a code but a post's HTML (source view): add it as one template, named after its first line of text.
        if (!/<[a-z][^>]*>/i.test(raw)) return null;
        const h = clean(raw), txt = new DOMParser().parseFromString(h, 'text/html').body.textContent.trim().split(/\s*\n\s*/)[0] || 'Pasted post';
        return h ? [{ n: txt.slice(0, 40), s: '', h }] : null;
      }
      const list = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')))));
      return Array.isArray(list) ? list.filter((t) => t && typeof t.n === 'string' && typeof t.h === 'string').slice(0, 50).map((t) => ({ n: t.n.slice(0, 60), s: String(t.s || '').slice(0, 100), h: clean(t.h) })) : null;
    } catch (x) { return null; }
  }
  function useTemplate(ed, t) {
    const html = clean(t.h);
    if (isEmpty(ed)) { ed.innerHTML = html; sync(ed); } else putBlock(ed, html);
    const sub = subjectOf(ed);
    if (sub && t.s && !sub.value.trim()) { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(sub, t.s); sub.dispatchEvent(new Event('input', { bubbles: true })); sub.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  function openTemplates(anchor, ed) {
    closePicker();
    pick = document.createElement('div'); pick.className = 'cp-pick cp-blk cp-tpl'; pick.setAttribute('role', 'dialog'); pick.setAttribute('aria-label', 'Templates');
    const place = () => {
      const r = anchor.getBoundingClientRect(), w = pick.offsetWidth, h = pick.offsetHeight;
      pick.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left)) + 'px';
      pick.style.top = (r.top - h - 6 > 8 ? r.top - h - 6 : Math.max(8, Math.min(window.innerHeight - h - 8, r.bottom + 6))) + 'px';
    };
    const list = () => {
      pick.innerHTML = `<div class="cp-list">${templates.length ? templates.map((t, i) => `<div class="cp-mine"><button type="button" data-t="${i}" title="${esc(t.s || '')}">${esc(t.n)}</button><button type="button" class="cp-del" data-ren="${i}" aria-label="Rename ${esc(t.n)}">✎</button><button type="button" class="cp-del" data-del="${i}" aria-label="Delete ${esc(t.n)}">×</button></div>`).join('') : '<div class="cp-msg">No templates yet. Write a post or mail, then save it here.</div>'}`
        + `<button type="button" class="cp-chk" data-save="1">Save this post as a template</button>`
        + `<div class="cp-two"><button type="button" data-exp="1"${templates.length ? '' : ' disabled'}>Share code</button><button type="button" data-imp="1">Add from code</button></div></div>`;
      place();
    };
    const saveForm = () => {
      if (isEmpty(ed)) { pick.innerHTML = `<div class="cp-list"><div class="cp-msg">The post is empty. Write it first, then save it.</div><button type="button" data-back="1">Back</button></div>`; place(); return; }
      const sub = subjectOf(ed);
      pick.innerHTML = `<div class="cp-form"><div class="cp-head"><button type="button" data-back="1" aria-label="Back">‹</button><b>Save as a template</b></div>`
        + `<div class="cp-fields"><label class="full"><span>Name</span><input type="text" class="cp-name" maxlength="60" placeholder="e.g. Recruiting post"></label>`
        + (sub ? `<label class="full"><span>Mail subject</span><input type="text" class="cp-subj" maxlength="100" value="${esc(sub.value || '')}"></label>` : '')
        + `</div><button type="button" class="cp-fix" data-dosave="1">Save</button></div>`;
      place(); pick.querySelector('.cp-name').focus();
    };
    const codeView = (imp) => {
      pick.innerHTML = `<div class="cp-form"><div class="cp-head"><button type="button" data-back="1" aria-label="Back">‹</button><b>${imp ? 'Add from code' : 'Share code'}</b></div>`
        + `<div class="cp-fields"><label class="full"><span>${imp ? 'Paste a share code, or a post\'s HTML' : 'Copy this code. Anyone with Comms-Plus can add your templates with it.'}</span><textarea class="cp-code" rows="5" spellcheck="false"${imp ? '' : ' readonly'}>${imp ? '' : esc(toCode(templates))}</textarea></label></div>`
        + (imp ? `<button type="button" class="cp-fix" data-load="1">Add</button>` : '') + `</div>`;
      place();
      const ta = pick.querySelector('.cp-code');
      if (imp) ta.focus(); else { ta.select(); try { navigator.clipboard.writeText(ta.value).catch(() => {}); } catch (x) {} }
    };
    list();
    document.body.appendChild(pick); place();
    pick.addEventListener('mousedown', (e) => { if (!e.target.closest('input, textarea, label')) e.preventDefault(); });
    pick.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      if (e.target.matches('.cp-name, .cp-subj')) { e.preventDefault(); pick.querySelector('[data-dosave]').click(); }
      else if (e.target.matches('.cp-rn')) { e.preventDefault(); pick.querySelector('[data-rnok]').click(); }
    });
    pick.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.t) { const t = templates[+b.dataset.t]; if (t) { useTemplate(ed, t); closePicker(); } }
      else if (b.dataset.del) { if (b.dataset.sure) { templates.splice(+b.dataset.del, 1); saveT(); list(); } else { b.dataset.sure = '1'; b.textContent = 'Delete?'; } }
      else if (b.dataset.ren) {   // rename in place
        const i = +b.dataset.ren, row = b.parentElement;
        row.innerHTML = `<input type="text" class="cp-rn" maxlength="60" value="${esc(templates[i].n)}" aria-label="New name"><button type="button" class="cp-fix" data-rnok="${i}">Save</button>`;
        const inp = row.querySelector('input'); inp.focus(); inp.select();
      }
      else if (b.dataset.rnok) {
        const i = +b.dataset.rnok, n = (pick.querySelector('.cp-rn').value || '').trim();
        const t = templates[i];
        if (n && t) { templates = templates.filter((x) => x === t || x.n !== n); t.n = n; }   // a same-named template is replaced
        saveT(); list();
      }
      else if (b.dataset.save) saveForm();
      else if (b.dataset.dosave) {
        const n = (pick.querySelector('.cp-name').value || '').trim() || 'Template ' + (templates.length + 1), sj = pick.querySelector('.cp-subj');
        templates = templates.filter((t) => t.n !== n).concat([{ n, s: sj ? sj.value.trim() : '', h: clean(ed.innerHTML) }]).slice(-50); saveT(); list();
      }
      else if (b.dataset.exp) codeView(false);
      else if (b.dataset.imp) codeView(true);
      else if (b.dataset.load) {
        const got = fromCode(pick.querySelector('.cp-code').value);
        if (!got || !got.length) { b.textContent = "That code doesn't work"; setTimeout(() => { b.textContent = 'Add'; }, 1500); return; }
        const names = new Set(got.map((t) => t.n)); templates = templates.filter((t) => !names.has(t.n)).concat(got).slice(-50); saveT(); list();
      }
      else if (b.dataset.back) list();
    });
  }

  document.addEventListener('mousedown', (e) => { if (pick && !e.target.closest('.cp-pick, .cp-tool, .fcr-emo')) closePicker(); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pick) closePicker(); });

  // Forum and mail editors: a button next to Torn's own emoji button.
  function renderEditors() {
    for (const root of document.querySelectorAll('[class*="editorRoot"]')) {
      const tb = root.querySelector('[class*="innerContainer"]'), ed = root.querySelector('[contenteditable="true"]');
      if (!tb || !ed || tb.querySelector('.cp-tool')) continue;
      const own = tb.querySelector('button[aria-label="Open Emoji dialog"]');
      const b = document.createElement('button'); b.type = 'button'; b.className = (own ? own.className.replace(/\bactive\S*/g, '') : '') + ' cp-tool'; b.title = 'More emoji'; b.setAttribute('aria-label', 'More emoji'); b.textContent = '😀';
      b.addEventListener('mousedown', (e) => e.preventDefault());
      b.addEventListener('click', () => { if (pick && pick.classList.contains('cp-blk')) closePicker(); openPicker(b, { kind: 'editor', el: ed }); });
      const k = document.createElement('button'); k.type = 'button'; k.className = b.className.replace('cp-tool', 'cp-tool cp-blocks'); k.title = 'Blocks and check'; k.setAttribute('aria-label', 'Blocks and check'); k.textContent = '🧱';
      k.addEventListener('mousedown', (e) => e.preventDefault());
      k.addEventListener('click', () => { if (pick && pick.classList.contains('cp-blk') && !pick.classList.contains('cp-tpl')) closePicker(); else openBlocks(k, ed); });
      // Templates: mail only.
      const isMail = /messages\.php/i.test(location.pathname) || !!ed.closest('#mailbox-wrapper');
      const m = isMail ? document.createElement('button') : null;
      if (m) { m.type = 'button'; m.className = b.className.replace('cp-tool', 'cp-tool cp-tpls'); m.title = 'Templates'; m.setAttribute('aria-label', 'Templates'); m.textContent = '📋';
      m.addEventListener('mousedown', (e) => e.preventDefault());
      m.addEventListener('click', () => { if (pick && pick.classList.contains('cp-tpl')) closePicker(); else openTemplates(m, ed); }); }
      const add = [b, k].concat(m ? [m] : []);
      if (own) own.after(...add); else tb.append(...add);
    }
  }

  let queued = false;
  const tick = () => { queued = false; renderChat(); renderEditors(); };
  new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(tick); } }).observe(document.body, { childList: true, subtree: true });
  tick();
})();
