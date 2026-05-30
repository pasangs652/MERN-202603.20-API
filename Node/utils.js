function sum (val1, val2) {
    return val1 + val2;
}

// directly export function without assigning to variable
export function square(value){
    return value * value;
}

// module.exports = { sum }; /*if package.json have common.js type*/


export { sum }; /*if package.json have module type*/



//*-------- Default export--------------------*>
function greet() {
    return "Hello, welcome to MERN stack development";
}

export default greet;