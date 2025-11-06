import { objectsDeeplyEqual } from "./task07.mjs"

const obj = {here: {is: "an"}, object: 2};
console.log(objectsDeeplyEqual(obj, obj));
console.log(objectsDeeplyEqual(obj, {here: 1, object: 2}));
console.log(objectsDeeplyEqual(obj, {here: {is: "an"}, object: 2}));
console.log(objectsDeeplyEqual({here: {is: {as: "ha"}}, object: 2}, {here: {is: {as: "ha"}}, object: 2}));
console.log(objectsDeeplyEqual({here: {is: {as: "ha"}}, object: 2}, {here: {is: {as: "h"}}, object: 2}));
console.log(objectsDeeplyEqual({here: {is: "lp"}, object: 2}, {here: {is: {as: "ha"}}, object: 2}));
console.log(objectsDeeplyEqual({here: {is: {as: "ha"}}, object: 2}, {here: {is: "lp"}, object: 2}));
console.log(objectsDeeplyEqual({here: {es: {as: "ha"}}, object: 2}, {hare: {is: "lp"}, object: 2}));
console.log(objectsDeeplyEqual({here: {is: {as: "ha"}}, object: 2}, {here: {ise: {as: "ha"}}, object: 2}));
console.log(objectsDeeplyEqual({here: {ise: {as: "ha"}}, object: 2}, {here: {ise: {as: "ha"}}, object: 2}));