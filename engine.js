import { Actor } from './actors.js';
export class Board {
    constructor(size=168,difficulty='Easy') {
        this.size = size;
        this.difficulty = difficulty[0];
        this.roster = [];
    }
    addStore(path=[]) {
        path.forEach(e => { document.getElementById(`blockid${e}`).classList.add('type-store')});
    }
    buildPath(path=[]) {
        path.forEach(e => { document.getElementById(`blockid${e}`).classList.add('type-walkable') });
    }
    populateBoard(init=null,start=[1],path=[],addstore=[],enemies=[]) {
        const board = document.getElementById('board');
        for (let i = 1; i < this.size + 1; i++) {
            let block = document.createElement('div');
            block.classList.add('block');
            block.id = `blockid${i}`;
            block.innerText = i;
            board.appendChild(block);
        }
        start.forEach(e => {
            document.getElementById(`blockid${e}`).classList.add('type-safe');
        });
        addstore ? this.addStore(addstore) : null;
        path ? this.buildPath(path) : null;
        if (init) {
            let initBlock = document.getElementById(`blockid${init}`);
            initBlock.classList.add('type-init');
            let newactor = new Actor('Player',init);
            this.roster.push(newactor);
        } 
        else {
            console.log('Missing: Starting Block');
        }
        if (enemies) {
            enemies.forEach(e => {
                let newactor = new Actor(e.name,e.spawn);
                this.roster.push(newactor);
            })
        } 
    }
}

export function addLog(message,type='normal',speed='fast') {
    message = '> ' + message;
    let textBody = document.createElement("div");
    let log = document.getElementById("main-menu");
    let typeSpeed = 0;
    log.appendChild(textBody);
    switch(speed) {
        case 'slow':
            typeSpeed = 120;
            break;
        case 'fast':
            typeSpeed = 50;
            break;
        case 'instant':
            typeSpeed = 20;
            break;
        default: typeSpeed = 50;
    }
    textBody.classList.add(`log-type-${type}`);
    message.split('').forEach((e,i) => {
        setTimeout(() => {
            textBody.innerHTML += e
        },typeSpeed*i)
    });
}
