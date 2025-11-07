// Insert a value into a binary search tree
function insertIntoBST(root, val) {
    if (root === null) {
        return new TreeNode(val);
    }
    
    if (val < root.val) {
        root.left = insertIntoBST(root.left, val);
    } else {
        root.right = insertIntoBST(root.right, val);
    }
    
    return root;
}

class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

// Test the insertIntoBST function
let root = new TreeNode(4);
root = insertIntoBST(root, 2);
root = insertIntoBST(root, 7);
root = insertIntoBST(root, 1);
root = insertIntoBST(root, 3);

console.log(JSON.stringify(root, null, 2));