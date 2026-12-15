# Notes: Lets, Cost, Var in Js
1. **Using 'let':**
    1. 'let' is blocked scope (Details are in Section 7).
    2. in technica terms, re-assigning a value to a variable (muted that variable).
    3. The value of the variable needs to change at some point in the code.
    4. with **let**, at one pointb at the prpgram, then later assign a new value to it.
    5. when we nbeed to muted variable, thats the perfect usecase using 'let'
    6. 'let' also count to declare 'empty variables'
        **example **
        let year;
        year = 1990;
---      
2. **Using 'const' keyword:**
    1. its the keyword, to **declared variables, that are not suppose to change any ay point in the future**
    2. 'empty' const declaration is not legal
        - **example:** const job1;
---
3. **Using 'var' keyword:**
    1. 'var' is function scope (Details are in Section 7), as its executing variable without declaring 'var' keyword
    2. This one should be completely avoided. Its works only for legacty reasons
    3. Its works same as 'let', but cannot using 'var'
    4. Javascript happily execute below code, without declaring 'var'
        - **Example:**
        - lastName = 'Shah'
        - log(lastName);
    5. The best practice is to always declare variable using 'var' keyword.