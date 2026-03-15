export const boardData = {

    Board1: {
        size: 168,
        difficulty: 'Easy',
        population: [
            101,
            [26,57,58,101],
            [10,22,24,25,27,28,29,30,31,32,33,34,35,36,37,39,43,48,49,51,55,56,59,60,61,62,63,67,70,71,75,76,77,78,79,80,81,82,89,92],
            [11,12,91],
            [/*{name: 'Enemy01', spawn: 62},{name: 'Enemy02', spawn: 63},{name: 'Enemy03', spawn:51},{name: 'Enemy04', spawn:52},{name: 'Enemy05', spawn:53},{name: 'Enemy06', spawn:54}*/]
        ],
        directions: {
            10: [['right',11],['down',22]],
            11: [['left',10],['right',12]],
            12: [['left',11],['down',24]],
            22: [['up',10],['down',34]],
            24: [['up',12],['down',36]],
            25: [['right',26],['down',37]],
            26: [['left',25],['right',27]],
            27: [['left',26],['right',28]],
            28: [['left',27],['right',29]],
            29: [['left',28],['right',30]],
            30: [['left',29],['right',31]],
            31: [['left',30],['right',32],['down',43]],
            32: [['left',31],['right',33]],
            33: [['left',32],['right',34]],
            34: [['left',33],['right',35],['up',22]],
            35: [['left',34],['right',36]],
            36: [['left',35],['down',48]],
            37: [['up',25],['down',49]],
            39: [['up',27],['down',51]],
            43: [['up',31],['down',55]],
            48: [['up',36],['down',60]],
            49: [['up',37],['down',61]],
            51: [['up',39],['down',63]],
            55: [['up',43],['right',56],['down',67]],
            56: [['left',55],['right',57]],
            57: [['left',56],['right',58]],
            58: [['left',57],['right',59],['down',70]],
            59: [['left',58],['right',59],['down',71]],
            60: [['left',59],['up',48]],
            61: [['up',49],['right',62]],
            62: [['left',61],['right',63]],
            63: [['left',62],['up',51],['down',75]],
            67: [['up',55],['down',79]],
            70: [['left',58],['right',71],['down',82]],
            71: [['up',59],['left',70]],
            75: [['up',63],['right',76]],
            76: [['left',75],['right',77]],
            77: [['left',76],['right',78],['down',89]],
            78: [['left',77],['right',79]],
            79: [['left',78],['right',80],['up',67],['down',91]],
            80: [['left',79],['right',81],['down',92]],
            81: [['left',80],['right',82]],
            82: [['left',81],['up',70]],
            89: [['up',77],['down',101]],
            91: [['right',92],['up',79]],
            92: [['left',91],['up',80]],
            101: [['up',89]]
        },
        pathLength: function () {
            let [safeblocks,pathblocks,storeblocks] = [this.population[1].length, this.population[2].length, this.population[3].length];
            let totalblocks = safeblocks + pathblocks + storeblocks;
            return [`Total Path Length: ${totalblocks} Path Length: ${pathblocks} Safe Blocks: ${safeblocks} Store Blocks: ${storeblocks}`]
        },
        getDirections: function (currentBlock) {
            let directions = []
            this.directions[currentBlock].forEach(e => { directions.push(e[0]) });
            return directions;
        }
    },


};