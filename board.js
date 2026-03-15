// import { Board, buildBoard } from "./assets.mjs";

import { Board, addLog } from "./engine.js";
import { boardData } from "./boardData.js";
import { Actor, moveActor } from "./actors.js";


let Board1Ref = boardData['Board1'];
let newBoard1 = new Board(Board1Ref.size);
newBoard1.populateBoard(...Board1Ref.population);
let testblock = document.getElementById(`blockid${13}`);
console.log(boardData['Board1'].pathLength());
// moveActor(newBoard1.roster[0],5);
// console.log(new Date().getTime())
// addLog("Hello")
// addLog("This is a really long message so I hope you have enough space")
// addLog("Nice Work Deondre")
// addLog("Pay attention to this really dangerous alert","danger","slow");
// addLog("You just bought a bunch of cool items from the shop! Open the MENU to manage your inventory","shop","slow");
// addLog("Welcome to the safe space. Relax and let the pain wash away","safe")
// addLog("I just want to take this time to say I love you and I'm so very proud of how far you've come and all that you've accomplished so far in your short time here on this beautiful planet. Happy Birthday","normal","instant");

// let Board1 = new Board(50,['up','up','right','right','down','down',['right','down']]);

// Board1.init();

// console.log(Board1)