# Commonly Used JavaScript Array Methods

Array methods are built-in JavaScript functions that allow us to manipulate, access, search, and transform arrays without manually writing loops for every operation.

## 1. Adding and Removing Elements

| Method | Description |
|---|---|
| `push()` | Adds an element to the end of an array. |
| `pop()` | Removes the last element. |
| `unshift()` | Adds an element to the beginning. |
| `shift()` | Removes the first element. |
| `splice()` | Adds, removes, or replaces elements at a specific position. |
| `slice()` | Extracts a portion of an array without modifying the original. |

## 2. Searching and Checking

| Method | Description |
|---|---|
| `includes()` | Checks if an element exists in an array. |
| `indexOf()` | Returns the index of an element. |
| `lastIndexOf()` | Returns the last occurrence of an element's index. |
| `find()` | Returns the first element that satisfies a condition. |
| `findIndex()` | Returns the index of the first element that satisfies a condition. |
| `some()` | Checks if at least one element satisfies a condition. |
| `every()` | Checks if all elements satisfy a condition. |

## 3. Iterating and Transforming

| Method | Description |
|---|---|
| `forEach()` | Executes a function for every array element. |
| `map()` | Creates a new array by transforming each element. |
| `filter()` | Creates a new array containing elements that satisfy a condition. |
| `reduce()` | Combines array elements into a single value. |
| `flat()` | Flattens nested arrays. |
| `flatMap()` | Maps elements and flattens the result by one level. |

## 4. Sorting and Reversing

| Method | Description |
|---|---|
| `sort()` | Sorts array elements. |
| `reverse()` | Reverses the order of elements. |
| `toSorted()` | Returns a sorted copy without modifying the original. |
| `toReversed()` | Returns a reversed copy without modifying the original. |

## 5. Converting Arrays

| Method | Description |
|---|---|
| `join()` | Converts array elements into a string. |
| `toString()` | Converts an array into a string. |
| `Array.from()` | Creates an array from an iterable or array-like value. |
| `Array.isArray()` | Checks whether a value is an array. |

## 6. Other Useful Methods

| Method | Description |
|---|---|
| `concat()` | Combines two or more arrays. |
| `fill()` | Fills array elements with a specified value. |
| `at()` | Returns an element at a specified index, including negative indexes. |
| `copyWithin()` | Copies elements within an array to another position. |

---

## Important Notes

- Some methods modify the original array, while others return a new array.
- `map()`, `filter()`, `find()`, and `reduce()` are particularly important when working with arrays of objects.
- `push()`, `pop()`, `shift()`, and `unshift()` modify the original array.
- `slice()` does not modify the original array, but `splice()` does.

**Recommended learning order:**

1. `push()` and `pop()`
2. `shift()` and `unshift()`
3. `includes()` and `indexOf()`
4. `forEach()`
5. `map()`
6. `filter()`
7. `find()` and `findIndex()`
8. `some()` and `every()`
9. `reduce()`
10. `sort()` and `splice()`

**Backend development note:** Pay particular attention to `map()`, `filter()`, `find()`, `some()`, `every()`, and `reduce()`. These methods are frequently useful when processing arrays of users, products, orders, transactions, and other application records.