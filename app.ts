let x:number =10;
console.log(x);

let Id : string | number = 101; //union 
console.log(Id)

let Seat : "Window" | "aisle" | "Middle"; //restricting the value 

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
function getTea(kind :string | number){

    if (typeof kind === 'string'){
        return `making ${kind} chai`
    }
    return ` chai order: ${kind}`

}

function serveChai(msg?: number) {
  if (msg) return `Serving ${msg}`     // msg is string here
  return 'Serving default masala chai'
}

serveChai(0)


type Role = 'admin' | 'user'
function redirect(role: Role): void {
  if (role === 'admin') return console.log('admin dashboard')
  if (role === 'user') return console.log('user dashboard')
  role  // type is never: all cases handled
}

