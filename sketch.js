"use strict";

let column = 0;
let revenue = 0
let tableSpace;
let tableCount = 0;
let tableList = [];
let chairList = [];
let stoveList = [];

const gui = new lil.GUI();

const params = {
  tables: 4,
  chairs: 4,
  stoves: 1,
  wall: "#ff8800",
  priceFood: 10,
  drivethru: false,
};

function setup() {
  createCanvas(1025, 800);

  let furn = gui.addFolder("Furniture");
  furn.add(params, "tables", 1, 12, 1).name("Tables");
  furn.add(params, "chairs", 1, 4, 1).name("Chairs per table");
  furn.add(params, "stoves", 1, 6, 1).name("Stoves");

  let cust = gui.addFolder("Customization");
  cust.addColor(params, "wall").name("Wall colour");

  let manage = gui.addFolder("Management Decisions");
  manage.add(params, "priceFood", 10).name("Price of Food");
  manage.add(params, "drivethru").name("Drive-Through");
  manage.add;

  for (let j = 0; j < 3; j++) {
    tableSpace = 200;
    for (let k = 0; k < 4; k++) {
      tableCount++;
      tableList.push(
        new table(createVector(100 + column, tableSpace), tableCount)
      );
      tableSpace += 150;
    }
    column += 175;
  }

  for (let column = 1; column < 5; column++) {
    for (let i = 0; i < tableList.length; i += 1) {
      chairList.push(new chair(column, tableList[i]));
    }
  }

  for (let i = 0; i < 6; i += 1) {
    stoveList.push(new stove(createVector(900, 175 + i * 100), i));
  }
}

function draw() {
  // Outside grass
  fill("#BCFF64");
  rect(0, 0, width, height);
  // Walls of business
  fill(params.wall);
  rect(0, 100, width, height);
  // Floor of business
  fill("#899778");
  rect(25, 125, 675, 650);
  // Kitchen floor
  fill("black");
  rect(700, 125, 300, 650);
  // Welcome mat
  fill("brown");
  rect(575, 725, 100, 50);
  // Counter separating kitchen and wall
  fill(params.wall);
  rect(675, 125, 25, 500);
  fill(50, 50, 255, 100);
  rect(675, 200, 25, 200);

  // If drive through is active
  if (params.drivethru) {
    // Road
    fill("#899778");
    rect(0, 10, width, 95);
    fill("#eeff00");
    for (let i = 0; i < 12; i++) {
      rect(0 + i * 100, 55, 50, 10);
    }

    // Window for service
    fill(50, 50, 255, 100);
    rect(780, 105, 100, 20);
  }

  // Displays tables if they exist
  for (let i = 0; i < tableList.length; i++) {
    tableList[i].display();
  }

  // Displays chairs if they exist
  for (let i = 0; i < chairList.length; i++) {
    chairList[i].display();
  }

  // Displays stoves if they exist
  for (let i = 0; i < params.stoves; i++) {
    stoveList[i].display();
  }
}
