"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let x = 10;
console.log(x);
let Id = 101; //union 
console.log(Id);
let Seat; //restricting the value 
//for of loop implicitely any
const orders = ['12', '28', '35', '42'];
let currentOrder; //here is one we can defined what type will be current order
for (const o of orders) {
    if (o === '28') {
        currentOrder = o;
        break;
    }
}
currentOrder = 48;
function getTea(kind) {
    if (typeof kind === 'string') {
        return `making ${kind} chai`;
    }
    return ` chai order: ${kind}`;
}
function serveChai(msg) {
    if (msg)
        return `Serving ${msg}`; // msg is string here
    return 'Serving default masala chai';
}
serveChai(0);
//# sourceMappingURL=app.js.map