// @ts-check

class ListNode {
    /**
     * @param {unknown} val
     * @param {ListNode|null} next
     */
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

/**
 * @param {ListNode} head
 */
function reverseList(head) {
    /** @type {ListNode|null} */
    let prev = null;
    /** @type {ListNode|null} */
    let current = head;
    while (current) {
        const next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    return prev;
}

// Test case
const list = new ListNode(1, new ListNode(2, new ListNode(3)));
const reversed = reverseList(list);
console.log(reversed); // 3->2->1->null
debugger;
