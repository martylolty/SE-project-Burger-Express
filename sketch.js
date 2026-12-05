"use strict";
// Furniture variables
let tableCount = 0; // Total number of tables created
let tableList = []; // List of all table objects
let chairList = []; // List of all chair objects
let stoveList = []; // List of all stove objects
let ingredientList = []; // List of all ingredient station objects

// Employee Variables
let employeeList = []; // List of all employee objects

// Customer variables
let foods = []; // List of active food objects
let ftemp;
let customers = []; // List of active customer objects

// Customer variables for calculations
let totalcustomers = 8; // Target/max customer count threshold
let groups = 0;
let groupsize;
let spawnInterval = 25; // Base interval (in seconds) between customer spawns
let lastSpawnTime = 0; // Timestamp of the last customer spawn

// id's / tracking to help assign movement
let foodid = 0; // Counter for assigning unique food IDs
let customerid = 0; // Counter for assigning unique customer IDs
let tableid = 0; // Current table ID being assigned
let chairid; // Assigned chair ID
let groupmembers = [];
let tabletracker = 1;
let chairtracker = 1;
let tempcustomer;

// Variables used to create designs like spacing or tiles
let xtile1,
  ytile1 = 125; // Tile grid coordinates for first checkerboard layer
let xtile2,
  ytile2 = 150; // Tile grid coordinates for second checkerboard layer
let column = 0; // Horizontal offset used when placing tables
let tableSpace; // Vertical spacing used when placing tables

// Money and tracking for GUI or variables
let Revenue = 0; // Total money earned from food
let Expenses = 0; // Total money spent (e.g., employee wages)
let Profit = 0; // Net profit (Revenue minus Expenses)
let ratingList = [1]; // Stars with a rating of 1 to not let the first review skew the whole rating system, many other review sites do the same sometimes
let employeePayTime = 0; // Timestamp of the last employee wage payout
let countI = 0; // Total remaining ingredients across active ingredient tables
let reviewList = []; // List of active review popups/objects
let rushHour = 1; // Multiplier when rush hour is active
let dayShift = 1; // Bonus factor when daytime is active

// GUI pausing variables
let pauseGUI;
let paused = false; // Whether the simulation is currently paused
let pauseName = "Pause"; // Label toggled between Pause and Resume

// Reviews people can leave if they decide on a 1 star rating
let star1 = [
  "Food took way too long! Will not come again! *",
  "Employees took way too long for the price. *",
  "I repeat, DO NOT COME HERE. This restaurant is horrible! *",
  "Don't waste your money, you could cook so much faster yourself, and for cheaper. *",
  "Food quality is terrible for the price and wait times! *",
  "Do not support this food chain. I got yelled at by the employee even though they take so long for how expensive it is! *",
  "The restaurant was so bad! I wanted to speak to a manager about their employee's behaviour, and they ignored me! *",
];

// Reviews people can leave if they decide on a 2 star rating
let star2 = [
  "Staff was nice, but the wait was too long **",
  "Wasn't so bad, but I feel like the price wasn't worth it for the wait times. **",
  "Place was nice, but won't come back again. **",
  "Things felt pretty below average, would not come back. **",
];

// Reviews people can leave if they decide on a 3 star rating
let star3 = [
  "Service was alright, and the food was good. Nothing outstanding. ***",
  "Average experience at a fast food chain sums up the experience. ***",
  "Didn't feel like I got scammed, so I might come back. ***",
  `I didn't wait "too" long for food, but the food was kinda bad for the price. I guess that should be expected for a fast food restaurant. ***`,
];

// Reviews people can leave if they decide on a 4 star rating
let star4 = [
  "The food was good, and the service was nice! ****",
  "I liked the quickness of service and food quality. ****",
  "I felt the service and food were nice for a fast food restaurant. ****",
  "The place was nice, and so was the food, but they should add cats as a theme. ****",
];

// Reviews people can leave if they decide on a 4 star rating
let star5 = [
  "The service was so quick! The food was also good! *****",
  "I loved the quick and fast customer service! *****",
  "Food was delicious, and service was very quick. I only expected the fast service, but the food quality was very nice! *****",
  "Wow, that owner, Ruhai Wang, was so hot!!! *****",
];

// GUI
const gui = new lil.GUI();

// Parameters of the GUI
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

  // Toggles simulation pause state and freezes/unfreezes active entities
  pause: function pause() {
    if (paused == false) {
      paused = true;
      pauseName = "Resume";
      for (let i = 0; i < customers.length; i++) {
        customers[i].freeze();
      }
      for (let i = 0; i < foods.length; i++) {
        foods[i].freeze();
      }
      for (let i = 0; i < employeeList.length; i++) {
        employeeList[i].freeze();
      }
      for (let i = 0; i < reviewList.length; i++) {
        reviewList[i].freeze();
      }
    } else if (paused == true) {
      paused = false;
      pauseName = "Pause";
      for (let i = 0; i < customers.length; i++) {
        customers[i].unfreeze();
      }
      for (let i = 0; i < foods.length; i++) {
        foods[i].unfreeze();
      }
      for (let i = 0; i < employeeList.length; i++) {
        employeeList[i].unfreeze();
      }
      for (let i = 0; i < reviewList.length; i++) {
        reviewList[i].unfreeze();
      }
    }
    pauseGUI.name(pauseName);
    updateGUI();
    print(paused);
  },

  // Clears all current customers, employee orders, and active foods
  clear: function clearCustomers() {
    customers = [];

    for (let i = 0; i < employeeList.length; i++) {
      employeeList[i].clearOrder();
    }

    foods = [];
  },

  // Loads preset restaurant layout 1
  demo1: function demo1() {
    layout1();
  },

  // Loads preset restaurant layout 2
  demo2: function demo2() {
    layout2();
  },

  // Loads preset restaurant layout 3
  demo3: function demo3() {
    layout3();
  },

  // Loads preset restaurant layout 4
  demo4: function demo4() {
    layout4();
  },

  // Loads preset restaurant layout 5
  demo5: function demo5() {
    layout5();
  },

  // Loads preset restaurant layout 6
  demo6: function demo6() {
    layout6();
  },
};

function setup() {
  createCanvas(1600, 800);

  // Furniture GUI
  let furn = gui.addFolder("Furniture");
  furn.add(params, "tables", 1, 12, 1).name("Tables");
  furn.add(params, "chairs", 1, 4, 1).name("Chairs per table");
  furn.add(params, "stoves", 1, 6, 1).name("Stoves");

  // Random customization of business to make it match your business better
  let custom = gui.addFolder("Customization");
  custom.add(params, "name").name("Business Name");
  custom.addColor(params, "wall").name("Wall Colour");
  custom.add(params, "dayTime").name("Day Time");

  // GUI changes that have impact on business
  let manage = gui.addFolder("Management Decisions");
  manage.add(params, "priceFood", 1, 30, 0.05).name("Price of Food");
  manage.add(params, "workerPay", 17).name("Worker Wage");
  manage.add(params, "timePay", 1).name("Seconds Until Employees are Paid");
  manage.add(params, "employees", 1, 6, 1).name("Employees");
  manage.add(params, "workerSpeed", 1, 3, 1).name("Worker Speed");
  manage.add(params, "recipe", 1, 5, 1).name("Ingredient Tables");
  manage.add(params, "rushHour").name("Rush Hour");
  pauseGUI = manage.add(params, "pause").name(pauseName); // A variable to make the name change in the middle of the simulation
  manage.add(params, "clear").name("Kick Current Customers");

  // Demo presets for kinds of restaurants
  let demos = gui.addFolder("Demo Restaurants");
  demos.add(params, "demo1").name("Burger Express"); // The Original
  demos.add(params, "demo2").name("Mc Donalds"); // Random Alternative
  demos.add(params, "demo3").name("Full Values"); // A restaurant with maxed out GUI values
  demos.add(params, "demo4").name("Minty Restaurant"); // A restaurant with lowest
  demos.add(params, "demo5").name("Overwhelmed Operations"); // A lonely employee with no help and tons of customers
  demos.add(params, "demo6").name("Midnight Cravings"); // A restaurant with a night time rush

  // Creates all table objects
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

  // Creates all stove objects
  for (let i = 0; i < 6; i += 1) {
    stoveList.push(new stove(createVector(900, 175 + i * 100), i));
  }

  // Creates all ingredient table objects
  for (let i = 0; i < 5; i += 1) {
    ingredientList.push(new ingredient(createVector(700, 400 + i * 50), i));
  }

  // Creates all employee objects
  for (let i = 0; i < 6; i += 1) {
    employeeList.push(new Employee(random(700, 1020), random(300, 800), i + 1));
  }
}

function draw() {
  // Calculation for profit
  Profit = Revenue - Expenses;

  // Restaurant Designs

  // Outside grass
  textAlign(CENTER);
  if (params.dayTime) {
    background("#BCFF64");
  } else {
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

  // Kitchen tiles checkerboard design
  fill(255);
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

  // Text of name of restaurant and info
  fill(255);
  rect(1025, 125, 250, 650);
  fill(0);
  text(`${params.name}\nManagement Info`, 1150, 150);

  // Stars of restaurant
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
  text(`Rating = ${ratings}`, 1150, 240); // Actual rating value since visuals can be misleading
  text(`Reviews = ${reviewList.length}`, 1150, 275); // Amount of reviews
  text(`Revenue = $${round(Revenue * 1000) / 1000}`, 1150, 300); // Revenue is total money made
  text(`Expenses = $${round(Expenses * 1000) / 1000}`, 1150, 325); // How much money is spend
  text(`Profit = $${round(Profit * 1000) / 1000}`, 1150, 350); // How much money you made total after expenses are calculated
  text(`Customers = ${customers.length}`, 1150, 375); // Customers in the restaurant
  text(`Ingredients Left = ${countI}`, 1150, 400); // How many ingredients ar eleft on every exist table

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
  setchairid(chairList);
  settablechairid(customers);

  // Displays chairs if they exist
  for (let i = 0; i < chairList.length; i++) {
    chairList[i].display();
  }

  // Displays stoves if they exist
  for (let i = 0; i < stoveList.length; i++) {
    stoveList[i].display();
  }

  // Displays ingredient table if they exist
  for (let i = 0; i < ingredientList.length; i++) {
    ingredientList[i].display();
  }

  // Customer methods
  for (let i = customers.length - 1; i >= 0; i--) {
    fill("red");
    tempcustomer = customers[i];
    customers[i].draw();
    customers[i].lineup(customers);
    customers[i].lfmyfood(foods);
    customers[i].pickfood();
    customers[i].patience();
    customers[i].carryfood();
    customers[i].moveback();
    customers[i].eatfood();
    customers[i].reposfood();
    // Skip remaining checks if this customer was removed during an earlier step
    if (tempcustomer !== customers[i]) {
      continue;
    }
    customers[i].finishedeating(customers, foods);
    if (tempcustomer !== customers[i]) {
      continue;
    }
    customers[i].checkchairs(params.chairs, customers, foods);
    if (tempcustomer !== customers[i]) {
      continue;
    }
    customers[i].checktables(params.tables, customers, foods);
    if (tempcustomer !== customers[i]) {
      continue;
    }
  }

  // Moves customers toward their assigned chairs
  movetosetchair(customers, chairList);

  // Updates table occupancy status
  for (let i = 0; i < tableList.length; i++) {
    tableList[i].checktaken(customers);
  }

  // Draws and updates active food items
  for (let i = 0; i < foods.length; i++) {
    foods[i].draw();
    foods[i].eating();
  }

  // Draws and updates active employees
  for (let i = 0; i < employeeList.length; i += 1) {
    employeeList[i].draw();
    employeeList[i].update();
  }

  // Draws active reviews and removes finished ones
  for (let i = reviewList.length - 1; i >= 0; i--) {
    reviewList[i].display();
    if (reviewList[i].finished) {
      reviewList.splice(i, 1);
    }
  }

  // Employee Salary payment calculation
  if (!paused) {
    if (millis() - employeePayTime > params.timePay * 1000) {
      Expenses += params.workerPay * params.employees;

      employeePayTime = millis();
    }
  }

  // Customers coming in intervals
  let sRating = map(ratings, 1, 5, 1, 2);

  if (params.rushHour) {
    rushHour = 2;
  } else {
    rushHour = 1;
  }

  if (params.dayTime) {
    dayShift = 1;
  } else {
    dayShift = 0;
  }

  // Calculation for determining when customers arrive at the door. Depending on the ratings, rush hour, and whether it is day, it will decide how fast a customer comes in. The longest time it takes for a customer to come in is 30 seconds. The shortest is 5 seconds.
  if (!paused) {
    if (
      millis() - lastSpawnTime >
      (spawnInterval * 1000) / (ratings * rushHour + dayShift)
    ) {
      totalcustomers += 1;
      if (customers.length < totalcustomers) {
        spawngroups();
        settablechairid(customers);
        lastSpawnTime = millis();
      }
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
