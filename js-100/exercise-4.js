/*
Explain why this code logs '510' instead of 15.

```js 
console.log('5' + 10);
```
*/

/*
This code prings out `'510'` instead of 15, due to implicit coercion. So in the expression `'5' + 10` the second operand `10` will get coerced into a String type since if either operand in an expression is a string. JS will coerce any operand other than a string will be coerce it to a String type. Then the operation of `+` will work as if you were concatenating 2 strings together
*/
