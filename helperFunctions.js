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
    if(a < params.tables){
    for (let x = 0; x < groupmembers.length; x++) {
      groupmembers[x].table = tabletracker;
      groupmembers[x].chair = chairtracker;
      chairtracker = chairtracker + 1;
    }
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
  reviewList.push(new ReviewC(num, 1310, random(125, height)));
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
