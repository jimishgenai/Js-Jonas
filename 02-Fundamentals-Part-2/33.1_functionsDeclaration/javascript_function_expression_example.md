# JavaScript Function Expressions

A **function expression** stores an anonymous function in a variable.
You can then call the function using that variable.

## Example

``` javascript
// Function Expression
const calcAge2 = function (birthYear) {
    return 2037 - birthYear;
};

// Calling the function expression
console.log(`Function Expression result: ${calcAge2(1990)}`);

// Output:
// Function Expression result: 47
```

## Explanation

1.  `const calcAge2` declares a variable that refers to the function.
2.  `function (birthYear)` defines an anonymous function with one
    parameter.
3.  `return 2037 - birthYear` calculates and returns the age.
4.  `calcAge2(1990)` calls the function with `1990` as the argument.
5.  The result is `47` because `2037 - 1990 = 47`.

## Best Practices

-   Use `const` when assigning a function expression so the variable
    cannot be reassigned accidentally.
-   Choose a descriptive function name, such as `calcAge`.
-   Call the function using the variable name, not the name of another
    function.
-   Keep the function focused on one task.

> **Important:** The original example declared `calcAge2` but called
> `calcAge1`. Use `calcAge2(1990)` to call the function you declared.
