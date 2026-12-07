# Commonly Used JavaScript String Methods

String methods are built-in JavaScript functions that allow us to manipulate, search, extract, and modify text.

## 1. Changing String Case

| Method | Description |
|---|---|
| `toUpperCase()` | Converts a string to uppercase. |
| `toLowerCase()` | Converts a string to lowercase. |

## 2. Extracting Parts of a String

| Method | Description |
|---|---|
| `slice()` | Extracts a portion of a string. |
| `substring()` | Extracts characters between two positions. |
| `charAt()` | Returns the character at a specified index. |
| `at()` | Returns the character at an index, including negative indexes. |

## 3. Searching Strings

| Method | Description |
|---|---|
| `includes()` | Checks if a string contains another string. |
| `indexOf()` | Returns the first position of a specified value. |
| `lastIndexOf()` | Returns the last position of a specified value. |
| `startsWith()` | Checks if a string starts with a specified value. |
| `endsWith()` | Checks if a string ends with a specified value. |
| `search()` | Searches for a match using a regular expression. |
| `match()` | Returns matches against a regular expression. |

## 4. Removing and Replacing Characters

| Method | Description |
|---|---|
| `trim()` | Removes whitespace from both ends. |
| `trimStart()` | Removes whitespace from the beginning. |
| `trimEnd()` | Removes whitespace from the end. |
| `replace()` | Replaces the first matching occurrence. |
| `replaceAll()` | Replaces all matching occurrences. |

## 5. Splitting and Joining Strings

| Method | Description |
|---|---|
| `split()` | Splits a string into an array. |
| `concat()` | Joins two or more strings together. |

## 6. Other Useful String Methods and Properties

| Method / Property | Description |
|---|---|
| `length` | Returns the number of characters in a string. |
| `repeat()` | Repeats a string a specified number of times. |
| `padStart()` | Adds characters to the beginning until a specified length is reached. |
| `padEnd()` | Adds characters to the end until a specified length is reached. |
| `toString()` | Converts a value into a string. |

---

## Important Notes

1. Strings are immutable in JavaScript. String methods do not modify the original string; they return a new string or another value.
2. String indexes start from `0`.
3. The `length` property counts the number of UTF-16 code units, not necessarily visible characters.
4. `split()` is particularly useful when converting strings into arrays.

## Recommended Learning Order

1. `toUpperCase()` and `toLowerCase()`
2. `trim()`
3. `includes()`
4. `startsWith()` and `endsWith()`
5. `slice()` and `substring()`
6. `replace()` and `replaceAll()`
7. `split()`
8. `indexOf()` and `lastIndexOf()`
9. `charAt()` and `at()`
10. `padStart()` and `padEnd()`

**Backend Development Note:** Pay particular attention to `trim()`, `toLowerCase()`, `includes()`, `replace()`, `split()`, and `startsWith()`. These are useful when validating user input, processing emails, handling usernames, formatting data, and working with text received from API requests.