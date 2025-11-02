// Create binary trees with recursion
function generateTrees(n) {
  if (n === 0) return [];
  return buildTrees(1, n);
}

function buildTrees(start, end) {

    const allTrees = [];
    if (start > end) {
        allTrees.push(null);
        return allTrees;
    }
    
    for (let i = start; i <= end; i++) {
        const leftTrees = buildTrees(start, i - 1);
        const rightTrees = buildTrees(i + 1, end);
        for (const left of leftTrees) {
            for (const right of rightTrees) {
                const root = new TreeNode(i);
                root.left = left;
                root.right = right;
                allTrees.push(root);
            }
        }
    }
    return allTrees;
}

class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

console.log(generateTrees(3)); // Output: All unique BSTs with 3 nodes