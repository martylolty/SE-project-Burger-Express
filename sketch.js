let foods = []
let ftemp
let customers = []
//all  customers go to one table for now
let totalcustomers = 1
let groups = 0
let groupsize
//temps
let ve
//id's 
let foodid = 0 
let customerid = 0 

function setup() {
  createCanvas(800, 600);
  while (customers.length < totalcustomers){
    spawngroups()
  }
  ve  = createVector(500,500)//i think this is the chair idk tho
  
}

function draw() {
  background(220);
  fill("white")
  circle (100,500,20)//to visualize where the line is, doesn't do anything 
  circle (500,500,20)// temp, to visualize where the chair is
  fill("green")
  for (let i = 0; i < customers.length; i++){
    fill("red")
    customers[i].draw()
    customers[i].lineup(customers)
    customers[i].movetochair(ve)
    customers[i].lfmyfood(foods)
    customers[i].pickfood()
    customers[i].carryfood()
    customers[i].moveback()
  }
  for (let i = 0; i  < foods.length; i++){
    fill("green")
    foods[i].draw()
  }
}

function spawngroups(){
  groupsize =  int(random(1,5))
  if (groupsize + customers.length > totalcustomers){
    groupsize = totalcustomers - customers.length ;
  }
    for (let i = 0; i < groupsize; i++){
      //speed is temp for testing
      customers.push(new customer(100 ,100,10,groups,customerid))
      customerid = customerid  + 1
    }
  groups = groups + 1 
}
function createfood(cstmr){
  ftemp = new food1(300,300,cstmr.id)
  foods.push(ftemp)
}