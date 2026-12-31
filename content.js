// Public HTTPS links only. Leave unfilled links empty to hide them.
// For a new film, copy an entry and replace its content.
// Delete "model" and "lines" to use a poster and a title that wraps automatically.
const socials = {
  YouTube: "https://www.youtube.com/@mothu_films",
  Instagram: "https://www.instagram.com/mithu_films/",
  LinkedIn: "https://www.linkedin.com/in/jit-paul-5b2472394/",
  WhatsApp: "https://wa.me/919064143812"
};
const films = [
  {
    title:"Mary, Queen of Scots",
    lines:["Mary,","Queen of Scots"],
    image:"crown.webp", model:"crown",
    year:"1587", place:"England",
    status:"In production", video:"",
    story:"A queen in captivity. A letter in code. How did a secret correspondence send Mary Stuart to the scaffold?",
    scenes:[
      ["A way out", "6 July 1586", "Anthony Babington writes to Mary with a plan to free her, kill Elizabeth I and put Mary on the English throne."],
      ["The reply", "17 July 1586", "Mary sends her answer in code. Elizabeth’s spies intercept it. The words Mary thought were private will be used against her at trial."]
    ]
  },
  {
    title:"Costa Concordia",
    lines:["Costa","Concordia"],
    image:"sea.webp", model:"helm",
    year:"2012", place:"Italy",
    status:"Project", video:"",
    story:"From the decks of the Costa Concordia, the lights of Giglio seem close enough to touch. More than 4,000 people are on board.",
    scenes:[
      ["The impact", "13 January 2012", "At 9:45 in the evening, rock tears through the port side of the ship. Water floods the compartments below. The lights go out."],
      ["The evacuation", "Giglio, Italy", "More than an hour passes before the order to abandon ship. As the decks tilt, the crew struggle to lower the lifeboats. Thirty-two people lose their lives."]
    ]
  },
  {
    title:"Apollo 1",
    lines:["Apollo 1",""],
    image:"apollo.webp", model:"capsule",
    year:"1967", place:"Florida",
    status:"Project", video:"",
    story:"Three astronauts strap in for a countdown rehearsal. Their rocket will stay on the launch pad. Inside the cabin, every second will count.",
    scenes:[
      ["Ground test", "27 January 1967", "Gus Grissom, Ed White and Roger Chaffee sit inside a sealed capsule filled with pure oxygen. A fire breaks out."],
      ["The hatch", "Launch Complex 34", "Rising pressure holds the inward-opening hatch shut. All three astronauts die. NASA redesigns the hatch so future crews can open it outward in seconds."]
    ]
  }
];
