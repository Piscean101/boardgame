export class Actor {
    constructor(type,spawn=5) {
        this.type = ActorProfiles[type];
        this.name = this.type.name;
        this.nick = this.type.id.toLowerCase();
        this.hp = this.type.hp;
        this.power = this.type.power;
        this.stamina = this.type.stamina;
        this.maxStamina = this.type.maxStamina;
        this.current;
        this.gold = 0;
        if (spawn) {
            let actor = document.createElement('div');
            actor.innerText = this.name[0];
            actor.classList.add('actor');
            actor.classList.add(`actor-type-${this.nick}`);
            let spawnpoint = document.getElementById(`blockid${spawn}`);
            console.log('actor',actor);
            spawnpoint.appendChild(actor);
            this.current = spawn;
        } else {
            console.log(`Missing: Actor '${this.type.name}' Spawning Point`);
        }
    }
    getDirections(current) {
        let valid = [];
        
    }
}

export const ActorProfiles = {
    Player: { id: 'Player', name: 'Player', hp: 10 , power: 0 , stamina: 10, maxStamina: 20, hidden: false, immune: false },
    Enemy01: { id: 'EnemyO1', name: 'Grunt', hp: 1 , power: 1 , stamina: 1, maxStamina: 2, hidden: false, immune: false },
}