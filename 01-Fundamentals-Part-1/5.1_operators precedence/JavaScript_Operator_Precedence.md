# JavaScript Operator Precedence

> Reference: [MDN – Operator precedence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence)

This guide lists JavaScript operators from highest precedence (**18**) to lowest precedence (**1**).

---

The following table lists operators in order from highest precedence (18) to lowest precedence (1).

Several general notes about the table:

1. Not all syntax included here are ["operators" in the strict sense](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#what_are_operators). For example, spread `...` and arrow `=>` are typically not regarded as operators. However, we still included them to show how tightly they bind compared to other operators/expressions.
2. Some operators have certain operands that require expressions narrower than those produced by higher-precedence operators. For example, the right-hand side of member access `.` (precedence 17) must be an identifier instead of a grouped expression. The left-hand side of arrow `=>` (precedence 2) must be an arguments list or a single identifier instead of some random expression.
3. Some operators have certain operands that accept expressions wider than those produced by higher-precedence operators. For example, the bracket-enclosed expression of bracket notation `[ … ]` (precedence 17) can be any expression, even comma (precedence 1) joined ones. These operators act as if that operand is "automatically grouped". In this case we will omit the associativity.

| **Precedence**                    | **Associativity** | **Individual operators**                                                                                                                                     | **Notes** |
| :-------------------------------- | :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------- |
| 18: grouping                      | n/a               | [Grouping](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Grouping)<br>`(x)`                                                    | [1]       |
| 17: access and call               | left-to-right     | [Member access](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#dot_notation)<br>`x.y`                        | [2]       |
|                                   |                   | [Optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)<br>`x?.y`                                 |           |
|                                   | n/a               | [Computed member access](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#bracket_notation)<br>`x[y]`          | [3]       |
|                                   |                   | [`new`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) with argument list<br>`new x(y)`                                    | [4]       |
|                                   |                   | [Function call](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Function_call)<br>`x(y)`                                         |           |
|                                   |                   | [`import(x)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import)                                                            |           |
| 16: new                           | n/a               | [`new`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) without argument list<br>`new x`                                    |           |
| 15: postfix operators             | n/a               | [Postfix increment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment)<br>`x++`                                          | [5]       |
|                                   |                   | [Postfix decrement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Decrement)<br>`x--`                                          |           |
| 14: prefix operators              | n/a               | [Prefix increment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment)<br>`++x`                                           | [6]       |
|                                   |                   | [Prefix decrement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Decrement)<br>`--x`                                           |           |
|                                   |                   | [Logical NOT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT)<br>`!x`                                               |           |
|                                   |                   | [Bitwise NOT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_NOT)<br>`~x`                                               |           |
|                                   |                   | [Unary plus](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_plus)<br>`+x`                                                 |           |
|                                   |                   | [Unary negation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_negation)<br>`-x`                                         |           |
|                                   |                   | [`typeof x`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)                                                             |           |
|                                   |                   | [`void x`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/void)                                                                 |           |
|                                   |                   | [`delete x`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/delete)                                                             | [7]       |
|                                   |                   | [`await x`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)                                                               |           |
| 13: exponentiation                | right-to-left     | [Exponentiation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Exponentiation)<br>`x ** y`                                     | [8]       |
| 12: multiplicative operators      | left-to-right     | [Multiplication](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication)<br>`x * y`                                      |           |
|                                   |                   | [Division](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division)<br>`x / y`                                                  |           |
|                                   |                   | [Remainder](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)<br>`x % y`                                                |           |
| 11: additive operators            | left-to-right     | [Addition](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition)<br>`x + y`                                                  |           |
|                                   |                   | [Subtraction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction)<br>`x - y`                                            |           |
| 10: bitwise shift                 | left-to-right     | [Left shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift)<br>`x << y`                                             |           |
|                                   |                   | [Right shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift)<br>`x >> y`                                           |           |
|                                   |                   | [Unsigned right shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift)<br>`x >>> y`                        |           |
| 9: relational operators           | left-to-right     | [Less than](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than)<br>`x < y`                                                |           |
|                                   |                   | [Less than or equal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than_or_equal)<br>`x <= y`                             |           |
|                                   |                   | [Greater than](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than)<br>`x > y`                                          |           |
|                                   |                   | [Greater than or equal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal)<br>`x >= y`                       |           |
|                                   |                   | [`x in y`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in)                                                                   |           |
|                                   |                   | [`x instanceof y`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof)                                                   |           |
| 8: equality operators             | left-to-right     | [Equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality)<br>`x == y`                                                 |           |
|                                   |                   | [Inequality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Inequality)<br>`x != y`                                             |           |
|                                   |                   | [Strict equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality)<br>`x === y`                                  |           |
|                                   |                   | [Strict inequality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_inequality)<br>`x !== y`                              |           |
| 7: bitwise AND                    | left-to-right     | [Bitwise AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND)<br>`x & y`                                            |           |
| 6: bitwise XOR                    | left-to-right     | [Bitwise XOR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR)<br>`x ^ y`                                            |           |
| 5: bitwise OR                     | left-to-right     | [Bitwise OR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR)<br>`x \| y`                                             |           |
| 4: logical AND                    | left-to-right     | [Logical AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND)<br>`x && y`                                           |           |
| 3: logical OR, nullish coalescing | left-to-right     | [Logical OR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR)<br>`x \|\| y`                                           |           |
|                                   |                   | [Nullish coalescing operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)<br>`x ?? y`                    | [9]       |
| 2: assignment and miscellaneous   | right-to-left     | [Assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Assignment)<br>`x = y`                                              | [10]      |
|                                   |                   | [Addition assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition_assignment)<br>`x += y`                           |           |
|                                   |                   | [Subtraction assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction_assignment)<br>`x -= y`                     |           |
|                                   |                   | [Exponentiation assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Exponentiation_assignment)<br>`x **= y`              |           |
|                                   |                   | [Multiplication assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication_assignment)<br>`x *= y`               |           |
|                                   |                   | [Division assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division_assignment)<br>`x /= y`                           |           |
|                                   |                   | [Remainder assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder_assignment)<br>`x %= y`                         |           |
|                                   |                   | [Left shift assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift_assignment)<br>`x <<= y`                      |           |
|                                   |                   | [Right shift assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift_assignment)<br>`x >>= y`                    |           |
|                                   |                   | [Unsigned right shift assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift_assignment)<br>`x >>>= y` |           |
|                                   |                   | [Bitwise AND assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND_assignment)<br>`x &= y`                     |           |
|                                   |                   | [Bitwise XOR assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR_assignment)<br>`x ^= y`                     |           |
|                                   |                   | [Bitwise OR assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR_assignment)<br>`x \|= y`                      |           |
|                                   |                   | [Logical AND assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND_assignment)<br>`x &&= y`                    |           |
|                                   |                   | [Logical OR assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR_assignment)<br>`x \|\|= y`                    |           |
|                                   |                   | [Nullish coalescing assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment)<br>`x ??= y`      |           |
|                                   | right-to-left     | [Conditional (ternary) operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator)<br>`x ? y : z`            | [11]      |
|                                   | right-to-left     | [Arrow](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)<br>`x => y`                                             | [12]      |
|                                   | n/a               | [`yield x`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield)                                                               |           |
|                                   |                   | [`yield* x`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield*)                                                             |           |
|                                   |                   | [Spread](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)<br>`...x`                                                | [13]      |
| 1: comma                          | left-to-right     | [Comma operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comma_operator)<br>`x, y`                                       |           |

Notes:

1. The operand can be any expression.
2. The "right-hand side" must be an identifier.
3. The "right-hand side" can be any expression.
4. The "right-hand side" is a comma-separated list of any expression with precedence > 1 (i.e., not comma expressions). The constructor of a `new` expression cannot be an optional chain.
5. The operand must be a valid assignment target (identifier or property access). Its precedence means `new Foo++` is `(new Foo)++` (a syntax error) and not `new (Foo++)` (a TypeError: (Foo++) is not a constructor).
6. The operand must be a valid assignment target (identifier or property access).
7. The operand cannot be an identifier or a [private element](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) access.
8. The left-hand side cannot have precedence 14, except for prefix increment and decrement.
9. The operands cannot be a logical OR `||` or logical AND `&&` operator without grouping.
10. The "left-hand side" must be a valid assignment target (identifier or property access).
11. The associativity means the two expressions after `?` are implicitly grouped.
12. The "left-hand side" is a single identifier or a parenthesized parameter list.
13. Only valid inside object literals, array literals, or argument lists.

The precedence of groups 17 and 16 may be a bit ambiguous. Here are a few examples to clarify.

- Optional chaining is always substitutable for its respective syntax without optionality (barring a few special cases where optional chaining is forbidden). For example, any place that accepts `a?.b` also accepts `a.b` and vice versa, and similarly for `a?.()`, `a()`, etc.
- Member expressions and computed member expressions are always substitutable for each other.
- Call expressions and `import()` expressions are always substitutable for each other.
- This leaves four classes of expressions: member access, `new` with arguments, function call, and `new` without arguments.
  - The "left-hand side" of a member access can be: a member access (`a.b.c`), `new` with arguments (`new a().b`), and function call (`a().b`).
  - The "left-hand side" of `new` with arguments can be: a member access (`new a.b()`) and `new` with arguments (`new new a()()`).
  - The "left-hand side" of a function call can be: a member access (`a.b()`), `new` with arguments (`new a()()`), and function call (`a()()`).
  - The operand of `new` without arguments can be: a member access (`new a.b`), `new` with arguments (`new new a()`), and `new` without arguments (`new new a`).
