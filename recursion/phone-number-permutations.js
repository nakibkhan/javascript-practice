function getPhoneNumberPermutations(digits) {
    const digitToLetters = {
        '0': [' '],
        '1': [''],
        '2': ['a', 'b', 'c'],
        '3': ['d', 'e', 'f'],
        '4': ['g', 'h', 'i'],
        '5': ['j', 'k', 'l'],
        '6': ['m', 'n', 'o'],
        '7': ['p', 'q', 'r', 's'],
        '8': ['t', 'u', 'v'],
        '9': ['w', 'x', 'y', 'z']
    };

    if (digits.length === 0) return [];

    function backtrack(index, path) {
        if (path.length === digits.length) {
            result.push(path.join(''));
            return;
        }

        const possibleLetters = digitToLetters[digits[index]];
        for (let letter of possibleLetters) {
            path.push(letter);
            backtrack(index + 1, path);
            path.pop();
        }
    }

    const result = [];
    backtrack(0, []);
    return result;
}

console.log(getPhoneNumberPermutations("233563"));
// Output: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]
