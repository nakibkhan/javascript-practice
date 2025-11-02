// Reverse a singly linked list.
// Definition for singly-linked list.
function ListNode(val, next = null) {
    this.val = val;
    this.next = next;
}   

var reverseList = function(head) {
    let prev = null;

    let current = head;
    while (current !== null) {
        const nextTemp = current.next;
        current.next = prev;
        prev = current;
        current = nextTemp;
    }
    return prev;
};

// convert array to linked list for testing
function arrayToLinkedList(arr) {
    let head = null;
    let current = null;
    for (let val of arr) {
        if (!head) {
            head = new ListNode(val);
            current = head;
        } else {
            current.next = new ListNode(val);
            current = current.next;
        }
    }
    return head;
}

// convert linked list to array for easy result verification
function linkedListToArray(head) {
    const arr = [];
    let current = head;
    while (current) {
        arr.push(current.val);
        current = current.next;
    }
    return arr;
}

// Test the reverseList function
const list = arrayToLinkedList([1, 2, 3, 4, 5]);
const reversedList = reverseList(list);
console.log(linkedListToArray(reversedList)); // Output: [5, 4, 3, 2, 1]