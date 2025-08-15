// @ts-check

/**
 * @param {string} s
 */
function isValid(s) {
    const stack = [];
    const pairs = { "(": ")", "[": "]", "{": "}" };
    const openings = Object.keys(pairs);
    const closings = Object.values(pairs);
    for (const char of s) {
        if (openings.includes(char)) {
            stack.push(char);
        } else if (closings.includes(char) && pairs[stack.pop()] !== char) {
            return false;
        }
    }
    return !stack.length;
}

// Test cases
console.log(isValid("a(a)[xxx]x{x}xxx")); // true
console.log(isValid("(]")); // false
console.log(isValid("([)]")); // false
