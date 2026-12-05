// Spawns a new group of customers
function spawngroups() {
  // Randomly chooses how many customers will be in the group based on available chairs
  groupsize = int(random(1, params.chairs + 1));

  // Makes sure the total number of customers does not go over the customer limit
  if (groupsize + customers.length > totalcustomers) {
    groupsize = totalcustomers - customers.length;
  }

  // Creates each customer in the group and adds them to the customer list
  for (let i = 0; i < groupsize; i++) {
    //speed is temp for testing
    customers.push(new customer(625, 760, 5, groups, customerid));
    customerid = customerid + 1;
  }

  // Moves to the next group id
  groups = groups + 1;
}

// Creates a new food object for a specific customer
function createfood(cstmr) {
  ftemp = new food1(300, 300, cstmr.id);
  foods.push(ftemp);
}

// Assigns tables and chairs to customers based on their group
function settablechairid(listc) {
  // Loops through every group
  for (let a = 0; a < groups; a++) {
    groupmembers = [];
    chairtracker = 1;

    // Finds all customers in the current group who do not have a table assigned
    for (let i = 0; i < listc.length; i++) {
      if (listc[i].group === a && listc[i].table === undefined) {
        groupmembers.push(listc[i]);
      }
    }

    // Checks if there are customers in the group that need a table
    if (groupmembers.length > 0) {
      // Loops through all tables to find one that is available
      for (let i = 0; i < tableList.length; i++) {
        if (tableList[i].taken === false && tableList[i].exist === true) {
          tableList[i].taken = true;

          // Assigns each customer in the group a table and chair
          for (let x = 0; x < groupmembers.length; x++) {
            groupmembers[x].table = tableList[i].id;
            groupmembers[x].chair = chairtracker;
            chairtracker++;
          }
          break;
        }
      }
    }
  }
}

// Assigns chair ids depending on how many chairs are available
function setchairid(listchair) {
  // Loops through every table
  for (let a = 1; a <= tableList.length; a++) {
    chairid = 1;

    // Loops through every chair
    for (let i = 0; i < listchair.length; i++) {
      // Checks if the chair belongs to the current table
      if (a === listchair[i].group) {
        // Assigns a chair id if the chair is within the allowed chair limit
        if (chairid <= params.chairs) {
          listchair[i].id = chairid;
          chairid = chairid + 1;
        } else {
          // Sets the chair id to 0 if the chair is not available
          listchair[i].id = 0;
        }
      }
    }
  }
}

// Moves customers to the position of their assigned chair
function movetosetchair(customers, listchair) {
  // Loops through every customer
  for (let i = 0; i < customers.length; i++) {
    // Loops through every chair
    for (let a = 0; a < listchair.length; a++) {
      // Checks if the chair belongs to the customer's assigned table and chair number
      if (
        customers[i].table === listchair[a].group &&
        customers[i].chair === listchair[a].id
      ) {
        customers[i].movetochair(listchair[a].getposition());
      }
    }
  }
}

// Adds the food price to the restaurant's revenue
function getMoney() {
  Revenue = Revenue + params.priceFood;
}

// Creates a new review and moves existing reviews down
function review(num) {
  // Moves existing reviews down to make room for the new review
  for (let i = 0; i < reviewList.length; i++){
    reviewList[i].y += 120
    reviewList[i].maxY = 775 - reviewList[i].y
  }

  // Creates and adds a new review to the review list
  reviewList.push(new ReviewC(num, 1035, 420));
}

// Updates the GUI to display the current parameter values
function updateGUI() {
  // Loops through every controller in the GUI
  for (let controller of gui.controllersRecursive()) {
    controller.updateDisplay();
  }
}

// Loads the first restaurant layout
function layout1() {
  params.clear();

  // Sets the restaurant's furniture and appearance
  params.tables = 4;
  params.chairs = 4;
  params.stoves = 1;
  params.name = "Burger Express";
  params.wall = "#ff8800";

  // Sets the restaurant's management settings
  params.priceFood = 10;
  params.drivethru = false;
  params.employees = 2;
  params.workerSpeed = 1;
  params.recipe = 1;
  params.workerPay = 17;
  params.timePay = 60;
  params.dayTime = true;
  params.rushHour = true;

  updateGUI();
}

// Loads the second restaurant layout
function layout2() {
  params.clear();

  // Sets the restaurant's furniture and appearance
  params.tables = 6;
  params.chairs = 4;
  params.stoves = 2;
  params.name = "Happy Meals!";
  params.wall = "#ff0000";

  // Sets the restaurant's management settings
  params.priceFood = 12;
  params.drivethru = true;
  params.employees = 4;
  params.workerSpeed = 1;
  params.recipe = 1;
  params.workerPay = 17;
  params.timePay = 120;
  params.dayTime = true;
  params.rushHour = true;

  updateGUI();
}

// Loads the third restaurant layout
function layout3() {
  params.clear();

  // Sets the restaurant's furniture and appearance
  params.tables = 12;
  params.chairs = 4;
  params.stoves = 6;
  params.name = "Money Meals";
  params.wall = "#ffdd00";

  // Sets the restaurant's management settings
  params.priceFood = 30;
  params.drivethru = true;
  params.employees = 6;
  params.workerSpeed = 3;
  params.recipe = 5;
  params.workerPay = 20;
  params.timePay = 180;
  params.dayTime = true;
  params.rushHour = true;

  updateGUI();
}

// Loads the fourth restaurant layout
function layout4() {
  params.clear();

  // Sets the restaurant's furniture and appearance
  params.tables = 1;
  params.chairs = 1;
  params.stoves = 1;
  params.name = "Money Meals";
  params.wall = "#00ff4c";

  // Sets the restaurant's management settings
  params.priceFood = 5;
  params.drivethru = false;
  params.employees = 1;
  params.workerSpeed = 1;
  params.recipe = 1;
  params.workerPay = 17;
  params.timePay = 180;
  params.dayTime = true;
  params.rushHour = false;

  updateGUI();
}

// Loads the fifth restaurant layout
function layout5() {
  params.clear();

  // Sets the restaurant's furniture and appearance
  params.tables = 12;
  params.chairs = 4;
  params.stoves = 6;
  params.name = "Happy Hills Inc.";
  params.wall = "#2b00ff";

  // Sets the restaurant's management settings
  params.priceFood = 20;
  params.drivethru = false;
  params.employees = 1;
  params.workerSpeed = 1;
  params.recipe = 5;
  params.workerPay = 100;
  params.timePay = 240;
  params.dayTime = true;
  params.rushHour = true;

  updateGUI();
}

// Loads the sixth restaurant layout
function layout6() {
  params.clear();

  // Sets the restaurant's furniture and appearance
  params.tables = 12;
  params.chairs = 4;
  params.stoves = 6;
  params.name = "Yum Yum Dots!";
  params.wall = "#2ea126";

  // Sets the restaurant's management settings
  params.priceFood = 20;
  params.drivethru = false;
  params.employees = 6;
  params.workerSpeed = 1;
  params.recipe = 5;
  params.workerPay = 50;
  params.timePay = 120;
  params.dayTime = false;
  params.rushHour = true;

  updateGUI();
}
