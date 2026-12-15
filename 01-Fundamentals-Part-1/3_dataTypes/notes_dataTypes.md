# Notes: DataTypes
## Most Importan5t datatypes in JS
1. **Numbers:**
    1. Floating Point Numbers: Used for decimals & integers 
        - let age = 23; //o/p 23...not 23.00
        - all numbers are printed as only number not floating type 
    2. **Example:** lets age = 23;
2. **String:**
    1. Squence of characters ...used for text or print word
    2. Always pu them in quotes ..."" or '', else javascript getting confused by variable name
    3. **Example:** let firstName = 'Jimish';
3. **Boolean:**
    1. Its logical datatype
    2. Its only 2 types: its takes decisions with code
        1. True
        2. False
    4. **Example:** lets fullAge = true;
---
4. **Undefined:**  
    1. Value taken from Variable which not yet defined ('empty value')
    2. **Example: let children;**
5. **Null:**  
    1. Its also means and Similar to 'empty value'
    2. **Example:** let myJob = null;
6. **Symbol (ES2015):**
    1. An **Unique Value** that **Cannot be changed** [Not much usefull] 
    2. **Example:** let userId = Symbol("id");
7. **BigInt (ES2020):**
    1. An **Larger Integer** than the **Number type can Hold** [Not much usefull] 
    2. **Example:** let myNumber = 9007199254740991;
---
##Notes:
- **Javascript has Dynamic Typing Feature: **We do not** have to manually define the data type of the value stored in a variable**. Instead, **data types are determined automatically**.
- Variable simply store value that has type, not the variable