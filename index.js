
import _ from "lodash";

const array = [1,2,3,4,5,6];
let jishee = _.chunk(array,2)

console.log(array)
console.log(jishee);

const array1 = [1,2,3,4,5];
let jishee1 = _.drop(array1, 3);

console.log(array1);
console.log(jishee1);


let jishee2 = _.difference([1,2,3,4],[2,3,5,6]);
console.log(jishee2);







