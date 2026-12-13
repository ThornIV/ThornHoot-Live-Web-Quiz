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
  title: "Quiz d'anniversaire",
  questions: [
    {
      text: "Quelle est la capitale de l'Australie ?",
      image: "",
      answers: ["Sydney", "Canberra", "Melbourne", "Perth"],
      correct: 1,
      time: 15,
    },
    {
      text: "Combien de bougies y a-t-il sur le gâteau ?",
      image: "", // ex : "media/gateau.gif"
      answers: ["25", "30", "35", "Trop pour compter"],
      correct: 3,
      time: 20,
    },
    {
      text: "Quel animal est le plus rapide sur terre ?",
      image: "",
      answers: ["Le lion", "Le guépard", "L'autruche", "Le lièvre"],
      correct: 1,
      time: 15,
    },
    {
      text: "Dans quel pays a été inventée la pizza ?",
      image: "",
      answers: ["France", "États-Unis", "Italie", "Grèce"],
      correct: 2,
      time: 15,
    },
    {
      text: "Combien font 7 × 8 ?",
      image: "",
      answers: ["54", "56", "63", "48"],
      correct: 1,
      time: 12,
    },
  ],
};
