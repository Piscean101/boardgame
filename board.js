// import { Board, buildBoard } from "./assets.mjs";

import { Board } from "./engine.js";
import { Actor } from "./actors.js";

const boardData = {

    Board1: {
        size: 168,
        difficulty: 'Easy',
        population: [
            159,
            [26,57,58,135,137,147,159,160,161],
            [7,19,24,25,27,28,29,30,31,32,33,34,35,36,37,39,48,49,51,52,53,54,55,56,59,60,61,63,65,73,74,75,77,78,79,80,81,82,85,87,94,97,99,100,101,102,103,104,105,106,109,111,115,121,122,123,127,139,151,162,163],
            [8,9,10,11,12,136,137,138],
            [{name: 'Enemy01', spawn: 74}]
        ],
        directions: {}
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
console.log(testblock.previousElementSibling);

// let Board1 = new Board(50,['up','up','right','right','down','down',['right','down']]);

// Board1.init();

// console.log(Board1)