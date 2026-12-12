'use strict';

const lessons = [
  {id:'bases',title:'Les bons réflexes',unit:1,subtitle:'Un mélange pour bien démarrer',icon:'✦',questions:[
    {type:'Orthographe',q:'Je vais ___ un livre à la bibliothèque.',a:['emprunter','emprunté','emprunte'],correct:0,why:'Après « vais », on utilise l’infinitif : je vais emprunter.'},
    {type:'Grammaire',q:'Dans « Les petits oiseaux chantent », quel est le sujet ?',a:['Les petits oiseaux','chantent','petits'],correct:0,why:'Le sujet indique qui fait l’action : ce sont « les petits oiseaux ».'},
    {type:'Orthographe',q:'Quelle phrase est correctement écrite ?',a:['Les enfant jouent.','Les enfants jouent.','Les enfants joues.'],correct:1,why:'« Enfants » prend un s au pluriel et « jouent » s’accorde avec le sujet.'},
    {type:'Conjugaison',q:'Hier, nous ___ au parc.',a:['allons','irons','sommes allés'],correct:2,why:'« Hier » situe l’action dans le passé : « nous sommes allés ».'},
    {type:'Orthographe',q:'Complète : « Elle ___ un joli cahier. »',a:['à','a'],correct:1,why:'On peut remplacer « a » par « avait » : elle avait un joli cahier.'},
    {type:'Grammaire',q:'Dans « Le chien aboie », quel est le verbe ?',a:['Le','chien','aboie'],correct:2,why:'« Aboie » exprime l’action : c’est le verbe conjugué.'},
    {type:"Grammaire",q:"Dans « Ma sœur prépare un gâteau », quel est le sujet ?",a:["Ma sœur","prépare","un gâteau"],correct:0,why:"C’est « ma sœur » qui réalise l’action : c’est le sujet."},
    {type:"Grammaire",q:"Dans « Les oiseaux chantent », quel est le verbe ?",a:["Les","oiseaux","chantent"],correct:2,why:"« Chantent » exprime l’action : c’est le verbe conjugué."},
    {type:"Orthographe",q:"Quelle phrase est correcte ?",a:["Les enfant joue dehors.","Les enfants jouent dehors.","Les enfants joue dehors."],correct:1,why:"Le sujet « les enfants » est pluriel : le verbe prend -ent."}
  ]},
  {id:'homophones',title:'Les mots qui se ressemblent',unit:1,subtitle:'A/à, son/sont, et/est',icon:'Aa',questions:[
    {type:'Orthographe',q:'Il ___ parti avant la fin.',a:['est','et'],correct:0,why:'On peut remplacer « est » par « était » : il était parti.'},
    {type:'Orthographe',q:'Elle range ___ sac.',a:['son','sont'],correct:0,why:'« Son » accompagne un nom : son sac, son cahier.'},
    {type:'Grammaire',q:'Dans « Paul et Léa arrivent », quel mot relie les deux prénoms ?',a:['Paul','et','arrivent'],correct:1,why:'« Et » est une conjonction de coordination : il relie deux éléments.'},
    {type:'Conjugaison',q:'Complète : « Tu ___ raison. »',a:['à','as','a'],correct:1,why:'Avec « tu », le verbe avoir au présent s’écrit « as ».'},
    {type:'Orthographe',q:'Quelle phrase est correcte ?',a:['Ils sont en avance.','Ils son en avance.','Ils sonts en avance.'],correct:0,why:'« Sont » est le verbe être au présent, à la troisième personne du pluriel.'},
    {type:'Orthographe',q:'Je vais ___ la piscine.',a:['a','à'],correct:1,why:'Ici, « à » est une préposition. On ne peut pas le remplacer par « avait ».'},
    {type:"Orthographe",q:"Complète : « Les enfants ___ déjà prêts. »",a:["son","sont","sonts"],correct:1,why:"« Sont » est le verbe être ; on peut dire « étaient déjà prêts »."},
    {type:"Orthographe",q:"Complète : « Elle ___ partie tôt. »",a:["et","est","ai"],correct:1,why:"« Est » est le verbe être ; on peut le remplacer par « était »."},
    {type:"Orthographe",q:"Complète : « Il ___ demandé ___ son frère de venir. »",a:["a / à","à / a","as / a"],correct:0,why:"« A » est le verbe avoir ; « à » est une préposition."}
  ]},
  {id:'accords',title:'Les accords essentiels',unit:1,subtitle:'Le féminin, le pluriel et les adjectifs',icon:'✿',questions:[
    {type:'Orthographe',q:'Les fleurs sont ___ .',a:['joli','jolies','jolis'],correct:1,why:'« Fleurs » est féminin pluriel : l’adjectif s’accorde au féminin pluriel.'},
    {type:'Grammaire',q:'Dans « une grande maison », quel est le nom ?',a:['une','grande','maison'],correct:2,why:'« Maison » désigne une chose : c’est le nom. « Grande » est l’adjectif.'},
    {type:'Orthographe',q:'Quel est le pluriel de « un journal » ?',a:['des journals','des journaux','des journales'],correct:1,why:'La plupart des noms en -al font leur pluriel en -aux : un journal, des journaux.'},
    {type:'Conjugaison',q:'Les élèves ___ leur leçon.',a:['apprend','apprennent','apprends'],correct:1,why:'Le sujet « les élèves » est à la troisième personne du pluriel : ils apprennent.'},
    {type:'Orthographe',q:'Choisis la bonne phrase.',a:['Des robes bleu.','Des robe bleues.','Des robes bleues.'],correct:2,why:'« Robes » est féminin pluriel : le nom et l’adjectif prennent la marque du pluriel.'},
    {type:'Grammaire',q:'Dans « Le petit chat dort », quel mot est l’adjectif ?',a:['chat','petit','dort'],correct:1,why:'« Petit » précise le nom « chat » : c’est un adjectif qualificatif.'},
    {type:"Orthographe",q:"Choisis la bonne phrase.",a:["Des maisons anciennes","Des maison anciennes","Des maisons ancien"],correct:0,why:"« Maisons » est féminin pluriel : « anciennes » prend aussi les marques du féminin et du pluriel."},
    {type:"Orthographe",q:"Choisis la forme correcte : « des robes ___ »",a:["bleu","bleues","bleue"],correct:1,why:"Le nom « robes » est féminin pluriel : l’adjectif s’accorde."},
    {type:"Orthographe",q:"Dans « un joli arbre », pourquoi écrit-on « joli » sans e ?",a:["Parce que arbre est masculin singulier","Parce que joli est invariable","Parce que arbre est pluriel"],correct:0,why:"L’adjectif s’accorde avec « arbre », masculin singulier."}
  ]},
  {id:'verbes',title:'Les verbes au quotidien',unit:1,subtitle:'Infinitif, présent et passé',icon:'↗',questions:[
    {type:'Conjugaison',q:'Demain, je ___ mes grands-parents.',a:['visite','visiterai','visitais'],correct:1,why:'« Demain » indique le futur : « je visiterai ».'},
    {type:'Grammaire',q:'Quel est l’infinitif du verbe « nous faisons » ?',a:['faire','faisons','fait'],correct:0,why:'L’infinitif est la forme du verbe non conjuguée : faire.'},
    {type:'Conjugaison',q:'Vous ___ très bien cette règle.',a:['comprenez','comprend','comprends'],correct:0,why:'Avec « vous », le verbe comprendre au présent s’écrit « comprenez ».'},
    {type:'Orthographe',q:'J’ai ___ mon sac près de la porte.',a:['posé','poser','posez'],correct:0,why:'Après l’auxiliaire « ai », on utilise ici le participe passé : posé.'},
    {type:'Conjugaison',q:'Quand j’étais petit, je ___ souvent ici.',a:['jouerai','joue','jouais'],correct:2,why:'L’imparfait exprime ici une habitude passée : je jouais.'},
    {type:'Grammaire',q:'Dans « Nous lisons un roman », quel est le verbe ?',a:['Nous','lisons','roman'],correct:1,why:'« Lisons » exprime l’action : c’est le verbe conjugué.'},
    {type:"Conjugaison",q:"Ce soir, elles ___ un film.",a:["regardaient","regarderont","regardent hier"],correct:1,why:"« Ce soir » annonce ici une action à venir : le futur « regarderont »."},
    {type:"Conjugaison",q:"Nous ___ souvent au parc.",a:["allons","allez","vont"],correct:0,why:"Le sujet « nous » commande la forme « allons »."},
    {type:"Conjugaison",q:"Dans « Vous avez choisi », quel est le verbe conjugué ?",a:["choisi","avez","vous"],correct:1,why:"« Avez » est l’auxiliaire conjugué ; « choisi » est le participe passé."}
  ]},
  {id:'terminaisons',title:'Les terminaisons en action',unit:2,subtitle:'Choisir entre infinitif et participe passé',icon:'✍️',questions:[
    {type:'Orthographe',q:'Elle préfère ___ tôt.',a:['rentrer','rentré','rentrait'],correct:0,why:'Après « préfère », on utilise l’infinitif : rentrer.'},
    {type:'Orthographe',q:'J’ai ___ mon exercice.',a:['terminer','terminé','terminez'],correct:1,why:'Après « ai », on utilise le participe passé : terminé.'},
    {type:'Grammaire',q:'Dans « Nous voulons partir », quel mot est à l’infinitif ?',a:['Nous','voulons','partir'],correct:2,why:'« Partir » est à l’infinitif : il n’est pas conjugué.'},
    {type:'Orthographe',q:'Ils ont ___ la porte.',a:['fermer','fermé','fermez'],correct:1,why:'Avec l’auxiliaire « ont », on emploie le participe passé : fermé.'},
    {type:'Conjugaison',q:'Tu dois ___ tes affaires.',a:['préparé','préparer','prépares'],correct:1,why:'Après « dois », le verbe suivant est à l’infinitif : préparer.'},
    {type:'Orthographe',q:'Quelle phrase est correcte ?',a:['Elle a oublier.','Elle à oublié.','Elle a oublié.'],correct:2,why:'« A » est le verbe avoir et « oublié » est le participe passé.'},
    {type:"Orthographe",q:"Il a oublié de ___ la lumière.",a:["éteindre","éteint","éteins"],correct:0,why:"Après « oublier de », le verbe reste à l’infinitif : éteindre."},
    {type:"Orthographe",q:"« Elle va ___ un gâteau. »",a:["préparé","préparer","préparée"],correct:1,why:"Après « va », on emploie l’infinitif : préparer."},
    {type:"Orthographe",q:"« Le gâteau est ___ par Lina. »",a:["préparer","préparé","préparée"],correct:1,why:"Après « est » dans cette construction passive, on utilise le participe passé « préparé »."}
  ]},
  {id:'phrase',title:'La phrase bien construite',unit:2,subtitle:'Sujet, verbe et compléments',icon:'💬',questions:[
    {type:'Grammaire',q:'Dans « Demain, les élèves visiteront le musée », quel est le sujet ?',a:['Demain','les élèves','le musée'],correct:1,why:'Ce sont « les élèves » qui réalisent l’action de visiter.'},
    {type:'Grammaire',q:'Dans « Léa mange une pomme », quel est le COD ?',a:['Léa','mange','une pomme'],correct:2,why:'Léa mange quoi ? Une pomme : c’est le complément d’objet direct.'},
    {type:'Orthographe',q:'Quelle phrase est correctement ponctuée ?',a:['Bonjour comment vas-tu ?','Bonjour, comment vas-tu ?','Bonjour comment, vas-tu ?'],correct:1,why:'La virgule marque une petite pause après « Bonjour ».'},
    {type:'Conjugaison',q:'Les enfants ___ dans la cour.',a:['joue','jouent','joues'],correct:1,why:'Le sujet « les enfants » est pluriel : ils jouent.'},
    {type:'Grammaire',q:'Dans « une très jolie fleur », quel mot est un adverbe ?',a:['très','jolie','fleur'],correct:0,why:'« Très » modifie l’adjectif « jolie » : c’est un adverbe.'},
    {type:'Orthographe',q:'Choisis la bonne phrase.',a:['Les élèves écoute.','Les élèves écoutent.','Les élèves écoutes.'],correct:1,why:'Le verbe s’accorde avec le sujet pluriel : les élèves écoutent.'},
    {type:"Grammaire",q:"Dans « Le matin, Lina prend le bus », quel groupe indique le moment ?",a:["Le matin","Lina","le bus"],correct:0,why:"« Le matin » indique quand l’action se déroule : c’est un complément circonstanciel de temps."},
    {type:"Grammaire",q:"Dans « Le petit chien dort sur le tapis », quel est le sujet ?",a:["Le petit chien","dort","sur le tapis"],correct:0,why:"Le groupe sujet indique qui dort."},
    {type:"Grammaire",q:"Quel est le complément dans « Zoé range ses livres » ?",a:["Zoé","range","ses livres"],correct:2,why:"« Ses livres » complète le verbe : Zoé range quoi ?"}
  ]},
  {id:'temps',title:'Voyager dans les temps',unit:2,subtitle:'Présent, futur et imparfait',icon:'⏳',questions:[
    {type:'Conjugaison',q:'Hier, elle ___ un gâteau.',a:['prépare','préparera','préparait'],correct:2,why:'« Hier » et le contexte d’une action passée peuvent appeler l’imparfait : préparait.'},
    {type:'Conjugaison',q:'Demain, vous ___ le train.',a:['prendrez','prenez','preniez'],correct:0,why:'« Demain » indique le futur : vous prendrez.'},
    {type:'Orthographe',q:'Quelle forme est correcte ?',a:['Ils finissent leur travail.','Ils finisses leur travail.','Ils finissentent leur travail.'],correct:0,why:'Au présent, « ils » prend la terminaison -issent pour finir.'},
    {type:'Grammaire',q:'Quel mot indique le futur dans cette phrase : « Bientôt, nous partirons » ?',a:['nous','bientôt','partirons'],correct:1,why:'« Bientôt » est un indicateur temporel qui annonce une action à venir.'},
    {type:'Conjugaison',q:'Quand nous étions petits, nous ___ souvent ici.',a:['venons','viendrons','venions'],correct:2,why:'L’imparfait exprime une habitude dans le passé : nous venions.'},
    {type:'Orthographe',q:'Complète : « Vous avez ___ la réponse. »',a:['trouver','trouvé','trouvez'],correct:1,why:'Après « avez », le participe passé est « trouvé ».'},
    {type:"Conjugaison",q:"Quand tu ___ plus jeune, tu venais ici.",a:["es","étais","seras"],correct:1,why:"La phrase décrit une situation passée : « étais » est à l’imparfait."},
    {type:"Conjugaison",q:"Hier, nous ___ au musée.",a:["irons","sommes allés","allons"],correct:1,why:"« Hier » situe l’action dans le passé ; le passé composé convient."},
    {type:"Conjugaison",q:"Demain, vous ___ votre exposé.",a:["présentez hier","présenterez","présentiez"],correct:1,why:"« Demain » annonce une action future."}
  ]},
  {id:'melange',title:'Le grand mélange',unit:2,subtitle:'Toutes les notions réunies',icon:'🏅',questions:[
    {type:'Orthographe',q:'Quelle phrase est correcte ?',a:['Leurs amis arrivent.','Leur amis arrivent.','Leurs amis arrive.'],correct:0,why:'« Leurs » s’accorde avec le nom pluriel « amis », et « arrivent » avec le sujet pluriel.'},
    {type:'Grammaire',q:'Dans « Il parle doucement », quel mot est l’adverbe ?',a:['Il','parle','doucement'],correct:2,why:'« Doucement » précise la manière dont il parle.'},
    {type:'Conjugaison',q:'Nous ___ bientôt la réponse.',a:['connaîtrons','connaissions','connaît'],correct:0,why:'« Bientôt » annonce le futur : nous connaîtrons.'},
    {type:'Orthographe',q:'Complète : « Elle ___ partie tôt. »',a:['est','et','ait'],correct:0,why:'« Est » est l’auxiliaire être : elle est partie.'},
    {type:'Grammaire',q:'Dans « Les enfants jouent dehors », quel est le complément de lieu ?',a:['Les enfants','jouent','dehors'],correct:2,why:'« Dehors » indique où se déroule l’action.'},
    {type:'Conjugaison',q:'Tous les soirs, nous ___ quelques pages.',a:['lisons','lirons','lisions demain'],correct:0,why:'« Tous les soirs » exprime ici une habitude actuelle : « nous lisons » est au présent.'},
    {type:"Orthographe",q:"Quelle phrase est correctement accordée ?",a:["Les petites filles sont arrivées.","Les petites filles sont arrivé.","Les petites filles est arrivées."],correct:0,why:"Avec « être », le participe passé s’accorde avec le sujet féminin pluriel : arrivées."},
    {type:"Orthographe",q:"Choisis la phrase correcte.",a:["Elles ont fini leurs exercices.","Elles ont finis leurs exercices.","Elle ont fini leurs exercices."],correct:0,why:"Avec avoir, le participe passé ne s’accorde pas ici car le COD suit le verbe."},
    {type:"Grammaire",q:"Dans « Le chat dort parce qu’il est fatigué », la partie introduite par parce que exprime…",a:["Le lieu","La cause","Le temps"],correct:1,why:"« Parce que » introduit une explication, donc une cause."}
  ]},

  {id:'present-1',title:'Le présent du 1er groupe',unit:3,subtitle:'Les verbes en -er à toutes les personnes',icon:'✍️',questions:[
    {type:'Conjugaison',q:'Nous ___ une histoire.',a:['racontons','racontez','racontent'],correct:0,why:'Avec « nous », les verbes en -er prennent -ons : nous racontons.'},
    {type:'Conjugaison',q:'Tu ___ très vite.',a:['parle','parles','parlent'],correct:1,why:'Avec « tu », la terminaison du présent est -es : tu parles.'},
    {type:'Conjugaison',q:'Elles ___ dans la cour.',a:['joue','joues','jouent'],correct:2,why:'Avec « elles », on écrit -ent : elles jouent.'},
    {type:'Conjugaison',q:'Je ___ mes devoirs.',a:['termine','termines','terminent'],correct:0,why:'Avec « je », on écrit généralement -e pour les verbes en -er.'},
    {type:'Conjugaison',q:'Vous ___ la réponse.',a:['trouve','trouvez','trouvent'],correct:1,why:'Avec « vous », la terminaison est -ez : vous trouvez.'},
    {type:"Conjugaison",q:"Chaque matin, nous ___ le journal.",a:["lisons","lisez","lisent"],correct:0,why:"Le verbe lire au présent avec « nous » se conjugue « nous lisons »."},
    {type:"Conjugaison",q:"Tu ___ une chanson.",a:["chantes","chante","chantons"],correct:0,why:"Avec « tu », un verbe régulier en -er prend -es au présent."},
    {type:"Conjugaison",q:"Elles ___ rapidement.",a:["parle","parlent","parles"],correct:1,why:"Avec « elles », la terminaison écrite du présent est -ent."}
  ]},
  {id:'present-2',title:'Le présent des verbes en -ir',unit:3,subtitle:'Réussir, choisir, grandir et leurs terminaisons',icon:'🌱',questions:[
    {type:'Conjugaison',q:'Je ___ mon exercice.',a:['réussis','réussit','réussissons'],correct:0,why:'Réussir au présent : je réussis.'},
    {type:'Conjugaison',q:'Nous ___ notre chemin.',a:['choisissez','choisissons','choisissent'],correct:1,why:'Avec « nous », réussir et choisir prennent -issons.'},
    {type:'Conjugaison',q:'Ils ___ rapidement.',a:['grandit','grandissent','grandissons'],correct:1,why:'Avec « ils », grandir s’écrit grandissent.'},
    {type:'Conjugaison',q:'Tu ___ de jour en jour.',a:['maigris','maigrit','maigrissent'],correct:0,why:'Avec « tu », la terminaison est -is.'},
    {type:'Conjugaison',q:'Elle ___ une couleur.',a:['choisissent','choisis','choisit'],correct:2,why:'Avec « elle », choisir s’écrit choisit.'},
    {type:"Conjugaison",q:"Vous ___ vos affaires avant de partir.",a:["finissez","finissiez","finissent"],correct:0,why:"Avec « vous », finir au présent prend la terminaison -issez."},
    {type:"Conjugaison",q:"Je ___ mon exercice.",a:["réussis","réussit","réussissons"],correct:0,why:"Réussir au présent avec « je » : je réussis."},
    {type:"Conjugaison",q:"Ils ___ leur exercice.",a:["finissent","finit","finissons"],correct:0,why:"Finir est un verbe du deuxième groupe : avec « ils », on écrit « finissent »."}
  ]},
  {id:'present-irreguliers',title:'Être, avoir, aller et faire',unit:3,subtitle:'Les quatre verbes indispensables au présent',icon:'⭐',questions:[
    {type:'Conjugaison',q:'Vous ___ prêts ?',a:['êtes','sommes','sont'],correct:0,why:'Être au présent : vous êtes.'},
    {type:'Conjugaison',q:'Nous ___ deux stylos.',a:['avez','avons','ont'],correct:1,why:'Avoir au présent : nous avons.'},
    {type:'Conjugaison',q:'Elles ___ au cinéma.',a:['va','allez','vont'],correct:2,why:'Aller au présent : elles vont.'},
    {type:'Conjugaison',q:'Tu ___ un dessin.',a:['fais','fait','faisons'],correct:0,why:'Faire au présent : tu fais.'},
    {type:'Conjugaison',q:'Je ___ en avance.',a:['es','suis','est'],correct:1,why:'Être au présent : je suis.'},
    {type:"Conjugaison",q:"Ils ___ leurs devoirs après le goûter.",a:["fait","faisons","font"],correct:2,why:"Faire au présent avec « ils » donne « ils font »."},
    {type:"Conjugaison",q:"Nous ___ prêts à partir.",a:["sommes","êtes","sont"],correct:0,why:"Le verbe être avec « nous » se conjugue « sommes »."},
    {type:"Conjugaison",q:"Tu ___ un nouveau cahier.",a:["as","a","avons"],correct:0,why:"Le verbe avoir avec « tu » se conjugue « as »."}
  ]},
  {id:'imparfait',title:'L’imparfait',unit:4,subtitle:'Décrire le passé et raconter les habitudes',icon:'🕰️',questions:[
    {type:'Conjugaison',q:'Quand j’étais petit, je ___ souvent ici.',a:['joue','jouais','jouerai'],correct:1,why:'L’imparfait décrit une habitude passée : je jouais.'},
    {type:'Conjugaison',q:'Nous ___ toujours ensemble.',a:['mangions','mangeons','mangerons'],correct:0,why:'À l’imparfait, manger avec nous donne mangions.'},
    {type:'Conjugaison',q:'Vous ___ très vite.',a:['courrez','couriez','courez'],correct:1,why:'Courir à l’imparfait : vous couriez.'},
    {type:'Conjugaison',q:'Elle ___ un livre chaque soir.',a:['lisait','lira','lit'],correct:0,why:'Lire à l’imparfait : elle lisait.'},
    {type:'Conjugaison',q:'Ils ___ souvent la mer.',a:['voient','verront','voyaient'],correct:2,why:'Voir à l’imparfait : ils voyaient.'},
    {type:"Conjugaison",q:"Autrefois, les voyageurs ___ à cheval.",a:["voyagent","voyageront","voyageaient"],correct:2,why:"« Autrefois » situe l’habitude dans le passé : « voyageaient » est à l’imparfait."},
    {type:"Conjugaison",q:"Quand j’étais petit, je ___ souvent ici.",a:["viens","venais","viendrai"],correct:1,why:"L’imparfait décrit une habitude passée."},
    {type:"Conjugaison",q:"Nous ___ contents de te voir.",a:["étions","sommes","serons"],correct:0,why:"Être à l’imparfait avec « nous » : nous étions."}
  ]},
  {id:'futur',title:'Le futur simple',unit:4,subtitle:'Parler de ce qui arrivera demain',icon:'🚀',questions:[
    {type:'Conjugaison',q:'Demain, je ___ mes amis.',a:['retrouve','retrouverai','retrouvais'],correct:1,why:'Le futur simple de retrouver avec je est retrouverai.'},
    {type:'Conjugaison',q:'Nous ___ bientôt.',a:['partirons','partions','partons'],correct:0,why:'Partir au futur : nous partirons.'},
    {type:'Conjugaison',q:'Tu ___ la réponse.',a:['sauras','savais','sais'],correct:0,why:'Savoir au futur : tu sauras.'},
    {type:'Conjugaison',q:'Elles ___ à huit heures.',a:['arrivaient','arriveront','arrivent'],correct:1,why:'Arriver au futur : elles arriveront.'},
    {type:'Conjugaison',q:'Vous ___ le train.',a:['prendrez','preniez','prenez'],correct:0,why:'Prendre au futur : vous prendrez.'},
    {type:"Conjugaison",q:"Quand tu seras grand, tu ___ choisir ton métier.",a:["pourras","pouvais","peux"],correct:0,why:"Le futur simple de pouvoir avec « tu » est « tu pourras »."},
    {type:"Conjugaison",q:"Elles ___ demain matin.",a:["partent hier","partiront","partaient demain"],correct:1,why:"Le futur simple de partir avec « elles » est « partiront »."},
    {type:"Conjugaison",q:"Quel est le radical du futur de « faire » ?",a:["fer-","fais-","font-"],correct:0,why:"Le futur de faire se construit sur le radical irrégulier « fer- »."}
  ]},
  {id:'passe-compose',title:'Le passé composé',unit:5,subtitle:'Auxiliaire et participe passé',icon:'📚',questions:[
    {type:'Conjugaison',q:'Hier, nous ___ un film.',a:['avons regardé','sommes regarder','regardions'],correct:0,why:'Le passé composé de regarder se forme avec avoir + regardé.'},
    {type:'Conjugaison',q:'Elle ___ tôt.',a:['a arrivé','est arrivée','est arriver'],correct:1,why:'Arriver se conjugue avec être ; le participe passé s’accorde avec elle.'},
    {type:'Conjugaison',q:'Ils ___ leurs affaires.',a:['ont préparé','sont préparer','ont préparés'],correct:0,why:'Préparer se conjugue ici avec avoir : ils ont préparé.'},
    {type:'Conjugaison',q:'Tu ___ ton sac ?',a:['as perdu','es perdu','a perdu'],correct:0,why:'Perdre se conjugue avec avoir : tu as perdu.'},
    {type:'Conjugaison',q:'Elles ___ à midi.',a:['sont parties','ont parti','sont parti'],correct:0,why:'Partir se conjugue avec être et s’accorde au féminin pluriel.'},
    {type:"Conjugaison",q:"Mes cousines ___ hier soir.",a:["sont arrivées","ont arrivé","sont arriver"],correct:0,why:"Arriver se conjugue avec être au passé composé ; le participe passé s’accorde avec « mes cousines »."},
    {type:"Conjugaison",q:"Nous ___ une bonne nouvelle.",a:["avons appris","sommes appris","apprendre"],correct:0,why:"Apprendre se conjugue avec avoir au passé composé."},
    {type:"Conjugaison",q:"Elles sont ___ très tôt.",a:["parti","parties","partis"],correct:1,why:"Avec être, le participe passé s’accorde avec le sujet féminin pluriel."}
  ]},
  {id:'plus-que-parfait',title:'Le plus-que-parfait',unit:5,subtitle:'Une action déjà terminée dans le passé',icon:'⌛',questions:[
    {type:'Conjugaison',q:'Quand je suis arrivé, il ___ déjà.',a:['partait','était parti','partira'],correct:1,why:'Le plus-que-parfait exprime une action antérieure : était parti.'},
    {type:'Conjugaison',q:'Nous ___ avant la pluie.',a:['avions terminé','avons terminer','terminerons'],correct:0,why:'Avoir à l’imparfait + participe passé : avions terminé.'},
    {type:'Conjugaison',q:'Elle ___ son repas.',a:['avait fini','aura fini','a finir'],correct:0,why:'Le plus-que-parfait de finir : elle avait fini.'},
    {type:'Conjugaison',q:'Ils ___ la consigne.',a:['avaient compris','ont comprendre','comprendront'],correct:0,why:'Comprendre au plus-que-parfait : ils avaient compris.'},
    {type:'Conjugaison',q:'Tu ___ avant moi.',a:['étais arrivé','es arriver','seras arrivé'],correct:0,why:'Arriver avec être à l’imparfait + participe passé : tu étais arrivé.'},
    {type:"Conjugaison",q:"Elle a retrouvé le livre qu’elle ___ la veille.",a:["avait perdu","a perdu","perdra"],correct:0,why:"La perte a eu lieu avant les retrouvailles : le plus-que-parfait « avait perdu » convient."},
    {type:"Conjugaison",q:"Quand le film a commencé, nous ___ déjà nos places.",a:["avions trouvé","avons trouvé","trouverons"],correct:0,why:"Le plus-que-parfait marque l’action antérieure au début du film."},
    {type:"Conjugaison",q:"Le plus-que-parfait se forme avec…",a:["être ou avoir à l’imparfait + participe passé","être au présent + infinitif","avoir au futur + participe passé"],correct:0,why:"C’est un temps composé construit avec l’auxiliaire à l’imparfait."}
  ]},
  {id:'conditionnel',title:'Le conditionnel présent',unit:6,subtitle:'Exprimer un souhait ou une possibilité',icon:'💭',questions:[
    {type:'Conjugaison',q:'À ta place, je ___ plus tôt.',a:['partirai','partais','partirais'],correct:2,why:'Le conditionnel exprime ici un conseil : je partirais.'},
    {type:'Conjugaison',q:'Nous ___ bien vous aider.',a:['voudrions','voulons','voudrons'],correct:0,why:'Vouloir au conditionnel avec nous : nous voudrions.'},
    {type:'Conjugaison',q:'Elle ___ voyager.',a:['aimerait','aimera','aimait'],correct:0,why:'Aimer au conditionnel avec elle : aimerait.'},
    {type:'Conjugaison',q:'Vous ___ venir demain ?',a:['pourriez','pouvez','pourrez'],correct:0,why:'Le conditionnel rend la demande plus polie : pourriez-vous.'},
    {type:'Conjugaison',q:'Ils ___ rester.',a:['peuvent','pourraient','pourront'],correct:1,why:'Pouvoir au conditionnel avec ils : pourraient.'},
    {type:"Conjugaison",q:"Si nous avions une carte, nous ___ le chemin.",a:["trouverons","trouverions","trouvions"],correct:1,why:"Dans cette hypothèse, « si » est suivi de l’imparfait et la conséquence se met au conditionnel présent."},
    {type:"Conjugaison",q:"À ta place, vous ___ cette proposition.",a:["accepteriez","accepterez hier","acceptez demain"],correct:0,why:"Le conditionnel présent exprime ici un conseil atténué : vous accepteriez."},
    {type:"Conjugaison",q:"Pourriez-vous ___ la fenêtre ?",a:["fermer","fermé","fermez"],correct:0,why:"Après un verbe conjugué suivi de « pouvoir », on garde l’infinitif."},
    {type:"Conjugaison",q:"Le conditionnel présent peut exprimer…",a:["une demande polie","une certitude passée","un ordre direct uniquement"],correct:0,why:"Il permet notamment d’atténuer une demande."}
  ]},
  {id:'subjonctif',title:'Le subjonctif présent',unit:6,subtitle:'Après il faut que, bien que et pour que',icon:'🌟',questions:[
    {type:'Conjugaison',q:'Il faut que tu ___ attentif.',a:['es','sois','seras'],correct:1,why:'Après « il faut que », on emploie le subjonctif : que tu sois.'},
    {type:'Conjugaison',q:'Je veux qu’elle ___ avec nous.',a:['vient','vienne','viendra'],correct:1,why:'Venir au subjonctif : qu’elle vienne.'},
    {type:'Conjugaison',q:'Bien que nous ___ fatigués, nous continuons.',a:['sommes','soyons','serons'],correct:1,why:'Être au subjonctif avec nous : soyons.'},
    {type:'Conjugaison',q:'Il faut que vous ___ la vérité.',a:['dites','disiez','direz'],correct:1,why:'Dire au subjonctif avec vous : disiez.'},
    {type:'Conjugaison',q:'Pour qu’ils ___ réussir, aidons-les.',a:['peuvent','pourront','puissent'],correct:2,why:'Pouvoir au subjonctif avec ils : puissent.'},
    {type:"Conjugaison",q:"Je doute qu’il ___ la bonne réponse.",a:["connaît","connaisse","connaîtra"],correct:1,why:"Le doute appelle ici le subjonctif : « qu’il connaisse »."},
    {type:"Conjugaison",q:"Bien qu’ils ___ beaucoup, ils restent modestes.",a:["ont réussi","aient réussi","réussiront"],correct:1,why:"Après « bien que », on emploie le subjonctif ; ici, le subjonctif passé marque une action accomplie."},
    {type:"Conjugaison",q:"Il faut que tu ___ attention.",a:["fais","fasses","feras"],correct:1,why:"Après « il faut que », on emploie le subjonctif : que tu fasses."},
    {type:"Conjugaison",q:"Je souhaite qu’elles ___ avec nous.",a:["viennent","viennent hier","viendront"],correct:0,why:"Le souhait introduit ici le subjonctif présent."}
  ]},
  {id:'imperatif',title:'L’impératif',unit:7,subtitle:'Donner un conseil, un ordre ou une consigne',icon:'📣',questions:[
    {type:'Conjugaison',q:'___ la porte, s’il te plaît.',a:['Ferme','Fermes','Fermer'],correct:0,why:'À l’impératif, ferme ne prend pas de s avec tu pour les verbes en -er.'},
    {type:'Conjugaison',q:'___ attentifs !',a:['Soyez','Êtes','Être'],correct:0,why:'L’impératif de être avec vous est soyez.'},
    {type:'Conjugaison',q:'___ confiance en toi.',a:['Aies','Aie','As'],correct:1,why:'L’impératif de avoir avec tu est aie.'},
    {type:'Conjugaison',q:'___ doucement.',a:['Parles','Parle','Parler'],correct:1,why:'L’impératif de parler avec tu est parle.'},
    {type:'Conjugaison',q:'___ vos cahiers.',a:['Ouvrez','Ouvrent','Ouvrir'],correct:0,why:'L’impératif de ouvrir avec vous est ouvrez.'},
    {type:"Conjugaison",q:"___ patience, nous allons trouver !",a:["Ayez","Avez","Avoir"],correct:0,why:"L’impératif du verbe avoir avec vous est « ayez »."},
    {type:"Conjugaison",q:"___-en à ton professeur si tu hésites.",a:["Parles","Parle","Parler"],correct:1,why:"À l’impératif, le verbe en -er perd le s à la deuxième personne ; devant « en », on écrit « parle-en »."},
    {type:"Conjugaison",q:"___ votre temps !",a:["Prenez","Prenez-vous","Prendre"],correct:0,why:"L’impératif de prendre avec « vous » est « prenez »."},
    {type:"Conjugaison",q:"Quelle phrase contient un impératif ?",a:["Tu viens demain.","Viens demain !","Tu viendras demain."],correct:1,why:"« Viens » donne directement une consigne : c’est l’impératif."}
  ]},
  {id:'accord-participe',title:'L’accord du participe passé',unit:7,subtitle:'Accorder avec être et repérer le COD',icon:'🔎',questions:[
    {type:'Orthographe',q:'Elles sont ___ tôt.',a:['arrivé','arrivées','arrivés'],correct:1,why:'Avec être, le participe passé s’accorde avec le sujet : féminin pluriel.'},
    {type:'Orthographe',q:'Les lettres que j’ai ___ sont ici.',a:['écrit','écrites','écrite'],correct:1,why:'Avec avoir, le COD placé avant le verbe entraîne l’accord : lettres écrites.'},
    {type:'Orthographe',q:'Il a ___ ses clés.',a:['perdu','perdue','perdus'],correct:0,why:'Avec avoir, le COD est après le verbe : pas d’accord ici.'},
    {type:'Orthographe',q:'Paul et Léa sont ___ ensemble.',a:['venu','venus','venues'],correct:1,why:'Avec être, accord au masculin pluriel pour Paul et Léa.'},
    {type:'Orthographe',q:'Les chansons que nous avons ___ étaient belles.',a:['chanté','chantées','chantés'],correct:1,why:'Le COD « chansons » est placé avant : chantées.'},
    {type:"Orthographe",q:"Les lettres que j’ai ___ sont sur la table.",a:["écrit","écrites","écrite"],correct:1,why:"Le COD « que », qui reprend « les lettres », est placé avant le verbe : le participe passé avec avoir s’accorde au féminin pluriel."},
    {type:"Orthographe",q:"La chanson qu’ils ont ___ passe à la radio.",a:["entendu","entendue","entendus"],correct:1,why:"Le COD « que », qui reprend « la chanson », est placé avant le participe passé : entendu s’accorde au féminin singulier."},
    {type:"Orthographe",q:"Les histoires qu’elle a ___ sont amusantes.",a:["raconté","racontées","racontés"],correct:1,why:"Le COD « que » reprend « histoires » et précède le participe passé : accord féminin pluriel."},
    {type:"Orthographe",q:"Dans « Elles sont sorties », pourquoi « sorties » prend-il -es ?",a:["Parce que le sujet est féminin pluriel et l’auxiliaire est être","Parce que le mot est toujours invariable","Parce que le COD suit le verbe"],correct:0,why:"Avec être, le participe passé s’accorde avec le sujet."}
  ]},
  {id:'sujet-verbe',title:'Accorder le verbe avec son sujet',unit:8,subtitle:'Même quand le sujet est éloigné',icon:'🔗',questions:[
    {type:'Grammaire',q:'Le groupe de musiciens ___ sur scène.',a:['arrivent','arrive','arrives'],correct:1,why:'Le noyau du sujet est « groupe », singulier : arrive.'},
    {type:'Grammaire',q:'Les enfants de ma voisine ___ ici.',a:['joue','jouent','joues'],correct:1,why:'Le noyau du sujet est « enfants », pluriel : jouent.'},
    {type:'Grammaire',q:'Ni Paul ni Léa ne ___ en retard.',a:['sont','est','être'],correct:0,why:'Avec ni… ni… et deux sujets coordonnés, le pluriel est naturel ici.'},
    {type:'Grammaire',q:'Une foule de visiteurs ___ le musée.',a:['découvrent','découvre','découvres'],correct:1,why:'Le sujet grammatical est « une foule », singulier.'},
    {type:'Grammaire',q:'Toi et moi ___ prêts.',a:['sommes','êtes','sont'],correct:0,why:'« Toi et moi » correspond à nous : nous sommes.'},
    {type:"Grammaire",q:"Dans « Une rangée de maisons borde la rue », quel est le sujet du verbe « borde » ?",a:["Une rangée de maisons","maisons","la rue"],correct:0,why:"Le noyau du sujet est « rangée », singulier : le verbe s’écrit « borde »."},
    {type:"Grammaire",q:"Dans « Ni Paul ni ses amis ne ___ disponibles », quelle forme convient ?",a:["est","sont","sera"],correct:1,why:"Avec « ni… ni… » et plusieurs sujets coordonnés, le verbe se met ici au pluriel : sont."},
    {type:"Grammaire",q:"Dans « Les élèves de cette classe travaillent », le verbe s’accorde avec…",a:["classe","élèves","cette"],correct:1,why:"Le noyau du sujet est « élèves », pluriel."},
    {type:"Grammaire",q:"Choisis : « La plupart des visiteurs ___ arrivés. »",a:["est","sont","sera"],correct:1,why:"« La plupart de » commande généralement un accord au pluriel."}
  ]},
  {id:'cod-coi',title:'COD et COI',unit:8,subtitle:'Identifier les compléments du verbe',icon:'🧩',questions:[
    {type:'Grammaire',q:'Dans « Lina regarde le ciel », quel est le COD ?',a:['Lina','regarde','le ciel'],correct:2,why:'Lina regarde quoi ? Le ciel : COD.'},
    {type:'Grammaire',q:'Dans « Il parle à sa sœur », quel est le COI ?',a:['Il','parle','à sa sœur'],correct:2,why:'Il parle à qui ? À sa sœur : COI.'},
    {type:'Grammaire',q:'Dans « Nous écrivons une carte », le complément répond à…',a:['écrivons quoi ?','écrivons où ?','qui écrit ?'],correct:0,why:'Une carte répond à « écrivons quoi ? » : COD.'},
    {type:'Grammaire',q:'Dans « Elle pense à ses vacances », le groupe souligné serait…',a:['un COD','un COI','un sujet'],correct:1,why:'Penser à quelque chose : le complément est introduit par une préposition.'},
    {type:'Grammaire',q:'Dans « Tom téléphone à son ami », le COI est…',a:['Tom','téléphone','à son ami'],correct:2,why:'Téléphone à qui ? À son ami : COI.'},
    {type:"Grammaire",q:"Dans « Nora téléphone à son amie », quel est le COI ?",a:["Nora","téléphone","à son amie"],correct:2,why:"On téléphone à qui ? « À son amie » est introduit par une préposition : c’est un COI."},
    {type:"Grammaire",q:"Dans « Elle se souvient de son voyage », « de son voyage » est…",a:["un COD","un COI","un sujet"],correct:1,why:"Se souvenir de quelque chose : le complément est introduit par « de », c’est un COI."},
    {type:"Grammaire",q:"Dans « Il regarde le ciel », « le ciel » est…",a:["COD","COI","sujet"],correct:0,why:"Regarder quoi ? « Le ciel » est COD, sans préposition."},
    {type:"Grammaire",q:"Dans « Elle parle à son voisin », le groupe « à son voisin » est…",a:["COD","COI","attribut"],correct:1,why:"Parler à qui ? La préposition « à » introduit un COI."}
  ]},
  {id:'pronoms',title:'Les pronoms',unit:9,subtitle:'Éviter les répétitions et reprendre un nom',icon:'🪄',questions:[
    {type:'Grammaire',q:'« Léa chante. ___ est contente. »',a:['Il','Elle','Ils'],correct:1,why:'Elle reprend le nom féminin singulier Léa.'},
    {type:'Grammaire',q:'Dans « Je le regarde », « le » est…',a:['un pronom','un adjectif','un verbe'],correct:0,why:'« Le » remplace un nom : c’est un pronom personnel.'},
    {type:'Grammaire',q:'« Les fleurs ? Je ___ arrose. »',a:['les','leur','lui'],correct:0,why:'« Les » reprend le COD pluriel « les fleurs ».'},
    {type:'Grammaire',q:'Quel pronom remplace « à mes parents » ?',a:['les','leur','eux-mêmes'],correct:1,why:'Le COI pluriel « à mes parents » peut être repris par leur.'},
    {type:'Grammaire',q:'Dans « Nous partons », le pronom sujet est…',a:['partons','nous','aucun'],correct:1,why:'« Nous » est le pronom personnel sujet.'},
    {type:"Grammaire",q:"Remplace « les fleurs » : « Je ___ regarde. »",a:["leur","les","lui"],correct:1,why:"« Les » reprend un groupe nominal féminin pluriel COD : je les regarde."},
    {type:"Grammaire",q:"Remplace « à mes parents » : « Je ___ téléphone chaque dimanche. »",a:["les","leur","y"],correct:1,why:"« À mes parents » est un COI pluriel ; le pronom correspondant est « leur »."},
    {type:"Grammaire",q:"Remplace « à mon examen » : « Je pense à mon examen. »",a:["Je lui pense.","J’y pense.","Je le pense."],correct:1,why:"« Y » reprend ici le complément « à mon examen », qui désigne une chose."},
    {type:"Grammaire",q:"Dans « Je leur écris », « leur » remplace…",a:["un COD pluriel","un COI pluriel","un sujet"],correct:1,why:"Écrire à quelqu’un : « leur » remplace un complément indirect pluriel."}
  ]},
  {id:'adverbes',title:'Les adverbes',unit:9,subtitle:'Préciser comment, quand ou à quel degré',icon:'💬',questions:[
    {type:'Grammaire',q:'Dans « Elle parle doucement », l’adverbe est…',a:['elle','parle','doucement'],correct:2,why:'Doucement précise la manière de parler.'},
    {type:'Grammaire',q:'Quel mot est un adverbe de temps ?',a:['demain','maison','rapide'],correct:0,why:'Demain indique le moment : adverbe de temps.'},
    {type:'Grammaire',q:'Dans « Il est très grand », « très » précise…',a:['le nom','l’adjectif','le sujet'],correct:1,why:'Très modifie l’adjectif grand.'},
    {type:'Grammaire',q:'Quel adverbe indique le lieu ?',a:['souvent','ici','beaucoup'],correct:1,why:'Ici indique un lieu.'},
    {type:'Grammaire',q:'« Elle court rapidement » : rapidement indique…',a:['la manière','la quantité','la négation'],correct:0,why:'Rapidement indique comment elle court.'},
    {type:"Grammaire",q:"Dans « Elle répond particulièrement bien », quel mot est un adverbe ?",a:["répond","particulièrement","bien"],correct:1,why:"« Particulièrement » modifie l’adverbe « bien » : il précise le degré."},
    {type:"Grammaire",q:"Quel adverbe exprime une négation dans « Il ne vient jamais ici » ?",a:["vient","jamais","ici"],correct:1,why:"« Jamais » est un adverbe de négation qui complète la négation « ne… jamais »."},
    {type:"Grammaire",q:"Quel mot est un adverbe de temps ?",a:["demain","rapide","maison"],correct:0,why:"« Demain » situe l’action dans le temps."},
    {type:"Grammaire",q:"Dans « Il parle doucement », l’adverbe précise…",a:["le nom","la manière de parler","le sujet"],correct:1,why:"« Doucement » indique comment il parle."}
  ]},
  {id:'complements',title:'Les compléments circonstanciels',unit:10,subtitle:'Lieu, temps, manière et cause',icon:'🧭',questions:[
    {type:'Grammaire',q:'Dans « Demain, nous partirons », « demain » indique…',a:['le lieu','le temps','la manière'],correct:1,why:'Demain est un complément circonstanciel de temps.'},
    {type:'Grammaire',q:'Dans « Il joue dans le jardin », le groupe indique…',a:['le lieu','la cause','le temps'],correct:0,why:'Dans le jardin indique le lieu.'},
    {type:'Grammaire',q:'Dans « Elle répond avec calme », le groupe indique…',a:['la manière','le lieu','le temps'],correct:0,why:'Avec calme indique la manière.'},
    {type:'Grammaire',q:'Quel groupe indique la cause ?',a:['à cause du vent','dans la rue','chaque matin'],correct:0,why:'À cause du vent exprime la cause.'},
    {type:'Grammaire',q:'Un complément circonstanciel est souvent…',a:['déplaçable','toujours sujet','un verbe'],correct:0,why:'Il peut souvent être déplacé ou supprimé sans détruire la phrase.'},
    {type:"Grammaire",q:"Dans « À cause du brouillard, le train ralentit », quel complément exprime la cause ?",a:["À cause du brouillard","le train","ralentit"],correct:0,why:"« À cause du brouillard » explique pourquoi le train ralentit : c’est un complément circonstanciel de cause."},
    {type:"Grammaire",q:"Dans « Malgré la pluie, le match continue », quel est le sens du complément souligné ?",a:["La cause","L’opposition / la concession","Le lieu"],correct:1,why:"« Malgré la pluie » exprime une concession : le match continue en dépit de la pluie."},
    {type:"Grammaire",q:"Dans « Elle travaille avec soin », le complément indique…",a:["la manière","le lieu","la cause"],correct:0,why:"« Avec soin » précise de quelle manière elle travaille."},
    {type:"Grammaire",q:"Dans « Nous partirons après le repas », le complément indique…",a:["le temps","la cause","le moyen"],correct:0,why:"« Après le repas » situe l’action dans le temps."}
  ]},
  {id:'discours-direct',title:'Discours direct et indirect',unit:11,subtitle:'Rapporter les paroles avec justesse',icon:'🗣️',questions:[
    {type:'Grammaire',q:'Quel signe encadre souvent les paroles au discours direct ?',a:['Les guillemets','Les parenthèses','Les crochets'],correct:0,why:'Les guillemets encadrent les paroles rapportées directement.'},
    {type:'Grammaire',q:'« Il dit : “Je viens.” » est au discours…',a:['indirect','direct','indirect libre'],correct:1,why:'Les paroles sont reproduites telles quelles.'},
    {type:'Grammaire',q:'Au discours indirect, les paroles sont intégrées à…',a:['une proposition','un titre','une liste'],correct:0,why:'Elles deviennent une proposition dépendant du verbe introducteur.'},
    {type:'Grammaire',q:'« Elle annonce qu’elle part. » est au discours…',a:['direct','indirect','interrogatif'],correct:1,why:'La parole est rapportée dans une proposition introduite par que.'},
    {type:'Grammaire',q:'Quel verbe peut introduire des paroles ?',a:['déclarer','bleu','rapidement'],correct:0,why:'Déclarer est un verbe de parole.'},
    {type:"Grammaire",q:"Mila dit : « Je viendrai demain. » Au discours indirect, on écrit : Mila dit qu’elle ___ le lendemain.",a:["viendra","venait","est venue"],correct:0,why:"Le verbe introducteur est au présent : le futur est conservé, et « demain » devient « le lendemain »."},
    {type:"Grammaire",q:"Au discours indirect : « Il demanda : “Avez-vous compris ?” » devient…",a:["Il demanda si nous avions compris.","Il demanda que nous avons compris.","Il demanda est-ce que nous avions compris."],correct:0,why:"Une question fermée devient une interrogative indirecte introduite par « si » ; le temps s’adapte au verbe au passé."},
    {type:"Grammaire",q:"Au discours indirect : « Il dit : “Je suis prêt.” »",a:["Il dit qu’il est prêt.","Il dit qu’il étais prêt.","Il dit : qu’il est prêt."],correct:0,why:"Avec un verbe introducteur au présent, le temps reste généralement au présent."},
    {type:"Grammaire",q:"Quel signe encadre généralement une parole rapportée au discours direct ?",a:["Les guillemets","Les parenthèses obligatoires","Le point-virgule"],correct:0,why:"Les guillemets permettent de délimiter les paroles citées."}
  ]},
  {id:'voix-active-passive',title:'Voix active et voix passive',unit:11,subtitle:'Observer le rôle du sujet',icon:'🔄',questions:[
    {type:'Grammaire',q:'Dans « Le chat poursuit la souris », le sujet fait…',a:['l’action','subit l’action','une description'],correct:0,why:'À la voix active, le sujet accomplit l’action.'},
    {type:'Grammaire',q:'« La souris est poursuivie par le chat » est à la voix…',a:['active','passive','impérative'],correct:1,why:'Le sujet subit l’action : voix passive.'},
    {type:'Grammaire',q:'La voix passive se forme avec être et…',a:['un participe passé','un infinitif','un adverbe'],correct:0,why:'La forme passive associe être au participe passé.'},
    {type:'Grammaire',q:'Dans « Le repas est préparé par Lina », le complément introduit par par est…',a:['complément d’agent','COD','sujet'],correct:0,why:'Il désigne qui réalise l’action à la voix passive.'},
    {type:'Grammaire',q:'Quelle phrase est à la voix active ?',a:['Le livre est lu par Tom.','Tom lit le livre.','Le livre sera lu.'],correct:1,why:'Tom réalise l’action : voix active.'},
    {type:"Grammaire",q:"Mets à la voix passive : « Le vent emporte les feuilles. »",a:["Les feuilles sont emportées par le vent.","Les feuilles emportent le vent.","Le vent est emporté par les feuilles."],correct:0,why:"À la voix passive, le COD devient sujet et le verbe se construit avec être + participe passé."},
    {type:"Grammaire",q:"Dans « Le tableau a été restauré par l’équipe », quel est le complément d’agent ?",a:["Le tableau","a été restauré","par l’équipe"],correct:2,why:"Le complément d’agent indique qui réalise l’action à la voix passive : « par l’équipe »."},
    {type:"Grammaire",q:"À la voix passive, le sujet…",a:["subit l’action","fait toujours l’action","disparaît toujours"],correct:0,why:"Le sujet grammatical reçoit l’action exprimée par le verbe."},
    {type:"Grammaire",q:"Quelle phrase est à la voix active ?",a:["Le colis est livré par le facteur.","Le facteur livre le colis.","Le colis a été livré."],correct:1,why:"À la voix active, le sujet « le facteur » réalise l’action."}
  ]},
  {id:'relatives',title:'Les propositions relatives',unit:12,subtitle:'Qui, que, dont et où',icon:'🧷',questions:[
    {type:'Grammaire',q:'Dans « Le livre que je lis », le mot que est…',a:['un pronom relatif','un déterminant','un adverbe'],correct:0,why:'Que introduit une proposition relative.'},
    {type:'Grammaire',q:'Quel pronom relatif peut remplacer un complément introduit par de ?',a:['dont','où','qui'],correct:0,why:'Dont reprend un complément construit avec de.'},
    {type:'Grammaire',q:'« La ville où je vis » : où reprend…',a:['un lieu','une personne','une cause'],correct:0,why:'Où peut reprendre un complément de lieu.'},
    {type:'Grammaire',q:'Dans « Le garçon qui court », qui est…',a:['sujet du verbe court','COD de court','adjectif'],correct:0,why:'Qui est sujet du verbe de la relative.'},
    {type:'Grammaire',q:'Une proposition relative complète généralement…',a:['un nom','un adverbe','une préposition'],correct:0,why:'Elle apporte une précision sur son antécédent nominal.'},
    {type:"Grammaire",q:"Complète : « Le village ___ je suis né est au bord du fleuve. »",a:["qui","où","que"],correct:1,why:"« Où » reprend un lieu : le village où je suis né."},
    {type:"Grammaire",q:"Complète : « C’est une décision ___ je me réjouis. »",a:["dont","que","où"],correct:0,why:"On se réjouit de quelque chose : le pronom relatif « dont » reprend le complément introduit par « de »."},
    {type:"Grammaire",q:"Complète : « La personne ___ parle est ma tante. »",a:["qui","que","dont"],correct:0,why:"« Qui » est sujet du verbe « parle » dans la relative."},
    {type:"Grammaire",q:"Dans « Le film que tu regardes », « que » est…",a:["sujet de regardes","COD de regardes","complément de lieu"],correct:1,why:"Tu regardes quoi ? « Que » reprend « le film » : c’est COD."}
  ]},
  {id:'homophones-avances',title:'Les homophones avancés',unit:13,subtitle:'Quelque, quel que, quoique et quoi que',icon:'🔤',questions:[
    {type:'Orthographe',q:'___ tu fasses, préviens-moi.',a:['Quoi que','Quoique','Quoiqu’'],correct:0,why:'Quoi que signifie « quelle que soit la chose que ».'},
    {type:'Orthographe',q:'___ fatigué, il continue.',a:['Quoi que','Quoique','Quel que'],correct:1,why:'Quoique signifie bien que.'},
    {type:'Orthographe',q:'___ soit ton choix, réfléchis.',a:['Quel que','Quelque','Quoique'],correct:0,why:'Quel que s’accorde avec le nom ou attribut qui suit.'},
    {type:'Orthographe',q:'Il reste ___ minutes.',a:['quelques','quel que','quoique'],correct:0,why:'Quelques est un déterminant indéfini.'},
    {type:'Orthographe',q:'___ soit la difficulté, persévère.',a:['Quelle que','Quelque','Quoique'],correct:0,why:'Quelle que s’accorde avec difficulté, féminin singulier.'},
    {type:"Orthographe",q:"Complète : « ___ soient tes raisons, explique-les calmement. »",a:["Quels que","Quelque","Quoique"],correct:0,why:"« Quels que » s’accorde avec le nom « raisons » et s’écrit en deux mots."},
    {type:"Orthographe",q:"Complète : « ___ prudent qu’il soit, il peut se tromper. »",a:["Quelque","Quel que","Quoique"],correct:1,why:"« Quel que » s’accorde avec l’adjectif « prudent » et s’écrit en deux mots."},
    {type:"Orthographe",q:"Complète : « ___ qu’il arrive, nous commencerons. »",a:["Quoi que","Quoique","Quelque"],correct:0,why:"« Quoi que » signifie « quelle que soit la chose que » et s’écrit en deux mots."},
    {type:"Orthographe",q:"Complète : « ___ fatigué, il continue. »",a:["Quoi que","Quoique","Quel que"],correct:1,why:"« Quoique » signifie « bien que » et s’écrit en un mot."}
  ]},
  {id:'concordance-temps',title:'La concordance des temps',unit:14,subtitle:'Faire correspondre les temps dans la phrase',icon:'⏱️',questions:[
    {type:'Conjugaison',q:'Il disait qu’il ___ plus tard.',a:['viendra','viendrait','vient'],correct:1,why:'Après un verbe introducteur au passé, le futur devient souvent conditionnel.'},
    {type:'Conjugaison',q:'Elle pense qu’il ___ demain.',a:['viendra','viendrait','venait'],correct:0,why:'Le présent peut introduire un futur dans le discours indirect.'},
    {type:'Conjugaison',q:'Il avait terminé quand nous ___ .',a:['arrivons','sommes arrivés','arriverons'],correct:1,why:'Le passé composé situe l’arrivée après une action déjà terminée.'},
    {type:'Conjugaison',q:'Je savais qu’elle ___ raison.',a:['a','avait','aura'],correct:1,why:'Le verbe au passé entraîne ici l’imparfait dans la subordonnée.'},
    {type:'Conjugaison',q:'Quand tu auras fini, nous ___ .',a:['partirons','partions','partirions'],correct:0,why:'Le futur antérieur peut être suivi du futur simple.'},
    {type:"Conjugaison",q:"Il pensait que nous ___ déjà partis.",a:["sommes","étions","serons"],correct:1,why:"Avec un verbe introducteur au passé (« pensait »), l’antériorité est exprimée ici par le plus-que-parfait : « étions déjà partis »."},
    {type:"Conjugaison",q:"Elle affirma qu’elle ___ avant la nuit.",a:["reviendrait","reviendra","revient"],correct:0,why:"Dans le discours indirect au passé, le futur devient généralement un conditionnel présent : « reviendrait »."},
    {type:"Conjugaison",q:"Elle expliqua qu’elle ___ le lendemain.",a:["reviendrait","reviendra","revient"],correct:0,why:"Dans le discours indirect au passé, le futur devient généralement un conditionnel."},
    {type:"Conjugaison",q:"Il savait qu’ils ___ déjà partis.",a:["étaient","sont","seront"],correct:0,why:"Le plus-que-parfait marque une action antérieure à un repère passé."}
  ]},
  {id:'subordonnees',title:'Les propositions subordonnées',unit:15,subtitle:'Relier les idées avec précision',icon:'🧠',questions:[
    {type:'Grammaire',q:'Une proposition subordonnée dépend…',a:['d’une autre proposition','d’un adjectif seul','d’un titre'],correct:0,why:'Elle dépend d’une proposition principale.'},
    {type:'Grammaire',q:'Quel mot introduit souvent une subordonnée complétive ?',a:['que','mais','donc'],correct:0,why:'La conjonction que introduit souvent une complétive.'},
    {type:'Grammaire',q:'Dans « Je pense que tu as raison », la subordonnée commence par…',a:['je','pense','que'],correct:2,why:'La proposition complétive est introduite par que.'},
    {type:'Grammaire',q:'« Parce qu’il pleut » exprime généralement…',a:['la cause','le but','la comparaison'],correct:0,why:'Parce que introduit une cause.'},
    {type:'Grammaire',q:'Une proposition subordonnée circonstancielle peut exprimer…',a:['le temps','uniquement un nom','une terminaison'],correct:0,why:'Elle peut exprimer le temps, la cause, le but, la condition, etc.'},
    {type:"Grammaire",q:"Dans « Je resterai ici parce qu’il pleut », quelle est la nature de « parce qu’il pleut » ?",a:["Proposition subordonnée circonstancielle de cause","Proposition principale","Proposition relative"],correct:0,why:"La proposition introduite par « parce que » donne la cause : c’est une subordonnée circonstancielle."},
    {type:"Grammaire",q:"Dans « Bien qu’il soit épuisé, il termine son travail », la subordonnée exprime…",a:["La cause","La concession","La conséquence"],correct:1,why:"« Bien que » introduit une concession : le fait d’être épuisé ne change pas la réalisation de l’action."},
    {type:"Grammaire",q:"Dans « Je sais que tu viendras », la subordonnée est introduite par…",a:["que","mais","donc"],correct:0,why:"« Que » introduit ici une proposition subordonnée complétive."},
    {type:"Grammaire",q:"Dans « Quand la cloche sonnera, nous sortirons », la subordonnée exprime…",a:["le temps","la cause","l’opposition"],correct:0,why:"« Quand » introduit une circonstancielle de temps."}
  ]}
  ,
  {id:'accords-participe',title:'Les accords du participe passé',unit:16,subtitle:'Accorder avec être, avoir et le COD placé avant',icon:'🧩',questions:[
    {type:'Orthographe',q:'Choisis la phrase correctement accordée :',a:['Les lettres que j’ai écrites sont longues.','Les lettres que j’ai écrit sont longues.','Les lettres que j’ai écrite sont longues.'],correct:0,why:'Avec avoir, le participe passé s’accorde avec le COD lorsque celui-ci est placé avant : « que » reprend « les lettres ».'},
    {type:'Orthographe',q:'« Elles se sont ___ très tôt. »',a:['levé','levées','lever'],correct:1,why:'Dans cet emploi pronominal, le participe passé s’accorde avec le sujet féminin pluriel.'},
    {type:'Grammaire',q:'Dans « Les romans que nous avons lus », le COD est placé…',a:['après le participe passé','avant le participe passé','il n’y a pas de COD'],correct:1,why:'Le pronom relatif « que » reprend « les romans » et se trouve avant « avons lus ».'},
    {type:'Orthographe',q:'Quelle forme complète correctement la phrase : « Les décisions qu’ils ont ___ » ?',a:['pris','prises','prise'],correct:1,why:'« Que » reprend « les décisions », féminin pluriel, COD placé avant le participe passé.'},
    {type:'Grammaire',q:'Dans « Elles se sont lavé les mains », pourquoi « lavé » reste-t-il invariable ?',a:['Parce que le COD « les mains » est placé après','Parce que le sujet est féminin','Parce que le verbe est au présent'],correct:0,why:'Le COD « les mains » est placé après le participe passé : il ne provoque pas l’accord.'},
    {type:"Orthographe",q:"Les décisions qu’elles ont ___ étaient difficiles.",a:["pris","prises","prise"],correct:1,why:"Le COD « que », qui reprend « décisions », est placé avant : « prises » s’accorde au féminin pluriel."},
    {type:"Orthographe",q:"Les efforts qu’elles se sont ___ ont payé.",a:["imposé","imposés","imposées"],correct:1,why:"Dans « s’imposer des efforts », le COD « que » (les efforts) est placé avant : le participe passé s’accorde au masculin pluriel."},
    {type:"Orthographe",q:"Les photos qu’ils ont ___ sont réussies.",a:["pris","prises","prise"],correct:1,why:"Le COD « que » reprend « photos », placé avant : accord féminin pluriel."},
    {type:"Orthographe",q:"« Elles se sont ___ les mains. »",a:["lavé","lavées","lavés"],correct:0,why:"Le COD « les mains » est placé après le verbe : le participe passé reste ici invariable."}
  ]},
  {id:'subjonctif-nuances',title:'Le subjonctif et ses nuances',unit:16,subtitle:'Distinguer certitude, souhait, doute et nécessité',icon:'🎭',questions:[
    {type:'Conjugaison',q:'Il faut que tu ___ ton travail avant ce soir.',a:['finis','finisses','finiras'],correct:1,why:'« Il faut que » exprime une nécessité et appelle le subjonctif : que tu finisses.'},
    {type:'Conjugaison',q:'Je suis certain qu’elle ___ la réponse.',a:['connaisse','connaît','connaîtrait'],correct:1,why:'La certitude est exprimée à l’indicatif : elle connaît.'},
    {type:'Conjugaison',q:'Bien qu’il ___ tard, nous continuons.',a:['est','soit','sera'],correct:1,why:'« Bien que » introduit une concession et se construit avec le subjonctif.'},
    {type:'Grammaire',q:'Quelle phrase exprime une éventualité plutôt qu’un fait certain ?',a:['Je sais qu’il vient.','Il est possible qu’il vienne.','Je constate qu’il vient.'],correct:1,why:'« Il est possible que » marque une possibilité et appelle le subjonctif.'},
    {type:'Conjugaison',q:'« Pour que nous ___ à l’heure, partons maintenant. »',a:['arrivons','arriverons','arrivions'],correct:2,why:'« Pour que » exprime le but et demande le subjonctif : que nous arrivions.'},
    {type:"Conjugaison",q:"Il est certain qu’elle ___ la réponse.",a:["connaisse","connaît","connaîtrait"],correct:1,why:"Après « il est certain que » dans une phrase affirmative, on emploie normalement l’indicatif : « elle connaît »."},
    {type:"Conjugaison",q:"Je ne pense pas qu’ils ___ prêts.",a:["sont","soient","seront"],correct:1,why:"La négation de « penser » marque ici le doute et appelle le subjonctif : « qu’ils soient »."},
    {type:"Conjugaison",q:"Je suis heureux que tu ___ là.",a:["sois","es","seras"],correct:0,why:"Une émotion exprimée par « être heureux que » appelle le subjonctif."},
    {type:"Conjugaison",q:"Il est possible qu’elles ___ en retard.",a:["sont","soient","seront"],correct:1,why:"« Il est possible que » exprime une éventualité et appelle le subjonctif."}
  ]},
  {id:'hypotheses-complexes',title:'Les hypothèses et le conditionnel',unit:17,subtitle:'Construire des phrases avec si sans mélanger les temps',icon:'🔀',questions:[
    {type:'Conjugaison',q:'Si tu avais mieux relu, tu ___ cette erreur.',a:['éviteras','aurais évité','évites'],correct:1,why:'Pour une hypothèse passée non réalisée : si + plus-que-parfait, puis conditionnel passé.'},
    {type:'Conjugaison',q:'Si j’avais davantage de temps, je ___ un instrument.',a:['apprendrais','aurai appris','apprenais'],correct:0,why:'Si + imparfait exprime une hypothèse ; la conséquence se met au conditionnel présent.'},
    {type:'Grammaire',q:'Quelle construction est correcte ?',a:['Si j’aurais su, je serais venu.','Si j’avais su, je serais venu.','Si j’ai su, je serais venu.'],correct:1,why:'Dans une proposition introduite par « si » exprimant l’hypothèse, on n’emploie pas le conditionnel après « si ».'},
    {type:'Conjugaison',q:'Si demain il faisait beau, nous ___ la randonnée.',a:['ferons','ferions','faisions'],correct:1,why:'L’imparfait après « si » entraîne ici le conditionnel présent dans la conséquence.'},
    {type:'Grammaire',q:'Dans « Si elle avait appelé, nous aurions répondu », la situation est…',a:['une certitude actuelle','une hypothèse passée non réalisée','un ordre'],correct:1,why:'Le plus-que-parfait et le conditionnel passé présentent une possibilité qui ne s’est pas réalisée.'},
    {type:"Conjugaison",q:"Si tu avais suivi le plan, tu ___ moins de temps.",a:["perdras","aurais perdu","perds"],correct:1,why:"Hypothèse irréelle dans le passé : si + plus-que-parfait, puis conditionnel passé."},
    {type:"Conjugaison",q:"Si elle avait su la nouvelle, elle ___ plus tôt.",a:["serait venue","viendrait","vient"],correct:0,why:"L'hypothèse porte sur un passé non réalisé : si + plus-que-parfait, conséquence au conditionnel passé."},
    {type:"Conjugaison",q:"Si j’avais davantage étudié, j’___ mieux réussi.",a:["aurais","avais","aurai"],correct:0,why:"Une hypothèse passée non réalisée appelle le conditionnel passé dans la conséquence."},
    {type:"Conjugaison",q:"Quelle phrase respecte la construction avec « si » ?",a:["Si tu viens, nous partirons.","Si tu viendras, nous partons.","Si tu viendrais, nous partirons."],correct:0,why:"Après « si » exprimant une condition, on n’emploie pas le futur ni le conditionnel dans la subordonnée."}
  ]},
  {id:'gerondif-participes',title:'Gérondif et participes',unit:17,subtitle:'Ne plus confondre formes verbales et fonctions',icon:'🪶',questions:[
    {type:'Grammaire',q:'Dans « En traversant la rue, elle regardait les voitures », « en traversant » est…',a:['un gérondif','un participe passé','un infinitif'],correct:0,why:'Le gérondif se forme avec « en » suivi du participe présent.'},
    {type:'Orthographe',q:'Quelle phrase est correctement construite ?',a:['En arrivant, la pluie a commencé.','En arrivant, nous avons entendu la pluie.','En arrivant, le bus était en retard.'],correct:1,why:'Le sujet implicite du gérondif doit correspondre au sujet de la proposition principale : nous arrivions et nous avons entendu.'},
    {type:'Grammaire',q:'Dans « Les enfants, souriant, avançaient », « souriant » est…',a:['un participe présent','un participe passé','un adjectif possessif'],correct:0,why:'« Souriant » est une forme verbale au participe présent, employée ici comme expansion.'},
    {type:'Orthographe',q:'Complète : « ___ ses notes, elle a retrouvé la date. »',a:['Relisant','Relu','Relire'],correct:0,why:'« Relisant » est le participe présent qui introduit une circonstance.'},
    {type:'Grammaire',q:'Quelle différence caractérise généralement le gérondif ?',a:['Il est précédé de « en »','Il s’accorde toujours avec le nom','Il est toujours conjugué au futur'],correct:0,why:'Le gérondif est formé de « en » + participe présent.'},
    {type:"Grammaire",q:"Dans « En traversant la rue, il regardait son téléphone », quel groupe est au gérondif ?",a:["En traversant","la rue","regardait"],correct:0,why:"Le gérondif se forme avec « en » suivi du participe présent : « en traversant »."},
    {type:"Grammaire",q:"Dans « Les élèves, souriant, entraient en classe », « souriant » est…",a:["un participe présent","un gérondif","un infinitif"],correct:0,why:"« Souriant » n’est pas précédé de « en » : c’est un participe présent employé comme expansion."},
    {type:"Grammaire",q:"Le gérondif est formé avec…",a:["en + participe présent","avoir + participe passé","de + infinitif"],correct:0,why:"La forme du gérondif associe « en » et le participe présent."},
    {type:"Grammaire",q:"Dans « Les enfants jouent en chantant », « en chantant » exprime surtout…",a:["la manière ou la simultanéité","le sujet","un temps composé"],correct:0,why:"Le gérondif peut indiquer la manière ou deux actions simultanées."}
  ]},
  {id:'syntaxe-ponctuation',title:'Syntaxe et ponctuation avancées',unit:18,subtitle:'Organiser des phrases longues et lever les ambiguïtés',icon:'🖋️',questions:[
    {type:'Grammaire',q:'Dans « Les élèves, qui avaient terminé, sortirent », les virgules encadrent…',a:['une relative explicative','une relative déterminative','un complément d’objet'],correct:0,why:'La relative entre virgules ajoute une précision sans servir à identifier les élèves.'},
    {type:'Grammaire',q:'Quelle phrase évite l’ambiguïté ?',a:['J’ai parlé au professeur de français qui était absent.','J’ai parlé au professeur qui était absent de français.','J’ai parlé au professeur, de français qui était absent.'],correct:0,why:'La relative placée juste après « professeur » indique clairement qui était absent.'},
    {type:'Orthographe',q:'Quel signe convient pour introduire une explication annoncée ?',a:['Deux-points','Apostrophe','Trait d’union'],correct:0,why:'Les deux-points annoncent souvent une explication, une liste ou une citation.'},
    {type:'Grammaire',q:'Dans « Malgré la pluie, le match a continué », « malgré la pluie » exprime…',a:['une concession','une conséquence','un but'],correct:0,why:'« Malgré » introduit un obstacle qui n’empêche pas la réalisation de l’action.'},
    {type:'Grammaire',q:'Quelle phrase contient une proposition subordonnée circonstancielle de conséquence ?',a:['Il parle si bas que personne ne l’entend.','Il parle parce qu’il est invité.','Il parle quand la cloche sonne.'],correct:0,why:'« Si… que » exprime ici le résultat : personne ne l’entend.'},
    {type:"Grammaire",q:"Quelle ponctuation rend la phrase la plus claire ?",a:["Pour réussir, relis la consigne, puis vérifie ta réponse.","Pour réussir relis, la consigne puis, vérifie ta réponse.","Pour, réussir relis la consigne puis vérifie, ta réponse."],correct:0,why:"La virgule détache le complément placé en tête de phrase et sépare les deux actions."},
    {type:"Grammaire",q:"Quelle phrase évite l’ambiguïté ?",a:["Les élèves qui avaient terminé sortirent.","Les élèves, qui avaient terminé, sortirent.","Les élèves qui, avaient terminé sortirent."],correct:1,why:"Les virgules encadrent ici une relative explicative : elle apporte une précision sur l’ensemble des élèves."},
    {type:"Grammaire",q:"Dans une énumération simple, on sépare généralement les éléments par…",a:["des virgules","des points d’interrogation","des apostrophes"],correct:0,why:"La virgule sépare les éléments d’une énumération."},
    {type:"Grammaire",q:"Quelle ponctuation termine une question directe ?",a:["Le point","Le point d’interrogation","La virgule"],correct:1,why:"Une question directe se termine par un point d’interrogation."}
  ]},
  {id:'synthese-experte',title:'Le laboratoire de la langue',unit:18,subtitle:'Mobiliser plusieurs règles dans des phrases complexes',icon:'🏆',questions:[
    {type:'Orthographe',q:'Choisis la phrase entièrement correcte :',a:['Les consignes que la professeure a données étaient précises.','Les consignes que la professeure a donné étaient précises.','Les consignes que la professeure à données étaient précises.'],correct:0,why:'« Que » reprend « les consignes », COD féminin pluriel placé avant : « données ». « A » est le verbe avoir.'},
    {type:'Conjugaison',q:'Je doute qu’ils ___ terminer avant midi.',a:['peuvent','pourront','puissent'],correct:2,why:'« Douter que » appelle le subjonctif : qu’ils puissent.'},
    {type:'Grammaire',q:'Dans « Quoiqu’il soit pressé, il prend le temps de vérifier », « quoiqu’ » signifie…',a:['bien que','quelle que soit la chose que','parce que'],correct:0,why:'« Quoique » en un seul mot signifie « bien que » et introduit une concession.'},
    {type:'Conjugaison',q:'Si nous avions réservé plus tôt, nous ___ de meilleures places.',a:['aurions obtenu','obtiendrons','obtenions'],correct:0,why:'L’hypothèse passée se construit avec si + plus-que-parfait et conditionnel passé.'},
    {type:'Grammaire',q:'Dans « Le dossier ayant été vérifié, nous pouvons l’envoyer », le groupe initial exprime surtout…',a:['une circonstance préalable','un ordre direct','une interrogation'],correct:0,why:'Le participe passé composé indique une action achevée avant celle de la principale.'},
    {type:"Grammaire",q:"Quelle phrase est correctement construite ?",a:["Bien qu’il soit tard, elle poursuit le travail qu’elle avait commencé.","Bien qu’il est tard, elle poursuit le travail qu’elle avait commencé.","Bien qu’il soit tard, elle poursuit le travail qu’elle a commencer."],correct:0,why:"« Bien que » appelle le subjonctif (« soit ») et « avait commencé » est correctement formé au plus-que-parfait."},
    {type:"Grammaire",q:"Quelle phrase respecte les accords et la concordance ?",a:["Les lettres qu’elle avait écrites furent envoyées dès qu’elle eut terminé.","Les lettres qu’elle avait écrit furent envoyées dès qu’elle a terminé.","Les lettres qu’elle avait écrites furent envoyé dès qu’elle eut terminé."],correct:0,why:"« Écrites » s’accorde avec le COD placé avant ; « furent envoyées » s’accorde avec « lettres » ; « eut terminé » marque l’antériorité."},
    {type:"Grammaire",q:"Quelle phrase est correcte ?",a:["Les élèves, qui avaient révisé, réussirent l’exercice.","Les élèves, qui avait révisé, réussirent l’exercice.","Les élèves qui avaient révisé réussirent l’exercice,."],correct:0,why:"Le verbe de la relative s’accorde avec « élèves » ; la ponctuation encadre l’incise explicative."},
    {type:"Orthographe",q:"Quelle phrase respecte les accords ?",a:["Les décisions qu’elles ont prises seront appliquées.","Les décisions qu’elles ont pris seront appliquées.","Les décisions qu’elles ont prises seront appliqué."],correct:0,why:"« Prises » s’accorde avec le COD antéposé « décisions » ; « appliquées » s’accorde avec le sujet féminin pluriel."}
  ]}


];

const challengeSets = {
  daily:{title:'Le défi mélangé',subtitle:'Orthographe · grammaire · conjugaison',questions:[[...lessons[0].questions,...lessons[2].questions]]},
  radar:{title:'Le radar à fautes',subtitle:'Trouve la phrase correctement écrite',questions:[[...lessons[0].questions,...lessons[1].questions]]},
  grammar:{title:'La phrase mystère',subtitle:'Grammaire et nature des mots',questions:[[...lessons[5].questions,...lessons[6].questions]]},
  verbs:{title:'Le sprint des verbes',subtitle:'Conjugaison et terminaisons',questions:[[...lessons[10].questions,...lessons[11].questions]]}
,
  mastery:{title:'Les temps en rafale',subtitle:'Présent, imparfait, futur et temps composés',questions:[[...lessons[10].questions,...lessons[11].questions,...lessons[12].questions]]},
  grammarPlus:{title:'Les détectives de la phrase',subtitle:'COD, COI, pronoms et compléments',questions:[[...lessons[18].questions,...lessons[19].questions,...lessons[20].questions]]}
};
const tips = [
  'Pour choisir entre « a » et « à », essaie de remplacer « a » par « avait ». Si la phrase fonctionne, c’est le verbe avoir.',
  'Pour trouver le sujet, demande-toi « qui est-ce qui ? » ou « qu’est-ce qui ? » avant le verbe.',
  'Un adjectif donne une précision sur un nom. Il s’accorde généralement avec ce nom.',
  'Après « vais », « veux » ou « peux », le verbe qui suit est généralement à l’infinitif.',
  'Pour repérer un COD, pose la question « qui ? » ou « quoi ? » après le verbe, sans préposition.'
];
const STORAGE_KEY='plumeo-progress-v3';
const V2_KEY='plumeo-progress-v2';
const V1_KEY='plumeo-progress-v1';
const $ = selector => document.querySelector(selector);
let state = loadState();
let currentSet=null,currentId=null,questionIndex=0,selectedAnswer=null,correctCount=0,answered=false,sessionSource='accueil',earnedFlame=false;

function freshState(){return {xp:0,completed:[],streak:0,lastDay:null,activeDays:[],totalAnswered:0,totalCorrect:0,byCategory:{Orthographe:{a:0,c:0},Grammaire:{a:0,c:0},Conjugaison:{a:0,c:0}},sessions:0,unlocked:1,reviewQueue:[],mixedRecent:[]};}
function loadState(){
  try{
    const v3=localStorage.getItem(STORAGE_KEY); if(v3){const parsed=JSON.parse(v3);return normalizeState(parsed);}
    const v2=JSON.parse(localStorage.getItem(V2_KEY)||'null');
    if(v2){const migrated=normalizeState(v2);migrated.activeDays=Array.isArray(v2.activeDays)?v2.activeDays:[];localStorage.setItem(STORAGE_KEY,JSON.stringify(migrated));return migrated;}
    const v1=JSON.parse(localStorage.getItem(V1_KEY)||'null');
    if(v1){const migrated=freshState();migrated.xp=Number(v1.xp)||0;migrated.streak=Number(v1.streak)||0;migrated.lastDay=v1.lastDay||null;if((v1.completed||[]).includes('er-e')){migrated.completed=['bases'];migrated.unlocked=2;migrated.sessions=1;}localStorage.setItem(STORAGE_KEY,JSON.stringify(migrated));return migrated;}
  }catch(error){console.warn('Progression locale illisible, démarrage avec une progression neuve.',error);}
  return freshState();
}
function normalizeState(saved){const base=freshState();const result={...base,...saved};result.xp=Math.max(0,Number(result.xp)||0);result.sessions=Math.max(0,Number(result.sessions)||0);result.streak=Math.max(0,Number(result.streak)||0);result.completed=Array.isArray(result.completed)?result.completed.filter(id=>lessons.some(l=>l.id===id)):[];result.unlocked=Math.min(lessons.length,Math.max(1,Number(result.unlocked)||1,result.completed.length+1));result.activeDays=Array.isArray(result.activeDays)?result.activeDays:[];if(result.lastDay&&!result.activeDays.includes(result.lastDay))result.activeDays.push(result.lastDay);result.totalAnswered=Math.max(0,Number(result.totalAnswered)||0);result.totalCorrect=Math.max(0,Number(result.totalCorrect)||0);result.byCategory={...base.byCategory,...(result.byCategory||{})};for(const key of Object.keys(base.byCategory)){result.byCategory[key]={a:Number(result.byCategory[key]?.a)||0,c:Number(result.byCategory[key]?.c)||0};}result.reviewQueue=Array.isArray(result.reviewQueue)?result.reviewQueue.filter(item=>item&&item.id&&item.q&&Array.isArray(item.q.a)&&Number.isInteger(item.q.correct)).slice(-60):[];result.mixedRecent=Array.isArray(result.mixedRecent)?result.mixedRecent.filter(id=>typeof id==='string').slice(-27):[];return result;}
function saveState(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(error){console.warn('Impossible de sauvegarder la progression.',error);}updateStats();}
function todayKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}

function reminderDateKey(){return todayKey();}
function updateReminderStatus(message){const el=$('#daily-reminder-status');if(el)el.textContent=message;}
function checkDailyReminder(){
  if(localStorage.getItem('plumeo-daily-reminder')!=='true'||!('Notification'in window)||Notification.permission!=='granted')return;
  const today=reminderDateKey();if(state.activeDays.includes(today)||localStorage.getItem('plumeo-reminder-sent')===today)return;
  try{new Notification('Ta série Pluméo t’attend !',{body:'Une petite séance aujourd’hui suffit pour entretenir ta flamme.',icon:'icon.svg',tag:'plumeo-daily-'+today});localStorage.setItem('plumeo-reminder-sent',today);}catch(error){console.warn('Notification non disponible dans ce navigateur.',error);}
}
function enableDailyReminder(){
  if(!('Notification'in window)){updateReminderStatus('Les notifications ne sont pas prises en charge par ce navigateur.');return;}
  Notification.requestPermission().then(permission=>{
    if(permission==='granted'){localStorage.setItem('plumeo-daily-reminder','true');updateReminderStatus('Rappel activé : Pluméo te le rappellera lors de ta prochaine visite si ta séance du jour manque.');checkDailyReminder();}
    else updateReminderStatus('Autorisation refusée. Tu peux l’activer dans les réglages du navigateur.');
  }).catch(()=>updateReminderStatus('Impossible d’activer les notifications dans ce navigateur.'));
}
function updateStreak(){const today=todayKey();if(state.lastDay===today)return false;const yesterdayDate=new Date();yesterdayDate.setDate(yesterdayDate.getDate()-1);const yesterday=todayKey(yesterdayDate);state.streak=state.lastDay===yesterday?state.streak+1:1;state.lastDay=today;if(!state.activeDays.includes(today))state.activeDays.push(today);state.activeDays=state.activeDays.slice(-60);return true;}
function updateStats(){
  $('#xp-count').textContent=`${state.xp} XP`;$('#streak-count').textContent=state.streak;const seriesDetail=$('#home-series-detail');if(seriesDetail)seriesDetail.textContent=`${state.completed.length} étape${state.completed.length>1?'s':''} terminée${state.completed.length>1?'s':''} · ${state.streak} jour${state.streak>1?'s':''} de série`;const seriesProgress=$('#home-series-progress');if(seriesProgress)seriesProgress.style.width=`${Math.round(state.completed.length/lessons.length*100)}%`;$('#profile-xp').textContent=state.xp;$('#profile-lessons').textContent=state.sessions;$('#profile-streak').textContent=state.streak;
  const rank=state.xp>=600?'Plume experte':state.xp>=300?'Plume confirmée':state.xp>=120?'Passionné des mots':'Explorateur des mots';$('#profile-rank').textContent=rank;
  const doneToday=state.lastDay===todayKey();$('#daily-progress-label').textContent=doneToday?'1 / 1 séance terminée':'0 / 1 séance terminée';$('#daily-percent').textContent=doneToday?'100%':'0%';$('#daily-ring').style.background=`conic-gradient(#fff ${doneToday?360:0}deg,rgba(255,255,255,.24) 0deg)`;
  const cats=Object.entries(state.byCategory);$('#skill-stats').innerHTML=cats.map(([name,v])=>{const pct=v.a?Math.round(v.c/v.a*100):0;return `<div class="skill-row"><div class="skill-label"><strong>${name}</strong><span>${v.a?`${pct}% de réussite`:'À découvrir'}</span></div><div class="skill-track"><span style="width:${pct}%"></span></div></div>`;}).join('');
  const achievements=[['🌱','Premier pas','Terminer une première séance',state.sessions>=1],['✨','10 bonnes réponses','Réussir 10 questions',state.totalCorrect>=10],['📚','Curieux des mots','Terminer 3 séries',state.sessions>=3],['🔥','Régularité','Revenir deux jours de suite',state.streak>=2],['🏅','Explorateur','Débloquer 5 étapes',state.unlocked>=5],['💙','Persévérant','Répondre à 50 questions',state.totalAnswered>=50],['🔥','Flamme vive','Atteindre 7 jours de série',state.streak>=7],['🌋','Flamme légendaire','Atteindre 50 jours de série',state.streak>=50],['🧠','Conjugueur','Terminer 5 étapes de conjugaison',state.completed.filter(id=>['present-1','present-2','present-irreguliers','imparfait','futur','passe-compose','plus-que-parfait','conditionnel','subjonctif','imperatif'].includes(id)).length>=5],['🧭','Grand explorateur','Débloquer 20 étapes',state.unlocked>=20]];
  $('#achievements').innerHTML=achievements.map(a=>`<div class="achievement ${a[3]?'earned':''}"><span>${a[0]}</span><div><strong>${a[1]}</strong><small>${a[2]}</small></div><b>${a[3]?'✓':'·'}</b></div>`).join('');
  renderHomePath();renderPathOverview();
}
function renderHomePath(){const idx=Math.min(state.completed.length,lessons.length-1);const lesson=lessons.find(l=>l.index===undefined&& !state.completed.includes(l.id))||lessons[lessons.length-1];$('#home-unit-chip').textContent=`UNITÉ ${lesson.unit}`;$('#home-next-title').textContent=lesson.title;$('#home-next-subtitle').textContent=lesson.subtitle;$('#home-path-progress').style.width=`${Math.round(state.completed.length/lessons.length*100)}%`;$('#home-path-count').textContent=`${state.completed.length} étape${state.completed.length>1?'s':''} terminée${state.completed.length>1?'s':''} sur ${lessons.length}`;}
function renderPathOverview(){const count=state.completed.length,pct=Math.round(count/lessons.length*100);$('#path-progress-title').textContent=count===0?'Ton aventure commence':count===lessons.length?'Parcours terminé !':'Tu avances super bien !';$('#path-progress-sub').textContent=`${count} étape${count>1?'s':''} terminée${count>1?'s':''} sur ${lessons.length}`;$('#path-progress-percent').textContent=`${pct}%`;}
function renderJourney(){const el=$('#journey');const unitNames={1:{title:'Les fondations du français',badge:'🌿 Unité 1'},2:{title:'Prendre confiance',badge:'✨ Unité 2'},3:{title:'Le présent et ses secrets',badge:'✍️ Unité 3'},4:{title:'Raconter au passé et au futur',badge:'⏳ Unité 4'},5:{title:'Les temps composés',badge:'📚 Unité 5'},6:{title:'Nuances et intentions',badge:'💭 Unité 6'},7:{title:'Les formes du verbe',badge:'📣 Unité 7'},8:{title:'Construire des phrases justes',badge:'🔗 Unité 8'},9:{title:'Enrichir ses phrases',badge:'🪄 Unité 9'},10:{title:'Préciser sa pensée',badge:'🧭 Unité 10'},11:{title:'Maîtriser les constructions',badge:'🧠 Monde 11'},12:{title:'La phrase complexe',badge:'🧷 Monde 12'},13:{title:'Les subtilités de l’orthographe',badge:'🔤 Monde 13'},14:{title:'Jouer avec les temps',badge:'⏱️ Monde 14'},15:{title:'Assembler les idées',badge:'🧩 Monde 15'},16:{title:'Accorder avec précision',badge:'🧩 Monde 16'},17:{title:'Exprimer les nuances',badge:'🔀 Monde 17'},18:{title:'Atelier expert',badge:'🏆 Monde 18'}};const units=[...new Set(lessons.map(l=>l.unit))].sort((a,b)=>a-b);el.innerHTML=units.map(unit=>{const items=lessons.map((lesson,index)=>({...lesson,index})).filter(lesson=>lesson.unit===unit);if(!items.length)return '';const info=unitNames[unit]||{title:'Approfondir le français',badge:'🌟 Unité '+unit};const nodes=items.map(lesson=>{const done=state.completed.includes(lesson.id);const unlocked=lesson.index<state.unlocked;const current=!done&&unlocked;const cls=done?'done':unlocked?'available':'locked';const action=done?'Rejouer pour gagner en assurance':current?'Continuer cette étape':'Termine les étapes précédentes';return `<button class="journey-stop ${cls} ${current?'current':''}" data-lesson="${lesson.id}" ${unlocked?'':'disabled'} type="button"><span class="stop-node">${done?'✓':unlocked?lesson.icon:'🔒'}</span><span class="stop-copy"><strong>${lesson.index+1}. ${lesson.title}</strong><small>${lesson.subtitle}</small><em>${action}</em>${done?'<span class="stop-stars">★ ★ ★</span>':''}</span></button>`;}).join('');return `<details class="unit-block world-accordion" ${unit===1?'open':''}><summary class="unit-title-row"><div><span class="unit-kicker">${info.kicker||'MONDE '+unit}</span><h2>${info.title}</h2></div><span class="unit-title-actions"><span class="unit-badge">${info.badge}</span><span class="world-chevron" aria-hidden="true">⌄</span></span></summary><div class="journey-map">${nodes}</div></details>`;}).join('');el.querySelectorAll('[data-lesson]').forEach(button=>button.addEventListener('click',()=>startLesson(button.dataset.lesson)));renderPathOverview();}
function renderAll(){renderJourney();renderHomePath();updateStats();}
function showScreen(name){const valid=['accueil','parcours','defis','profil','flammes','lesson','result'];if(!valid.includes(name))name='accueil';document.querySelectorAll('.screen').forEach(screen=>screen.classList.toggle('active',screen.id===`screen-${name}`));$('#bottom-nav').style.display=['lesson','result','flammes'].includes(name)?'none':'flex';document.querySelectorAll('.nav-item').forEach(button=>button.classList.toggle('active',button.dataset.nav===name));window.scrollTo({top:0,behavior:'smooth'});}
function startLesson(id){const lesson=lessons.find(item=>item.id===id);if(!lesson)return;const index=lessons.indexOf(lesson);if(index>=state.unlocked){toast('Termine les étapes précédentes pour débloquer celle-ci.');return;}currentId=id;currentSet={title:lesson.title,subtitle:lesson.subtitle,questions:lesson.questions};sessionSource='parcours';beginSession();}
function startChallenge(id){if(!challengeSets[id])return;currentId=`challenge-${id}`;currentSet={...challengeSets[id],questions:[...challengeSets[id].questions]};sessionSource='defis';beginSession();}
function startMixedPractice(){const pool=lessons.flatMap(lesson=>lesson.questions.map((q,index)=>({...q,_reviewId:lesson.id+'-'+index})));const shuffle=items=>{const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;};const recent=new Set(state.mixedRecent);const fresh=shuffle(pool.filter(q=>!recent.has(q._reviewId)));const fallback=shuffle(pool.filter(q=>recent.has(q._reviewId)));const picked=[];const counts={};for(const q of [...fresh,...fallback]){if((counts[q.type]||0)<3){picked.push(q);counts[q.type]=(counts[q.type]||0)+1;}if(picked.length===9)break;}state.mixedRecent=[...state.mixedRecent,...picked.map(q=>q._reviewId)].slice(-27);saveState();currentId='mixed-general';currentSet={title:'Français général',subtitle:'Un parcours surprise : orthographe, grammaire et conjugaison mélangées.',questions:picked};sessionSource='parcours';beginSession();}
let initialQuestionCount=0,wrongThisSession=[],retryQuestionsAdded=false;
function beginSession(){questionIndex=0;correctCount=0;answered=false;selectedAnswer=null;earnedFlame=false;wrongThisSession=[];retryQuestionsAdded=false;if(sessionSource==='parcours'&&!currentId.startsWith('challenge')){const reviews=state.reviewQueue.slice(0,3).map(item=>({...item.q,reviewRetry:true,_reviewId:item.id}));currentSet.questions=[...currentSet.questions,...reviews];}initialQuestionCount=currentSet.questions.length;showScreen('lesson');renderQuestion();}
function renderQuestion(){const q=currentSet.questions[questionIndex];selectedAnswer=null;answered=false;$('#lesson-category').textContent=q.type.toUpperCase()+' · '+(currentId.startsWith('challenge')?'DÉFI':'PARCOURS');$('#lesson-title').textContent=currentSet.title;$('#lesson-instruction').textContent=currentSet.subtitle||'Lis la question et choisis ta réponse.';$('#question-type').textContent=q.type.toUpperCase();$('#question-text').textContent=q.q;$('#question-counter').textContent=`${questionIndex+1}/${currentSet.questions.length}`;$('#lesson-progress-bar').style.width=`${questionIndex/currentSet.questions.length*100}%`;
  $('#answer-list').innerHTML=q.a.map((answer,index)=>`<button class="answer-option" data-answer="${index}" type="button">${answer}</button>`).join('');$('#answer-list').querySelectorAll('[data-answer]').forEach(button=>button.addEventListener('click',()=>{if(answered)return;selectedAnswer=Number(button.dataset.answer);$('#answer-list').querySelectorAll('.answer-option').forEach(option=>option.classList.toggle('selected',option===button));$('#check-answer').disabled=false;}));$('#feedback').hidden=true;$('#check-answer').hidden=false;$('#check-answer').disabled=true;$('#next-question').hidden=true;}
function playAnswerSound(ok){try{const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;const ctx=new AudioCtx(),now=ctx.currentTime;const notes=ok?[523.25,659.25,783.99]:[392,329.63];notes.forEach((hz,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain(),start=now+i*(ok?.085:.11),duration=ok?.13:.16;osc.type='triangle';osc.frequency.setValueAtTime(hz,start);gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(ok?.055:.035,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+duration);osc.onended=()=>{if(i===notes.length-1)ctx.close();};});}catch(error){/* Le navigateur peut bloquer l'audio : le jeu reste utilisable. */}}
function checkAnswer(){if(selectedAnswer===null||answered)return;answered=true;const q=currentSet.questions[questionIndex],ok=selectedAnswer===q.correct;playAnswerSound(ok);if(ok)correctCount++;state.totalAnswered++;state.byCategory[q.type].a++;if(ok){state.totalCorrect++;state.byCategory[q.type].c++;if(q.reviewRetry&&q._reviewId)state.reviewQueue=state.reviewQueue.filter(item=>item.id!==q._reviewId);}else{const id=q._reviewId||currentId+'-'+questionIndex;if(!q.reviewRetry){if(!state.reviewQueue.some(item=>item.id===id))state.reviewQueue.push({id,q:{...q,reviewRetry:true,_reviewId:id}});wrongThisSession.push({...q,reviewRetry:true,_reviewId:id});}}$('#answer-list').querySelectorAll('.answer-option').forEach((button,index)=>{button.disabled=true;if(index===q.correct)button.classList.add('correct');else if(index===selectedAnswer)button.classList.add('wrong');});$('#feedback').hidden=false;$('#feedback').classList.toggle('wrong-feedback',!ok);$('#feedback-title').textContent=ok?'Bien joué !':'Pas tout à fait…';$('#feedback-text').textContent=q.why;$('#check-answer').hidden=true;$('#next-question').hidden=false;$('#next-question').textContent=questionIndex===currentSet.questions.length-1?'Voir mon résultat':'Continuer';saveState();}
function nextQuestion(){if(questionIndex<currentSet.questions.length-1){questionIndex++;renderQuestion();}else if(!retryQuestionsAdded&&wrongThisSession.length){retryQuestionsAdded=true;currentSet.questions.push(...wrongThisSession);questionIndex++;renderQuestion();}else finishSession();}
function finishSession(){const total=currentSet.questions.length;const first=currentId&&!currentId.startsWith('challenge')&&!state.completed.includes(currentId);const earned=correctCount*3+(first?8:0)+2;state.xp+=earned;state.sessions++;if(first){state.completed.push(currentId);state.unlocked=Math.min(lessons.length,Math.max(state.unlocked,lessons.findIndex(item=>item.id===currentId)+2));}earnedFlame=updateStreak();saveState();renderAll();$('#result-xp').textContent=`+${earned} XP`;
  $('#result-correct').textContent=`${correctCount} bonne${correctCount>1?'s':''} réponse${correctCount>1?'s':''} sur ${total}`;
  $('#result-message').textContent=correctCount===total?'Incroyable ! Tu as fait un sans-faute.':correctCount>=Math.ceil(total*.65)?'Bravo, tu avances et tu consolides tes connaissances !':'Chaque erreur t’apprend quelque chose. Tu peux refaire cette série quand tu veux.';
  $('#result-extra').textContent=`Tu as maintenant ${state.xp} XP et ${state.totalCorrect} bonnes réponses au total.`;$('#flame-earned').hidden=!earnedFlame;$('#lesson-progress-bar').style.width='100%';showScreen('result');}
function renderCalendar(){const today=new Date();const day=today.getDay();const mondayOffset=(day+6)%7;const monday=new Date(today);monday.setDate(today.getDate()-mondayOffset);const names=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];$('#calendar-month').textContent=today.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});$('#week-calendar').innerHTML=names.map((name,index)=>{const date=new Date(monday);date.setDate(monday.getDate()+index);const key=todayKey(date);const done=state.activeDays.includes(key);const isToday=key===todayKey();return `<div class="day-cell ${done?'done':''} ${isToday?'today':''}"><small>${name}</small><span class="day-flame">${done?'🔥':date.getDate()}</span></div>`;}).join('');$('#streak-page-count').textContent=state.streak;}
function showFlames(){renderCalendar();showScreen('flammes');}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2300);}
function bindEvents(){
  document.querySelectorAll('[data-nav]').forEach(button=>button.addEventListener('click',()=>showScreen(button.dataset.nav)));
  document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();showScreen(button.dataset.go);}));
  $('#streak-open').addEventListener('click',showFlames);$('#mixed-general-start')?.addEventListener('click',startMixedPractice);
  $('#check-answer').addEventListener('click',checkAnswer);$('#next-question').addEventListener('click',nextQuestion);
  $('#exit-lesson').addEventListener('click',()=>showScreen(sessionSource));
  $('#home-challenge').addEventListener('click',()=>startChallenge('daily'));$('#daily-challenge').addEventListener('click',()=>startChallenge('daily'));
  $('#challenge-orthographe').addEventListener('click',()=>startChallenge('radar'));$('#challenge-grammar').addEventListener('click',()=>startChallenge('grammar'));$('#challenge-verbs').addEventListener('click',()=>startChallenge('verbs'));$('#challenge-times').addEventListener('click',()=>startChallenge('mastery'));$('#challenge-grammar-plus').addEventListener('click',()=>startChallenge('grammarPlus'));
  $('#result-home').addEventListener('click',()=>showScreen('accueil'));
  $('#retry-lesson').addEventListener('click',()=>{if(currentId.startsWith('challenge'))startChallenge(currentId.replace('challenge-',''));else startLesson(currentId);});
  $('#daily-reminder-enable')?.addEventListener('click',enableDailyReminder);if(localStorage.getItem('plumeo-daily-reminder')==='true')updateReminderStatus('Rappel quotidien activé.');
  $('#reset-progress').addEventListener('click',()=>{if(confirm('Réinitialiser toute ta progression Pluméo sur cet appareil ?')){state=freshState();saveState();renderAll();toast('Progression réinitialisée.');}});
}
$('#daily-tip').textContent=tips[new Date().getDate()%tips.length];
bindEvents();renderAll();checkDailyReminder();


// API V4 : les achats utilisent le même état en mémoire que les leçons, sans écraser les XP.
window.plumeoContinueNextLesson=function(){const next=lessons.find(item=>!state.completed.includes(item.id));if(!next){toast('Bravo, tu as terminé tous les cours disponibles !');return;}startLesson(next.id);};
window.plumeoV4GetXP=function(){return state.xp;};
window.plumeoV4SpendXP=function(amount){amount=Math.max(0,Number(amount)||0);if(state.xp<amount)return false;state.xp-=amount;saveState();return true;};
