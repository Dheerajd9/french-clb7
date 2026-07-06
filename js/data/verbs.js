/* Top verbs × 4 tenses. Order: je, tu, il/elle, nous, vous, ils/elles.
   pr=présent, pc=passé composé, imp=imparfait, fut=futur simple */
const PRONOUNS = ["je", "tu", "il/elle", "nous", "vous", "ils/elles"];
const TENSES = { pr: "Présent", pc: "Passé composé", imp: "Imparfait", fut: "Futur simple" };
const VERBS = [
{inf:"être",en:"to be",t:{
 pr:["suis","es","est","sommes","êtes","sont"],
 pc:["ai été","as été","a été","avons été","avez été","ont été"],
 imp:["étais","étais","était","étions","étiez","étaient"],
 fut:["serai","seras","sera","serons","serez","seront"]}},
{inf:"avoir",en:"to have",t:{
 pr:["ai","as","a","avons","avez","ont"],
 pc:["ai eu","as eu","a eu","avons eu","avez eu","ont eu"],
 imp:["avais","avais","avait","avions","aviez","avaient"],
 fut:["aurai","auras","aura","aurons","aurez","auront"]}},
{inf:"aller",en:"to go",t:{
 pr:["vais","vas","va","allons","allez","vont"],
 pc:["suis allé(e)","es allé(e)","est allé(e)","sommes allé(e)s","êtes allé(e)(s)","sont allé(e)s"],
 imp:["allais","allais","allait","allions","alliez","allaient"],
 fut:["irai","iras","ira","irons","irez","iront"]}},
{inf:"faire",en:"to do / make",t:{
 pr:["fais","fais","fait","faisons","faites","font"],
 pc:["ai fait","as fait","a fait","avons fait","avez fait","ont fait"],
 imp:["faisais","faisais","faisait","faisions","faisiez","faisaient"],
 fut:["ferai","feras","fera","ferons","ferez","feront"]}},
{inf:"pouvoir",en:"can / to be able",t:{
 pr:["peux","peux","peut","pouvons","pouvez","peuvent"],
 pc:["ai pu","as pu","a pu","avons pu","avez pu","ont pu"],
 imp:["pouvais","pouvais","pouvait","pouvions","pouviez","pouvaient"],
 fut:["pourrai","pourras","pourra","pourrons","pourrez","pourront"]}},
{inf:"vouloir",en:"to want",t:{
 pr:["veux","veux","veut","voulons","voulez","veulent"],
 pc:["ai voulu","as voulu","a voulu","avons voulu","avez voulu","ont voulu"],
 imp:["voulais","voulais","voulait","voulions","vouliez","voulaient"],
 fut:["voudrai","voudras","voudra","voudrons","voudrez","voudront"]}},
{inf:"devoir",en:"must / to have to",t:{
 pr:["dois","dois","doit","devons","devez","doivent"],
 pc:["ai dû","as dû","a dû","avons dû","avez dû","ont dû"],
 imp:["devais","devais","devait","devions","deviez","devaient"],
 fut:["devrai","devras","devra","devrons","devrez","devront"]}},
{inf:"savoir",en:"to know (facts)",t:{
 pr:["sais","sais","sait","savons","savez","savent"],
 pc:["ai su","as su","a su","avons su","avez su","ont su"],
 imp:["savais","savais","savait","savions","saviez","savaient"],
 fut:["saurai","sauras","saura","saurons","saurez","sauront"]}},
{inf:"venir",en:"to come",t:{
 pr:["viens","viens","vient","venons","venez","viennent"],
 pc:["suis venu(e)","es venu(e)","est venu(e)","sommes venu(e)s","êtes venu(e)(s)","sont venu(e)s"],
 imp:["venais","venais","venait","venions","veniez","venaient"],
 fut:["viendrai","viendras","viendra","viendrons","viendrez","viendront"]}},
{inf:"prendre",en:"to take",t:{
 pr:["prends","prends","prend","prenons","prenez","prennent"],
 pc:["ai pris","as pris","a pris","avons pris","avez pris","ont pris"],
 imp:["prenais","prenais","prenait","prenions","preniez","prenaient"],
 fut:["prendrai","prendras","prendra","prendrons","prendrez","prendront"]}},
{inf:"mettre",en:"to put",t:{
 pr:["mets","mets","met","mettons","mettez","mettent"],
 pc:["ai mis","as mis","a mis","avons mis","avez mis","ont mis"],
 imp:["mettais","mettais","mettait","mettions","mettiez","mettaient"],
 fut:["mettrai","mettras","mettra","mettrons","mettrez","mettront"]}},
{inf:"dire",en:"to say",t:{
 pr:["dis","dis","dit","disons","dites","disent"],
 pc:["ai dit","as dit","a dit","avons dit","avez dit","ont dit"],
 imp:["disais","disais","disait","disions","disiez","disaient"],
 fut:["dirai","diras","dira","dirons","direz","diront"]}},
{inf:"voir",en:"to see",t:{
 pr:["vois","vois","voit","voyons","voyez","voient"],
 pc:["ai vu","as vu","a vu","avons vu","avez vu","ont vu"],
 imp:["voyais","voyais","voyait","voyions","voyiez","voyaient"],
 fut:["verrai","verras","verra","verrons","verrez","verront"]}},
{inf:"parler",en:"to speak (regular -er)",t:{
 pr:["parle","parles","parle","parlons","parlez","parlent"],
 pc:["ai parlé","as parlé","a parlé","avons parlé","avez parlé","ont parlé"],
 imp:["parlais","parlais","parlait","parlions","parliez","parlaient"],
 fut:["parlerai","parleras","parlera","parlerons","parlerez","parleront"]}},
{inf:"finir",en:"to finish (regular -ir)",t:{
 pr:["finis","finis","finit","finissons","finissez","finissent"],
 pc:["ai fini","as fini","a fini","avons fini","avez fini","ont fini"],
 imp:["finissais","finissais","finissait","finissions","finissiez","finissaient"],
 fut:["finirai","finiras","finira","finirons","finirez","finiront"]}},
{inf:"attendre",en:"to wait (regular -re)",t:{
 pr:["attends","attends","attend","attendons","attendez","attendent"],
 pc:["ai attendu","as attendu","a attendu","avons attendu","avez attendu","ont attendu"],
 imp:["attendais","attendais","attendait","attendions","attendiez","attendaient"],
 fut:["attendrai","attendras","attendra","attendrons","attendrez","attendront"]}}
];
