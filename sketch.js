"use strict";
// furniture variables
let column = 0;
let revenue = 0
let tableSpace;
let tableCount = 0;
let tableList = [];
let chairList = [];
let stoveList = [];
let ingredientList = [];
let employeeList = [];

// Money and tracking of other things
let Revenue = 0;
let Profit = 0;
let ratingList = [1];

// GUI 
const gui = new lil.GUI();

const params = {
  tables: 4,
  chairs: 4,
  stoves: 1,
  name: "Burger Express",
  wall: "#ff8800",
  priceFood: 10,
  drivethru: false,
  employees: 2,
  workerSpeed: 1,
  recipe: 1,
};

//customer variables
let foods = []
let ftemp
let customers = []

//all customers go to one table for now
let totalcustomers = 1
let groups = 0
let groupsize
//temps
let ve
//id's 
let foodid = 0 
let customerid = 0 
let tableid = 0;
let chairid;
let groupmembers = [];
let tabletracker = 1;
let chairtracker = 1;

function setup() {
    createCanvas(1300, 800);
  // furniture
  let furn = gui.addFolder("Furniture");
  furn.add(params, "tables", 1, 12, 1).name("Tables");
  furn.add(params, "chairs", 1, 4, 1).name("Chairs per table");
  furn.add(params, "stoves", 1, 6, 1).name("Stoves");

  let custom = gui.addFolder("Customization");
  custom.add(params, "name").name("Business Name");
  custom.addColor(params, "wall").name("Wall colour");

  let manage = gui.addFolder("Management Decisions");
  manage.add(params, "priceFood", 10).name("Price of Food");
  manage.add(params, "employees",1, 6, 1).name("Employees")
  manage.add(params, "workerSpeed", 1, 3, 1).name("Worker Speed")
  manage.add(params, "recipe", 1, 5, 1).name("Ingredients Needed to Make Food");
  manage.add(params, "drivethru").name("Drive-Through");

  for (let j = 0; j < 3; j++) {
    tableSpace = 200;
    for (let k = 0; k < 4; k++) {
      tableCount++;
      tableid = tableCount;
      tableList.push(
        new table(createVector(100 + column, tableSpace), tableCount,tableid)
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
  setchairid(chairList);

  for (let i = 0; i < 6; i += 1) {
    stoveList.push(new stove(createVector(900, 175 + i * 100), i));
  }

    // Creates ingredient tables
  for (let i = 0; i < 5; i += 1) {
    ingredientList.push(new ingredient(createVector(700, 400 + i * 50), i));
  }
  
   for (let i = 0; i < 6; i += 1){
    employeeList.push(new Employee(random(700,1020),random(300,800), i + 1))}

  
  // customer stuff
  while (customers.length < totalcustomers){
    spawngroups()
  }  
  settablechairid(customers);

}
function draw() {
 
// Restaurant Designs
  
  // Outside grass
  textAlign(CENTER);
  background("#BCFF64");
  
  // Walls of business
  fill(params.wall);
  rect(0, 100, width, height);
  
  // Floor of business
  fill("#899778");
  rect(25, 125, 675, 650);
  
  // Kitchen floor
  fill(0);
  rect(700, 125, 300, 650);
  
  // Welcome mat
  fill("brown");
  rect(575, 725, 100, 50);
  
  // Ordering mat
  rect(625, 200, 50, 200)
  fill(0)
  textSize(20)
  text(`Welcome!`, 625, 755)
  text(`O\nR\nD\nE\nR`, 650, 250)
  
  // Counter separating kitchen and wall
  fill(params.wall);
  rect(675, 125, 25, 525);
  fill(50, 50, 255, 100);
  rect(675, 200, 25, 200);
  
  // Business Information box on the side of the screen
  fill(255);
  rect(1025, 125, 250, 650);
  fill(0)
  text(`${params.name}\nManagement Info`, 1150, 150)
  
  // Stars
  textSize(50)
  text(`*****`, 1150, 230)
  
  // Box the covers stars to create an illusion of showing your rating
  fill(255)
  strokeWeight(0)
  let ratings = 0
  for(let i = 0; i < ratingList.length; i++){
    ratings = ratings + ratingList[i]
  }
  ratings = round((ratings / ratingList.length)*10)/10
  if(ratings > 5.1){
    ratings = 5
  }
  let blocker = map(ratings, 0, 5, 5, 0)
  rect(1220, 183, - 20 - (blocker*20), 30)
  strokeWeight(1)
  
  // Text under the ratings
  fill(0)
  textSize(20)
  text(`Rating = ${ratings}`, 1150, 240)
  text(`Current Revenue = $${Revenue}`, 1150, 275)
  text(`Current Profit = $${Profit}`, 1150, 300)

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
  for (let i = 0; i < stoveList.length; i++) {
    stoveList[i].display();
  }

  // Displays ingredient 
  for (let i = 0; i < ingredientList.length; i++) {
    ingredientList[i].display();
  }


   fill("white")
  circle (100,500,20)//to visualize where the line is, doesn't do anything 
  circle (500,500,20)// temp, to visualize where the chair is
  fill("green")
  for (let i = 0; i < customers.length; i++){
    fill("red")
    customers[i].draw()
    customers[i].lineup(customers)
    customers[i].lfmyfood(foods)
    customers[i].pickfood()
    customers[i].carryfood()
    customers[i].moveback()
  }
  movetosetchair(customers, chairList);
  for (let i = 0; i  < foods.length; i++){
    fill("green")
    foods[i].draw()
  }
   for (let i = 0; i < employeeList.length; i += 1){
    employeeList[i].draw()
  employeeList[i].update()}
}

function spawngroups(){
  groupsize =  int(random(1,params.chairs + 1))
  if (groupsize + customers.length > totalcustomers){
    groupsize = totalcustomers - customers.length ;
  }
    for (let i = 0; i < groupsize; i++){
      //speed is temp for testing
      customers.push(new customer(700 ,700,5,groups,customerid))
      customerid = customerid  + 1
    }
  groups = groups + 1 
}
function createfood(cstmr){
  ftemp = new food1(300,300,cstmr.id)
  foods.push(ftemp)
}
function setchairid(listchair) {
  for (let a = 1; a <= tableList.length; a++) {
    chairid = 1;
    for (let i = 0; i < listchair.length; i++) {
      if (a === listchair[i].group) {
        if (chairid <= params.chairs) {
          listchair[i].id = chairid;
          chairid = chairid + 1;
        } else {
          listchair[i].id = 0;
        }
      }
    }
  }
}
function settablechairid(listc) {
  for (let a = 0; a < groups; a++) {
    groupmembers = [];
    chairtracker = 1;
    for (let i = 0; i < listc.length; i++) {
      if (listc[i].group === a) {
        groupmembers.push(listc[i]);
      }
    }
    for (let x = 0; x < groupmembers.length; x++) {
      groupmembers[x].table = tabletracker;
      groupmembers[x].chair = chairtracker;
      chairtracker = chairtracker + 1;
    }

    tabletracker = tabletracker + 1;
  }
}
function movetosetchair(customers, listchair) {
  for (let i = 0; i < customers.length; i++) {
    for (let a = 0; a < listchair.length; a++) {
      if (customers[i].table === listchair[a].group && customers[i].chair === listchair[a].id) {
        customers[i].movetochair(listchair[a].getposition());
      }
    }
  }
}

function getMoney() {
  Profit = Profit + 50;
  Revenue = Revenue + 50;
}
// Testing Features
function keyPressed() {
  if (key === "q") {
    ratingList.push(5);
  }
  if (key === "w") {
    ratingList.push(1);
  }
  if (key === "a") {
    getMoney();
  }
  if (key === "s") {
    Profit = Profit - 50;
  }
}
