let cars = new Array("BMW","Audi","Mercedes","Toyota","Honda","Jaguar","Ferrari");
console.log("All Cars: ",cars);

/* Splice method to remove elements from index 2 and Delete 3 cars */
cars.splice(2,3);
console.log("Removed Cars from index 2 to 4: ",cars);

/* adding multiple elements at index 2 */
cars.splice(2,0,"Kia1","Hero1","Tata1");
console.log("Added Cars at index 2: ",cars);


/* Remove 2 elements from index 1 and add 2 new elements at index 1 */
cars.splice(1,2,"Kia2","Hero2");
console.log("Removed 2 Cars from index 1 and Added 2 new Cars at index 1: ",cars);