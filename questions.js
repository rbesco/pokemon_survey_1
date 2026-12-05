// Quiz content. Edit questions here.
// One question per page. Questions with an "answer" count toward the score.

// A yes/no question
function yesno(name, title, answer) {
  return {
    name: name,
    elements: [{
      type: "radiogroup", name: name, title: title, isRequired: true,
      choices: ["Yes", "No"], correctAnswer: answer
    }]
  };
}

// A multiple-choice question. Choices are shown in random order.
function pick(name, title, choices, answer) {
  return {
    name: name,
    elements: [{
      type: "radiogroup", name: name, title: title, isRequired: true,
      choices: choices, choicesOrder: "random", correctAnswer: answer
    }]
  };
}

// A picture question. Picture files are in the img folder.
function picture(name, title, imageFile, choices, answer) {
  return {
    name: name,
    elements: [
      { type: "image", name: name + "_img", imageLink: imageFile, altText: "Pokémon picture",
        imageFit: "contain", imageWidth: "100%", imageHeight: "300px" },
      { type: "radiogroup", name: name, title: title, isRequired: true,
        choices: choices, choicesOrder: "random", correctAnswer: answer }
    ]
  };
}

// A question about what they think. Not scored. Choices stay in the order given.
function opinion(name, title, choices) {
  return {
    name: name,
    elements: [{
      type: "radiogroup", name: name, title: title, isRequired: true, choices: choices
    }]
  };
}

// Intro page for the questions about what they think
const OPINION_INTRO = {
  name: "opinion_intro",
  elements: [{
    type: "html", name: "opinion_intro_text",
    html: "<h3>Now some questions about what you think!</h3><p style='font-size:18px'>There aren't any right or wrong answers.</p>"
  }]
};

// A family question with a text box. Not scored.
function family(name, person) {
  return {
    name: name,
    elements: [{
      type: "text", name: name, isRequired: true,
      title: "If " + person + " was a Pokémon, what type do you think " + person + " would be?"
    }]
  };
}

// Intro page shown before the questions
const INTRO = {
  name: "intro",
  elements: [{
    type: "html", name: "intro_text",
    html: "<h2>Welcome to the Pokémon Survey!</h2><p style='font-size:18px'>This will test your knowledge of Pokémon. Good luck!</p>"
  }]
};

const QUIZ1 = {
  title: "Pokémon Survey",
  pages: [
    INTRO,
    yesno("q1_charmander", "Does Charmander evolve into Charmeleon?", "Yes"),
    yesno("q1_pikachu", "Does Pikachu evolve into Raichu?", "Yes"),
    pick("q1_magikarp", "What does Magikarp evolve into?", ["Gyarados", "Goldeen", "Seaking", "Lapras"], "Gyarados"),
    pick("q1_pichu", "Which Pokémon evolves into Pikachu?", ["Pichu", "Plusle", "Togepi", "Meowth"], "Pichu"),
    yesno("q1_eevee", "Does Eevee evolve into Vaporeon?", "Yes"),
    pick("q1_squirtle_type", "What type is Squirtle?", ["Water", "Fire", "Rock", "Psychic"], "Water"),
    pick("q1_bulbasaur_type", "What type is Bulbasaur?", ["Fire", "Water", "Grass", "Electric"], "Grass"),
    pick("q1_geodude_type", "What type is Geodude?", ["Rock", "Water", "Grass", "Ghost"], "Rock"),
    pick("q1_fire_type", "Which of these is a Fire type?", ["Vulpix", "Psyduck", "Oddish", "Machop"], "Vulpix"),
    pick("q1_rocket", "Which Pokémon is always with Team Rocket?", ["Meowth", "Pikachu", "Psyduck", "Togepi"], "Meowth"),
    pick("q1_ash_first", "What was Ash's first Pokémon?", ["Pikachu", "Charmander", "Squirtle", "Bulbasaur"], "Pikachu"),
    pick("q1_brock", "Which Pokémon belongs to Brock?", ["Onix", "Psyduck", "Bulbasaur", "Meowth"], "Onix"),
    pick("q1_masterball", "Which Poké Ball always catches a Pokémon?", ["Master Ball", "Great Ball", "Poké Ball", "Net Ball"], "Master Ball"),
    pick("q1_fake_ball", "Which of these is NOT a real Poké Ball?", ["Great Ball", "Ultra Ball", "Thunder Ball", "Master Ball"], "Thunder Ball"),
    pick("q1_nurse_joy", "Who is the nurse at every Pokémon Center?", ["Nurse Joy", "Officer Jenny", "Misty", "Jessie"], "Nurse Joy"),
    pick("q1_ball_colour", "What colour is the top half of a regular Poké Ball?", ["Red", "Blue", "Yellow", "Green"], "Red"),
    pick("q1_jigglypuff", "Which Pokémon puts everyone to sleep with its song?", ["Jigglypuff", "Snorlax", "Pikachu", "Psyduck"], "Jigglypuff"),
    pick("q1_region", "Which region is Ash from?", ["Kanto", "Johto", "Hoenn", "Sinnoh"], "Kanto"),
    picture("q1_espeon", "Who's that Pokémon?", "img/espeon.jpg", ["Espeon", "Umbreon", "Sylveon", "Glaceon"], "Espeon"),
    picture("q1_salazzle", "Who's that Pokémon?", "img/salazzle.jpg", ["Salazzle", "Salandit", "Arbok", "Charmeleon"], "Salazzle"),
    OPINION_INTRO,
    opinion("q1_fav_pokemon", "Which of these Pokémon is your favourite?", ["Pikachu", "Eevee", "Charizard", "Lapras", "Snorlax"]),
    opinion("q1_fav_type", "What is your favourite Pokémon type?", ["Fire", "Water", "Grass", "Electric", "Psychic", "Ghost", "Other"]),
    opinion("q1_starter", "Which starter Pokémon would you pick?", ["Bulbasaur", "Charmander", "Squirtle"]),
    opinion("q1_battle1", "Who would win in a battle?", ["Pikachu", "Charizard"]),
    opinion("q1_battle2", "Who would win in a battle?", ["Snorlax", "Gyarados"])
  ]
};

const QUIZ2 = {
  title: "Pokémon Survey",
  pages: [
    INTRO,
    yesno("q2_squirtle", "Does Squirtle evolve into Ivysaur?", "No"),
    pick("q2_horsea", "What does Horsea evolve into?", ["Seadra", "Starmie", "Golduck", "Kingler"], "Seadra"),
    yesno("q2_gengar", "Is Gengar a Fire type?", "No"),
    pick("q2_psychic_type", "Which of these is a Psychic type?", ["Abra", "Onix", "Squirtle", "Meowth"], "Abra"),
    pick("q2_jessie", "Which Pokémon belongs to Jessie from Team Rocket?", ["Wobbuffet", "Snorlax", "Staryu", "Onix"], "Wobbuffet"),
    pick("q2_james", "Which Pokémon belongs to James from Team Rocket?", ["Koffing", "Vulpix", "Staryu", "Bulbasaur"], "Koffing"),
    pick("q2_sleeper", "Which Pokémon is famous for sleeping all the time and blocking the road?", ["Snorlax", "Pikachu", "Charmander", "Geodude"], "Snorlax"),
    pick("q2_oak", "Who gives Ash his first Pokémon?", ["Professor Oak", "Brock", "Misty", "Nurse Joy"], "Professor Oak"),
    yesno("q2_ultraball", "Is an Ultra Ball better than a Great Ball?", "Yes"),
    yesno("q2_psyduck", "Does Psyduck evolve into Golduck?", "Yes"),
    pick("q2_gyarados_type", "What type is Gyarados?", ["Water", "Fire", "Grass", "Ghost"], "Water"),
    pick("q2_ghost_type", "Which of these is a Ghost type?", ["Gastly", "Pidgey", "Rattata", "Machop"], "Gastly"),
    pick("q2_meowth", "What can Team Rocket's Meowth do that most Pokémon can't?", ["Talk like a person", "Fly", "Breathe fire", "Turn invisible"], "Talk like a person"),
    pick("q2_badge", "What does a trainer win for beating a Gym Leader?", ["A badge", "A trophy", "A Poké Ball", "A medal"], "A badge"),
    picture("q2_lapras", "Who's that Pokémon?", "img/lapras.png", ["Lapras", "Blastoise", "Seadra", "Dewgong"], "Lapras"),
    picture("q2_articuno", "Who's that Pokémon?", "img/articuno.png", ["Articuno", "Zapdos", "Moltres", "Pidgeot"], "Articuno"),
    family("q2_mama", "Mama"),
    family("q2_daddy", "Daddy"),
    family("q2_monty", "Monty"),
    family("q2_iris", "Iris"),
    family("q2_arthur", "Arthur")
  ]
};
