let cars = new Array("BMW","Audi","Mercedes","Toyota");
console.log("Car is: ",cars[0]);

/* Adding Array Element */
cars.push("Honda");
console.log("Added Car is: ",cars);

/* Removing Array Element */
cars.pop();
console.log("Removed Car is: ",cars);

/* Add at beginning of the array */
cars.unshift("Nissan");
console.log("Added Car at beginning is: ",cars);

/* Remove at beginning of the array */
cars.shift();
console.log("Removed Car at beginning is: ",cars);

/* Remove at specific index */
cars.splice(1,1);
console.log("Removed Car at index 1 is: ",cars);


/* Add at specific index */
cars.splice(1,0,"Kia");
console.log("Added Car at index 1 is: ",cars);

cars.splice(1,2,"Hero");
console.log("Added Car at index 1 is: ",cars);
