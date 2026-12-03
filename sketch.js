"use strict";
// Furniture variables
let tableCount = 0;
let tableList = [];
let chairList = [];
let stoveList = [];
let ingredientList = [];

// Employee Variables
let employeeList = [];

//customer variables
let foods = [];
let ftemp;
let customers = [];

//all customers go to one table for now
let totalcustomers = 8;
let groups = 0;
let groupsize;
let spawnInterval = 25;
let lastSpawnTime = 0;

//id's / tracking
let foodid = 0;
let customerid = 0;
let tableid = 0;
let chairid;
let groupmembers = [];
let tabletracker = 1;
let chairtracker = 1;


// Variables used to create designs
let xtile1,
  ytile1 = 125;
let xtile2,
  ytile2 = 150;
let column = 0;
let tableSpace;

// Money and tracking of other things
let Revenue = 0;
let Expenses = 0;
let Profit = 0;
let ratingList = [1]; // Stars with a rating of 1 to not let the first review skew the whole rating system, many other review sites do the same sometimes
let employeePayTime = 0;
let countI = 0;
let reviewList = [];
let rushHour = 1;
let dayShift = 1

let star1 = [
  "Food took way too long! Will not come again! *",
  "Employees took way too long for the price. *",
  "I repeat, DO NOT COME HERE. This restaurant is horrible! *",
  "Don't waste your money, you could cook so much faster yourself, and for cheaper. *",
  "Food quality is terrible for the price and wait times! *",
  "Do not support this food chain. I got yelled at by the employee even though they take so long for how expensive it is! *",
  "The restaurant was so bad! I wanted to speak to a manager about their employee's behaviour, and they ignored me! *",
];

let star2 = [
  "Staff was nice, but the wait was too long **",
  "Wasn't so bad, but I feel like the price wasn't worth it for the wait times. **",
  "Place was nice, but won't come back again. **",
  "Things felt pretty below average, would not come back. **",
];

let star3 = [
  "Service was alright, and the food was good. Nothing outstanding. ***",
  "Average experience at a fast food chain sums up the experience. ***",
  "Didn't feel like I got scammed, so I might come back. ***",
  `I didn't wait "too" long for food, but the food was kinda bad for the price. I guess that should be expected for a fast food restaurant. ***`,
];

let star4 = [
  "The food was good, and the service was nice! ****",
  "I liked the quickness of service and food quality. ****",
  "I felt the service and food were nice for a fast food restaurant. ****",
  "The place was nice, and so was the food, but they should add cats as a theme. ****",
];

let star5 = [
  "The service was so quick! The food was also good! *****",
  "I loved the quick and fast customer service! *****",
  "Food was delicious, and service was very quick. I only expected the fast service, but the food quality was very nice! *****",
  "Wow, that owner, Ruhai Wang, was so hot!!! *****",
];

// GUI
const gui = new lil.GUI();

const params = {
  tables: 4,
  chairs: 4,
  stoves: 1,
  name: "Burger Express",
  wall: "#ff8800",
  priceFood: 10,
  employees: 2,
  workerSpeed: 1,
  recipe: 1,
  workerPay: 17,
  timePay: 60,
  dayTime: true,
  rushHour: false,

  clear: function clearCustomers() {
    // Empty list for now since I have no idea how to do this
    customers = []
    
    // for (let i = 0; i < customers.length; i++) {
    //   customers[i].forceFinish();
    //   customers[i].finishedeating(customers);
    // }
    
    for (let i = 0; i < employeeList.length; i++) {
      employeeList[i].clearOrder();
    }

    foods = [];
  },

  demo1: function demo1() {
    layout1();
  },

  demo2: function demo2() {
    layout2();
  },

  demo3: function demo3() {
    layout3();
  },

  demo4: function demo4() {
    layout4();
  },

  demo5: function demo5() {
    layout5();
  },

  demo6: function demo6() {
    layout6();
  },
  
};

function setup() {
  createCanvas(1600, 800);
  // Furniture
  let furn = gui.addFolder("Furniture");
  furn.add(params, "tables", 1, 12, 1).name("Tables");
  furn.add(params, "chairs", 1, 4, 1).name("Chairs per table");
  furn.add(params, "stoves", 1, 6, 1).name("Stoves");

  // Random customization
  let custom = gui.addFolder("Customization");
  custom.add(params, "name").name("Business Name");
  custom.add(params, "dayTime").name("Day Time");
  custom.addColor(params, "wall").name("Wall Colour");

  // GUI changes that have impact on business
  let manage = gui.addFolder("Management Decisions");
  manage.add(params, "priceFood", 1, 30, 0.05).name("Price of Food");
  manage.add(params, "workerPay", 17).name("Worker Wage");
  manage.add(params, "timePay", 1).name("Seconds Until Employees are Paid");
  manage.add(params, "employees", 1, 6, 1).name("Employees");
  manage.add(params, "workerSpeed", 1, 3, 1).name("Worker Speed");
  manage.add(params, "recipe", 1, 5, 1).name("Ingredient Tables");
  manage.add(params, "rushHour").name("Rush Hour");
  manage.add(params, "clear").name("Close");

  let demos = gui.addFolder("Demo Restaurants");
  demos.add(params, "demo1").name("Burger Express"); // The Original
  demos.add(params, "demo2").name("Mc Donalds"); // Random Alternative
  demos.add(params, "demo3").name("Full Values"); // A restaurant with maxed out GUI values
  demos.add(params, "demo4").name("Minty Restaurant"); // A restaurant with lowest 
  demos.add(params, "demo5").name("Overwhelmed Operations"); // A lonely employee with no help and tons of customers
  demos.add(params, "demo6").name("Midnight Cravings"); // A restaurant with a night time rush

  // Create tables
  for (let j = 0; j < 3; j++) {
    tableSpace = 200;
    for (let k = 0; k < 4; k++) {
      tableCount++;
      tableid = tableCount;
      tableList.push(
        new table(createVector(100 + column, tableSpace), tableCount, tableid)
      );
      tableSpace += 150;
    }
    column += 175;
  }

  // Create chairs for each table, assigning chairs with a number 1, 2, 3, 4 which then means, top, right, bottom, left of the table
  for (let column = 1; column < 5; column++) {
    for (let i = 0; i < tableList.length; i += 1) {
      chairList.push(new chair(column, tableList[i]));
    }
  }
  setchairid(chairList);

  // Creates stoves
  for (let i = 0; i < 6; i += 1) {
    stoveList.push(new stove(createVector(900, 175 + i * 100), i));
  }

  // Creates ingredient tables
  for (let i = 0; i < 5; i += 1) {
    ingredientList.push(new ingredient(createVector(700, 400 + i * 50), i));
  }

  // Creates Employees
  for (let i = 0; i < 6; i += 1) {
    employeeList.push(new Employee(random(700, 1020), random(300, 800), i + 1));
  }
}

function draw() {
  Profit = Revenue - Expenses;
  // Restaurant Designs

  // Outside grass
  textAlign(CENTER);
  if(params.dayTime){
      background("#BCFF64");
  }else{
      background("#93c157");
  }

  // Walls of business
  fill(params.wall);
  rect(0, 100, 1300, height);

  // Floor of business
  fill("#899778");
  rect(25, 125, 675, 650);

  // Kitchen floor
  fill(0);
  rect(700, 125, 300, 650);
  fill(255);

  // Kitchen tiles checkerboard design
  for (let i = 0; i < 13; i++) {
    let xtile1 = 700;
    for (let j = 0; j < 6; j++) {
      square(xtile1, ytile1, 25);
      xtile1 += 50;
    }
    ytile1 += 50;
  }
  ytile1 = 125;

  for (let i = 0; i < 13; i++) {
    let xtile2 = 725;
    for (let j = 0; j < 6; j++) {
      square(xtile2, ytile2, 25);
      xtile2 += 50;
    }
    ytile2 += 50;
  }
  ytile2 = 150;

  // Welcome mat
  fill("brown");
  rect(575, 725, 100, 50);

  // Ordering mat
  rect(625, 200, 50, 200);
  fill(0);
  textSize(20);
  text(`Welcome!`, 625, 755);
  text(`O\nR\nD\nE\nR`, 650, 250);

  // Counter separating kitchen and wall
  fill(params.wall);
  rect(675, 125, 25, 525);
  fill(50, 50, 255, 100);
  rect(675, 200, 25, 200);

  // Business Information box on the side of the screen
  fill(255);
  rect(1025, 125, 250, 650);
  fill(0);
  text(`${params.name}\nManagement Info`, 1150, 150);

  // Stars
  textSize(50);
  text(`*****`, 1150, 230);

  // Box that covers stars to create an illusion of showing your current rating
  fill(255);
  strokeWeight(0);
  let ratings = 0;
  for (let i = 0; i < ratingList.length; i++) {
    ratings = ratings + ratingList[i];
  }
  ratings = round((ratings / ratingList.length) * 10) / 10;
  if (ratings > 5.1) {
    ratings = 5;
  }
  let blocker = map(ratings, 0, 5, 5, 0);
  rect(1220, 183, -20 - blocker * 20, 30);
  strokeWeight(1);

  // Calculation for ingredients left for existing stations
  let countI = 0;
  for (let i = 0; i < params.recipe; i++) {
    countI += ingredientList[i].count();
  }

  // Text under the rating stars
  fill(0);
  textSize(20);
  text(`Rating = ${ratings}`, 1150, 240);
  text(`Current Reviews = ${reviewList.length}`, 1150, 275);
  text(`Current Revenue = $${Revenue}`, 1150, 300);
  text(`Current Expenses = $${Expenses}`, 1150, 325);
  text(`Current Profit = $${Profit}`, 1150, 350);
  text(`Current Customers = ${customers.length}`, 1150, 375);
  text(`Current Ingredients = ${countI}`, 1150, 400);

  // Road and yellow broken line
  if (params.dayTime) {
    // Day time road is brighter
    fill("#899778");
    rect(0, 0, width, 100);
    fill("#eeff00");
    for (let i = 0; i < 20; i++) {
      rect(0 + i * 100, 45, 50, 10);
    }
  } else {
    // Night time road is darker
    fill("#6f7a62");
    rect(0, 0, width, 100);
    fill("#c8d605");
    for (let i = 0; i < 20; i++) {
      rect(0 + i * 100, 45, 50, 10);
    }
  }

  // Displays tables if they exist
  for (let i = 0; i < tableList.length; i++) {
    tableList[i].display();
  }
  settablechairid(customers);

  // Displays chairs if they exist
  for (let i = 0; i < chairList.length; i++) {
    chairList[i].display();
  }

  // Displays stoves if they exist
  for (let i = 0; i < stoveList.length; i++) {
    stoveList[i].display();
  }

  // Displays ingredient table
  for (let i = 0; i < ingredientList.length; i++) {
    ingredientList[i].display();
  }

  for (let i = 0; i < customers.length; i++) {
    fill("red");
    customers[i].draw();
    customers[i].lineup(customers);
    customers[i].lfmyfood(foods);
    customers[i].pickfood();
    customers[i].patience();
    customers[i].carryfood();
    customers[i].moveback();
    customers[i].eatfood();
    customers[i].reposfood();
    customers[i].finishedeating(customers);
    customers[i].checkchairs(params.chairs, customers)
    customers[i].checktables(params.tables, customers)

  }
  
  movetosetchair(customers, chairList);
  
  for (let i = 0; i < tableList.length; i++) {
    tableList[i].checktaken(customers);
  }
  
  for (let i = 0; i < foods.length; i++) {
    foods[i].draw();
    foods[i].eating();
  }

  for (let i = 0; i < employeeList.length; i += 1) {
    employeeList[i].draw();
    employeeList[i].update();
  }

  for (let i = 0; i < reviewList.length; i += 1) {
    reviewList[i].display();
  }

  // Employee Salary payment calculation
  if (millis() - employeePayTime > params.timePay * 1000) {
    Expenses += params.workerPay * params.employees;

    employeePayTime = millis();
  }

  // Customers coming in intervals
  let sRating = map(ratings, 1, 5, 1, 2);
  
  if (params.rushHour) {
    rushHour = 1;
  } else {
    rushHour = 2;
  }

  if (params.dayTime) {
    dayShift = 1;
  } else {
    dayShift = 0;
  }
  
  if (
    millis() - lastSpawnTime >
    (spawnInterval * 1000) / ((ratings * rushHour) + dayShift)
  ) {
    totalcustomers += 1;
    if (customers.length < totalcustomers) {
      spawngroups();
      settablechairid(customers);
      lastSpawnTime = millis();
    }
  }
}

// Testing Features
function keyPressed() {
  if (key === "q") {
    review(5);
  }
  if (key === "w") {
    review(1);
  }
  if (key === "a") {
    getMoney();
  }
  if (key === "s") {
    Profit = Profit - 50;
  }
}

function mousePressed() {
  print(mouseX, mouseY);
}
