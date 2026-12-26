// === TES QUESTIONS ===
// text    : la question
// image   : (optionnel) lien d'une image ou d'un GIF, ou un fichier du dossier media/, ex. "media/gateau.gif".
//           Laisse "" s'il n'y a pas d'image.
// answers : exactement 4 réponses
// correct : numéro de la bonne réponse (0 = la 1re, 1 = la 2e, 2 = la 3e, 3 = la 4e)
// time    : secondes pour répondre
//
// Points : de 1000 (réponse immédiate) à 500 (dernière seconde), 0 si faux.

const QUIZ = {
  title: "Clara est désormais une trentenaire... Allons voir si on la connait tant que ça !",
  questions: [
    {
      type: "slide",
      title: "Clara est désormais une trentenaire !",
      text: "Allons voir si on la connait tant que ça !",
      image: "media/Happy_Birthday.gif", // optionnel : lien d'une image ou d'un GIF
    },
    {
      text: "Pour commencer, quelle est sa date de naissance ?",
      image: "media/born.png",
      answers: ["29/12/1996", "30/12/1996", "31/12/1996", "01/01/1997"],
      correct: 1,
      time: 20,
    },
    {
      text: "De combien d'heures de sommeil Clara a-t-elle besoin ?",
      image: "media/reveille.png", // ex : "media/gateau.gif"
      answers: ["8h : Un bon sommeil réparateur pour bien commencer la journée", "6h, un café et c'est tipar !", "0h : Clara est insomniaque", "10h ou plus : C'est plus du sommeil, c'est une hibernation ou quoi !?"],
      correct: 3,
      time: 20,
    },
    {
      text: "D'ailleurs... à qui s'adresse ce Bombastic side eye de bébé Clara qui vient de se réveiller ?",
      image: "media/bebe_clara.gif",
      answers: ["Véronique", "Thierry", "Marion", "Paul"],
      correct: 2,
      time: 20,
    },
    {
      text: "En quelle année Clara est-elle rentrée dans les 10tistes ?",
      image: "media/Secte.gif",
      answers: ["2006", "2007", "2008", "2009"],
      correct: 1,
      time: 30,
    },
    {
      text: "Qui est son/sa plus vieilleux ami.e ?",
      image: "media/friends.png",
      answers: ["Aymeri", "Louisa", "Kuku", "Clément"],
      correct: 2,
      time: 30,
    },
    {
      text: "En quelle reine était déguisée Clara lors de la dernière photo de classe du lycée ?",
      image: "media/Queens.png",
      answers: ["Reine de pique", "Reine de tréfle", "Reine de coeur", "Reine de carreau"],
      correct: 0,
      time: 20,
    },
    {
      text: "Clara est surnommée parfois STO... Que veut dire cet acronyme ?",
      image: "media/sto.png",
      answers: ["Style Tout Orangé (pour son sens du style)", "Salade Tomate Oignon (pour son palais délicat)", "Service du Travail Obligatoire (pour son sens du devoir)", "Security Token Offering (pour ses actions en crypto)"],
      correct: 1,
      time: 30,
    },
    {
      text: "Quelle est sa boisson préférée ?",
      image: "media/Boisson.png",
      answers: ["Le thé (vert, noir, blanc, bleu)", "Le PSL (Pumkin Spice Latte)", "Le coca (Zero, Light, Cherry, Vanilla)", "Le Porn Star Martini"],
      correct: 1,
      time: 20,
    },
    {
      text: "Quelle est la couleur préférée de Clara ?",
      image: "media/colors.png",
      answers: ["Rouge", "Bleu", "Jaune", "Vert"],
      correct: 3,
      time: 20,
    },
    {
      text: "Pourquoi vert ?",
      image: "media/Aurora.jpg",
      answers: ["Parce que c'est la couleur de la natuuuuurhan", "Parce qu'elle est Deep Automn sur l'échelle de la colorimétrie", "Parce qu'il y a plus de variantes de vert qu'elle aime (que le jaune)", "Parce que c'est comme ca !"],
      correct: 2,
      time: 20,
    },
    {
      text: "Quelle phrase malheureuse a été dite pour proposer de reprendre du dessert (avec un accent raciste) ?",
      image: "media/Donald_Trump.gif",
      answers: ["Y'a bon !", "Cette question me met très mal à l'aise", "Qui veut dessert ?", "O'secours, ça m'cringe"],
      correct: 2,
      time: 20,
    },
    {
      text: "D'où proviennent les cicatrices sur le visage de Clara ?",
      image: "media/Scar.gif",
      answers: ["D'une sombre histoire de pinceau...", "D'un octogone avec un chien !", "D'une tentative d'assassinat fratricide", "Toutes ces raisons. Oo"],
      correct: 3,
      time: 20,
    },
    {
      text: "Combien Clara a de tatouages ?",
      image: "media/Tatouage.png",
      answers: ["1", "2", "3", "4"],
      correct: 1,
      time: 20,
    },
    {
      type: "slide",
      title: "Pause chats",
      text: "On le sait Clara et les chats c'est une longue histoire...",
      image: "media/Cat_nail.gif", // optionnel : lien d'une image ou d'un GIF
    },
    {
      text: "Combien de chat Clara a-t-elle eu à Montréal ?",
      image: "media/HeyArnold.gif",
      answers: ["5", "3", "1", "7"],
      correct: 0,
      time: 30,
    },
    {
      text: "Combien de chat a-t-elle eu à Nantes ?",
      image: "media/Bowling.gif",
      answers: ["4", "6", "8", "10"],
      correct: 3,
      time: 30,
    },
    {
      text: "Combien de chat a-t-elle eu en TOUT ?",
      image: "media/cat_lady.gif",
      answers: ["15", "18", "20", "22"],
      correct: 1,
      time: 30,
    },
    {
      text: "Quels sont les différents prénoms qu'a pu porter son chat Myrtille ?",
      image: "media/Myrtille.png",
      answers: ["Coquillette, Crevette, Martine, Mimi", "Barbatruc, Hubert, Martine, Mimi", "Moumou, Mama, Martine, Mimi", "Chouette, Melon, Martine, Mimi"],
      correct: 0,
      time: 30,
    },
    {
      text: "Combien de chatons sont nés au ptimod ?",
      image: "media/Chatons.gif",
      answers: ["10", "12", "3", "5"],
      correct: 1,
      time: 30,
    },
    {
      type: "slide",
      title: "Pause chats terminée",
      text: "Bon c'est bon, ça suffit la folle aux chats ! ",
      image: "media/Cat throw.gif", // optionnel : lien d'une image ou d'un GIF
    },
    {
      type: "slide",
      title: "Mise en situation",
      text: "Bon maintenant, comment se comporte Clara si... ",
      image: "media/Situation.gif", // optionnel : lien d'une image ou d'un GIF
    },
    {
      text: "Elle se balade dans une librairie : ",
      image: "media/Librairie.png",
      answers: ["Si elle repère un livre violet (et intéressant), elle l'offre à Mélia.", "Elle cherche les livres sur les chats, elle ne lit que ça après tout... ", "Elle achète le dernier livre de Glucksmann (par pitié)", "Elle sort, elle déteste les livres."],
      correct: 0,
      time: 30,
    },
    {
      text: "Elle suit un tuto (recette / DIY) : ",
      image: "media/DIY.gif",
      answers: ["Elle suit minutieusement chaque étape !", "C'est bon, on a compris on va passer un peu... ", "Vas y toi, j'ai peur de rater...", "Bon finalement, c'est trop compliqué, on va pas le faire hein ?!"],
      correct: 1,
      time: 30,
    },
    {
      text: "Elle se trouve face à ces plats : ",
      image: "media/food.gif",
      answers: ["Elle choisit la tartiflette", "Elle choisit les huîtres au champagne", "Elle choisit la blanquette de veau", "Elle choisit les lasagnes"],
      correct: 3,
      time: 30,
    },
    {
      text: "Elle finit son thé ou toute infusion similaire : ",
      image: "media/Tea.gif",
      answers: ["Elle oublie sa tasse et en prend une autre", "Elle met sa tasse dans la machine", "Elle dépose sa tasse dans l'évier", "Elle ne boit pas de thé seulement du café"],
      correct: 0,
      time: 30,
    },
    {
      type: "slide",
      title: "Fin des mises en situation",
      text: "Revenons à des questions plus simples. ",
      image: "media/TheEnd.gif", // optionnel : lien d'une image ou d'un GIF
    },
    {
      text: "Dans combien de pays a-t-elle travaillé ?",
      image: "media/Work.png",
      answers: ["1", "2", "3", "4"],
      correct: 3,
      time: 30,
    },
    {
      text: "Lesquels ?",
      image: "media/Countries.gif",
      answers: ["France, Canada, Corée et Belgique", "France, Canada, Pays-Bas et Angleterre", "France, Malte, Brésil et Japon", "France, Canada, Pays-Bas et Belgique"],
      correct: 1,
      time: 30,
    },
    {
      text: "Et du coup, dans combien de collocation a-t-elle vécu (hors vie avec Paul) ?",
      image: "media/Roomies.gif",
      answers: ["4 (France, Canada, Pays-Bas et Angleterre)", "4 (France x2, Pays-Bas et Angleterre)", "4 (France, Canada x2 et Angleterre)", "4 (France, Canada et Angleterre x2)"],
      correct: 2,
      time: 30,
    },
    {
      text: "Quel est son petit déjeuner bizarre favori ?",
      image: "media/CockroachSpongeBob.gif",
      answers: ["Les capres", "La pizza à l'ananas froide", "La soupe", "Le kimchi"],
      correct: 3,
      time: 20,
    },
    {
      text: "Quel est le voyage qui lui fait le plus envie dans les prochaines années ?",
      image: "media/SailingAway.gif",
      answers: ["Pérou", "Japon", "Corée", "Thaîlande"],
      correct: 1,
      time: 30,
    },
    {
      text: "Quel est son sport préféré ?",
      image: "media/Sports.png",
      answers: ["L'escalade", "La boxe", "La randonnée", "La chorale"],
      correct: 2,
      time: 20,
    },
    {
      text: "De quelle manière de monter à cheval Clara était-elle spécialiste ?",
      image: "media/Horse.gif",
      answers: ["A califourchon", "En cheval de main", "En amazone", "A cru"],
      correct: 3,
      time: 30,
    },
    {
      text: "Quelle est l'activité que Clara n'a JAMAIS testé ?",
      image: "media/Crafting.jpg",
      answers: ["Le chant (on chante Now We Are Free quand tu veux)", "Le simulateur de chute libre (un tube, de l'air et des figures)", "La poterie (une baleine dans un bol)", "Elle a TOUT fait (ben oui, elle est comme ça Clara)"],
      correct: 3,
      time: 20,
    },
  ],
};
