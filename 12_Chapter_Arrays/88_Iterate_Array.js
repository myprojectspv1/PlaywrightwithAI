let cars = ["BMW", "Volvo", "Saab", "Ford"];
for (let i = 0; i < cars.length; i++) {
  console.log(i,cars[i]);
}
console.log("--------For of ------------");
for (let car of cars) {
    console.log(car);   
}


console.log("--------For in ------------");
for (let index in cars) {
    console.log(index, cars[index]);   
}

console.log("--------forEach ------------");
cars.forEach((car, index) => {
    console.log(index, car);   
});