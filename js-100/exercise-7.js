/*
Will an error occur if you try to access an array element with an index that is greater than or equal to the length of the array? For example:

```js
let foo = ['a', 'b', 'c'];
console.log(foo.length);  // => 3
console.log(foo[3]);      // will this result in an error?
```
*/

/*
An error will not happen when you try to access an element greater than or equal to the length of the array. The result of indexing the length or greater will give you the value `undefined`
*/
