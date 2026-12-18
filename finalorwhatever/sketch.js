let cloudSpawn = [];
let enemySpawn = [];
let Player = {};

//cloud
Array(3);

//enemy
Array(5);

function setup() {
  createCanvas(700, 900);
  //-------------------------
  cloudSpawn[0] = new cloud();
  cloudSpawn[1] = new cloud();
  cloudSpawn[2] = new cloud();
  //------------------------
  enemySpawn[0] = new Enemy();
  enemySpawn[1] = new Enemy();
  enemySpawn[2] = new Enemy();
  enemySpawn[3] = new Enemy();
  enemySpawn[4] = new Enemy();
}

function draw() {
  background('SKYBLUE');
  for (let  index = 0;  index < cloudSpawn.length;  index++) {
    const cloud = cloudSpawn[index];
    cloud.draw();
    cloud.move();
  }
  for (let  index = 0;  index < enemySpawn.length;  index++) {
    const Enemy = enemySpawn[index];
    Enemy.draw();
    Enemy.fall();
  }

  //fill("BLUE");
  //rect(mouseX,850,15,25);

  Player.x = mouseX;
  Player.y = 850;
  Player.size = 35;
  Player.emoji = '🍃';
  textSize(Player.size);
  text(Player.emoji, Player.x, Player.y);
}


class cloud {
  constructor() {
    this.cloudX = random(10,690);
    this.cloudY = 0;
    this.cloudSize = random(110,500);
    this.cloudWidth = random(0,100);
  }
  move() {
    this.cloudY += random(10,50);

    if(this.cloudY >= 900){
      this.cloudY = 0;
      this.cloudX = random(5,700);
      this.cloudSize = random(110,500);
      this.cloudWidth = random(50,200);
    }
  }
  draw() {
    fill('WHITE');
    noStroke();
    ellipse(this.cloudX,this.cloudY,this.cloudSize,this.cloudWidth,);
  }
  
}

class Enemy {
  constructor() {
    this.enemyX = random(10,690);
    this.enemyY = 0;
    this.enemyWidth = 20;
    this.enemyLength = 20;
  }
  fall() {
    this.enemyY += random(5,50);

    if(this.enemyY >= 900){
      this.enemyY = 0;
      this.enemyX = random(5,700);
      this.enemyWidth = 20;
      this.enemyLength = 20;
     }
    }
  draw() {
    fill("BLACK");
    rect(this.enemyX,this.enemyY,this.enemyWidth,this.enemyLength);
  }

}



//TODO: Add incremental meter to track how long player has lasted
//Enemies kill player in 1 hit
