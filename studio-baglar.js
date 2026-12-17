// Stüdyo paketlerinin ekranlara bağlanma tabloları (yalnız veri): durak kutuları, sahne eşlemeleri, terzi/garaj eşlemeleri, dost cümleleri, ağaç yerleri.
// app.js bu tabloları okur; davranış app.js'tedir. Elle değiştirilebilir (üretilen dosya değildir).
(function(){'use strict';
const B01_OLD={artist_beret:{head:'artist_beret'},astronaut_helmet:{head:'astronaut_helmet'},flower_crown:{head:'flower_crown'},yellow_scarf:{neck:'sage_scarf'},hero_cape:{outfit:'hero_cape'},sleep_cap:{head:'sleep_cap'},wizard_hat:{head:'wizard_hat'},sunglasses:{eyes:'sunglasses'}};
const B01_X={wizard_hat:{slot:'head',w:'wizard',tr:'Sihirbaz Şapkası',en:'wizard hat'},sunglasses:{slot:'eyes',w:'sunglasses',tr:'Güneş Gözlüğü',en:'sunglasses'}};
const B01_SLEEP=['sleepy_yawn','pajama_ready','sleeping_blanket'];
const TOWN02_LM={paint_studio:'atelier',story_treehouse:'treehouse',kindness_terrarium:'garden',play_square:'playground',art_museum:'museum',magic_garage:'garage'};
const TOWN02_BOX=(()=>{const M={atelier:[116,337,185,122],treehouse:[391,202,184,183],garden:[682,388,189,98],playground:[964,298,152,94],museum:[1188,340,152,130]},o={};
  for(const k in M){let [x,y,w,h]=M[k];if(w<150){x-=(150-w)/2;w=150}if(h<150){y-=(150-h);h=150}o[k]=[Math.round(x),Math.round(y),Math.round(w),Math.round(h)]}return o})();
const TOWN02_SEC={secret_hollow_bunny:{x:416,y:437,pool:['rabbit']},secret_pond_frog:{x:689,y:567,pool:['fish','snail']},secret_cloud_rainbow:{x:912,y:130,pool:['rainbow','bird']},secret_garden_firefly:{x:1150,y:546,pool:['firefly','ladybug','bee']},secret_garage_horn:{x:1470,y:490,pool:['star']}};
const PK03_DAY={whispering_forest:'forest_clearing',ocean_cove:'lighthouse_cove',sunny_meadow:'sharing_picnic',rainbow_village:'rainbow_bridge'};
const PK03_BED={goodnight_moon_blanket:'starry_window',whispering_owl_lullaby:'lantern_tent',dream_lantern_pond:'firefly_meadow',sleepy_cloud_train:'moon_cloud_bed',little_star_finds_bed:'moon_cloud_bed'};
const TK04={dress:{gown:'outfit_sparkle_gown',dress:'outfit_flower_bridal',tunic:'outfit_hero_tunic',suit:'outfit_meadow_overalls'},cape:{cape:'neck_velvet_cape',long:'neck_velvet_cape'},
  shoes:{shoe:'shoes_rainbow_boots',boot:'shoes_rainbow_boots',slipper:'shoes_glass_slippers'},crown:{crown:'crown_star_tiara',tiara:'crown_star_tiara',wreath:'veil_flower_wreath'},flower:{rose:'pouch_flower_bouquet',bouquet:'pouch_flower_bouquet'}};
const TK04_P01={beret:'artist_beret',helmet:'astronaut_helmet',sleepcap:'sleep_cap'};
const TK04_TEX={flat:'solid',sparkle:'sparkle',polka:'polka',rainbow:'rainbow'};
const TK04_HAIR=[null,'hair_curly_puffs','hair_wavy_strands','hair_braid_ribbons'];
const GA05={firetruck:'firetruck',digger:'excavator',rocketcar:'rocket_car',monster:'monster_truck',racecar:'race_car'};
const GA05_W3=[['muddy','Çamurlu','muddy'],['soapy','Köpüklü','soapy'],['clean','Tertemiz','clean']];
const GA05_VB=[0,330,1600,570];
const TREE06_PTS={leaf:[[220,240],[310,170],[410,210],[250,310],[380,295],[320,250]],flower:[[248,196],[366,184],[436,268],[194,284]],fruit:[[284,274],[358,246],[316,322]],bird:[[206,180],[442,202]],calm_drop:[[230,356],[336,350],[414,348]]};
const TREE06_SC={leaf:.85,flower:.85,fruit:.88,bird:.9,calm_drop:.78};
const TREE06_CS={1:.45,2:.7,3:.88,4:1};
const FRIEND_AT={pip_hedgehog:[628,402],lulu_owl:[70,440],toto_turtle:[990,540]};
const FRIEND_LINES={
  pip_hedgehog:[["Hello! I love stories. Shall we read one?","Merhaba! Masalları çok severim. Birlikte okuyalım mı?"],["Shh… I can hear a secret in the tree!","Şşş… Ağaçta bir sır duyuyorum!"],["Let's find something new today!","Bugün yeni bir şey keşfedelim!"]],
  lulu_owl:[["Hoo-hoo! Let's paint with yellow!","Hu-hu! Sarıyla boyayalım!"],["Your pictures make me so happy.","Resimlerin beni çok mutlu ediyor."],["Pick a colour, any colour!","Bir renk seç, hangisi olursa!"]],
  toto_turtle:[["Slowly, slowly… let's take a deep breath.","Yavaş yavaş… derin bir nefes alalım."],["Being kind makes our tree grow.","İyilik yapınca ağacımız büyür."],["Beep beep! Let's wash a car together!","Düt düt! Birlikte araba yıkayalım!"]]};
const FRIEND_SLEEP={pip_hedgehog:["Yawn… goodnight, little friend.","Haaa… iyi geceler küçük dostum."],lulu_owl:["Goodnight! Dream in colours.","İyi geceler! Rengârenk rüyalar."],toto_turtle:["Sleep tight. See you tomorrow!","Mışıl mışıl uyu. Yarın görüşürüz!"]};
const TK_DYE_ORDER=['strand_top','strand_left','strand_right','ribbon'];
const TER_NIGHT={mushroom_cottage:'sleeping_owl',apple_tree:'star_lantern',rainbow_cloud:'firefly_jar',wildflowers:'moonflowers',pond:'moonlit_pond'};
window.StudioBag=Object.freeze({B01_OLD,B01_X,B01_SLEEP,TOWN02_LM,TOWN02_BOX,TOWN02_SEC,PK03_DAY,PK03_BED,TK04,TK04_P01,TK04_TEX,TK04_HAIR,GA05,GA05_W3,GA05_VB,TREE06_PTS,TREE06_SC,TREE06_CS,FRIEND_AT,FRIEND_LINES,FRIEND_SLEEP,TK_DYE_ORDER,TER_NIGHT});
})();
