/* TEF/TCF Canada exam prep content — CLB 7 target */
const CLB7 = {
  tef: [
    ["Compréhension écrite (Reading)", "434 / 699"],
    ["Compréhension orale (Listening)", "434 / 699"],
    ["Expression écrite (Writing)", "428 / 699"],
    ["Expression orale (Speaking)", "456 / 699"]
  ],
  tcf: [
    ["Compréhension écrite (Reading)", "453 / 699"],
    ["Compréhension orale (Listening)", "458 / 699"],
    ["Expression écrite (Writing)", "10 / 20"],
    ["Expression orale (Speaking)", "10 / 20"]
  ],
  note: "IRCC scores each skill separately — your LOWEST skill sets your CLB. You need CLB 7 in ALL four."
};

const WRITING_PROMPTS = [
{
 title:"TEF Section A — Fait divers (min. 80 mots)",
 prompt:"Vous êtes journaliste. Complétez ce début d'article : « Hier soir, vers 22 heures, un incendie s'est déclaré dans un immeuble du centre-ville… » Racontez la suite (qui, quoi, où, quand, comment, conséquences).",
 model:"Hier soir, vers 22 heures, un incendie s'est déclaré dans un immeuble du centre-ville. Selon les premiers témoignages, le feu a commencé dans la cuisine d'un appartement du troisième étage. Les pompiers sont arrivés rapidement sur les lieux et ont évacué une trentaine d'habitants. Heureusement, personne n'a été gravement blessé, mais deux personnes ont été transportées à l'hôpital pour avoir respiré de la fumée. D'après la police, l'incendie serait d'origine accidentelle. Les habitants ont été relogés temporairement dans un gymnase de la ville. Une enquête a été ouverte pour déterminer les causes exactes du sinistre.",
 tips:"Use passé composé for events, imparfait for background. Include: qui/quoi/où/quand/comment. Use « selon / d'après » to report sources. Conditional (serait) = unconfirmed info."
},
{
 title:"TEF Section B — Lettre d'opinion (min. 200 mots)",
 prompt:"Votre ville veut interdire les voitures au centre-ville. Écrivez au courrier des lecteurs pour donner votre opinion, avec des arguments et des exemples.",
 model:"Madame, Monsieur,\n\nJ'ai lu avec intérêt votre article concernant le projet d'interdiction des voitures au centre-ville, et je souhaite exprimer mon opinion à ce sujet.\n\nTout d'abord, je suis favorable à cette mesure, car elle améliorerait la qualité de l'air. En effet, la pollution automobile est responsable de nombreux problèmes respiratoires, notamment chez les enfants et les personnes âgées.\n\nDe plus, un centre-ville sans voitures serait plus agréable pour les piétons et les cyclistes. Par exemple, plusieurs villes européennes ont adopté cette politique et leurs commerces ont vu leurs ventes augmenter.\n\nCependant, il faut prévoir des solutions pour les personnes à mobilité réduite et les livraisons. C'est pourquoi je propose de renforcer les transports en commun et de créer des stationnements gratuits à l'entrée de la ville.\n\nEn conclusion, cette mesure me semble bénéfique à condition qu'elle soit accompagnée d'alternatives efficaces. J'espère que la municipalité saura écouter tous les citoyens.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.",
 tips:"Structure: intro → 2-3 arguments (tout d'abord / de plus / cependant) → concession → conclusion. Use conditionnel for hypotheses. 200+ words. Formal register (vous)."
},
{
 title:"TCF Tâche 1 — Message court (60-120 mots)",
 prompt:"Vous venez de déménager. Écrivez un message à un ami pour décrire votre nouveau logement et l'inviter à venir vous voir.",
 model:"Salut Karim,\n\nJ'espère que tu vas bien ! Je t'écris pour te donner de mes nouvelles : j'ai enfin déménagé ! Mon nouvel appartement se trouve dans un quartier calme, près du métro. Il est lumineux, avec deux chambres et un grand salon. Il y a même un petit balcon avec une belle vue sur le parc.\n\nJe fais une petite fête samedi prochain pour célébrer. Est-ce que tu es libre ? Ça me ferait très plaisir de te montrer l'appartement.\n\nRéponds-moi vite !\n\nÀ bientôt,\nDheeraj",
 tips:"Informal register (tu). Cover ALL points of the task. Simple clear sentences beat complex broken ones."
},
{
 title:"TCF Tâche 3 — Texte argumenté (120-180 mots)",
 prompt:"« Le télétravail est meilleur que le travail au bureau. » Qu'en pensez-vous ? Donnez votre opinion avec des arguments.",
 model:"De nos jours, le télétravail est de plus en plus répandu, et beaucoup se demandent s'il est préférable au travail au bureau. À mon avis, chaque formule présente des avantages.\n\nD'un côté, le télétravail permet d'économiser du temps de transport et offre une meilleure flexibilité. Par exemple, un employé peut mieux concilier vie professionnelle et vie familiale.\n\nDe l'autre côté, le bureau favorise la collaboration et les liens sociaux. En effet, il est plus facile de résoudre un problème en discutant directement avec ses collègues.\n\nEn ce qui me concerne, je pense qu'une formule hybride est la meilleure solution : quelques jours à la maison pour la concentration, et quelques jours au bureau pour le travail d'équipe.\n\nEn conclusion, le télétravail n'est pas meilleur en soi ; tout dépend des besoins de chacun.",
 tips:"Thesis → argument pour → argument contre → position personnelle → conclusion. Connectors are graded heavily at CLB7."
}
];

const SPEAKING_PROMPTS = [
{
 title:"TEF Section A — Appel téléphonique (obtenir des renseignements)",
 prompt:"Vous avez vu cette annonce : « Cours de natation pour adultes — piscine municipale — tous niveaux ». Appelez pour obtenir des informations (horaires, prix, inscription, matériel, niveau).",
 tips:"Ask 8-10 questions in 5 min. Use: Pourriez-vous me dire… ? / Est-ce que… ? / Quel est… ? Greet, explain why you call, thank at the end.",
 questions:["les horaires ?","le tarif ? réductions ?","comment s'inscrire ?","quel matériel apporter ?","la taille des groupes ?","le niveau des cours ?","le lieu exact ?","la date de début ?"]
},
{
 title:"TEF Section B — Convaincre un ami",
 prompt:"Vous voulez participer à une fin de semaine de randonnée en groupe. Convainquez votre ami(e) de vous accompagner. Présentez l'activité et répondez à ses objections (prix, fatigue, météo).",
 tips:"Structure: present the activity → list benefits → counter objections (Ne t'inquiète pas… / Justement… / Au contraire…) → conclude with a proposal.",
 questions:["présenter l'activité","donner 3 avantages (santé, nature, prix)","répondre : « c'est fatigant »","répondre : « c'est cher »","répondre : « et s'il pleut ? »","proposer un rendez-vous concret"]
},
{
 title:"TCF Tâche 2 — Interaction (poser des questions)",
 prompt:"Votre collègue revient d'un voyage au Maroc. Posez-lui des questions sur son voyage (durée, lieux, nourriture, prix, conseils).",
 tips:"Vary question forms: intonation, est-ce que, inversion. React to answers: Ah bon ? C'est intéressant !",
 questions:["combien de temps ?","quelles villes ?","la nourriture ?","le climat ?","le budget ?","des conseils pour y aller ?"]
},
{
 title:"TCF Tâche 3 — Point de vue (monologue 4-5 min)",
 prompt:"« Les réseaux sociaux rapprochent-ils les gens ou les isolent-ils ? » Donnez votre point de vue avec des arguments et des exemples.",
 tips:"Intro (reformulate question) → 2 arguments + examples → concession (certes… mais…) → conclusion. Speak 4+ minutes without long pauses.",
 questions:["reformuler la question","argument 1 + exemple","argument 2 + exemple","concession (certes…)","votre position finale"]
}
];

/* Graded dictation sentences for listening practice (TTS reads, you type) */
const DICTATION = [
["Je voudrais un rendez-vous demain matin.","A1"],
["Le magasin ferme à vingt et une heures.","A1"],
["Il fait très froid en hiver au Canada.","A1"],
["Ma famille habite près du centre-ville.","A1"],
["Pouvez-vous parler plus lentement, s'il vous plaît ?","A1"],
["J'ai reçu votre courriel hier après-midi.","A2"],
["Le train pour Montréal part du quai numéro trois.","A2"],
["Elle a trouvé un nouvel emploi dans une banque.","A2"],
["Nous devons remplir ce formulaire avant vendredi.","A2"],
["Il y a beaucoup de circulation ce matin à cause de la neige.","A2"],
["Je vous conseille de réserver vos billets à l'avance.","B1"],
["Le gouvernement a annoncé de nouvelles mesures pour le logement.","B1"],
["Grâce à cette formation, elle a amélioré ses compétences professionnelles.","B1"],
["Malgré la pluie, la fête a eu lieu comme prévu.","B1"],
["Selon les experts, les prix devraient diminuer l'année prochaine.","B1"],
["Il est essentiel de protéger l'environnement pour les générations futures.","B2"],
["Cette décision entraînera des conséquences importantes pour les travailleurs.","B2"],
["De nos jours, le télétravail remet en question l'organisation traditionnelle du travail.","B2"],
["Néanmoins, plusieurs citoyens s'opposent fermement à ce projet de loi.","B2"],
["L'ampleur du problème exige que le gouvernement mette en place des solutions durables.","B2"]
];
