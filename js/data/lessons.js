/* Grammar curriculum — 5 levels (TEF Canada roadmap).
   topic: {t:title, pts:[bullets], ex:[[fr, phonetic, en]], quiz:[{q, o:[options], a:answerIndex}]} */
const LESSONS = [
{level:1, title:"Fondations", topics:[
{t:"Alphabet & prononciation", pts:[
 "French sounds to master first — most letters differ from English:",
 "ou = 'oo' (vous) · u = tight 'ew' (tu) · oi = 'wah' (moi)",
 "au/eau = 'oh' (gâteau) · ai/è/ê = 'eh' (mais) · é = 'ay' (café)",
 "an/en = nasal 'ah(n)' (dans) · on = nasal 'oh(n)' (bon) · in/ain = nasal 'a(n)' (vin)",
 "Final consonants usually SILENT: petit → puh-TEE. Exceptions: c, r, f, l (CaReFuL)",
 "h is always silent · r is throaty (gargle lightly)"],
 ex:[["vous","voo","you"],["gâteau","gah-TOH","cake"],["vin","va(n)","wine"],["petit","puh-TEE","small"]],
 quiz:[
 {q:"How is « eau » pronounced?",o:["ay-oo","oh","eh","ow"],a:1},
 {q:"The final 't' in « petit » is…",o:["pronounced","silent","optional","a 'd' sound"],a:1},
 {q:"« on » in « bon » sounds like…",o:["on (English)","nasal oh(n)","oon","ohn with hard n"],a:1}]},
{t:"Accents (é, è, ê, ç…)", pts:[
 "é (accent aigu) = 'ay' → café",
 "è (accent grave) = 'eh' → père",
 "ê (circonflexe) = 'eh', often a lost 's' → forêt (forest)",
 "ç (cédille) = 's' sound before a/o/u → français",
 "ë/ï (tréma) = pronounce vowels separately → Noël (no-EL)",
 "à/ù distinguish words: a (has) vs à (to) · ou (or) vs où (where)"],
 ex:[["café","kah-FAY","coffee"],["père","pehr","father"],["français","frah(n)-SEH","French"],["Noël","noh-EL","Christmas"]],
 quiz:[
 {q:"ç in « français » sounds like…",o:["k","s","ch","z"],a:1},
 {q:"« où » means…",o:["or","where","who","when"],a:1}]},
{t:"Articles définis : le, la, l', les", pts:[
 "le + masculine: le livre (the book)",
 "la + feminine: la voiture (the car)",
 "l' + vowel or silent h: l'école, l'homme",
 "les + all plurals: les livres, les voitures",
 "French uses definite articles more than English: J'aime le café = I like coffee"],
 ex:[["le travail","luh trah-VAHY","the work"],["la maison","lah meh-ZO(N)","the house"],["l'eau","loh","the water"],["les enfants","lay-zah(n)-FAH(N)","the children"]],
 quiz:[
 {q:"___ école (school, feminine, starts with vowel)",o:["le","la","l'","les"],a:2},
 {q:"___ livres (books, plural)",o:["le","la","l'","les"],a:3}]},
{t:"Articles indéfinis : un, une, des", pts:[
 "un + masculine: un livre (a book)",
 "une + feminine: une voiture (a car)",
 "des + plural: des livres (some books)",
 "After a negation, un/une/des → de: Je n'ai pas de voiture"],
 ex:[["un ordinateur","u(n)-nor-dee-nah-TUHR","a computer"],["une question","ewn kes-TYO(N)","a question"],["des amis","day-zah-MEE","(some) friends"]],
 quiz:[
 {q:"___ voiture (car, feminine)",o:["un","une","des","de"],a:1},
 {q:"Je n'ai pas ___ frère.",o:["un","une","des","de"],a:3}]},
{t:"Articles partitifs : du, de la, de l', des", pts:[
 "For uncountable quantities ('some'):",
 "du + masculine: du pain (some bread)",
 "de la + feminine: de la confiture",
 "de l' + vowel: de l'eau",
 "Negation → de: Je ne bois pas de café"],
 ex:[["Je mange du pain.","zhuh mah(n)zh dew pa(n)","I eat (some) bread."],["Elle boit de l'eau.","el bwah duh loh","She drinks water."]],
 quiz:[
 {q:"Je voudrais ___ eau.",o:["du","de la","de l'","des"],a:2},
 {q:"Tu veux ___ pain ? (masculine)",o:["du","de la","de l'","de"],a:0}]},
{t:"Genre des noms (masculin / féminin)", pts:[
 "Usually feminine endings: -tion, -sion, -té, -ette, -ance, -ence, -ure, -ade (la nation, la santé, la voiture)",
 "Usually masculine endings: -age, -ment, -eau, -isme, -oir (le fromage, le gouvernement, le bureau)",
 "ALWAYS learn noun WITH its article: « une voiture », never just « voiture »",
 "Exceptions exist (l'eau is feminine, le squelette masculine) — the article habit protects you"],
 ex:[["la formation","lah for-mah-SYO(N)","the training"],["le logement","luh lozh-MAH(N)","the housing"],["la liberté","lah lee-behr-TAY","freedom"]],
 quiz:[
 {q:"Words in -tion are usually…",o:["masculine","feminine","plural","invariable"],a:1},
 {q:"Words in -ment are usually…",o:["masculine","feminine","both","plural"],a:0}]},
{t:"Singulier / pluriel", pts:[
 "Default: add -s (silent!): le livre → les livres",
 "-eau/-eu → add -x: le bureau → les bureaux",
 "-al → -aux: le journal → les journaux",
 "-s/-x/-z unchanged: le mois → les mois",
 "You HEAR the plural in the article (le/les, un/des), not the noun"],
 ex:[["les journaux","lay zhoor-NOH","the newspapers"],["les bureaux","lay bew-ROH","the offices"]],
 quiz:[
 {q:"Plural of « le journal » ?",o:["les journals","les journaux","les journales","le journaux"],a:1},
 {q:"Which is usually SILENT?",o:["the -s plural ending","the article","the first letter","the vowels"],a:0}]},
{t:"Pronoms sujets", pts:[
 "je (I) · tu (you, informal) · il (he) · elle (she) · on (we/one, informal)",
 "nous (we) · vous (you formal OR plural) · ils (they, m/mixed) · elles (they, f)",
 "TEF/TCF: use VOUS with strangers, examiners, in formal letters",
 "on + il/elle verb form: On va au cinéma = We're going to the movies"],
 ex:[["Vous êtes prêt ?","voo-zet PREH","Are you ready? (formal)"],["On y va !","oh(n)-nee VAH","Let's go!"]],
 quiz:[
 {q:"Talking to the TEF examiner, use…",o:["tu","vous","on","ils"],a:1},
 {q:"« on » takes the same verb form as…",o:["je","nous","il/elle","vous"],a:2}]}
]},
{level:2, title:"Verbes essentiels", topics:[
{t:"Les 4 rois : être, avoir, aller, faire", pts:[
 "être (to be): je suis, tu es, il est, nous sommes, vous êtes, ils sont",
 "avoir (to have): j'ai, tu as, il a, nous avons, vous avez, ils ont",
 "aller (to go): je vais, tu vas, il va, nous allons, vous allez, ils vont",
 "faire (to do/make): je fais, tu fais, il fait, nous faisons, vous faites, ils font",
 "French uses AVOIR where English uses BE: j'ai faim (I'm hungry), j'ai 30 ans (I'm 30)",
 "Drill these daily in Pratiquer → Conjugaison until automatic"],
 ex:[["J'ai 30 ans.","zhay trah(n)t ah(n)","I am 30 years old."],["Il fait beau.","eel feh boh","The weather is nice."],["Je vais bien.","zhuh veh byă(n)","I'm doing well."]],
 quiz:[
 {q:"I am hungry = …",o:["Je suis faim","J'ai faim","Je fais faim","Je vais faim"],a:1},
 {q:"nous ___ (aller)",o:["vont","allons","allez","vais"],a:1}]},
{t:"Verbes réguliers en -ER", pts:[
 "90% of French verbs! parler → parl- + endings:",
 "je parle · tu parles · il parle · nous parlons · vous parlez · ils parlent",
 "je/tu/il/ils forms SOUND IDENTICAL (parl) — endings silent except -ons/-ez",
 "Same pattern: aimer, travailler, habiter, chercher, donner, écouter…"],
 ex:[["Nous travaillons ici.","noo trah-vah-YO(N) ee-SEE","We work here."],["Ils habitent à Ottawa.","eel-zah-BEET ah oh-tah-WAH","They live in Ottawa."]],
 quiz:[
 {q:"vous ___ (travailler)",o:["travaille","travailles","travaillez","travaillent"],a:2},
 {q:"Which forms sound the same? (parler)",o:["je/nous","je/tu/il/ils","vous/nous","il/vous"],a:1}]},
{t:"Verbes réguliers en -IR", pts:[
 "finir → fini- / finiss-:",
 "je finis · tu finis · il finit · nous finissons · vous finissez · ils finissent",
 "Same pattern: choisir, réussir, réfléchir, grandir, remplir"],
 ex:[["Je choisis le menu.","zhuh shwah-ZEE luh muh-NEW","I choose the menu."],["Nous réussissons ensemble.","noo ray-ew-see-SO(N) ah(n)-SAH(N)BL","We succeed together."]],
 quiz:[
 {q:"ils ___ (finir)",o:["finissent","finient","finirent","finis"],a:0},
 {q:"nous ___ (choisir)",o:["choisons","choisissons","choisirons","choissons"],a:1}]},
{t:"Verbes réguliers en -RE", pts:[
 "attendre → attend-:",
 "j'attends · tu attends · il attend (no ending!) · nous attendons · vous attendez · ils attendent",
 "Same pattern: vendre, répondre, entendre, perdre, descendre"],
 ex:[["J'attends le bus.","zhah-TAH(N) luh bews","I'm waiting for the bus."],["Ils répondent vite.","eel ray-PO(N)D veet","They answer quickly."]],
 quiz:[
 {q:"il ___ (attendre)",o:["attends","attend","attende","attendt"],a:1},
 {q:"nous ___ (répondre)",o:["répondons","réponsons","répondrons","répondez"],a:0}]},
{t:"Irréguliers fréquents", pts:[
 "pouvoir (can): je peux, nous pouvons, ils peuvent",
 "vouloir (want): je veux, nous voulons, ils veulent",
 "devoir (must): je dois, nous devons, ils doivent",
 "savoir (know): je sais, nous savons · venir: je viens, nous venons, ils viennent",
 "prendre: je prends, nous prenons, ils prennent · dire: je dis, vous DITES, ils disent",
 "All drillable in Pratiquer → Conjugaison"],
 ex:[["Je peux vous aider ?","zhuh puh voo-zeh-DAY","Can I help you?"],["Vous dites quoi ?","voo deet kwah","What are you saying?"]],
 quiz:[
 {q:"vous ___ (dire)",o:["disez","dites","dis","disent"],a:1},
 {q:"ils ___ (venir)",o:["venent","viennent","venient","vient"],a:1}]}
]},
{level:3, title:"Grammaire quotidienne", topics:[
{t:"Poser des questions", pts:[
 "3 ways, from informal to formal:",
 "1. Intonation: Tu viens ? (rising voice)",
 "2. Est-ce que: Est-ce que tu viens ?",
 "3. Inversion: Viens-tu ? (formal — impresses TEF examiners)",
 "Question words: qui, que/quoi, où, quand, comment, pourquoi, combien, quel(le)"],
 ex:[["Est-ce que vous parlez anglais ?","es-kuh voo pahr-LAY ah(n)-GLEH","Do you speak English?"],["Pourriez-vous répéter ?","poo-ryay-VOO ray-pay-TAY","Could you repeat? (inversion)"]],
 quiz:[
 {q:"Most formal question form?",o:["intonation","est-ce que","inversion","quoi at the end"],a:2},
 {q:"« Combien » asks about…",o:["time","place","quantity/price","manner"],a:2}]},
{t:"Négation : ne … pas", pts:[
 "Sandwich the verb: Je NE parle PAS. → I don't speak.",
 "ne → n' before vowel: Je n'aime pas…",
 "Variants: ne…jamais (never), ne…plus (no more), ne…rien (nothing), ne…personne (nobody)",
 "After negation un/une/des/du → de: Je n'ai pas de voiture",
 "Spoken French drops 'ne' (Je sais pas) — but WRITE it in TEF/TCF!"],
 ex:[["Je ne comprends pas.","zhuh nuh ko(n)-PRAH(N) pah","I don't understand."],["Il n'y a plus de billets.","eel nyah plew duh bee-YEH","There are no more tickets."]],
 quiz:[
 {q:"I never smoke = Je ___ fume ___.",o:["ne / pas","ne / jamais","ne / rien","ne / plus"],a:1},
 {q:"Je n'ai pas ___ argent.",o:["de l'","du","d'","des"],a:2}]},
{t:"Adjectifs & accord", pts:[
 "Adjectives agree in gender AND number: grand → grande → grands → grandes",
 "Most go AFTER the noun: une voiture rouge",
 "BAGS go BEFORE: Beauty, Age, Goodness, Size → une belle maison, un petit chien, un bon repas",
 "Irregulars: beau/belle, nouveau/nouvelle, vieux/vieille, blanc/blanche, bon/bonne"],
 ex:[["une grande maison blanche","ewn grah(n)d meh-ZO(N) blah(n)sh","a big white house"],["un nouvel emploi","u(n) noo-VEL ah(n)-PLWAH","a new job"]],
 quiz:[
 {q:"une robe ___ (green)",o:["vert","verte","verts","vertes"],a:1},
 {q:"Which adjective goes BEFORE the noun?",o:["rouge","canadien","petit","intéressant"],a:2}]},
{t:"Possessifs : mon, ma, mes…", pts:[
 "Agree with the THING owned, not the owner:",
 "mon/ma/mes (my) · ton/ta/tes (your) · son/sa/ses (his OR her!)",
 "notre/nos (our) · votre/vos (your formal) · leur/leurs (their)",
 "Before feminine + vowel use MON: mon amie (my female friend)",
 "sa voiture = his car OR her car — context decides"],
 ex:[["ma famille","mah fah-MEEY","my family"],["son adresse","so(n)-nah-DRESS","his/her address"],["vos documents","voh doh-kew-MAH(N)","your documents"]],
 quiz:[
 {q:"___ école (f., vowel) — my school",o:["ma","mon","mes","m'"],a:1},
 {q:"« sa maison » means…",o:["only his house","only her house","his or her house","their house"],a:2}]},
{t:"Démonstratifs : ce, cet, cette, ces", pts:[
 "ce + masculine: ce livre (this/that book)",
 "cet + masc. before vowel/silent h: cet homme, cet appartement",
 "cette + feminine: cette voiture",
 "ces + plural: ces livres",
 "Precision: ce livre-ci (this one) vs ce livre-là (that one)"],
 ex:[["cet appartement","set ah-pahr-tuh-MAH(N)","this apartment"],["cette semaine","set suh-MEN","this week"]],
 quiz:[
 {q:"___ homme (masc., silent h)",o:["ce","cet","cette","ces"],a:1},
 {q:"___ questions (plural)",o:["ce","cet","cette","ces"],a:3}]},
{t:"Prépositions fréquentes", pts:[
 "à (to/at) · de (of/from) · dans (in) · sur (on) · sous (under) · avec/sans (with/without)",
 "chez (at someone's place): chez moi, chez le médecin",
 "Contractions (mandatory!): à+le=AU, à+les=AUX, de+le=DU, de+les=DES",
 "Cities: à Montréal · fem. countries: EN France · masc.: AU Canada · plural: AUX États-Unis"],
 ex:[["Je vais au bureau.","zhuh veh oh bew-ROH","I go to the office."],["Il vient du Canada.","eel vyă(n) dew kah-nah-DAH","He comes from Canada."]],
 quiz:[
 {q:"Je vais ___ Canada.",o:["à","au","en","aux"],a:1},
 {q:"Elle habite ___ France.",o:["au","à","en","aux"],a:2}]},
{t:"Nombres, jours, mois, l'heure", pts:[
 "Tricky numbers: 70 = soixante-dix · 80 = quatre-vingts · 90 = quatre-vingt-dix · 21 = vingt et un",
 "Days (no capitals): lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche",
 "Months: janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre",
 "Time: Il est trois heures et demie (3h30) · et quart (h15) · moins le quart (h45)",
 "Dates: le 6 juillet 2026 (always LE + number) · le premier mai (1st only)"],
 ex:[["quatre-vingt-quinze","kahtr-va(n)-KA(N)Z","95"],["Il est neuf heures moins le quart.","eel eh nuh-VUHR mwa(n) luh kahr","It's 8:45."]],
 quiz:[
 {q:"80 = …",o:["huitante","octante","quatre-vingts","quatre-dix"],a:2},
 {q:"3:30 = trois heures…",o:["et quart","et demie","moins le quart","trente-cinq"],a:1}]}
]},
{level:4, title:"Grammaire intermédiaire", topics:[
{t:"Passé composé", pts:[
 "avoir/être (present) + participe passé: J'ai mangé · Je suis allé(e)",
 "Participles: -er→é (parlé), -ir→i (fini), -re→u (attendu) + irregulars: eu, été, fait, pris, mis, dit, vu, pu, voulu, dû",
 "ÊTRE verbs (movement/state — DR MRS VANDERTRAMP): aller, venir, arriver, partir, rester, tomber, naître, mourir, monter, descendre, entrer, sortir, retourner, passer + ALL reflexives",
 "With être, participle agrees: elle est allée, ils sont partis",
 "TEF fait divers = passé composé for EVENTS"],
 ex:[["J'ai trouvé un emploi.","zhay troo-VAY u(n)-nah(n)-PLWAH","I found a job."],["Elle est arrivée hier.","el eh-tah-ree-VAY yehr","She arrived yesterday."]],
 quiz:[
 {q:"Nous ___ mangé.",o:["sommes","avons","allons","étions"],a:1},
 {q:"Elle est ___ (aller).",o:["allé","allée","allés","aller"],a:1},
 {q:"Participle of « prendre » ?",o:["prendu","prit","pris","prené"],a:2}]},
{t:"Futur proche", pts:[
 "aller (present) + infinitive = going to do:",
 "Je vais partir · Nous allons déménager · Ils vont arriver",
 "Easiest future — use it freely in speaking",
 "Negation wraps aller: Je NE vais PAS venir"],
 ex:[["Je vais passer le TEF.","zhuh veh pah-SAY luh tay-uh-EF","I'm going to take the TEF."],["On va réussir !","oh(n) vah ray-ew-SEER","We're going to succeed!"]],
 quiz:[
 {q:"They are going to eat = Ils ___ manger.",o:["vont","allons","va","aller"],a:0},
 {q:"Futur proche = ___ + infinitive",o:["être","avoir","aller","faire"],a:2}]},
{t:"Imparfait", pts:[
 "Background, habits, descriptions in the past.",
 "Stem = NOUS form minus -ons + ais/ais/ait/ions/iez/aient: nous parlons → je parlais",
 "Only irregular: être → j'étais",
 "PC vs IMP: Je REGARDAIS la télé (background) quand il A APPELÉ (event)",
 "Weather/feelings in past stories = imparfait: Il faisait froid, j'étais fatigué"],
 ex:[["Quand j'étais petit, j'habitais à Delhi.","kah(n) zhay-TEH puh-TEE, zhah-bee-TEH ah del-EE","When I was little, I lived in Delhi."],["Il pleuvait ce matin.","eel pluh-VEH suh mah-TA(N)","It was raining this morning."]],
 quiz:[
 {q:"Habitual past action → which tense?",o:["passé composé","imparfait","futur","présent"],a:1},
 {q:"nous ___ (finir, imparfait)",o:["finissions","finissons","avons fini","finirions"],a:0}]},
{t:"Verbes pronominaux (réfléchis)", pts:[
 "se lever, se réveiller, s'appeler, se souvenir, s'installer…",
 "Pronoun matches subject: je ME lève, tu TE lèves, il SE lève, nous NOUS levons, vous VOUS levez",
 "Passé composé with ÊTRE: elle s'est levée",
 "Daily routine vocabulary for TEF speaking: je me réveille à 6 h, je me douche, je m'habille"],
 ex:[["Je me lève à six heures.","zhuh muh lev ah see-ZUHR","I get up at six."],["Nous nous sommes installés au Québec.","noo noo som-zan-stah-LAY oh kay-BEK","We settled in Quebec."]],
 quiz:[
 {q:"vous ___ levez",o:["se","nous","vous","te"],a:2},
 {q:"Reflexive passé composé uses…",o:["avoir","être","aller","faire"],a:1}]},
{t:"Pronoms COD : le, la, les", pts:[
 "Replace direct objects, go BEFORE the verb:",
 "Tu vois le film ? → Je LE vois. · Tu as les billets ? → Je LES ai.",
 "me, te, nous, vous also: Il NOUS invite.",
 "le/la → l' before vowel: Je l'aime",
 "Passé composé agreement: Ces photos ? Je les ai priSES."],
 ex:[["Je le comprends.","zhuh luh ko(n)-PRAH(N)","I understand it/him."],["Elle nous aide.","el noo-ZED","She helps us."]],
 quiz:[
 {q:"Tu prends la voiture ? → Oui, je ___ prends.",o:["le","la","les","lui"],a:1},
 {q:"COD pronouns go…",o:["after the verb","before the verb","at the end","before the subject"],a:1}]},
{t:"Pronoms COI : lui, leur", pts:[
 "Replace à + person: Je parle à Marie → Je LUI parle",
 "lui = to him/her · leur = to them",
 "Common COI verbs: parler à, téléphoner à, répondre à, donner à, dire à, demander à, écrire à",
 "COD vs COI test: direct thing → le/la/les · « à quelqu'un » → lui/leur"],
 ex:[["Je lui téléphone ce soir.","zhuh lwee tay-lay-FON suh swahr","I'll call him/her tonight."],["Je leur ai écrit.","zhuh luhr ay ay-KREE","I wrote to them."]],
 quiz:[
 {q:"Je parle ___ mes parents → Je ___ parle.",o:["les","leur","lui","la"],a:1},
 {q:"« téléphoner » takes…",o:["COD (le/la)","COI (lui/leur)","no object","en"],a:1}]},
{t:"Comparaisons : plus, moins, aussi", pts:[
 "plus + adj + que = more…than: Montréal est plus grand que Québec",
 "moins…que = less…than · aussi…que = as…as",
 "Quantity: plus DE, moins DE, autant DE + noun",
 "Irregular: bon → MEILLEUR (never 'plus bon') · bien → MIEUX",
 "Superlative: le/la plus… : la plus belle ville"],
 ex:[["Le train est plus rapide que le bus.","luh tra(n) eh plew rah-PEED kuh luh bews","The train is faster than the bus."],["C'est la meilleure solution.","seh lah may-YUHR soh-lew-SYO(N)","It's the best solution."]],
 quiz:[
 {q:"Better = …",o:["plus bon","meilleur","plus bien","très bon"],a:1},
 {q:"as expensive as = ___ cher ___",o:["plus / que","aussi / que","moins / de","autant / que"],a:1}]}
]},
{level:5, title:"Grammaire avancée", topics:[
{t:"Pronoms relatifs : qui, que, dont, où", pts:[
 "qui = subject: l'homme QUI parle (the man who speaks)",
 "que = object: le livre QUE je lis (the book that I read)",
 "dont = of which/whose (verbs with DE): le poste DONT je rêve (the job I dream of)",
 "où = where/when: la ville OÙ j'habite · le jour OÙ je suis arrivé",
 "Using dont correctly is a strong B2 signal for examiners"],
 ex:[["C'est le collègue qui m'aide.","seh luh koh-LEG kee med","He's the colleague who helps me."],["Le sujet dont je parle est important.","luh sew-ZHEH do(n) zhuh pahrl eh-ta(n)-por-TAH(N)","The topic I'm talking about is important."]],
 quiz:[
 {q:"le film ___ j'ai vu",o:["qui","que","dont","où"],a:1},
 {q:"la maison ___ je rêve (rêver DE)",o:["qui","que","dont","où"],a:2},
 {q:"l'année ___ je suis arrivé",o:["qui","que","dont","où"],a:3}]},
{t:"Conditionnel", pts:[
 "Politeness + hypotheses. Future stem + imparfait endings:",
 "je voudrais (I would like) · j'aimerais · je pourrais · il faudrait · ce serait",
 "Si + imparfait → conditionnel: Si j'avais le temps, je voyagerais",
 "TEF gold: Je voudrais des renseignements · Pourriez-vous… · Il serait préférable de…",
 "Also = unconfirmed info (news): L'incendie SERAIT d'origine accidentelle"],
 ex:[["J'aimerais prendre rendez-vous.","zheh-muh-REH prah(n)dr rah(n)-day-VOO","I would like to make an appointment."],["Si j'étais riche, j'achèterais une maison.","see zhay-TEH reesh, zhah-sheh-tuh-REH ewn meh-ZO(N)","If I were rich, I'd buy a house."]],
 quiz:[
 {q:"Polite « I want » = …",o:["je veux","je voudrais","je voulais","je veuille"],a:1},
 {q:"Si + ___ → conditionnel",o:["présent","futur","imparfait","subjonctif"],a:2}]},
{t:"Subjonctif (base)", pts:[
 "After expressions of necessity, emotion, doubt + QUE:",
 "il faut que, je veux que, bien que, pour que, avant que, je ne pense pas que",
 "Key forms: que je SOIS (être) · que j'AIE (avoir) · que je FASSE (faire) · que j'AILLE (aller) · que je PUISSE (pouvoir)",
 "Regular: ils-form stem + e/es/e/ions/iez/ent: que je parle, que je finisse",
 "One good subjunctive in your TEF speech = instant points: « Il faut que je parte »"],
 ex:[["Il faut que je fasse des efforts.","eel foh kuh zhuh fahs day-zeh-FOR","I have to make an effort."],["Bien que ce soit difficile, je continue.","byă(n) kuh suh swah dee-fee-SEEL","Although it's hard, I keep going."]],
 quiz:[
 {q:"Il faut que tu ___ (être) à l'heure.",o:["es","sois","seras","étais"],a:1},
 {q:"Which triggers subjunctive?",o:["je pense que","il faut que","j'espère que","il est certain que"],a:1}]},
{t:"Connecteurs complexes", pts:[
 "Cause: parce que, puisque (since — known cause), car, étant donné que",
 "Consequence: donc, c'est pourquoi, par conséquent, ainsi",
 "Opposition: cependant, pourtant, néanmoins, en revanche, malgré + noun",
 "Time: lorsque (when), pendant que (while), dès que (as soon as), tandis que",
 "CLB7 writing rubric rewards varied connectors — rotate them, don't repeat « mais » and « donc »"],
 ex:[["Puisque vous insistez, j'accepte.","pweesk voo-za(n)-sees-TAY, zhak-SEPT","Since you insist, I accept."],["Lorsque je suis arrivé, la réunion avait commencé.","lors-kuh zhuh swee-zah-ree-VAY","When I arrived, the meeting had started."]],
 quiz:[
 {q:"« puisque » expresses…",o:["opposition","a known cause","time","consequence"],a:1},
 {q:"Best CLB7 alternative to « mais » ?",o:["et","cependant","aussi","donc"],a:1}]}
]}
];
