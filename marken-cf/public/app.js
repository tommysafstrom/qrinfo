{
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={
 red:['#c2410c','#fde68a','#fff4e0','#f97316','#facc15','#7c2d12'],
 green:['#166534','#fef3c7','#dcfce7','#15803d','#facc15','#14532d'],
 moss:['#3f6212','#ecfccb','#f7fee7','#4d7c0f','#78350f','#365314'],
 blue:['#0369a1','#ffffff','#e0f2fe','#0284c7','#38bdf8','#0c4a6e'],
 sunny:['#0891b2','#ffffff','#ecfeff','#f59e0b','#fde047','#155e75'],
 teal:['#0f766e','#ccfbf1','#f0fdfa','#14b8a6','#0f172a','#134e4a'],
 cobalt:['#1d4ed8','#ffffff','#dbeafe','#1e3a8a','#ffffff','#1e3a8a'],
 rose:['#e11d48','#ffffff','#ffe4e6','#be123c','#38bdf8','#9f1239'],
 night:['#1e1b4b','#c7d2fe','#312e81','#fde047','#fef9c3','#1e1b4b'],
 pink:['#db2777','#ffffff','#fdf2f8','#f472b6','#be185d','#9d174d'],
 orange:['#ea580c','#ffffff','#fff7ed','#1f2937','#ea580c','#9a3412'],
 brown:['#92400e','#fde68a','#fffbeb','#b45309','#d97706','#78350f'],
 amber:['#f59e0b','#ffffff','#fffbeb','#a16207','#ef4444','#b45309'],
 crimson:['#dc2626','#ffffff','#fef2f2','#ef4444','#ffffff','#991b1b'],
 purple:['#7c3aed','#ede9fe','#f5f3ff','#6d28d9','#fbbf24','#4c1d95'],
 lime:['#65a30d','#ffffff','#f7fee7','#4d7c0f','#facc15','#3f6212'],
 slate:['#334155','#e2e8f0','#f1f5f9','#0f172a','#f97316','#1e293b'],
 sky:['#38bdf8','#ffffff','#f0f9ff','#0369a1','#f43f5e','#0c4a6e'],
 gold:['#ca8a04','#fff7cc','#fefce8','#a16207','#dc2626','#854d0e'],
 mint:['#10b981','#ffffff','#ecfdf5','#047857','#fbbf24','#065f46'],
 plum:['#9d174d','#fce7f3','#fdf2f8','#be185d','#f59e0b','#831843'],
 ice:['#0e7490','#ffffff','#ecfeff','#0891b2','#e0f2fe','#164e63'],
 volt:['#0f172a','#fde047','#1e293b','#facc15','#ffffff','#334155'],
 royal:['#6d28d9','#fde68a','#f5f3ff','#7c3aed','#fbbf24','#4c1d95'],
 tang:['#f97316','#ffffff','#fff7ed','#f59e0b','#fde047','#c2410c']
};
// id | namn | band | kategori | form (r rund, s sköld, p pin, f flagga, o rosett) | motiv | palett | vad som hänt
const RAW=`
strumpor|Baklängesklädaren|STRUMPOR|Klädsel|o|sock|pink|Satte på strumporna först och sen underbyxorna.
utochin|Ut och in|UT OCH IN|Klädsel|r|shirt|teal|Gick runt med tröjan ut och in i minst en timme utan att märka det.
bakfram|Bak och fram|BAKFRAM|Klädsel|s|shirt|sky|Hade tröjan bak och fram en hel förmiddag.
udda|Udda strumpor|UDDA|Klädsel|f|sock|purple|Hade två helt olika strumpor på dig en hel dag.
gylf|Gylfvakten|GYLFEN|Klädsel|p|zip|slate|Upptäckte efter lunch att gylfen stått öppen hela dagen.
felfot|Fel fot|FEL FOT|Klädsel|r|shoe|orange|Satte skorna på fel fötter och gick ut.
tahal|Titt-tån|TÅHÅL|Klädsel|o|sock|red|Hade en tå som tittade ut ur strumpan hemma hos någon annan.
pyjamas|Pyjamasproffset|PYJAMAS|Klädsel|f|moon|night|Gick ut (eller var med på ett möte) i pyjamasbyxor.
mosshar|Mössfrisyren|MÖSSHÅR|Klädsel|r|hat|rose|Tog av mössan och håret stod rakt upp.
nasa|Fel hand|FEL HAND|Kroppen|r|nose|rose|Petade näsan med fel hand.
skagg|Tillplattat skägg|SKÄGG|Kroppen|s|beard|brown|Vaknade med extra tillplattat skägg.
atjo|Nysmaskinen|ATJO|Kroppen|o|cloud|sky|Nös fler än fem gånger i rad.
hicka|Hickan|HICK|Kroppen|r|speech|amber|Hade hicka i mer än tio minuter.
myrkryp|Myrkrypet|MYRKRYP|Kroppen|f|shoe|purple|Fick myrkryp i foten och gick som en pingvin.
snubbel|Snubblaren|SNUBBEL|Kroppen|s|bandage|crimson|Snubblade på absolut ingenting och låtsades att det var meningen.
tunga|Tungakrobaten|TUNGAN|Kroppen|r|speech|plum|Nådde nästippen med tungan (eller försökte väldigt länge).
gasp|Gäspsmittaren|GÄSP|Kroppen|o|zzz|night|Fick minst tre andra att gäspa efter dig.
tjuvsena|Tjuvsenan|AJ|Kroppen|p|bolt|volt|Slog i tjuvsenan i armbågen och såg stjärnor.
glasshjarna|Glasshjärnan|BRRR|Kroppen|r|drop|ice|Fick ont i huvudet av att äta glass för fort.
snooze|Snoozekungen|SNOOZE|Morgon|r|clock|amber|Tryckte på snooze minst fem gånger.
kylkaffe|Kaffet i kylen|KYLKAFFE|Morgon|s|coffee|brown|Ställde kaffekoppen i kylskåpet (eller mjölken i skafferiet).
tandkram|Tandkrämsfällan|TANDKRÄM|Morgon|f|tooth|ice|Borstade tänderna med fel tub.
smormacka|Smörsidan ner|SMÖRSIDAN|Morgon|r|toast|tang|Tappade mackan och den landade med smöret nedåt.
nycklar|Nyckeljakten|NYCKLAR|Morgon|p|key|gold|Letade efter nycklarna som du höll i handen.
glasogon|Glasögonletaren|GLASÖGON|Morgon|o|glasses|slate|Letade efter glasögonen som satt på huvudet.
bussen|Bussrusaren|BUSSEN|Morgon|s|bus|cobalt|Sprang efter bussen och hann med den.
tvarvaken|Före väckarklockan|VAKEN|Morgon|r|sun|sunny|Vaknade en minut före väckarklockan.
lordag|Fel dag|FEL DAG|Morgon|f|clock|purple|Gick upp för jobb eller skola fast det var lördag.
mjolk|Mjölksniffaren|SNIFF|Köket|r|drop|sky|Luktade på mjölken, tvekade, och drack ändå.
sistabit|Sista biten|SISTA BITEN|Köket|o|cake|pink|Lämnade en pytteliten bit kvar i paketet så att någon annan fick ta det sista.
ostbacke|Osthyvelkonstnären|OSTBACKE|Köket|s|cheese|amber|Hyvlade osten så att den blev en skidbacke.
tomtpaket|Tomma paketet|TOMT|Köket|f|cart|slate|Ställde tillbaka ett tomt paket i skåpet.
piip|Brandvarnaren|PIIIP|Köket|p|fire|red|Fick brandvarnaren att tjuta bara genom att laga mat.
kallmitt|Kall i mitten|KALL MITT|Köket|r|pan|ice|Värmde maten i mikron men den var iskall i mitten.
banan|Bruna bananen|BANAN|Köket|o|banana|sunny|Glömde en banan tills den blev helt brun.
sked|Skedhängaren|SKED|Köket|r|spoon|cobalt|Fick en sked att hänga kvar på näsan.
diskho|Diskhomackan|SMULOR|Köket|s|toast|brown|Åt en hel macka lutad över diskhon för att slippa smulor.
fjarren|Fjärrkontrolljakten|FJÄRREN|Hemma|r|phone|slate|Letade efter fjärrkontrollen i mer än fem minuter.
rullen|Rullhjälten|RULLEN|Hemma|o|toilet|sky|Bytte toarullen utan att någon bad dig.
lego|Legotrampet|AJ LEGO|Hemma|s|puzzle|crimson|Trampade på en legobit barfota.
stolen|Klädstolen|STOLEN|Hemma|f|shirt|slate|Har en stol som är full av kläder men aldrig används till att sitta på.
varfor|Varför gick jag hit?|VARFÖR|Hemma|r|door|teal|Gick in i ett rum och glömde varför.
slurp|Strumpsugaren|SLURP|Hemma|p|sock|purple|Dammsög upp en strumpa.
skruv|Extraskruven|SKRUVEN|Hemma|s|wrench|orange|Byggde klart en möbel och hade skruvar över.
lampan|Lampbytaren|LAMPAN|Hemma|r|bulb|night|Bytte en glödlampa som inte var trasig. Det var säkringen.
vissen|Växtviskaren|VISSEN|Hemma|o|sprout|lime|Glömde vattna en krukväxt tills den gav upp.
paraply|Paraplyglömmaren|PARAPLY|Ute|r|umbrella|blue|Lämnade paraplyet hemma och det ösregnade.
plask|Pölhopparen|PLASK|Ute|o|drop|sky|Klev rakt i en vattenpöl med vanliga skor.
fagelhej|Fågelhälsningen|TRÄFF|Ute|s|bird|green|Fick en fågelhälsning på jackan.
vilse|Vilsegångaren|VILSE|Ute|f|map|amber|Gick fel trots att du hade kartan i mobilen.
felvink|Felvinkaren|HEJ?|Ute|r|speech|pink|Vinkade tillbaka till någon som vinkade till någon annan.
tryck|Dra eller tryck|TRYCK|Ute|p|door|slate|Drog i en dörr där det stod TRYCK.
bilen|Var stod bilen?|BILEN?|Ute|s|car|cobalt|Glömde var bilen stod parkerad.
kedjan|Kedjehoppet|KEDJAN|Ute|r|bike|orange|Cykelkedjan hoppade av mitt i en uppförsbacke.
randig|Randig|RANDIG|Ute|o|sun|tang|Fick solbränna med väldigt konstiga ränder.
mute|Mutemästaren|MUTE|Teknik|r|mic|slate|Pratade länge på ett möte med mikrofonen avstängd.
enprocent|En procent|1 %|Teknik|s|bolt|volt|Mobilen dog på 1 % mitt i något viktigt.
losen|Lösenordslotteriet|LÖSEN|Teknik|p|key|slate|Glömde lösenordet och fick byta det. Igen.
felchatt|Fel mottagare|FEL CHATT|Teknik|f|speech|rose|Skickade ett meddelande till fel person.
autokorr|Autokorrekturens offer|AUTOKORR|Teknik|r|phone|sky|Autokorrekturen ändrade ett ord till något pinsamt.
kameran|Kameran var på|KAMERA|Teknik|o|camera|night|Upptäckte att kameran var på hela tiden.
omstart|Har du startat om?|OMSTART|Teknik|s|robot|teal|Löste ett datorproblem genom att starta om.
usb|USB-vändaren|USB|Teknik|r|code|cobalt|Vände USB-sladden tre gånger innan den passade.
morkt|Skärmzombien|SKÄRM|Teknik|f|phone|purple|Tittade upp från mobilen och det hade blivit mörkt ute.
tiktiktok|Tik-tik-tok|TIK-TIK-TOK|Teknik|o|reel|pink|Skulle bara kolla en kort video. Tittade upp en timme senare.
namnet|Namnglömmaren|NAMNET?|Socialt|r|speech|amber|Glömde namnet på någon du precis hälsat på.
kramhand|Kram eller handslag|KRAM?|Socialt|s|heart|pink|Gick fram för en kram när den andra sträckte fram handen.
korridor|Korridordansen|DANSEN|Socialt|o|shoe|teal|Gick åt samma håll som någon annan tre gånger i rad.
fniss|Fniss på fel ställe|FNISS|Socialt|f|speech|tang|Fick skrattanfall när alla skulle vara tysta.
grattis|Grattis i efterskott|GRATTIS|Socialt|p|cake|plum|Kom på någons födelsedag dagen efter.
ducksa|Du också|DU OCKSÅ|Socialt|r|speech|mint|Svarade "du också" när någon sa "trevlig resa".
feltext|Fel text|FEL TEXT|Socialt|o|note|purple|Sjöng högt med i en låt med helt fel text.
hejda|Hejdå igen|HEJDÅ|Socialt|s|door|brown|Sa hejdå och gick sedan åt samma håll.
snall|Komplimangskanonen|SNÄLL|Socialt|r|heart|crimson|Gav tre äkta komplimanger på en och samma dag.
soffan|Soffsomnaren|SOFFAN|Sömn|f|zzz|night|Somnade i soffan mitt i en film.
somnprat|Sömnpratare|SÖMNPRAT|Sömn|r|speech|purple|Pratade i sömnen, enligt vittnen.
dreggel|Dreggelkudden|DREGGEL|Sömn|o|drop|sky|Vaknade med en blöt fläck på kudden.
kuddmonster|Kuddmönstret|KUDDE|Sömn|s|pillow|rose|Hade kuddens mönster i ansiktet hela förmiddagen.
midnatt|Midnattsmackan|MIDNATT|Sömn|r|moon|night|Smög upp och åt något mitt i natten.
tacket|Täckestjuven|TÄCKET|Sömn|f|pillow|cobalt|Vaknade utan täcke för att någon annan tagit det.
snark|Snarkkonserten|SNARK|Sömn|p|zzz|slate|Snarkade så högt att någon flyttade till soffan.
femtiden|Klockan fem|05:00|Sömn|o|sun|tang|Vaknade klockan fem och kunde inte somna om.
gulligsovare|Gullig sovare|GULLIG|Sömn|o|sleepy|pink|Somnade och såg så gullig ut att någon bara måste titta.
fickpark|Fickparkeraren|FICKPARK|Segrar|s|car|green|Fickparkerade på första försöket.
locket|Locköppnaren|LOCKET|Segrar|r|jar|amber|Öppnade en burk som ingen annan fick upp.
inkorg|Inkorg noll|INKORG 0|Segrar|f|mail|sky|Tömde hela mejlinkorgen.
tvatten|Tvätten i tid|TVÄTTEN|Segrar|o|shirt|mint|Hängde tvätten innan den hann börja lukta.
gronvag|Gröna vågen|GRÖNT|Segrar|r|light|slate|Fick grönt ljus i alla trafikljus på vägen.
fanga|Fångstmästaren|FÅNGAT|Segrar|p|ball|gold|Fångade något som höll på att falla innan det landade.
rattko|Rätt kö|RÄTT KÖ|Segrar|s|cart|teal|Valde den snabbaste kön i affären.
alltmed|Allt med|ALLT MED|Segrar|f|key|brown|Gick hemifrån utan att behöva vända.
itid|Klockren|I TID|Segrar|r|clock|cobalt|Kom precis i tid till något.
disken|Diskberget|DISKEN|Segrar|o|spoon|ice|Diskade allt innan läggdags.
ficksamtal|Ficksamtalet|FICKSAMTAL|Klant|r|phone|rose|Ringde någon från fickan.
kaffespill|Kaffespillet|SPILL|Klant|s|coffee|tang|Spillde kaffe på dig själv före klockan nio.
smack|Mobilen i ansiktet|SMACK|Klant|o|phone|crimson|Tappade mobilen i ansiktet när du låg och läste.
lastute|Utelåst|LÅST UTE|Klant|p|key|red|Låste dig ute.
glomde|Glömde det viktigaste|MJÖLK?|Klant|f|cart|amber|Handlade för massor och glömde det du skulle ha.
lilltan|Lilltån|AJ TÅN|Klant|r|bandage|pink|Slog i lilltån i en dörrkarm eller ett bordsben.
mamma|Fröken-mamma|MAMMA?|Klant|s|speech|plum|Kallade någon för mamma eller pappa av misstag.
svansen|Pappersvansen|SVANSEN|Klant|o|toilet|sky|Kom ut från toaletten med papper fast under skon.
glomtflest|Glömt flest|GLÖMT FLEST|Klant|p|suitcase|royal|Glömde flest saker vid utcheckningen: bilnyckeln, Biltema-påsen och laddaren till tandborsten. Bilen, påsen och tänderna saknar dig.
imma|Immaren|IMMA|Klant|f|glasses|ice|Fick helt immiga glasögon när du kom in från kylan.
bilkor|Bilkören|BILKÖR|Familj|r|car|cobalt|Sjöng högt i bilen tillsammans med hela familjen.
framme|Är vi framme snart?|SNART?|Familj|s|car|amber|Fick frågan "är vi framme snart" fem gånger på samma resa.
middag|Vad blir det till middag?|MIDDAG?|Familj|o|pan|slate|Fick frågan vad det blir till middag fem gånger samma dag.
skamt|Pappaskämtaren|SKÄMT|Familj|p|speech|gold|Drog ett skämt som fick hela bordet att stöna.
skon|Vems sko?|SKON?|Familj|f|shoe|brown|Hittade en sko i hallen som ingen äger.
gruppkram|Gruppkramen|GRUPPKRAM|Familj|r|heart|crimson|Fick till en kram med hela familjen samtidigt.
bla|Bläää|BLÄÄ|Familj|s|spoon|lime|Någon sa att maten var äcklig innan den ens smakat.
precisdar|Precis där|DÄR!|Familj|o|glasses|teal|Någon frågade var något var, och det låg precis framför dem.
liftko|Liftköfilosofen|LIFTKÖN|Alpint|r|lift|blue|Stod i liftkön i mer än tjugo minuter och höll humöret uppe.
stavtapp|Stavtapparen|STAVEN|Alpint|o|skis|rose|Tappade en stav från liften.
panda|Pandaansiktet|PANDA|Alpint|r|goggles|amber|Fick en bränna med vita ringar efter skidglasögonen.
robotgang|Robotgången|PJÄXOR|Alpint|s|skiboot|slate|Gick i pjäxor genom hela byn som en robot.
utspridd|Skidlotteriet|UTSPRIDD|Alpint|f|skis|purple|Föll så att skidor, stavar och mössa hamnade på olika ställen i backen.
forstaak|Första åket|FÖRSTA ÅK|Alpint|p|mountain|cobalt|Åkte första åket i nypistad backe innan någon annan.
sistalift|Sista liften|SISTA LIFT|Alpint|p|lift|night|Hann med sista liften precis innan den stängde.
afterski|Pjäxdansaren|AFTERSKI|Alpint|o|note|pink|Dansade i pjäxor på afterski.
kakao|Kakaopausen|KAKAO|Alpint|r|coffee|brown|Tog fler kakaopauser än åk på en och samma dag.
plogen|Plogkungen|PLOGEN|Alpint|s|skis|sky|Åkte en hel röd backe i plog.
vantar|Frusna fingrar|FRUSEN|Alpint|r|flake|ice|Glömde vantarna i stugan och åkte ändå.
slapflift|Släpliftsfallet|SLÄPLIFT|Alpint|f|lift|orange|Ramlade av släpliften och fick gå tillbaka till starten.
svartbacke|Svarta backen|SVART|Alpint|p|mountain|volt|Tog sig ner för en svart backe. Hur spelar ingen roll.
liftsnack|Liftsnacket|LIFTSNACK|Alpint|o|speech|teal|Pratade med en främling hela vägen upp i stolliften.
pjaxkamp|Pjäxkampen|PJÄXKAMP|Alpint|r|skiboot|red|Kämpade i mer än fem minuter för att få på pjäxorna.
liftkort|Liftkortet|LIFTKORT|Alpint|s|key|gold|Kom fram till spärren och hade glömt liftkortet.
anka|Gummiankan|ANKA|Udda|b|duck|sunny|Förklarade ett problem högt för en gummianka, eller en krukväxt, och löste det.
ufo|UFO-spanaren|UFO|Udda|p|ufo|night|Såg något på himlen som du inte kan förklara. Troligen en drönare.
dejavu|Déjà vu|DÉJÀ VU|Udda|b|eye|purple|Fick en déjà vu. Fick en déjà vu.
snigel|Snigelräddaren|SNIGEL|Udda|o|snail|lime|Flyttade en snigel från gångvägen till gräset.
ansikte|Ansiktet i saken|ANSIKTE|Udda|r|eye|amber|Såg ett ansikte i ett eluttag, en potatis eller ett moln.
ormask|Örmasken|ÖRMASK|Udda|b|note|pink|Hade samma låtsnutt i huvudet en hel dag.
sjalvsamtal|Självsamtalet|HMM|Udda|f|speech|teal|Svarade högt på din egen fråga.
spegelhej|Spegelhejet|HEJ JAG|Udda|r|glasses|sky|Hälsade på dig själv i en spegel eller ett skyltfönster.
boksniff|Boksniffaren|BOKSNIFF|Udda|s|book|brown|Luktade länge och njutande på en ny bok.
springor|Springhopparen|SPRINGOR|Udda|f|shoe|slate|Gick en hel sträcka utan att kliva på en enda springa.
vaxtsnack|Växtpeppen|VÄXTSNACK|Udda|o|sprout|mint|Pratade uppmuntrande med en krukväxt.
namngivare|Namngivaren|NAMNGIVARE|Udda|b|robot|plum|Gav ett namn åt en sak, till exempel bilen eller dammsugaren.
ordord|Ord ord ord|ORD ORD|Udda|r|speech|volt|Upprepade ett ord tills det slutade låta som ett ord.
felbil|Fel bil|FEL BIL|Udda|s|car|red|Försökte öppna en främlings bil som såg ut som din.
drommen|Dubbelvaknaren|DRÖMMEN|Udda|b|moon|night|Drömde att du gick upp, och vaknade sedan på riktigt.
fickfynd|Fickfyndet|FICKFYND|Udda|o|coin|gold|Hittade pengar i fickan på en gammal jacka.
duvan|Duvdansen|DUVAN|Udda|r|bird|slate|Gick åt samma håll som en duva i flera meter.
sexor|Sexornas herre|SEXOR|Spel & tävling|o|dice|crimson|Slog tre sexor i rad.
valt|Brädvältaren|VÄLT|Spel & tävling|b|meeple|amber|Råkade välta spelbrädet. Helt av misstag, så klart.
regelbok|Regelboksjuristen|REGLER|Spel & tävling|s|book|slate|Läste högt ur regelboken för att vinna en diskussion.
regel30|Regelförklararen|30 MIN|Spel & tävling|r|clock|purple|Förklarade reglerna i över en halvtimme innan spelet ens började.
plusfyra|Plus fyra|+4|Spel & tävling|p|cards|rose|Lade ett plus fyra-kort på din bästa vän.
bluff|Kortbluffaren|BLUFF|Spel & tävling|o|cards|night|Bluffade dig hela vägen till vinst i ett kortspel.
omigen|Dålig förlorare|OM IGEN|Spel & tävling|f|meeple|orange|Krävde att få spela om direkt efter att ha förlorat.
fusk|Misstänkt fusk|FUSK?|Spel & tävling|b|eye|plum|Anklagades för fusk men nekade allt.
pank|Pank i spelet|PANK|Spel & tävling|r|coin|gold|Var tvungen att sälja allt för att betala hyran i ett brädspel.
nyborjartur|Nybörjartur|TUR|Spel & tävling|o|star|mint|Vann första gången du spelade ett nytt spel.
sistplats|Sist men stolt|SIST|Spel & tävling|p|medal|sky|Kom sist i en tävling och var nöjd ändå.
quiz|Quizgeniet|QUIZ|Spel & tävling|r|bulb|night|Svarade rätt på en fråga som ingen annan kunde.
charader|Charadkungen|MIM|Spel & tävling|f|speech|teal|Fick laget att gissa rätt utan att säga ett enda ord.
schackmatt|Schackmatt|MATT|Spel & tävling|s|crown|slate|Gjorde schackmatt på någon.
tavlingsdjur|Tävlingsdjuret|TÄVLING|Spel & tävling|o|trophy|gold|Gjorde en tävling av något som inte alls var en tävling.
pusselbit|Sista pusselbiten|PUSSEL|Spel & tävling|r|puzzle|blue|Lade den sista biten i ett stort pussel.
spelkvall|Spelkvällsvärden|SPELKVÄLL|Spel & tävling|b|dice|lime|Ordnade en spelkväll för gänget.
`;
const SHC={r:'round',s:'shield',p:'pin',f:'flag',o:'rosette',b:'blob'};
const GLOW=new Set(['glomtflest']);
const BASE=RAW.trim().split('\n').map(l=>{const [id,n,s,k,sh,i,p,d]=l.split('|');return {id,n,s,k,sh:SHC[sh],i,c:P[p]||P.blue,d,glow:GLOW.has(id)}});
const CATS=[...new Set(BASE.map(b=>b.k))];
const SEATS=[
 ['Ordförande','ORDF','crown','gold','Klubbar igenom alla beslut. Enhälligt.'],
 ['Vice ordförande','VICE','crown','slate','Tar över när ordföranden är upptagen med att vara ordförande.'],
 ['Skattmästare','KASSA','coin','amber','Vaktar kassan och räknar kanelbullarna.'],
 ['Sekreterare','PROTOKOLL','book','brown','Skriver protokoll och läser upp det för sig själv.'],
 ['Bagare','BAGARE','cake','pink','Ser till att det finns fika på varje möte.'],
 ['Suppleant','SUPPLEANT','star','sky','Står redo att hoppa in för sig själv.'],
 ['Ceremonimästare','CEREMONI','trophy','purple','Delar ut pinnar med pompa och ståt.'],
 ['Sånganförare','SÅNG','note','rose','Inleder varje möte med sång. Alla sjunger med.'],
 ['Fanbärare','FANA','banner','crimson','Bär styrelsens fana och ser stolt ut.'],
 ['Revisor','REVISOR','magnifier','teal','Granskar att allt gått rätt till. Det har det alltid.'],
 ['Valberedare','VAL','speech','mint','Föreslår omval av hela styrelsen. Varje år.'],
 ['Pinnarkivarie','ARKIV','jar','cobalt','Håller ordning på alla pinnar som delats ut.']
];
const NA=['Järn','Stål','Åsk','Storm','Granit','Turbo','Dunder','Blixt','Kaos','Titan','Viking','Ninja','Bärsärk','Frost','Lava','Raket','Krom','Mega','Strump','Skägg','Kaffe','Snooze','Lego','Mjölk','Pyjamas','Banan','Gylf','Smör','Kudd','Toarulls'];
const NB=['vargen','björnen','örnen','hammaren','draken','tjuren','kobran','kraken','tigern','orkanen','krossaren','vikingen','älgen','hajen','lejonet','gorillan','falken','bävern','mästaren','monstret'];
const pick=a=>a[Math.floor(Math.random()*a.length)];
const genNick=()=>pick(NA)+pick(NB);
const RANK=[[0,'Nybörjare'],[1,'Vardagshjälte'],[5,'Pinnjägare'],[15,'Samlare'],[30,'Mästare'],[60,'Legend'],[100,'Pinnkung']];

// ---------- Ritning ----------
const star=(cx,cy,r1,r2,n)=>{let p=[];for(let i=0;i<n*2;i++){const r=i%2?r2:r1,a=Math.PI*i/n-Math.PI/2;p.push((cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1))}return 'M'+p.join('L')+'z'};
const SH={
 round:'M50 2a48 48 0 1 0 .01 0z',
 shield:'M50 3L92 15v31c0 27-18 42-42 51C26 88 8 73 8 46V15z',
 pin:'M50 2L93 27v46L50 98 7 73V27z',
 flag:'M16 10h68a12 12 0 0 1 12 12v56a12 12 0 0 1-12 12H16A12 12 0 0 1 4 78V22a12 12 0 0 1 12-12z',
 blob:'M47 3c11-2 18 6 28 6s19 9 19 20-3 15 2 25-5 22-17 28-17 14-30 13-17-9-27-11S5 72 5 60s-6-19-1-31S14 10 25 8 37 5 47 3z',
 rosette:star(50,50,49,43,18)
};
const ring=(n,r,f)=>{let s='';for(let i=0;i<n;i++){const t=i*2*Math.PI/n;s+=f(50+r*Math.cos(t),46+r*Math.sin(t),t)}return s};
const IC={
 fire:(a,b)=>`<path d="M50 22c4 10 17 15 17 30a17 17 0 0 1-34 0c0-9 6-13 8-19 2 6 4 8 6 8 0-6-2-12 3-19z" fill="${a}"/><path d="M50 45c2 5 8 8 8 13a8 8 0 0 1-16 0c0-5 5-8 8-13z" fill="${b}"/>`,
 tent:(a,b)=>`<path d="M50 24L22 66h56z" fill="${a}"/><path d="M50 40L41 66h18z" fill="${b}"/><path d="M50 24l-4-6M50 24l4-6" stroke="${a}" stroke-width="3" stroke-linecap="round"/>`,
 tree:(a,b)=>`<path d="M50 20L36 38h8L32 52h10L30 64h40L58 52h10L56 38h8z" fill="${a}"/><rect x="46" y="64" width="8" height="8" rx="1" fill="${b}"/>`,
 wave:(a,b)=>`<path d="M22 38q7-8 14 0t14 0 14 0 14 0" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/><path d="M22 52q7-8 14 0t14 0 14 0 14 0M22 66q7-8 14 0t14 0 14 0 14 0" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round"/>`,
 sun:(a,b)=>`<path d="${ring(8,0,(x,y,t)=>`M${(50+17*Math.cos(t)).toFixed(1)} ${(46+17*Math.sin(t)).toFixed(1)}L${(50+25*Math.cos(t)).toFixed(1)} ${(46+25*Math.sin(t)).toFixed(1)}`)}" stroke="${a}" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="46" r="12" fill="${b}" stroke="${a}" stroke-width="3"/>`,
 fish:(a,b)=>`<path d="M26 46q14-18 34 0q-20 18-34 0z" fill="${a}"/><path d="M58 46l16-11v22z" fill="${a}"/><circle cx="36" cy="43" r="3" fill="${b}"/><path d="M44 38q4 8 0 16" fill="none" stroke="${b}" stroke-width="2" opacity=".5"/>`,
 mountain:(a,b)=>`<path d="M18 66L42 26l12 18 7-10 21 32z" fill="${a}"/><path d="M42 26l-9 15 5-2 4 4 4-4 4 2z" fill="${b}"/><circle cx="70" cy="26" r="6" fill="#fbbf24"/>`,
 flake:(a,b)=>`<path d="${ring(6,0,(x,y,t)=>{const mx=50+13*Math.cos(t),my=46+13*Math.sin(t),f=v=>v.toFixed(1);return `M50 46L${f(50+22*Math.cos(t))} ${f(46+22*Math.sin(t))}M${f(mx)} ${f(my)}L${f(mx+7*Math.cos(t+.8))} ${f(my+7*Math.sin(t+.8))}M${f(mx)} ${f(my)}L${f(mx+7*Math.cos(t-.8))} ${f(my+7*Math.sin(t-.8))}`})}" stroke="${a}" stroke-width="4.5" stroke-linecap="round"/><circle cx="50" cy="46" r="5" fill="${b}"/>`,
 moon:(a,b)=>`<path d="M56 22a24 24 0 1 0 18 36 19 19 0 1 1-18-36z" fill="${a}"/><path d="M72 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${b}"/><circle cx="66" cy="44" r="2" fill="${b}"/><circle cx="78" cy="40" r="1.6" fill="${b}"/>`,
 cake:(a,b)=>`<rect x="28" y="48" width="44" height="18" rx="4" fill="${b}"/><rect x="33" y="35" width="34" height="15" rx="4" fill="${a}"/><path d="M33 42q4 5 8 0t9 0 8 0 9 0" fill="none" stroke="#fff" stroke-width="3"/><rect x="48" y="24" width="4" height="11" rx="1" fill="${b}"/><path d="M50 15c3 4 3 7 0 8-3-1-3-4 0-8z" fill="#f59e0b"/>`,
 bike:(a,b)=>`<g fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="56" r="11" stroke="${a}"/><circle cx="68" cy="56" r="11" stroke="${a}"/><path d="M32 56l10-18h18l8 18M42 38l10 18h-20M58 38l-3-8h-5" stroke="${b}"/></g>`,
 book:(a,b)=>`<path d="M22 32q14-7 28 2v32q-14-8-28-2z" fill="${a}"/><path d="M78 32q-14-7-28 2v32q14-8 28-2z" fill="${b}"/><path d="M28 40q8-3 16 1M28 48q8-3 16 1M56 41q8-4 16-1M56 49q8-4 16-1" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`,
 palette:(a,b)=>`<path d="M50 24c-15 0-26 10-26 23s10 19 19 19c5 0 5-4 3-7s-1-6 3-6h8c10 0 19-6 19-14s-11-15-26-15z" fill="${a}"/><circle cx="38" cy="42" r="4.5" fill="${b}"/><circle cx="50" cy="34" r="4.5" fill="#3b82f6"/><circle cx="63" cy="38" r="4.5" fill="#22c55e"/><circle cx="66" cy="50" r="4.5" fill="#fde047"/>`,
 heart:(a,b)=>`<path d="M50 68L28 46a12 12 0 0 1 22-15 12 12 0 0 1 22 15z" fill="${a}"/><path d="M36 38a6 6 0 0 1 8-3" stroke="${b}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".8"/>`,
 star:(a,b)=>`<path d="${star(50,47,27,11.5,5)}" fill="${a}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="48" r="5" fill="${b}"/>`,
 paw:(a,b)=>`<ellipse cx="50" cy="56" rx="14" ry="12" fill="${a}"/><circle cx="32" cy="40" r="6.5" fill="${a}"/><circle cx="43" cy="28" r="6.5" fill="${a}"/><circle cx="57" cy="28" r="6.5" fill="${a}"/><circle cx="68" cy="40" r="6.5" fill="${a}"/>`,
 ball:(a,b)=>`<circle cx="50" cy="46" r="23" fill="#fff" stroke="${a}" stroke-width="3"/><path d="${star(50,46,8.5,8.5,5)}" fill="${a}"/><path d="M50 37.5V24M58 43.4l12.6-4.6M55 53l8 11M45 53l-8 11M42 43.4l-12.6-4.6" stroke="${a}" stroke-width="3"/>`,
 leaf:(a,b)=>`<path d="M26 68C26 38 44 24 74 24c0 30-16 44-48 44z" fill="${a}"/><path d="M30 64L62 32" stroke="${b}" stroke-width="3" stroke-linecap="round"/>`,
 flower:(a,b)=>`<path d="M50 58v14" stroke="#16a34a" stroke-width="4"/>${ring(6,13,(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${(y-4).toFixed(1)}" r="9" fill="${a}"/>`)}<circle cx="50" cy="42" r="8" fill="${b}"/>`,
 bird:(a,b)=>`<path d="M22 54c6-16 24-22 36-12l4-4c6-2 11 2 12 7l-8 2c0 12-12 20-26 18-8-1-14-5-18-11z" fill="${a}"/><path d="M73 45l8 2-8 3z" fill="#f59e0b"/><circle cx="65" cy="43" r="2.5" fill="#fff"/><path d="M36 50c6 7 14 7 20 0" stroke="${b}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 note:(a,b)=>`<ellipse cx="36" cy="62" rx="9" ry="7" fill="${a}"/><ellipse cx="64" cy="56" rx="9" ry="7" fill="${a}"/><path d="M44 62V30l28-6v32" stroke="${a}" stroke-width="5" fill="none"/><path d="M44 30l28-6v9l-28 6z" fill="${b}"/>`,
 camera:(a,b)=>`<rect x="22" y="32" width="56" height="34" rx="7" fill="${a}"/><rect x="36" y="25" width="18" height="10" rx="3" fill="${a}"/><circle cx="50" cy="49" r="12" fill="${b}"/><circle cx="50" cy="49" r="6" fill="${a}"/><circle cx="69" cy="39" r="2.5" fill="${b}"/>`,
 rocket:(a,b)=>`<path d="M50 16c11 9 15 22 12 38H38c-3-16 1-29 12-38z" fill="${a}"/><circle cx="50" cy="36" r="6" fill="${b}"/><path d="M38 42l-9 14h11zM62 42l9 14H60z" fill="${b}"/><path d="M43 56h14l-7 14z" fill="#f97316"/>`,
 planet:(a,b)=>`<circle cx="50" cy="46" r="17" fill="${a}"/><ellipse cx="50" cy="46" rx="30" ry="8" fill="none" stroke="${b}" stroke-width="4" transform="rotate(-20 50 46)"/>`,
 globe:(a,b)=>`<circle cx="50" cy="46" r="23" fill="${a}"/><g fill="none" stroke="${b}" stroke-width="2.5"><ellipse cx="50" cy="46" rx="10" ry="23"/><path d="M27 46h46M30 34h40M30 58h40M50 23v46"/></g>`,
 compass:(a,b)=>`<circle cx="50" cy="46" r="23" fill="${b}" stroke="${a}" stroke-width="4"/><path d="M50 26l7 20H43z" fill="#ef4444"/><path d="M50 66l7-20H43z" fill="${a}"/><circle cx="50" cy="46" r="3" fill="#fff"/>`,
 wrench:(a,b)=>`<path d="M66 20a14 14 0 0 0-15 19L27 63a5 5 0 0 0 8 8l24-24a14 14 0 0 0 19-15l-8 8-8-2-2-8z" fill="${a}"/><circle cx="31" cy="67" r="2" fill="${b}"/>`,
 hammer:(a,b)=>`<rect x="46" y="38" width="8" height="34" rx="3" fill="${b}"/><path d="M28 24h30c6 0 12 4 14 10H58v6H42v-6H28z" fill="${a}"/>`,
 sprout:(a,b)=>`<path d="M36 56h28l-4 16H40z" fill="${b}"/><path d="M50 56V36" stroke="${a}" stroke-width="4"/><path d="M50 44c-12 0-18-8-18-16 10 0 18 4 18 16zM50 38c0-10 6-16 18-16 0 10-6 16-18 16z" fill="${a}"/>`,
 house:(a,b)=>`<path d="M50 20L22 44h6v26h44V44h6z" fill="${a}"/><rect x="44" y="52" width="12" height="18" fill="${b}"/><rect x="32" y="48" width="8" height="8" fill="${b}"/><rect x="60" y="48" width="8" height="8" fill="${b}"/>`,
 puzzle:(a,b)=>`<path d="M26 32h13a6 6 0 1 1 12 0h13v13a6 6 0 1 1 0 12v13H51a6 6 0 1 0-12 0H26V57a6 6 0 1 0 0-12z" fill="${a}"/><circle cx="38" cy="45" r="3" fill="${b}"/>`,
 crown:(a,b)=>`<path d="M24 64l-3-32 15 13 14-20 14 20 15-13-3 32z" fill="${a}"/><circle cx="50" cy="52" r="4.5" fill="${b}"/><circle cx="36" cy="55" r="3" fill="${b}"/><circle cx="64" cy="55" r="3" fill="${b}"/>`,
 bolt:(a,b)=>`<path d="M57 18L30 50h16l-7 26 29-34H52z" fill="${a}" stroke="${a}" stroke-width="2" stroke-linejoin="round"/>`,
 drop:(a,b)=>`<path d="M50 18c10 15 19 25 19 36a19 19 0 0 1-38 0c0-11 9-21 19-36z" fill="${a}"/><path d="M41 55a9 9 0 0 0 9 9" stroke="${b}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
 anchor:(a,b)=>`<g fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round"><circle cx="50" cy="25" r="5"/><path d="M50 30v40M38 40h24M26 54c2 10 12 16 24 16s22-6 24-16"/></g><path d="M20 57l8-7 4 9zM80 57l-8-7-4 9z" fill="${a}"/>`,
 boat:(a,b)=>`<path d="M50 18v40" stroke="${b}" stroke-width="3"/><path d="M53 20l21 34H53z" fill="${a}"/><path d="M47 28L30 54h17z" fill="${a}" opacity=".7"/><path d="M24 60h52l-8 11H32z" fill="${b}"/>`,
 map:(a,b)=>`<path d="M22 28l18-6 20 6 18-6v44l-18 6-20-6-18 6z" fill="${a}"/><path d="M40 22v44M60 28v44" stroke="#fff" stroke-width="2" opacity=".5"/><path d="M28 58q10-16 22-8t18-14" fill="none" stroke="${b}" stroke-width="3" stroke-dasharray="4 3"/><path d="M64 30l6 6m0-6l-6 6" stroke="${b}" stroke-width="3"/>`,
 magnifier:(a,b)=>`<path d="M56 52l16 16" stroke="${a}" stroke-width="9" stroke-linecap="round"/><circle cx="44" cy="40" r="16" fill="${b}" stroke="${a}" stroke-width="6"/>`,
 code:(a,b)=>`<path d="M38 32L24 46l14 14M62 32l14 14-14 14" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M55 26L45 66" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`,
 robot:(a,b)=>`<path d="M50 20v8" stroke="${a}" stroke-width="3"/><circle cx="50" cy="19" r="3.5" fill="${b}"/><rect x="28" y="28" width="44" height="34" rx="9" fill="${a}"/><circle cx="40" cy="43" r="5" fill="${b}"/><circle cx="60" cy="43" r="5" fill="${b}"/><rect x="40" y="52" width="20" height="4" rx="2" fill="${b}"/><rect x="22" y="38" width="6" height="12" rx="3" fill="${a}"/><rect x="72" y="38" width="6" height="12" rx="3" fill="${a}"/>`,
 bulb:(a,b)=>`<path d="M50 18a19 19 0 0 0-11 34c2 2 3 4 3 8h16c0-4 1-6 3-8a19 19 0 0 0-11-34z" fill="${a}"/><rect x="42" y="62" width="16" height="9" rx="3" fill="${b}"/><path d="M44 40q6 6 12 0" stroke="#fff" stroke-width="3" fill="none"/>`,
 clock:(a,b)=>`<circle cx="50" cy="46" r="23" fill="${b}" stroke="${a}" stroke-width="5"/><path d="M50 46V31M50 46l10 6" stroke="${a}" stroke-width="4" stroke-linecap="round"/>`,
 mushroom:(a,b)=>`<path d="M22 48a28 24 0 0 1 56 0z" fill="${a}"/><path d="M42 48h16l3 20H39z" fill="#fef3c7"/><circle cx="38" cy="38" r="4" fill="${b}"/><circle cx="55" cy="32" r="3.5" fill="${b}"/><circle cx="65" cy="42" r="3" fill="${b}"/>`,
 berry:(a,b)=>`<path d="M50 30c-2-6 2-11 9-13-2 6-4 10-9 13z" fill="#22c55e"/><circle cx="39" cy="48" r="11" fill="${a}"/><circle cx="61" cy="48" r="11" fill="${a}"/><circle cx="50" cy="63" r="11" fill="${a}"/><circle cx="50" cy="38" r="10" fill="${a}"/><circle cx="36" cy="44" r="3" fill="#fff" opacity=".5"/><circle cx="58" cy="44" r="3" fill="#fff" opacity=".5"/><circle cx="47" cy="34" r="3" fill="#fff" opacity=".5"/>`,
 butterfly:(a,b)=>`<ellipse cx="36" cy="38" rx="14" ry="12" fill="${a}"/><ellipse cx="64" cy="38" rx="14" ry="12" fill="${a}"/><ellipse cx="38" cy="58" rx="10" ry="9" fill="${b}"/><ellipse cx="62" cy="58" rx="10" ry="9" fill="${b}"/><rect x="47" y="30" width="6" height="36" rx="3" fill="#1f2937"/><path d="M48 30l-6-9M52 30l6-9" stroke="#1f2937" stroke-width="2.5" stroke-linecap="round"/>`,
 bug:(a,b)=>`<circle cx="50" cy="28" r="8" fill="#1f2937"/><circle cx="50" cy="50" r="20" fill="${a}"/><path d="M50 30v40" stroke="#1f2937" stroke-width="3"/><circle cx="41" cy="44" r="4" fill="#1f2937"/><circle cx="59" cy="44" r="4" fill="#1f2937"/><circle cx="42" cy="58" r="3.5" fill="#1f2937"/><circle cx="58" cy="58" r="3.5" fill="#1f2937"/>`,
 dumbbell:(a,b)=>`<rect x="30" y="43" width="40" height="6" rx="3" fill="${b}"/><rect x="20" y="30" width="10" height="32" rx="3" fill="${a}"/><rect x="70" y="30" width="10" height="32" rx="3" fill="${a}"/><rect x="14" y="36" width="6" height="20" rx="2" fill="${a}"/><rect x="80" y="36" width="6" height="20" rx="2" fill="${a}"/>`,
 medal:(a,b)=>`<path d="M36 16h10l8 18H44zM64 16H54l-8 18h10z" fill="${a}"/><circle cx="50" cy="52" r="17" fill="#fbbf24" stroke="#b45309" stroke-width="3"/><path d="${star(50,52,10,4.5,5)}" fill="${b}"/>`,
 target:(a,b)=>`<circle cx="50" cy="46" r="24" fill="${a}"/><circle cx="50" cy="46" r="17" fill="#fff"/><circle cx="50" cy="46" r="10" fill="${a}"/><circle cx="50" cy="46" r="4" fill="#fff"/>`,
 trophy:(a,b)=>`<path d="M34 22h32v14a16 16 0 0 1-32 0z" fill="${a}"/><path d="M34 26h-8a8 8 0 0 0 8 12M66 26h8a8 8 0 0 1-8 12" stroke="${a}" stroke-width="4" fill="none"/><rect x="46" y="50" width="8" height="10" fill="${a}"/><rect x="36" y="60" width="28" height="8" rx="2" fill="${b}"/>`,
 skate:(a,b)=>`<path d="M30 22h16v22l20 6c7 2 10 6 10 12H30z" fill="${a}"/><path d="M36 30h6M36 37h6" stroke="#fff" stroke-width="2.5"/><path d="M36 62v8M66 62v8" stroke="#94a3b8" stroke-width="3"/><path d="M24 70h54" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>`,
 snowman:(a,b)=>`<circle cx="50" cy="58" r="15" fill="#fff" stroke="${a}" stroke-width="2.5"/><circle cx="50" cy="34" r="11" fill="#fff" stroke="${a}" stroke-width="2.5"/><rect x="42" y="16" width="16" height="10" fill="${a}"/><rect x="37" y="24" width="26" height="3" fill="${a}"/><path d="M50 35l9 2-9 2z" fill="#f97316"/><circle cx="46" cy="31" r="1.8" fill="#1f2937"/><circle cx="54" cy="31" r="1.8" fill="#1f2937"/><path d="M39 44h22v5H39zM56 46h5v10h-5z" fill="#ef4444"/>`,
 pan:(a,b)=>`<circle cx="44" cy="48" r="18" fill="${a}"/><rect x="60" y="45" width="22" height="7" rx="3.5" fill="${a}"/><ellipse cx="44" cy="48" rx="11" ry="10" fill="#fff"/><circle cx="44" cy="48" r="5" fill="#fbbf24"/>`,
 egg:(a,b)=>`<path d="M50 20c12 0 20 18 20 30a20 20 0 0 1-40 0c0-12 8-30 20-30z" fill="#fff" stroke="${a}" stroke-width="3"/><circle cx="50" cy="52" r="8" fill="${b}"/>`,
 pizza:(a,b)=>`<path d="M50 70L26 28q24-12 48 0z" fill="#fcd34d"/><path d="M26 28q24-12 48 0l-3 6q-21-10-42 0z" fill="#d97706"/><circle cx="44" cy="38" r="4.5" fill="${a}"/><circle cx="56" cy="44" r="4.5" fill="${a}"/><circle cx="49" cy="55" r="4" fill="${a}"/>`,
 speech:(a,b)=>`<path d="M24 26h52v32H44l-14 11V58h-6z" fill="${a}" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><circle cx="38" cy="42" r="3.5" fill="${b}"/><circle cx="50" cy="42" r="3.5" fill="${b}"/><circle cx="62" cy="42" r="3.5" fill="${b}"/>`,
 coin:(a,b)=>`<circle cx="50" cy="46" r="23" fill="#fbbf24" stroke="${a}" stroke-width="4"/><circle cx="50" cy="46" r="16" fill="none" stroke="${a}" stroke-width="2" stroke-dasharray="3 3"/><text x="50" y="53" text-anchor="middle" font-size="19" font-weight="700" font-family="Fredoka,sans-serif" fill="${a}">kr</text>`,
 cat:(a,b)=>`<path d="M26 22l12 12h24l12-12v30a24 20 0 0 1-48 0z" fill="${a}"/><circle cx="40" cy="46" r="4" fill="${b}"/><circle cx="60" cy="46" r="4" fill="${b}"/><path d="M47 54h6l-3 3z" fill="#f9a8d4"/><path d="M30 56l-10-2M30 60l-10 2M70 56l10-2M70 60l10 2" stroke="${a}" stroke-width="2"/>`,
 tooth:(a,b)=>`<path d="M36 22c6 0 8 4 14 4s8-4 14-4c8 0 10 10 8 18-2 6-4 10-5 20-1 7-6 7-7 0l-3-12c-1-4-5-4-6 0l-3 12c-1 7-6 7-7 0-1-10-3-14-5-20-2-8 0-18 8-18z" fill="#fff" stroke="${a}" stroke-width="3"/><path d="M38 32a5 5 0 0 1 6-3" stroke="${a}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".5"/>`,
 gamepad:(a,b)=>`<path d="M30 32h40c8 0 12 8 12 18s-4 18-10 18c-5 0-8-8-12-8H40c-4 0-7 8-12 8-6 0-10-8-10-18s4-18 12-18z" fill="${a}"/><path d="M34 42v12M28 48h12" stroke="${b}" stroke-width="4" stroke-linecap="round"/><circle cx="62" cy="44" r="3.5" fill="${b}"/><circle cx="69" cy="51" r="3.5" fill="${b}"/>`,
 kite:(a,b)=>`<path d="M50 18l18 20-18 26-18-26z" fill="${a}"/><path d="M50 18v46M32 38h36" stroke="${b}" stroke-width="2"/><path d="M50 64q-6 6 0 10t-2 8" stroke="${a}" stroke-width="2.5" fill="none"/>`,
 cross:(a,b)=>`<rect x="24" y="22" width="52" height="48" rx="9" fill="${a}"/><path d="M44 30h12v10h10v12H56v10H44V52H34V40h10z" fill="#fff"/>`,
 cloud:(a,b)=>`<circle cx="62" cy="32" r="10" fill="#fbbf24"/><path d="M32 64a12 12 0 0 1 0-24 16 16 0 0 1 30-2 13 13 0 0 1 6 26z" fill="#fff" stroke="${a}" stroke-width="3.5" stroke-linejoin="round"/>`,
 sock:(a,b)=>`<path d="M38 18h22v32l10 8a9 9 0 0 1-11 14L38 56z" fill="${a}"/><rect x="38" y="18" width="22" height="9" fill="${b}"/><path d="M38 32h22" stroke="${b}" stroke-width="3"/>`,
 shirt:(a,b)=>`<path d="M38 20L22 30l6 12 8-4v32h28V38l8 4 6-12-16-10c-2 5-6 7-12 7s-10-2-12-7z" fill="${a}"/><path d="M41 21c2 4 5 6 9 6s7-2 9-6" stroke="${b}" stroke-width="3" fill="none"/>`,
 zip:(a,b)=>`<rect x="44" y="18" width="12" height="54" rx="2" fill="${a}"/><path d="M44 24h5M51 30h5M44 36h5M51 42h5" stroke="${b}" stroke-width="3"/><rect x="41" y="46" width="18" height="13" rx="3" fill="${b}"/><circle cx="50" cy="56" r="2" fill="${a}"/>`,
 hat:(a,b)=>`<path d="M26 56a24 26 0 0 1 48 0z" fill="${a}"/><rect x="23" y="54" width="54" height="12" rx="4" fill="${b}"/><circle cx="50" cy="25" r="6" fill="${b}"/><path d="M38 40v12M50 34v18M62 40v12" stroke="${b}" stroke-width="2.5" opacity=".5"/>`,
 shoe:(a,b)=>`<path d="M20 58l4-24h12c2 6 8 8 14 8l12 4c8 2 18 4 18 12v2H20z" fill="${a}"/><rect x="20" y="58" width="60" height="7" rx="2" fill="${b}"/><path d="M38 42l4-4M45 44l4-4" stroke="${b}" stroke-width="2.5" stroke-linecap="round"/>`,
 nose:(a,b)=>`<path d="M50 14c-6 14-17 26-17 37 0 8 8 11 17 11s17-3 17-11c0-11-11-23-17-37z" fill="${a}"/><ellipse cx="43" cy="55" rx="4.5" ry="3.2" fill="#1f2937" opacity=".6"/><ellipse cx="57" cy="55" rx="4.5" ry="3.2" fill="#1f2937" opacity=".6"/><path d="M24 80L41 57" stroke="#f2b48a" stroke-width="10" stroke-linecap="round"/><path d="M38 60l2-3" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
 beard:(a,b)=>`<path d="M24 28c0 18 4 31 10 37l4-5 4 7 4-6 4 8 4-8 4 6 4-7 4 5c6-6 10-19 10-37-6 7-15 9-26 9s-20-2-26-9z" fill="${a}"/><path d="M33 42c6-7 12-5 17 0 5-5 11-7 17 0-6 5-12 3-17 0-5 3-11 5-17 0z" fill="${b}"/><path d="M42 52q8 4 16 0" stroke="#7f1d1d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 26h60" stroke="${a}" stroke-width="4" stroke-linecap="round"/>`,
 zzz:(a,b)=>`<text x="44" y="62" text-anchor="middle" font-size="30" font-weight="700" font-family="Fredoka,sans-serif" fill="${a}">Z</text><text x="62" y="44" text-anchor="middle" font-size="21" font-weight="700" font-family="Fredoka,sans-serif" fill="${a}">z</text><text x="74" y="30" text-anchor="middle" font-size="14" font-weight="700" font-family="Fredoka,sans-serif" fill="${b}">z</text>`,
 bandage:(a,b)=>`<g transform="rotate(-35 50 46)"><rect x="16" y="35" width="68" height="22" rx="11" fill="${a}"/><rect x="38" y="35" width="24" height="22" fill="${b}"/><circle cx="44" cy="42" r="1.6" fill="${a}"/><circle cx="56" cy="42" r="1.6" fill="${a}"/><circle cx="44" cy="50" r="1.6" fill="${a}"/><circle cx="56" cy="50" r="1.6" fill="${a}"/></g>`,
 coffee:(a,b)=>`<path d="M26 34h38v18a14 14 0 0 1-14 14h-10a14 14 0 0 1-14-14z" fill="${a}"/><path d="M64 38h4a7 7 0 0 1 0 14h-4" stroke="${a}" stroke-width="4" fill="none"/><path d="M38 16q-4 5 0 10t0 4M50 14q-4 5 0 10t0 4" stroke="${b}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 toast:(a,b)=>`<path d="M26 36a12 12 0 0 1 8-16h32a12 12 0 0 1 8 16v32H26z" fill="${a}"/><rect x="32" y="32" width="36" height="30" rx="4" fill="${b}"/>`,
 key:(a,b)=>`<circle cx="33" cy="46" r="12" fill="none" stroke="${a}" stroke-width="6"/><path d="M45 46h30M67 46v11M75 46v8" stroke="${a}" stroke-width="6" stroke-linecap="round"/><circle cx="33" cy="46" r="4" fill="${b}"/>`,
 glasses:(a,b)=>`<circle cx="33" cy="48" r="12" fill="${b}" stroke="${a}" stroke-width="4"/><circle cx="67" cy="48" r="12" fill="${b}" stroke="${a}" stroke-width="4"/><path d="M45 46q5-5 10 0M21 44l-4-9M79 44l4-9" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 bus:(a,b)=>`<rect x="26" y="18" width="48" height="48" rx="8" fill="${a}"/><rect x="31" y="25" width="38" height="17" rx="3" fill="${b}"/><circle cx="35" cy="56" r="3.5" fill="${b}"/><circle cx="65" cy="56" r="3.5" fill="${b}"/><rect x="30" y="64" width="8" height="8" rx="2" fill="${a}"/><rect x="62" y="64" width="8" height="8" rx="2" fill="${a}"/>`,
 cheese:(a,b)=>`<path d="M22 62V42l40-18 16 18v20z" fill="#fbbf24" stroke="${a}" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 42h56" stroke="#d97706" stroke-width="2"/><circle cx="36" cy="52" r="4" fill="#d97706"/><circle cx="58" cy="55" r="3" fill="#d97706"/><circle cx="67" cy="48" r="2.5" fill="#d97706"/>`,
 cart:(a,b)=>`<rect x="34" y="34" width="32" height="14" rx="2" fill="${b}"/><path d="M18 24h9l7 30h32l6-22H32" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="65" r="5" fill="${a}"/><circle cx="62" cy="65" r="5" fill="${a}"/>`,
 banana:(a,b)=>`<path d="M26 28c0 24 14 38 36 38 6 0 10-2 12-4-24 0-38-14-40-36z" fill="#fde047" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 28l-2-6" stroke="#78350f" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="50" r="2.5" fill="#92400e"/><circle cx="54" cy="58" r="3" fill="#92400e"/><circle cx="37" cy="40" r="2" fill="#92400e"/>`,
 spoon:(a,b)=>`<ellipse cx="40" cy="34" rx="11" ry="15" fill="${a}" transform="rotate(-38 40 34)"/><path d="M47 43l24 27" stroke="${a}" stroke-width="7" stroke-linecap="round"/><ellipse cx="38" cy="32" rx="4" ry="7" fill="${b}" opacity=".5" transform="rotate(-38 38 32)"/>`,
 phone:(a,b)=>`<rect x="34" y="16" width="32" height="58" rx="7" fill="${a}"/><rect x="38" y="23" width="24" height="40" rx="2" fill="${b}"/><circle cx="50" cy="68" r="2.5" fill="${b}"/>`,
 toilet:(a,b)=>`<path d="M40 26h26v40H40" fill="#fff" stroke="${a}" stroke-width="3"/><path d="M66 66v8h-8" stroke="${a}" stroke-width="3" fill="none"/><ellipse cx="40" cy="46" rx="13" ry="20" fill="#fff" stroke="${a}" stroke-width="3"/><ellipse cx="40" cy="46" rx="5" ry="8" fill="${a}"/>`,
 door:(a,b)=>`<rect x="31" y="17" width="38" height="56" rx="3" fill="${a}"/><circle cx="61" cy="47" r="3.5" fill="${b}"/><rect x="36" y="23" width="28" height="16" rx="2" fill="#fff" opacity=".3"/><rect x="36" y="45" width="18" height="22" rx="2" fill="#fff" opacity=".15"/>`,
 umbrella:(a,b)=>`<path d="M20 46a30 26 0 0 1 60 0q-5-5-10 0-5-5-10 0-5-5-10 0-5-5-10 0-5-5-10 0z" fill="${a}"/><path d="M50 46v18a5 5 0 0 1-10 0M50 20v-4" stroke="${b}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 car:(a,b)=>`<path d="M18 58v-10l9-14h46l9 14v10z" fill="${a}"/><path d="M31 37h38l5 10H26z" fill="${b}"/><circle cx="33" cy="60" r="7" fill="#1f2937"/><circle cx="67" cy="60" r="7" fill="#1f2937"/><circle cx="33" cy="60" r="2.5" fill="#fff"/><circle cx="67" cy="60" r="2.5" fill="#fff"/>`,
 mic:(a,b)=>`<rect x="40" y="16" width="20" height="34" rx="10" fill="${a}"/><path d="M32 42a18 18 0 0 0 36 0M50 60v10M40 72h20" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M26 20l48 48" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`,
 pillow:(a,b)=>`<path d="M22 28q28-8 56 0q-5 18 0 36q-28 8-56 0q5-18 0-36z" fill="${a}"/><path d="M34 40q16 5 32 0M34 52q16 5 32 0" stroke="${b}" stroke-width="2.5" fill="none" opacity=".7"/>`,
 jar:(a,b)=>`<rect x="34" y="16" width="32" height="10" rx="3" fill="${b}"/><path d="M32 28h36v38a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6z" fill="${a}"/><rect x="38" y="40" width="24" height="16" rx="2" fill="#fff" opacity=".85"/>`,
 mail:(a,b)=>`<rect x="20" y="26" width="60" height="40" rx="5" fill="${a}"/><path d="M22 28l28 21 28-21" stroke="${b}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 light:(a,b)=>`<rect x="37" y="14" width="26" height="62" rx="9" fill="${a}"/><circle cx="50" cy="27" r="6.5" fill="#6b7280"/><circle cx="50" cy="45" r="6.5" fill="#6b7280"/><circle cx="50" cy="63" r="6.5" fill="#22c55e"/>`,
 lift:(a,b)=>`<path d="M14 28L86 16" stroke="${b}" stroke-width="3" stroke-linecap="round"/><path d="M52 22v16" stroke="${a}" stroke-width="4"/><path d="M34 38h34" stroke="${a}" stroke-width="4" stroke-linecap="round"/><path d="M36 38v22h30" stroke="${a}" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 72h30" stroke="${b}" stroke-width="4" stroke-linecap="round"/><path d="M48 60v10M60 60v10" stroke="${a}" stroke-width="4" stroke-linecap="round"/>`,
 goggles:(a,b)=>`<path d="M16 45h68" stroke="${b}" stroke-width="7" stroke-linecap="round"/><path d="M24 32h52a6 6 0 0 1 6 6v12a10 10 0 0 1-10 10H62l-6-8h-12l-6 8H28a10 10 0 0 1-10-10V38a6 6 0 0 1 6-6z" fill="${a}"/><path d="M30 40q20-6 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`,
 skiboot:(a,b)=>`<path d="M34 18h22l4 24 14 10v12H30V44z" fill="${a}"/><path d="M34 28h22M34 36h24" stroke="${b}" stroke-width="3"/><rect x="26" y="64" width="54" height="7" rx="3" fill="${b}"/>`,
 skis:(a,b)=>`<path d="M26 72L66 20" stroke="${a}" stroke-width="7" stroke-linecap="round"/><path d="M74 72L34 20" stroke="${b}" stroke-width="7" stroke-linecap="round"/><path d="M64 22q3-6 8-4M36 22q-3-6-8-4" stroke-width="5" fill="none" stroke-linecap="round" stroke="${a}"/>`,
 duck:(a,b)=>`<path d="M14 76q7-4 14 0t14 0 14 0 14 0 14 0" stroke="#38bdf8" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M20 56c0-11 9-17 21-17h7c-6-4-8-10-6-16 2-9 11-13 19-11 9 2 13 11 11 19-1 4-3 7-6 9 11 2 17 9 17 17 0 11-13 19-31 19S20 68 20 56z" fill="#fcd34d" stroke="#d97706" stroke-width="2"/><path d="M74 25c7-2 12 0 14 4-4 4-10 4-15 2z" fill="#f97316"/><path d="M34 52q12-9 24 1-10 10-24-1z" fill="#f59e0b"/><circle cx="64" cy="22" r="3.4" fill="#1f2937"/><circle cx="65.2" cy="20.8" r="1.2" fill="#fff"/><circle cx="58" cy="30" r="3" fill="#fb7185" opacity=".55"/>`,
 ufo:(a,b)=>`<path d="M42 54l-8 18h32l-8-18z" fill="${b}" opacity=".35"/><ellipse cx="50" cy="46" rx="31" ry="9" fill="${a}"/><path d="M36 43a14 14 0 0 1 28 0z" fill="${b}"/><circle cx="34" cy="47" r="2.5" fill="#fff"/><circle cx="50" cy="49" r="2.5" fill="#fff"/><circle cx="66" cy="47" r="2.5" fill="#fff"/>`,
 eye:(a,b)=>`<path d="M14 46q36-32 72 0q-36 32-72 0z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="46" r="12" fill="${a}"/><circle cx="50" cy="46" r="5.5" fill="#1f2937"/><circle cx="54" cy="42" r="2.5" fill="#fff"/>`,
 snail:(a,b)=>`<path d="M16 66q2-6 10-6h46q8 0 10 6z" fill="${b}"/><path d="M24 62q-6-12 0-18" stroke="${b}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M22 44l-5-10M26 44l3-10" stroke="${b}" stroke-width="2.5" stroke-linecap="round"/><circle cx="54" cy="42" r="18" fill="${a}"/><path d="M54 42m-3 0a3 3 0 1 1 6 0a7 7 0 1 1-13 0a11 11 0 1 1 21 0" stroke="#fff" stroke-width="3" fill="none" opacity=".75" stroke-linecap="round"/>`,
 sleepy:(a,b)=>`<circle cx="46" cy="50" r="23" fill="#ffe0c2"/><path d="M24 44q0-24 24-24 18 0 22 14z" fill="${b}"/><circle cx="72" cy="36" r="5" fill="#fff"/><path d="M33 50q5 4 10 0M51 50q5 4 10 0" stroke="#1f2937" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="33" cy="58" r="4.5" fill="${a}" opacity=".75"/><circle cx="61" cy="58" r="4.5" fill="${a}" opacity=".75"/><path d="M42 63q5 3 10 0" stroke="#1f2937" stroke-width="2.5" fill="none" stroke-linecap="round"/><text x="74" y="64" font-size="15" font-weight="700" font-family="Fredoka,sans-serif" fill="${b}">z</text><text x="82" y="54" font-size="10" font-weight="700" font-family="Fredoka,sans-serif" fill="${b}">z</text>`,
 reel:(a,b)=>`<rect x="32" y="14" width="36" height="62" rx="8" fill="#1f2937"/><rect x="36" y="20" width="28" height="46" rx="3" fill="${a}"/><path d="M45 34v16l13-8z" fill="#fff"/><circle cx="50" cy="71" r="2.2" fill="#6b7280"/><path d="M72 22v14a4 3 0 1 1-2-2.6V24l8-2v10a4 3 0 1 1-2-2.6v-7z" fill="${b}"/><path d="M20 30a5 5 0 0 1 8 0M17 36a10 10 0 0 1 14 0" stroke="${b}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
 dice:(a,b)=>`<g transform="rotate(-12 42 44)"><rect x="20" y="22" width="42" height="42" rx="9" fill="#fff" stroke="${a}" stroke-width="3.5"/><circle cx="31" cy="33" r="4" fill="${a}"/><circle cx="51" cy="33" r="4" fill="${a}"/><circle cx="41" cy="43" r="4" fill="${a}"/><circle cx="31" cy="53" r="4" fill="${a}"/><circle cx="51" cy="53" r="4" fill="${a}"/></g><g transform="rotate(16 70 60)"><rect x="57" y="47" width="26" height="26" rx="6" fill="${b}"/><circle cx="64" cy="54" r="2.8" fill="#fff"/><circle cx="76" cy="66" r="2.8" fill="#fff"/></g>`,
 meeple:(a,b)=>`<path d="M50 16a10 10 0 0 1 10 10c0 3-1 6-3 8l19 6c4 1 6 4 6 7s-3 6-7 6h-7l8 19H58l-8-11-8 11H24l8-19h-7c-4 0-7-3-7-6s2-6 6-7l19-6c-2-2-3-5-3-8a10 10 0 0 1 10-10z" fill="${a}"/><circle cx="46" cy="25" r="2" fill="${b}"/><circle cx="54" cy="25" r="2" fill="${b}"/>`,
 cards:(a,b)=>`<g transform="rotate(-14 40 48)"><rect x="22" y="22" width="32" height="46" rx="5" fill="#fff" stroke="${a}" stroke-width="3"/><path d="M38 50l-7-7a4 4 0 0 1 7-4 4 4 0 0 1 7 4z" fill="${b}"/></g><g transform="rotate(12 60 46)"><rect x="44" y="20" width="32" height="46" rx="5" fill="#fff" stroke="${a}" stroke-width="3"/><path d="M60 33l7 10-7 10-7-10z" fill="${a}"/><text x="48" y="31" font-size="9" font-weight="700" font-family="Fredoka,sans-serif" fill="${a}">A</text></g>`,
 suitcase:(a,b)=>`<path d="M36 38v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5" stroke="${b}" stroke-width="3.5" fill="none"/><rect x="20" y="38" width="50" height="32" rx="6" fill="${a}"/><path d="M20 50h50" stroke="${b}" stroke-width="2.5"/><rect x="40" y="46" width="10" height="7" rx="2" fill="${b}"/><path d="M25 70v4M65 70v4" stroke="${b}" stroke-width="3.5" stroke-linecap="round"/><g transform="rotate(-28 18 22)"><rect x="11" y="10" width="14" height="17" rx="5" fill="#1f2937"/><circle cx="18" cy="16" r="2.2" fill="#ef4444"/><circle cx="18" cy="22" r="1.6" fill="#9ca3af"/><path d="M16 27h4v13l-2 2-2-2z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1"/></g><path d="M71 46h17l-2 25H73z" fill="#2563eb"/><path d="M75 46v-4a4.5 4.5 0 0 1 9 0v4" stroke="#2563eb" stroke-width="2.5" fill="none"/><rect x="73" y="54" width="14" height="4" fill="#facc15"/><rect x="60" y="8" width="7" height="24" rx="3.5" fill="#fff" stroke="#38bdf8" stroke-width="1.6"/><rect x="61.8" y="4" width="3.4" height="6" rx="1.5" fill="#38bdf8"/><circle cx="63.5" cy="18" r="1.6" fill="#38bdf8"/><rect x="55" y="31" width="17" height="5" rx="2.5" fill="#94a3b8"/><path d="M76 14l-3 5h3l-2 5" stroke="${b}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="4" y="62" font-size="14" font-weight="700" font-family="Fredoka,sans-serif" fill="${b}">?</text>`,
 banner:(a,b)=>`<path d="M32 16v60" stroke="${b}" stroke-width="4.5" stroke-linecap="round"/><path d="M34 19h38l-8 12 8 12H34z" fill="${a}"/><circle cx="32" cy="15" r="3.5" fill="${b}"/>`
};
let U=0;
const sc=k=>`translate(50 50) scale(${k}) translate(-50 -50)`;
function badge(b){
  const i=++U,sh=SH[b.sh]?b.sh:'round',d=SH[sh],c=b.c||P.blue,pin=sh==='pin',s=String(b.s||'');
  const fit=s.length>6?` textLength="${Math.min(74,s.length*9)}" lengthAdjust="spacingAndGlyphs"`:'';
  return `<svg class="bd${b.glow?' glow':''}" viewBox="0 0 100 100" role="img" aria-label="${esc(b.n)}">`
  +(pin?`<defs><linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".45" stop-color="#c9971c"/><stop offset=".7" stop-color="#ffe58a"/><stop offset="1" stop-color="#a8780f"/></linearGradient></defs>`:'')
  +`<path d="${d}" fill="${pin?`url(#g${i})`:c[0]}"/>`
  +(pin?`<path d="${d}" transform="${sc(.87)}" fill="${c[0]}"/>`:`<path d="${d}" transform="${sc(.89)}" fill="none" stroke="${c[1]}" stroke-width="2" stroke-dasharray="3.5 2.6"/>`)
  +`<path d="${d}" transform="${sc(pin?.74:.79)}" fill="${c[2]}"/>`
  +`<g transform="translate(50 43) scale(.66) translate(-50 -46)">${(IC[b.i]||IC.star)(c[3],c[4])}</g>`
  +`<path d="M4 66h92l-7 8 7 8H4l7-8z" fill="#000" opacity=".18" transform="translate(0 1.5)"/><path d="M4 66h92l-7 8 7 8H4l7-8z" fill="${c[5]}"/>`
  +`<text x="50" y="77.6" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif" letter-spacing=".6"${fit}>${esc(s)}</text>`
  +(pin?`<path d="M20 30L50 13l10 6-34 20z" fill="#fff" opacity=".28"/>`:'')
  +(b.glow?`<clipPath id="k${i}"><path d="${d}"/></clipPath><g clip-path="url(#k${i})"><rect class="shine" x="-10" y="-20" width="22" height="140" fill="#fff" opacity=".55" transform="rotate(20 50 50)"/></g>`
    +`<g fill="#fff"><path class="spark" d="M86 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path class="spark s2" d="M12 58l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><path class="spark s3" d="M78 84l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/></g>`:'')
  +`</svg>`;
}

// ---------- Tillstånd ----------
const $=id=>document.getElementById(id);
let B=BASE.slice(),S=null,uid=null,isBoard=false,busy=false;
let grats=null,filt='Alla',open=null,pid=null,prevHash='#topp';
const API='api/';
const byId=id=>B.find(b=>b.id===id);
const str=(v,n)=>String(v??'').slice(0,n);
const mem=id=>S?.members.find(m=>m.id===id);
const who=id=>{const m=mem(id);if(!m)return 'Någon';return m.name+(m.nick?' «'+m.nick+'»':'')+(id===uid?' (du)':'')};
const myEarned=()=>new Map((S?.earned||[]).filter(e=>e.m===uid).map(e=>[e.b,e.at]));
const award=id=>(S?.nominations||[]).find(n=>n.status==='ok'&&n.to===uid&&n.badge===id);
const got=id=>myEarned().has(id)||!!award(id);
const mineList=()=>B.filter(b=>got(b.id));
const av=(id,cls='av')=>{const m=mem(id);const l=esc(((m?.name||'?')[0]||'?').toUpperCase());return m?.photo?`<img class="${cls} ph" src="api/photo/${m.id}?v=${m.photo}" alt="" loading="lazy">`:`<span class="${cls}">${l}</span>`};
const whoH=id=>av(id,'av-s')+'<span>'+esc(who(id))+'</span>';
const rankOf=n=>RANK.filter(r=>n>=r[0]).pop()[1];
const LEADER='Den store ledaren tillika stormogulen';
const titleOf=(id,n)=>mem(id)?.board?LEADER:rankOf(n);
function badgesOf(id){
  const m=new Map();
  (S?.earned||[]).filter(e=>e.m===id).forEach(e=>m.set(e.b,{at:e.at,self:true}));
  (S?.nominations||[]).filter(x=>x.status==='ok'&&x.to===id).forEach(x=>m.set(x.badge,{at:x.dat||x.at,aw:x}));
  return [...m].filter(([b])=>byId(b)).map(([b,v])=>({b:byId(b),...v})).sort((a,c)=>c.at-a.at);
}
const note=t=>{$('note').textContent=t};
let tt;const toast=t=>{const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,4500)};
const day=t=>new Date(t).toLocaleDateString('sv-SE',{day:'numeric',month:'short',year:'numeric'});
function rebuild(){
  B=BASE.concat((S?.custom||[]).map(c=>({id:'c_'+c.id,n:str(c.n,32),s:str(c.s,10).toUpperCase(),k:CATS.includes(c.k)?c.k:'Egna',sh:SH[c.sh]?c.sh:'round',i:IC[c.i]?c.i:'star',c:P[c.p]||P.blue,d:str(c.d,160),by:c.by,custom:true,at:c.at})));
}

// ---------- Server ----------
async function call(path,body){
  const r=await fetch(API+path,body===undefined?{credentials:'same-origin'}:{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(r.status===401){gate(true);throw new Error('login')}
  if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||'fel');
  return r.json();
}
async function load(){
  if(busy)return;busy=true;
  try{S=await call('state');uid=S.me.id;isBoard=!!S.me.board;gate(false);note('');render();showNewAwards()}
  catch(e){if(e.message!=='login')note('Kunde inte nå servern just nu. Försöker igen …')}
  busy=false;
}
async function act(path,body,ok){
  try{const r=await call(path,body);if(ok)toast(ok);await load();return r}
  catch(e){if(e.message!=='login')toast('Det gick inte: '+e.message);return null}
}
function gate(on){$('gate').hidden=!on;document.body.classList.toggle('locked-out',on)}

// ---------- Rendering ----------
const pile=['strumpor','skagg','nasa','kylkaffe','lego'].map(byId);
const pos=[[2,30,-12],[30,4,6],[58,28,-4],[20,58,10],[56,60,-14]];
$('pile').innerHTML=pile.map((b,i)=>badge(b).replace('<svg ',`<svg style="left:${pos[i][0]}%;top:${pos[i][1]}%;rotate:${pos[i][2]}deg;animation-delay:${-i*1.1}s" `)).join('');
$('seats').innerHTML=SEATS.map(s=>`<button class="seat2" data-duty="${esc(s[0]+': '+s[4])}" aria-label="${esc(s[0]+'. '+s[4])}">${badge({n:s[0],s:s[1],sh:'pin',i:s[2],c:P[s[3]]})}<span>${s[0]}</span></button>`).join('');
$('pK').innerHTML=CATS.map(k=>`<option>${k}</option>`).join('');
$('pIcons').innerHTML=Object.keys(IC).map(k=>`<button type="button" data-ic="${k}" aria-label="${k}" aria-pressed="${k==='coffee'}"><svg viewBox="20 14 60 62">${IC[k]('#1b1830','#ff5b35')}</svg></button>`).join('');
$('pPal').innerHTML=Object.entries(P).map(([k,c])=>`<button type="button" data-pal="${k}" aria-label="Färg ${k}" aria-pressed="${k==='brown'}" style="background:${c[0]};border-color:${c[5]}"></button>`).join('');

function render(){
  if(!S)return;
  rebuild();
  const n=mineList().length;
  $('rCount').textContent=n;
  $('rTitle').textContent=titleOf(uid,n);
  $('hello').textContent='Hej '+S.me.name+'!';
  if(document.activeElement!==$('nick'))$('nick').value=S.me.nick||'';
  $('myAv').innerHTML=av(uid,'big');$('photoRm').hidden=!mem(uid)?.photo;
  const chips=['Alla','Tagna','Ej tagna',...CATS,...(B.some(b=>b.k==='Egna')?['Egna']:[]),...(S.custom.length?['Nya från styrelsen']:[])];
  if(!chips.includes(filt))filt='Alla';
  $('chips').innerHTML=chips.map(k=>`<button data-k="${esc(k)}" aria-pressed="${k===filt}">${esc(k)}</button>`).join('');
  const q=$('q').value.trim().toLowerCase();
  const list=B.filter(b=>(filt==='Alla'||(filt==='Tagna'?got(b.id):filt==='Ej tagna'?!got(b.id):filt==='Nya från styrelsen'?b.custom:b.k===filt))&&(!q||(b.n+' '+b.d+' '+b.k).toLowerCase().includes(q)));
  $('cnt').textContent=list.length+(list.length===1?' pinne':' pinnar');
  $('grid').innerHTML=list.length?list.map(b=>`<button class="card ${got(b.id)?'got':'locked'}" data-id="${esc(b.id)}">${badge(b)}<h3>${esc(b.n)}</h3><small>${esc(b.k)}</small>${b.custom?'<span class="tag">Ny</span>':''}</button>`).join(''):'<p>Inga pinnar här.</p>';
  const me=myEarned(),at=id=>me.get(id)||award(id)?.dat||0;
  const mine=mineList().sort((a,b)=>at(a.id)-at(b.id));
  $('band').innerHTML=mine.length?mine.map(b=>`<button data-id="${esc(b.id)}" title="${esc(b.n)}">${badge(b)}</button>`).join(''):`<p class="empty" style="grid-column:1/-1">Ditt band är tomt än så länge.<br>Satte du på dig strumporna i fel ordning i dag? Börja där!</p>`;
  $('minaTxt').textContent=mine.length?`Du har ${mine.length} av ${B.length} pinnar.`:'Här syns pinnarna du har tagit.';
  renderTop();renderBoard();renderGang();if(!$('natverk').hidden)renderGraph();if(pid!=null)renderPerson();if(caseKey)renderCase();
  if(open)renderDlg();
}

function renderTop(){
  const m={};S.members.forEach(x=>m[x.id]=new Set);
  const add=(u,id)=>{if(m[u]&&byId(id))m[u].add(id)};
  S.earned.forEach(e=>add(e.m,e.b));
  S.nominations.filter(x=>x.status==='ok').forEach(x=>add(x.to,x.badge));
  const rows=Object.entries(m).map(([id,s])=>({id:+id,ids:[...s]})).sort((a,b)=>b.ids.length-a.ids.length);
  $('list').innerHTML=rows.map((r,i)=>`<div class="row${r.id===uid?' me':''}" data-person="${r.id}" role="link" tabindex="0"><div class="pos">${i+1}</div><div><div class="nm">${whoH(r.id)}</div><div class="mini">${r.ids.length?r.ids.map(id=>badge(byId(id))).join(''):'<small>Inga pinnar än</small>'}</div></div><div class="n">${r.ids.length}</div></div>`).join('');
}

const props=()=>S.proposals.map(x=>({...x,kind:'p',key:'p'+x.id}));
const noms=()=>S.nominations.map(x=>({...x,kind:'n',key:'n'+x.id}));
function itemHtml(x,acts){
  const b=x.kind==='p'?{n:x.n,s:str(x.s,10).toUpperCase(),sh:x.sh,i:x.i,c:P[x.p]}:byId(x.badge);
  if(!b)return '';
  const st=x.status==='ok'?'<span class="st y">Beviljat</span>':x.status==='no'?'<span class="st n">Avslaget</span>':'<span class="st w">Väntar</span>';
  const txt=x.kind==='p'
    ?`<b>Förslag: ${esc(x.n)}</b> ${st}<p>"${esc(x.d)}" · föreslaget av ${whoH(x.u)}</p>`
    :`<b>${whoH(x.to)} nominerad till ${esc(b.n)}</b> ${st}<p>${x.why?`"${esc(x.why)}" · `:''}nominerad av ${whoH(x.u)}</p>`;
  return `<div class="item" data-case="${x.key}" role="button" tabindex="0">${badge(b)}<div>${txt}<div class="more">Tryck för förklaring</div></div>${acts&&x.status==='pending'?`<div class="acts"><button class="ok" data-dec="${x.key}" data-ok="1">Bevilja</button><button class="no" data-dec="${x.key}" data-ok="0">Avslå</button></div>`:'<div></div>'}</div>`;
}
function renderBoard(){
  const bm=S.members.find(m=>m.board);
  $('leader').innerHTML=bm?`${av(bm.id,'big')}<div><div class="ttl2">${LEADER}</div><div class="nm2">${esc(bm.name)}${bm.nick?` <span class="nk2">«${esc(bm.nick)}»</span>`:''}</div></div>`:'';
  document.querySelectorAll('.seat .who').forEach(e=>e.innerHTML=bm?av(bm.id,'av-s')+esc(bm.name):'Tommy');
  document.querySelectorAll('.seat .nk').forEach(e=>e.textContent=bm?.nick?'«'+bm.nick+'»':'');
  const all=[...props(),...noms()].sort((a,b)=>(b.at||0)-(a.at||0));
  const pend=all.filter(x=>x.status==='pending');
  $('inboxN').textContent=isBoard&&pend.length?pend.length:'';
  const on=!!S.auto,np=pend.filter(x=>x.kind==='n').length;
  $('autoBox').hidden=!isBoard;$('autoBox').classList.toggle('on',on);
  $('autoSw').setAttribute('aria-checked',on);$('autoSw').textContent=on?'PÅ':'AV';
  $('autoT').textContent='Autobeviljning '+(on?'är på':'är av');
  $('autoP').textContent=on?'Alla nya nomineringar beviljas direkt. Tryck för att stänga av.':(np?'Slå på så beviljas de '+np+' väntande nomineringarna och alla nya, tills du stänger av.':'Slå på så beviljas alla nya nomineringar direkt, tills du stänger av.');
  $('autoBan').hidden=isBoard||!on;
  $('inboxTtl').textContent=isBoard?'Ärenden att besluta':'Ärenden hos styrelsen';
  $('inbox').innerHTML=pend.length?pend.map(x=>itemHtml(x,isBoard)).join(''):'<p>Inga ärenden väntar. Styrelsen tar en fikapaus.</p>';
  const done=all.filter(x=>x.status!=='pending').sort((a,b)=>(b.dat||0)-(a.dat||0)).slice(0,40);
  $('proto').innerHTML=done.length?done.map(x=>itemHtml(x,false)).join(''):'<p>Inga beslut fattade än.</p>';
  const sel=$('nB'),cur=sel.value;
  sel.innerHTML=B.map(b=>`<option value="${esc(b.id)}">${esc(b.n)}</option>`).join('');
  if(cur&&byId(cur))sel.value=cur;
  const to=$('nTo'),ct=to.value;
  to.innerHTML='<option value="">Välj person</option>'+S.members.map(m=>`<option value="${m.id}">${esc(who(m.id))}</option>`).join('');
  if(ct&&mem(+ct))to.value=ct;
  prevN();renderSuggest();
  $('admin').hidden=!isBoard;
  $('nAward').hidden=!isBoard;
  $('mutaNr').textContent=S.muta||'';
  $('pGo').textContent=isBoard?'Skapa pinnen direkt':'Skicka till styrelsen';
  $('skapaTxt').textContent=isBoard?'Hitta på en egen pinne. Pinnar du skapar blir riktiga direkt.':'Hitta på en egen pinne. Styrelsen beslutar om den blir en riktig pinne.';
  $('pFormT').textContent=isBoard?'Ny pinne':'Ditt förslag';
  const mp=props().filter(x=>x.u===uid).sort((a,b)=>(b.at||0)-(a.at||0));
  $('myProps').innerHTML=mp.length?mp.map(x=>itemHtml(x,false)).join(''):'<p>Du har inte föreslagit någon pinne än.</p>';
  if(isBoard)$('members').innerHTML=S.members.map(m=>`<div class="item">${av(m.id)}<div><b>${esc(m.name)}</b>${m.nick?` «${esc(m.nick)}»`:''}${m.board?' <span class="st y">Styrelsen</span>':''}${m.hidden?' <span class="st n">Dold</span>':''}<p>${(S.earned.filter(e=>e.m===m.id).length)} pinnar tagna</p></div><div class="acts"><button class="no" data-link="${m.id}">Ny länk</button>${m.photo?`<button class="no" data-prm="${m.id}">Ta bort bild</button>`:''}${m.board?'':`<button class="no" data-hide="${m.id}">${m.hidden?'Visa för alla':'Dölj'}</button>`}${m.id===uid?'':`<button class="no" data-rm="${m.id}">Ta bort</button>`}</div></div>`).join('');
}
function prevP(){
  $('pPrev').innerHTML=badge({n:$('pN').value||'Ny pinne',s:($('pS').value||'NY').toUpperCase(),sh:$('pSh').value,i:$('pI').value,c:P[$('pP').value]});
  document.querySelectorAll('[data-ic]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.ic===$('pI').value));
  document.querySelectorAll('[data-pal]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.pal===$('pP').value));
}
function prevN(){const b=byId($('nB').value);$('nPrev').innerHTML=b?badge(b):'';$('nPrevTxt').textContent=b?b.d:'Välj en pinne.'}

function renderDlg(){
  const b=byId(open);if(!b){closeDlg();return}
  const a=award(b.id),g=got(b.id),mine=myEarned().get(b.id);
  $('dName').textContent=b.n;$('dCat').textContent=b.k;$('dDesc').textContent=b.d;
  const by=$('dBy');by.hidden=true;
  if(a){by.hidden=false;by.textContent=`Tilldelad av styrelsen ${day(a.dat||a.at)} efter nominering av ${who(a.u)}.${a.why?` "${a.why}"`:''}`}
  else if(mine){by.hidden=false;by.textContent='Tagen '+day(mine)+'.'}
  else if(b.custom){by.hidden=false;by.textContent=`Ny pinne, föreslagen av ${who(b.by)} och antagen av styrelsen.`}
  if(grats&&grats.id===b.id){by.hidden=false;by.textContent=grats.t}
  $('dTake').hidden=g;
  $('dUndo').hidden=!(mine&&!a);
  $('dBadge').classList.toggle('locked',!g);
}
function openDlg(id){open=id;$('dBadge').innerHTML=badge(byId(id));renderDlg();$('ov').hidden=false;$('dX').focus()}
function closeDlg(){open=null;grats=null;$('ov').hidden=true}

function renderGang(){
  if(!S)return;
  const ms=[...S.members].sort((a,b)=>a.name.localeCompare(b.name,'sv'));
  $('people').innerHTML=ms.map(m=>{const n=badgesOf(m.id).length;return `<button class="pcard" data-person="${m.id}">${av(m.id,'big')}<b>${esc(m.name)}${m.id===uid?' (du)':''}${m.hidden?' · dold':''}</b>${m.nick?`<i>«${esc(m.nick)}»</i>`:''}<small>${n} ${n===1?'pinne':'pinnar'} · ${esc(titleOf(m.id,n))}</small></button>`}).join('');
}
function renderPerson(){
  if(!S||pid==null)return;
  const m=mem(pid);
  if(!m){$('pHead').innerHTML='<p>Den här personen finns inte längre.</p>';$('pBand').innerHTML='';$('pHist').innerHTML='';$('pNom').hidden=true;return}
  const bs=badgesOf(m.id);
  $('pHead').innerHTML=`${av(m.id,'big')}<div><h2>${esc(m.name)}${m.id===uid?' (du)':''}</h2>${m.nick?`<div class="nkn">«${esc(m.nick)}»</div>`:''}<p>${bs.length} ${bs.length===1?'pinne':'pinnar'} · ${esc(titleOf(m.id,bs.length))}${m.board?' · Ensam i styrelsen med alla 12 poster':''}</p></div>`;
  $('pBand').innerHTML=bs.length?bs.map(x=>`<button class="pb" data-id="${esc(x.b.id)}">${badge(x.b)}<span><b>${esc(x.b.n)}</b><br>${x.aw?'Tilldelad av styrelsen':'Tog själv'} ${esc(day(x.at))}</span></button>`).join(''):`<p class="empty" style="grid-column:1/-1">Inga pinnar än. Nominera ${esc(m.name)}!</p>`;
  $('pNom').hidden=false;$('pNom').textContent='Nominera '+m.name;
  const self=m.id===uid,sg=suggestFor(m.id);
  $('pSuggT').textContent=self?'Har det här hänt dig?':'Kanske något för '+m.name+'?';
  $('pSugg').innerHTML=sg.map(b=>`<button class="sg" ${self?`data-id="${esc(b.id)}"`:`data-sugg="${esc(b.id)}"`}>${badge(b)}<b>${esc(b.n)}</b><small>${self?'Ta pinnen':'Nominera'}</small></button>`).join('');
  const hist=[...props(),...noms()].filter(x=>x.u===m.id||x.to===m.id).sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,40);
  $('pHist').innerHTML=hist.length?hist.map(x=>itemHtml(x,false)).join(''):'<p>Inga nomineringar eller förslag än.</p>';
}

// ---------- Nomineringsförslag ----------
// Pinnar personen inte har. Samma förslag hela dagen, nya i morgon.
function suggestFor(id,n=6){
  const have=new Set(badgesOf(id).map(y=>y.b.id));
  const pend=new Set(S.nominations.filter(x=>x.status==='pending'&&x.to===id).map(x=>x.badge));
  let seed=(id*7919+Math.floor(Date.now()/864e5))>>>0;
  const r=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;
  return B.filter(b=>!have.has(b.id)&&!pend.has(b.id)).map(b=>[r(),b]).sort((a,c)=>a[0]-c[0]).slice(0,n).map(v=>v[1]);
}
function renderSuggest(){
  if(!S)return;
  const to=+$('nTo').value,m=mem(to);
  $('nSuggW').hidden=!m;
  if(!m)return;
  $('nSuggN').textContent=m.id===uid?'dig':m.name;
  $('nSugg').innerHTML=suggestFor(to,5).map(b=>`<button type="button" data-pick="${esc(b.id)}" aria-pressed="${$('nB').value===b.id}">${esc(b.n)}</button>`).join('');
}

// ---------- Ärendeförklaring ----------
let caseKey=null;
function openCase(key){caseKey=key;renderCase();$('cov').hidden=false;$('cX').focus()}
function closeCase(){caseKey=null;$('cov').hidden=true}
function renderCase(){
  if(!caseKey||!S)return;
  const x=[...props(),...noms()].find(i=>i.key===caseKey);if(!x){closeCase();return}
  const pend=x.status==='pending';
  const st=x.status==='ok'?'Beviljat '+day(x.dat):x.status==='no'?'Avslaget '+day(x.dat):'Väntar på styrelsens beslut';
  const row=(k,v)=>`<div><dt>${k}</dt><dd>${v}</dd></div>`;
  let facts='',hint='';
  if(x.kind==='n'){
    const b=byId(x.badge);if(!b){closeCase();return}
    $('cBadge').innerHTML=badge(b);$('cKind').textContent='Nominering · '+b.k;
    $('cTitle').textContent=b.n;$('cDesc').textContent=b.d;
    const has=badgesOf(x.to).find(y=>y.b.id===b.id&&!(y.aw&&y.aw.id===x.id));
    const others=S.members.filter(m=>m.id!==x.to&&badgesOf(m.id).some(y=>y.b.id===b.id)).length;
    facts=row('Nominerad',whoH(x.to))+row('Nominerad av',whoH(x.u)+' · '+esc(day(x.at)))+row('Motivering',x.why?'"'+esc(x.why)+'"':'<i>Ingen motivering</i>')
      +row('Har den redan',has?(has.aw?'Ja, tilldelad '+esc(day(has.at)):'Ja, tog den själv '+esc(day(has.at))):'Nej')
      +row('Andra som har den',others?others+(others===1?' person':' personer'):'Ingen än')+row('Status',esc(st));
    hint=pend?'Beviljar du får '+esc(mem(x.to)?.name||'personen')+' pinnen med texten "Tilldelad av styrelsen" och motiveringen. Den kan inte lämnas tillbaka.':'';
  }else{
    $('cBadge').innerHTML=badge({n:x.n,s:str(x.s,10).toUpperCase(),sh:x.sh,i:x.i,c:P[x.p]});$('cKind').textContent='Förslag på ny pinne · '+x.k;
    $('cTitle').textContent=x.n;$('cDesc').textContent=x.d;
    const same=B.find(b=>b.n.toLowerCase()===String(x.n).toLowerCase());
    facts=row('Föreslagen av',whoH(x.u)+' · '+esc(day(x.at)))+row('Kategori',esc(x.k))+row('Bandtext',esc(str(x.s,10).toUpperCase()))
      +(same?row('Obs','Det finns redan en pinne som heter '+esc(same.n)):'')+row('Status',esc(st));
    hint=pend?'Beviljar du blir det en ny pinne som alla kan ta eller nomineras till. Den hamnar i kategorin '+esc(x.k)+'.':'';
  }
  $('cFacts').innerHTML=facts;
  $('cHint').innerHTML=hint;$('cHint').hidden=!hint;
  $('cActs').innerHTML=isBoard&&pend?`<button class="take" data-dec="${x.key}" data-ok="1">Bevilja</button><button class="alt" data-dec="${x.key}" data-ok="0">Avslå</button>`:'';
}

// ---------- Nya pinnar till dig ----------
let seenDone=false;
function showNewAwards(){
  if(seenDone||!S||open)return;seenDone=true;
  let seen=null;try{seen=JSON.parse(localStorage.getItem('pinne-sedda')||'null')}catch(e){}
  const mine=S.nominations.filter(x=>x.status==='ok'&&x.to===uid&&byId(x.badge));
  const fresh=mine.filter(x=>(seen?!seen.includes(x.id):Date.now()-(x.dat||x.at)<14*864e5));
  try{localStorage.setItem('pinne-sedda',JSON.stringify(mine.map(x=>x.id)))}catch(e){}
  if(!fresh.length)return;
  const x=fresh.sort((a,b)=>(b.dat||0)-(a.dat||0))[0],b=byId(x.badge);
  openDlg(b.id);
  grats={id:b.id,t:'Grattis! Styrelsen har gett dig en ny pinne'+(x.why?': "'+x.why+'"':'.')+(fresh.length>1?' Du har fått '+fresh.length+' nya pinnar. Kolla ditt pinnband!':'')};renderDlg();
  const s=$('dBadge').firstChild;s.classList.remove('pop');void s.getBoundingClientRect();s.classList.add('pop');
  setTimeout(()=>confetti(b.c),250);
}

// ---------- Nätverksgraf ----------
let gSel=null,gFilt='all';
function edgesNow(){
  const m=new Map();
  S.nominations.filter(x=>gFilt==='ok'?x.status==='ok':x.status!=='no').forEach(x=>{
    if(!mem(x.u)||!mem(x.to))return;const k=x.u+'>'+x.to;m.set(k,(m.get(k)||0)+1)});
  return [...m].map(([k,n])=>{const [a,b]=k.split('>').map(Number);return {a,b,n}});
}
function renderGraph(){
  if(!S)return;
  const box=$('graph'),W=Math.max(300,box.clientWidth-16),H=Math.round(Math.min(W,620)*.92);
  const ms=[...S.members].sort((a,b)=>a.id-b.id),N=ms.length;
  const cx=W/2,cy=H/2,R=Math.min(W,H)/2-Math.max(46,W*.09),r=Math.max(17,Math.min(30,W/16));
  const pos={};ms.forEach((m,i)=>{const t=-Math.PI/2+i*2*Math.PI/Math.max(N,1);pos[m.id]=N===1?[cx,cy]:[cx+R*Math.cos(t),cy+R*Math.sin(t)]});
  const E=edgesNow(),mx=Math.max(1,...E.map(e=>e.n));
  const on=e=>gSel==null||e.a===gSel||e.b===gSel;
  const f=v=>v.toFixed(1);
  let ed='',lb='';
  for(const e of E){
    const w=1.6+7*Math.sqrt(e.n/mx),op=on(e)?.85:.08,col=gSel!=null&&e.a===gSel?'#16a34a':'#ff5b35';
    if(e.a===e.b){const [x,y]=pos[e.a];ed+=`<path d="M${f(x-r*.5)} ${f(y-r*.9)}C${f(x-r*1.6)} ${f(y-r*2.8)} ${f(x+r*1.6)} ${f(y-r*2.8)} ${f(x+r*.5)} ${f(y-r*.9)}" fill="none" stroke="${col}" stroke-width="${f(w)}" opacity="${op}" marker-end="url(#ah${col.slice(1)})"/>`;continue}
    const [x1,y1]=pos[e.a],[x2,y2]=pos[e.b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,k=L*.16;
    const qx=(x1+x2)/2+nx*k,qy=(y1+y2)/2+ny*k;
    const sh=(x,y,px,py,d)=>{const vx=px-x,vy=py-y,l=Math.hypot(vx,vy)||1;return [x+vx/l*d,y+vy/l*d]};
    const [sx,sy]=sh(x1,y1,qx,qy,r+3),[tx,ty]=sh(x2,y2,qx,qy,r+5+w*1.2);
    ed+=`<path d="M${f(sx)} ${f(sy)}Q${f(qx)} ${f(qy)} ${f(tx)} ${f(ty)}" fill="none" stroke="${col}" stroke-width="${f(w)}" stroke-linecap="round" opacity="${op}" marker-end="url(#ah${col.slice(1)})"/>`;
    if(e.n>1&&on(e)){const mxp=(sx+2*qx+tx)/4,myp=(sy+2*qy+ty)/4;lb+=`<g><circle cx="${f(mxp)}" cy="${f(myp)}" r="10" fill="${col}"/><text x="${f(mxp)}" y="${f(myp+4)}" text-anchor="middle" font-size="12" style="fill:#fff;stroke:none">${e.n}</text></g>`}
  }
  let nd='';
  for(const m of ms){
    const [x,y]=pos[m.id],dim=gSel!=null&&gSel!==m.id&&!E.some(e=>(e.a===gSel&&e.b===m.id)||(e.b===gSel&&e.a===m.id));
    const l=esc(((m.name||'?')[0]||'?').toUpperCase()),sel=gSel===m.id;
    nd+=`<g class="node" data-node="${m.id}" opacity="${dim?.3:1}" role="button" aria-label="${esc(m.name)}"><circle cx="${f(x)}" cy="${f(y)}" r="${f(r+3)}" fill="${sel?'#ff5b35':m.board?'#ffcf3a':'#1b1830'}"/>`
      +(m.photo?`<clipPath id="gc${m.id}"><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/></clipPath><image href="api/photo/${m.id}?v=${m.photo}" x="${f(x-r)}" y="${f(y-r)}" width="${f(2*r)}" height="${f(2*r)}" clip-path="url(#gc${m.id})" preserveAspectRatio="xMidYMid slice"/>`
              :`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#ffcf3a"/><text x="${f(x)}" y="${f(y+r*.38)}" text-anchor="middle" font-size="${f(r*1.05)}" style="fill:#1b1830;stroke:none">${l}</text>`)
      +`<text x="${f(x)}" y="${f(y+r+18)}" text-anchor="middle" font-size="14">${esc(m.name)}</text></g>`;
  }
  const mk=c=>`<marker id="ah${c}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#${c}"/></marker>`;
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Graf över nomineringar"><defs>${mk('ff5b35')}${mk('16a34a')}</defs>${ed}${lb}${nd}</svg>`;
  // Panel
  const P2=$('gpanel'),row=(id,n,max)=>`<div class="gl"><div>${whoH(id)}<div class="bar" style="width:${Math.max(6,100*n/max)}%"></div></div><b>${n}</b></div>`;
  if(!E.length){P2.innerHTML='<p>Inga nomineringar än. Bli först med att nominera någon!</p>';return}
  if(gSel!=null&&mem(gSel)){
    const out=E.filter(e=>e.a===gSel).sort((a,b)=>b.n-a.n),inn=E.filter(e=>e.b===gSel).sort((a,b)=>b.n-a.n);
    const mo=Math.max(1,...out.map(e=>e.n),...inn.map(e=>e.n)),nm=esc(mem(gSel).name);
    P2.innerHTML=`<p style="margin:0;color:var(--soft)"><b style="color:#16a34a">Grön pil:</b> ${nm} nominerade. <b style="color:#ff5b35">Orange pil:</b> någon nominerade ${nm}.</p><h3>${nm} har nominerat</h3><div class="glist">${out.length?out.map(e=>row(e.b,e.n,mo)).join(''):'<p>Ingen än.</p>'}</div><h3>${nm} har nominerats av</h3><div class="glist">${inn.length?inn.map(e=>row(e.a,e.n,mo)).join(''):'<p>Ingen än.</p>'}</div><button class="back" data-node="${gSel}">Visa alla igen</button>`;
  }else{
    const by={},to={};E.forEach(e=>{by[e.a]=(by[e.a]||0)+e.n;to[e.b]=(to[e.b]||0)+e.n});
    const top=o=>Object.entries(o).map(([id,n])=>[+id,n]).sort((a,b)=>b[1]-a[1]).slice(0,5);
    const mb=Math.max(1,...Object.values(by)),mt=Math.max(1,...Object.values(to));
    P2.innerHTML=`<h3>Flitigast att nominera</h3><div class="glist">${top(by).map(([id,n])=>row(id,n,mb)).join('')}</div><h3>Oftast nominerad</h3><div class="glist">${top(to).map(([id,n])=>row(id,n,mt)).join('')}</div>`;
  }
}
const gro=new ResizeObserver(()=>{if(!$('natverk').hidden)renderGraph()});gro.observe($('graph'));

// ---------- Länkar ----------
function showLink(name,url){
  $('linkWho').textContent='Personlig länk till '+name;$('linkUrl').value=url;$('linkBox').hidden=false;
  $('linkShare').hidden=!navigator.share;$('linkBox').scrollIntoView({behavior:'smooth',block:'center'});
}

// ---------- Händelser ----------
document.addEventListener('click',async e=>{
  const pr=e.target.closest('[data-person]');if(pr&&!e.target.closest('.dlg')){prevHash=location.hash||'#topp';location.hash='#p-'+pr.dataset.person;return}
  const gn=e.target.closest('[data-node]');if(gn){gSel=gSel===+gn.dataset.node?null:+gn.dataset.node;renderGraph();return}
  const gf=e.target.closest('[data-gf]');if(gf){gFilt=gf.dataset.gf;document.querySelectorAll('[data-gf]').forEach(b=>b.setAttribute('aria-pressed',b===gf));renderGraph();return}
  if(e.target.closest('#graph svg')&&!gn&&gSel!=null){gSel=null;renderGraph();return}
  const dt=e.target.closest('[data-duty]');if(dt){toast(dt.dataset.duty);return}
  const k=e.target.closest('[data-k]');if(k){filt=k.dataset.k;render();return}
  const dec=e.target.closest('[data-dec]');if(dec){
    const key=dec.dataset.dec,ok=dec.dataset.ok==='1',x=[...props(),...noms()].find(i=>i.key===key);if(!x)return;
    dec.disabled=true;
    const r=await act('decide',{kind:x.kind,id:x.id,ok},ok?(x.kind==='p'?'Styrelsen har antagit en ny pinne!':'Styrelsen har delat ut en pinne!'):'Styrelsen har avslagit ärendet.');
    if(r)closeCase();
    if(r&&ok)confetti(x.kind==='p'?P[x.p]||P.blue:byId(x.badge)?.c||P.blue);
    return}
  const cs=e.target.closest('[data-case]');if(cs&&!e.target.closest('.dlg')){openCase(cs.dataset.case);return}
  if(e.target.id==='cov'||e.target.id==='cX'){closeCase();return}
  const sgb=e.target.closest('[data-sugg]');if(sgb){const id=pid,b=sgb.dataset.sugg;location.hash='#styrelsen';setTimeout(()=>{$('nTo').value=String(id);$('nB').value=b;prevN();renderSuggest();$('nForm').scrollIntoView({behavior:'smooth',block:'start'});$('nW').focus({preventScroll:true})},60);return}
  const pk=e.target.closest('[data-pick]');if(pk){$('nB').value=pk.dataset.pick;prevN();renderSuggest();return}
  const ln=e.target.closest('[data-link]');if(ln){const m=mem(+ln.dataset.link);if(!m)return;
    if(m.id===uid&&!confirm2('Din nuvarande länk slutar fungera på andra enheter. Fortsätt?',ln))return;
    if(m.id!==uid&&!confirm2('Den gamla länken till '+m.name+' slutar fungera. Fortsätt?',ln))return;
    const r=await act('members/'+m.id+'/link',{});if(r)showLink(m.name,r.link);return}
  const hd=e.target.closest('[data-hide]');if(hd){const m=mem(+hd.dataset.hide);if(!m)return;await act('members/'+m.id+'/hide',{hidden:!m.hidden},m.hidden?m.name+' syns nu för alla.':m.name+' är nu dold för alla utom dig.');return}
  const prm=e.target.closest('[data-prm]');if(prm){const m=mem(+prm.dataset.prm);if(!m||!confirm2('Ta bort bilden för '+m.name+'?',prm))return;await act('members/'+m.id+'/photo-remove',{},'Bilden är borttagen.');return}
  const rm=e.target.closest('[data-rm]');if(rm){const m=mem(+rm.dataset.rm);if(!m||!confirm2('Ta bort '+m.name+' och alla hens pinnar?',rm))return;await act('members/'+m.id+'/remove',{},m.name+' är borttagen.');return}
  const ic=e.target.closest('[data-ic]');if(ic){$('pI').value=ic.dataset.ic;prevP();return}
  const pl=e.target.closest('[data-pal]');if(pl){$('pP').value=pl.dataset.pal;prevP();return}
  const c=e.target.closest('[data-id]');if(c&&!e.target.closest('.dlg')){openDlg(c.dataset.id);return}
  if(e.target.id==='ov'||e.target.id==='dX')closeDlg();
});
// Tvåstegsbekräftelse på knappen (confirm() kan vara blockerat i vissa appar)
function confirm2(msg,btn){if(btn.dataset.sure)return true;btn.dataset.sure='1';const t=btn.textContent;btn.textContent='Säker? Tryck igen';toast(msg);setTimeout(()=>{delete btn.dataset.sure;btn.textContent=t},4000);return false}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('cov').hidden)closeCase();else if(open)closeDlg()}if(e.key==='Enter'&&e.target.dataset?.case){e.target.click()}if(e.key==='Enter'&&e.target.dataset?.person){e.target.click()}});
$('pBack').addEventListener('click',()=>{location.hash=prevHash&&!prevHash.startsWith('#p-')?prevHash:'#ganget'});
$('pNom').addEventListener('click',()=>{const id=pid;location.hash='#styrelsen';setTimeout(()=>{$('nTo').value=String(id);renderSuggest();$('nForm').scrollIntoView({behavior:'smooth',block:'start'})},60)});
$('q').addEventListener('input',render);
['pN','pS','pSh'].forEach(i=>$(i).addEventListener('input',prevP));
$('pSh').addEventListener('change',prevP);
$('nB').addEventListener('change',()=>{prevN();renderSuggest()});
$('nTo').addEventListener('change',renderSuggest);
const setNick=v=>{v=str(v,24).trim();if(!S||v===(S.me.nick||''))return;S.me.nick=v;act('nick',{nick:v})};
$('nick').addEventListener('change',e=>setNick(e.target.value));
$('nick').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
$('roll').addEventListener('click',()=>{const v=pick(NA)+pick(NB);$('nick').value=v;setNick(v)});
$('dTake').addEventListener('click',async()=>{
  const id=open;const r=await act('earn',{badge:id});if(!r)return;
  const s=$('dBadge').firstChild;s.classList.remove('pop');void s.getBoundingClientRect();s.classList.add('pop');
  confetti(byId(id).c);
});
async function shrink(file){
  let img;
  try{img=await createImageBitmap(file,{imageOrientation:'from-image'})}
  catch(e){img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file)})}
  const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,s=Math.min(w,h),Z=320;
  const c=document.createElement('canvas');c.width=c.height=Z;
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,Z,Z);g.drawImage(img,(w-s)/2,(h-s)/2,s,s,0,0,Z,Z);
  return c.toDataURL('image/jpeg',.85).split(',')[1];
}
$('photoIn').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;toast('Laddar upp …');
  let d;try{d=await shrink(f)}catch(err){toast('Kunde inte läsa bilden. Prova en annan.');return}
  await act('photo',{data:d},'Profilbilden är sparad!')});
$('photoRm').addEventListener('click',e=>{if(confirm2('Ta bort din profilbild?',e.currentTarget))act('photo/remove',{},'Bilden är borttagen.')});
$('nAward').addEventListener('click',async()=>{
  if(!$('nTo').value){toast('Välj vem som ska få pinnen.');return}
  const b=byId($('nB').value),m=mem(+$('nTo').value);
  const r=await act('award',{badge:$('nB').value,to:+$('nTo').value,why:$('nW').value.trim()});
  if(r){toast((m?.name||'Personen')+' har fått '+(b?.n||'pinnen')+'!');if(b)confetti(b.c);$('nW').value='';$('nTo').value='';renderSuggest()}
});
$('autoSw').addEventListener('click',async e=>{
  const on=!S.auto,btn=e.currentTarget;
  const np=S.nominations.filter(x=>x.status==='pending').length;
  if(on&&np&&!btn.dataset.sure){btn.dataset.sure='1';toast('Tryck en gång till för att bevilja alla '+np+' väntande nomineringar.');setTimeout(()=>delete btn.dataset.sure,4000);return}
  delete btn.dataset.sure;
  const r=await act('auto',{on});
  if(r){toast(on?(r.approved?'Autobeviljning på. '+r.approved+' nomineringar beviljades.':'Autobeviljning på.'):'Autobeviljning av. Nya nomineringar väntar på dig igen.');if(on&&r.approved)confetti(P.gold)}
});
$('dUndo').addEventListener('click',()=>act('unearn',{badge:open}));
$('dNom').addEventListener('click',()=>{const id=open;closeDlg();location.hash='#styrelsen';$('nB').value=id;prevN();setTimeout(()=>$('nForm').scrollIntoView({behavior:'smooth',block:'start'}),50)});
$('pForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const n=$('pN').value.trim(),s=$('pS').value.trim(),d=$('pD').value.trim();
  if(!n||!s||!d){toast('Fyll i namn, bandtext och vad man ska ha gjort.');return}
  $('pGo').disabled=true;
  const pr=await act('propose',{n,s,k:$('pK').value,sh:$('pSh').value,i:$('pI').value,p:$('pP').value,d});
  if(pr){toast(pr.board?'Den nya pinnen '+n+' finns nu bland Alla pinnar!':'Förslaget ligger nu hos styrelsen!');if(pr.board)confetti(P[$('pP').value]||P.blue);['pN','pS','pD'].forEach(i=>$(i).value='');prevP()}
  $('pGo').disabled=false;
});
$('nForm').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!$('nTo').value){toast('Välj vem du nominerar.');return}
  $('nGo').disabled=true;
  const bb=byId($('nB').value),r=await act('nominate',{badge:$('nB').value,to:+$('nTo').value,why:$('nW').value.trim()});
  if(r){toast(r.auto?'Beviljad direkt! Styrelsen har autobeviljning på.':'Nomineringen ligger nu hos styrelsen!');if(r.auto&&bb)confetti(bb.c);$('nW').value='';$('nTo').value='';renderSuggest()}
  $('nGo').disabled=false;
});
$('mForm').addEventListener('submit',async e=>{
  e.preventDefault();const name=$('mN').value.trim();if(!name)return;
  const r=await act('members',{name,nick:$('mK').value.trim()},name+' är tillagd!');
  if(r){showLink(name,r.link);$('mN').value='';$('mK').value=''}
});
$('linkCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('linkUrl').value);toast('Länken är kopierad.')}catch(e){$('linkUrl').select();toast('Markera och kopiera länken.')}});
$('linkShare').addEventListener('click',async()=>{try{await navigator.share({title:'Pinne-pinne-pinne',text:'Här är din personliga länk till Pinne-pinne-pinne. Spara den!',url:$('linkUrl').value})}catch(e){}});
$('logout').addEventListener('click',async()=>{try{await fetch(API+'logout',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})}catch(e){}location.reload()});

// ---------- Flikar ----------
const TABS=['alla','mina','topp','ganget','natverk','skapa','styrelsen'];
function route(){const h=location.hash.slice(1),pm=h.match(/^p-(\d+)$/);pid=pm?+pm[1]:null;
  const t=pm?'person':TABS.includes(h)?h:'alla',nt=pm?'ganget':t;
  [...TABS,'person'].forEach(x=>$(x).hidden=x!==t);
  document.querySelectorAll('nav a').forEach(a=>a.dataset.t===nt?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(t==='natverk')renderGraph();
  if(pm){renderPerson();$('person').scrollIntoView({block:'start'})}}
addEventListener('hashchange',route);route();

// ---------- Konfetti ----------
const cv=$('fx'),cx=cv.getContext('2d');let parts=[],run=false;
function confetti(cols){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  cv.width=innerWidth;cv.height=innerHeight;
  const pal=[cols[0],cols[3],cols[4],'#ffcf3a','#ff5b35'];
  for(let i=0;i<140;i++)parts.push({x:innerWidth/2,y:innerHeight/2.4,vx:(Math.random()-.5)*16,vy:-Math.random()*14-4,r:Math.random()*6+4,a:Math.random()*6,va:(Math.random()-.5)*.4,c:pal[i%pal.length],l:120});
  if(!run){run=true;requestAnimationFrame(tick)}
}
function tick(){
  cx.clearRect(0,0,cv.width,cv.height);
  parts=parts.filter(p=>p.l-->0&&p.y<cv.height+20);
  for(const p of parts){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);cx.restore()}
  if(parts.length)requestAnimationFrame(tick);else{run=false;cx.clearRect(0,0,cv.width,cv.height)}
}

// ---------- Start ----------
prevP();load();
setInterval(()=>{if(!document.hidden)load()},20000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
}

