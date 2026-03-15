export class Actor {
    constructor(type,spawn=5) {
        this.type = ActorProfiles[type];
        this.name = this.type.name;
        this.nick = this.type.id.toLowerCase();
        this.maxhp = this.type.hp;
        this.hp = this.maxhp;
        this.power = this.type.power;
        this.stamina = this.type.stamina;
        this.maxStamina = this.type.maxStamina;
        this.current;
        this.gold = 0;
        if (spawn) {
            let actor = document.createElement('div');
            let title = document.createAttribute("title");
            title.value = `Power: ${this.power} HP: ${this.hp}/${this.maxhp}`;
            actor.setAttributeNode(title);
            actor.innerText = this.name[0];
            actor.classList.add('actor');
            actor.classList.add(`actor-type-${this.nick}`);
            let spawnpoint = document.getElementById(`blockid${spawn}`);
            console.log('actor',actor);
            spawnpoint.appendChild(actor);
            this.current = spawn;
            document.cookie = `name=player;current=${this.current};expires=${new Date().getTime += 600*1000}`;
            console.log(document.cookie)
        } else {
            console.log(`Missing: Actor '${this.type.name}' Spawning Point`);
        }
    }
}

export const ActorProfiles = {
    Player: { id: 'Player', name: 'Deondre', hp: 10 , power: 0 , stamina: 10, maxStamina: 20, hidden: false, immune: false },
    Enemy01: { id: 'EnemyO1', name: 'Grunt', hp: 1 , power: 1 , stamina: 1, maxStamina: 2, hidden: false, immune: false },
    Enemy02: { id: 'EnemyO2', name: 'Scout', hp: 1 , power: 2 , stamina: 1, maxStamina: 2, hidden: false, immune: false },
    Enemy03: { id: 'EnemyO3', name: 'Sniper', hp: 1 , power: 2 , stamina: 1, maxStamina: 2, hidden: false, immune: false },
    Enemy04: { id: 'EnemyO4', name: 'Elite', hp: 1 , power: 3 , stamina: 1, maxStamina: 2, hidden: false, immune: false },
    Enemy05: { id: 'EnemyO5', name: 'Boss', hp: 1 , power: 3 , stamina: 1, maxStamina: 2, hidden: false, immune: false },
    Enemy06: { id: 'EnemyO6', name: 'Leader', hp: 1 , power: 3 , stamina: 1, maxStamina: 2, hidden: false, immune: false },
}

export function moveActor(actor,direction='up',next=null) {
    let currentBlockId = actor.current;
    let actorBody = document.getElementById(`blockid${currentBlockId}`).children[0];
    document.getElementById(`blockid${next}`).appendChild(actorBody);
    actor.current = next;
}