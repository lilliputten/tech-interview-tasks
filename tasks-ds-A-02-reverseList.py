class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverseList(head):
    prev, current = None, head
    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node
    return prev


# Test case
head = ListNode(1, ListNode(2, ListNode(3)))
reversed_head = reverseList(head)
# Should print 3 2 1
while reversed_head:
    print(reversed_head.val, end=" ")
    reversed_head = reversed_head.next
