"use strict"
class table extends furniture {
  // The tables in the restaurant
  constructor(l, tn, id) {
    super(l);
    this.tableNumber = tn;
    this.id = id;
    this.pplhere = false
  }

  display() {
    // Checks if the table number is the same as or less than the number of tables in the GUI. If it is true, the table exists and is drawn onto the canvas. Otherwise, it doesn't exist
    if (this.tableNumber <= params.tables) {
      this.exist = true;
      fill("brown");
      square(this.location.x, this.location.y, 50);
    } else if (this.tableNumber > params.tables) {
      this.exist = false;
    }
  }
  // Checks to ensure that if a customer is already at that table, no one goes to it. This is because most people don't sit beside someone random at a empty restaurant
  checktaken(listc){
    this.pplhere = false;
    for(let i = 0; i < listc.length; i++){
      if(listc[i].table=== this.id){
        this.pplhere = true
      }
    }
    if(this.pplhere === false){
      this.taken = false
    }
  }
}
