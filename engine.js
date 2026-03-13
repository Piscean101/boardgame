import { Actor } from './actors.js';
export class Board {
    constructor(size=168,difficulty='Easy') {
        this.size = size;
        this.difficulty = difficulty[0];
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
            new Actor('Player',init);
        } 
        else {
            console.log('Missing: Starting Block');
        }
        if (enemies) {
            enemies.forEach(e => {
                new Actor(e.name,e.spawn);
            })
        } 
    }
}

