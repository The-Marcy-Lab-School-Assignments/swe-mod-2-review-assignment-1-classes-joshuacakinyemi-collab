// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
  constructor(name, position, jerseyNumber) {
    this.name = name;
    this.position = position;
    this.jerseyNumber = jerseyNumber;
  }

}

class Team {
  #starters;
  #bench;

  constructor(name) {

    this.name = name;
    this.#starters = [];
    this.#bench = [];
  }

  get starters() {
    return this.#starters;
  }

  get bench() {
    return this.#bench;
  }

  addBenchPlayer(player) {
    this.#bench.push(player);
  }

  getPlayerCount() {
    return this.#starters.length + this.#bench.length;
  }

  moveToBench(name) {
    const index = this.#starters.findIndex((player) => player.name === name)

    if (index !== -1) {
      const remove = this.#starters.splice(index, 1)[0];
      this.#bench.push(remove);
      return true;
    }
    return false;
  }

  moveToStarters(name) {
    const index = this.#bench.findIndex((player) => player.name === name)

    if (index !== -1) {
      const remove = this.#bench.splice(index, 1)[0];
      this.#starters.push(remove);
      return true;
    }
    return false;
  }
}

const player1 = new Player("LeBron James", "Forward", 23);
const player2 = new Player("Stephen Curry", "Guard", 30);
const player3 = new Player("Kevin Durant", "Forward", 35);
const player4 = new Player("Anthony Davis", "Center", 3);

const team = new Team("All Stars");
console.log(team); // Team { name: "All Stars" }

// 1. Adding players to the bench
team.addBenchPlayer(player1);
team.addBenchPlayer(player2);
team.addBenchPlayer(player3);
team.addBenchPlayer(player4);

// OR if you use the get syntax:
console.log(team.bench);
/*
[
  Player { name: "LeBron James", position: "Forward", jerseyNumber: 23 },
  Player { name: "Stephen Curry", position: "Guard", jerseyNumber: 30 },
  Player { name: "Kevin Durant", position: "Forward", jerseyNumber: 35 },
  Player { name: "Anthony Davis", position: "Center", jerseyNumber: 3 }
]
*/
console.log(team.starters); // []

// 2. Getting total player count
console.log(team.getPlayerCount()); // 4

// 3. Moving players to starters
console.log(team.moveToStarters("LeBron James")); // true
console.log(team.moveToStarters("Stephen Curry")); // true
console.log(team.moveToStarters("Michael Jordan")); // false (not on the team)

console.log(team.starters);
/*
[
  Player { name: "LeBron James", position: "Forward", jerseyNumber: 23 },
  Player { name: "Stephen Curry", position: "Guard", jerseyNumber: 30 }
]
*/
console.log(team.bench);
/*
[
  Player { name: "Kevin Durant", position: "Forward", jerseyNumber: 35 },
  Player { name: "Anthony Davis", position: "Center", jerseyNumber: 3 }
]
*/

// 4. Moving a player back to the bench
console.log(team.moveToBench("Stephen Curry")); // true
console.log(team.starters.length); // 1
console.log(team.bench.length); // 3

module.exports = { Player, Team };

