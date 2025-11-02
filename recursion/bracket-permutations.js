

function bracketPermutations(openCount, closeCount, path) {
    if (path.length === n * 2)  {
        result.push(path.join(''));
        return;
    }

    if (openCount < n) {
        path.push('(');
        bracketPermutations(openCount + 1, closeCount, path);
        path.pop();
    }

    if (closeCount < openCount) {
        path.push(')');
        bracketPermutations(openCount, closeCount + 1, path);
        path.pop();
    }
}

const result = [];
const n = 3;

bracketPermutations(0, 0, []);
console.log(result);
// Output: ["((()))", "(()())", "(())()", "()(())", "()()()"]