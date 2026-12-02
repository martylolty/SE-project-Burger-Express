function spawngroups() {
  groupsize = int(random(1, params.chairs + 1));
  if (groupsize + customers.length > totalcustomers) {
    groupsize = totalcustomers - customers.length;
  }
  for (let i = 0; i < groupsize; i++) {
    //speed is temp for testing
    customers.push(new customer(700, 700, 5, groups, customerid));
    customerid = customerid + 1;
  }
  groups = groups + 1;
}
function createfood(cstmr) {
  ftemp = new food1(300, 300, cstmr.id);
  foods.push(ftemp);
}
function settablechairid(listc) {
  for (let a = 0; a < groups; a++) {
    groupmembers = [];
    chairtracker = 1;
    for (let i = 0; i < listc.length; i++) {
      if (listc[i].group === a && listc[i].table === undefined) {
        groupmembers.push(listc[i]);
      }
    }
    for (let i = 0; i < tableList.length; i++) {
      if (tableList[i].taken === false && tableList[i].exist === true) {
        tableList[i].taken = true;
        for (let x = 0; x < groupmembers.length; x++) {
          groupmembers[x].table = tableList[i].id;
          groupmembers[x].chair = chairtracker;
          chairtracker = chairtracker + 1;
        }
        break;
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
      if (
        customers[i].table === listchair[a].group &&
        customers[i].chair === listchair[a].id
      ) {
        customers[i].movetochair(listchair[a].getposition());
      }
    }
  }
}

function getMoney() {
  Revenue = Revenue + params.priceFood;
}

function review(num) {
  reviewList.push(new ReviewC(num, 1035, random(350, 750)));
}

function layout1() {
  params.tables = 4;
  params.chairs = 4;
  params.stoves = 1;
  params.name = "Burger Express";
  params.wall = "#ff8800";
  params.priceFood = 10;
  params.drivethru = false;
  params.employees = 2;
  params.workerSpeed = 1;
  params.recipe = 1;
  params.workerPay = 17;
  params.timePay = 60;
}

function layout2() {
  params.tables = 6;
  params.chairs = 4;
  params.stoves = 2;
  params.name = "Happy Meals!";
  params.wall = "#ff0000";
  params.priceFood = 12;
  params.drivethru = true;
  params.employees = 4;
  params.workerSpeed = 1;
  params.recipe = 1;
  params.workerPay = 17;
  params.timePay = 120;
}

function layout3(){
  params.tables = 12;
  params.chairs = 4;
  params.stoves = 6;
  params.name = "Money Meals";
  params.wall = "#ffdd00";
  params.priceFood = 20;
  params.drivethru = true;
  params.employees = 6;
  params.workerSpeed = 3;
  params.recipe = 5;
  params.workerPay = 20;
  params.timePay = 180;
}

function layout4(){
  params.tables = 1;
  params.chairs = 1;
  params.stoves = 1;
  params.name = "Money Meals";
  params.wall = "#00ff4c";
  params.priceFood = 20;
  params.drivethru = false;
  params.employees = 1;
  params.workerSpeed = 1;
  params.recipe = 1;
  params.workerPay = 17;
  params.timePay = 180;
}

function layout5(){
  params.tables = 12;
  params.chairs = 4;
  params.stoves = 6;
  params.name = "Happy Hills Inc.";
  params.wall = "#2b00ff";
  params.priceFood = 20;
  params.drivethru = false;
  params.employees = 1;
  params.workerSpeed = 1;
  params.recipe = 5;
  params.workerPay = 100;
  params.timePay = 240;
}
