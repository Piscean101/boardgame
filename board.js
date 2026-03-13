// import { Board, buildBoard } from "./assets.mjs";

import { Board, addLog } from "./engine.js";
import { Actor } from "./actors.js";

const boardData = {

    Board1: {
        size: 168,
        difficulty: 'Easy',
        population: [
            101,
            [26,57,58,101],
            [10,22,24,25,27,28,29,30,31,32,33,34,35,36,37,39,43,48,49,51,52,53,54,55,56,59,60,61,62,63,67,70,71,75,76,77,78,79,80,81,82,89,92],
            [11,12,91],
            [{name: 'Enemy01', spawn: 62},{name: 'Enemy02', spawn: 63},{name: 'Enemy03', spawn:51},{name: 'Enemy04', spawn:52},{name: 'Enemy05', spawn:53},{name: 'Enemy06', spawn:54}]
        ],
        directions: {},
        pathLength: function () {
            let [safeblocks,pathblocks,storeblocks] = [this.population[1].length, this.population[2].length, this.population[3].length];
            let totalblocks = safeblocks + pathblocks + storeblocks;
            return [`Total Path Length: ${totalblocks} Path Length: ${pathblocks} Safe Blocks: ${safeblocks} Store Blocks: ${storeblocks}`]
        }
    },

    TestBoard: {
        size: 168,
        difficulty: 'Easy',
        population: [
            148,
            [135,136,137,147,148,149,159,160,161],
            [7,24,49,50,51,61,63,73,74,75,86,87,98,99,100,101,102,103,110,111,115,123,127,139,151,163],
            [8,9,10,11,12,124,125,126,137,138,150,162],
            [{name: 'Enemy01', spawn: 50}]
        ]
    },

};

let Board1Ref = boardData['Board1'];
let newBoard1 = new Board(Board1Ref.size);
newBoard1.populateBoard(...Board1Ref.population);
let testblock = document.getElementById(`blockid${13}`);
console.log(boardData['Board1'].pathLength())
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