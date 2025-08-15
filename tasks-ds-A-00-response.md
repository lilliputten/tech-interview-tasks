Here's the final clean version with all requested elements:

### 1. Two Sum
**Problem**: Find two numbers in an array that add up to a target value.

**Step-by-Step Explanation**:
1. Create a hash map to store numbers we've seen and their indices
2. For each number in the array:
   - Calculate the complement (target - current number)
   - Check if complement exists in hash map
   - If found, return current index and complement's index
   - If not found, store current number and its index in hash map

**Complexity**:
- Time: O(n) - Single pass through array
- Space: O(n) - Hash map storage

**JavaScript Solution**:
```javascript
function twoSum(nums, target) {
    const seen = {};
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (complement in seen) {
            return [seen[complement], i];
        }
        seen[nums[i]] = i;
    }
}

// Test cases
console.log(twoSum([2,7,11,15], 9)); // [0,1]
console.log(twoSum([3,2,4], 6));    // [1,2]
console.log(twoSum([3,3], 6));      // [0,1]
```

**Python Solution**:
```python
def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i

# Test cases
print(twoSum([2,7,11,15], 9)) # [0,1]
print(twoSum([3,2,4], 6))    # [1,2]
print(twoSum([3,3], 6))      # [0,1]
```

---

### 2. Reverse Linked List
**Problem**: Reverse a singly linked list.

**Step-by-Step Explanation**:
1. Initialize three pointers: prev (null), current (head), and next
2. Iterate through list:
   - Store next node
   - Reverse current node's pointer
   - Move prev and current pointers forward
3. Return prev (new head)

**Complexity**:
- Time: O(n) - Single pass through list
- Space: O(1) - In-place reversal

**JavaScript Solution**:
```javascript
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function reverseList(head) {
    let prev = null;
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
```

**Python Solution**:
```python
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
```

---

### 3. Valid Parentheses
**Problem**: Check if string of brackets is properly nested.

**Step-by-Step Explanation**:
1. Initialize stack and bracket mapping
2. For each character:
   - If opening bracket, push to stack
   - If closing bracket:
     - Check if matches top of stack
     - Return false if mismatch
3. Return true if stack is empty

**Complexity**:
- Time: O(n) - Single pass through string
- Space: O(n) - Stack storage

**JavaScript Solution**:
```javascript
function isValid(s) {
    const stack = [];
    const pairs = {'(': ')', '[': ']', '{': '}'};
    for (const char of s) {
        if (char in pairs) {
            stack.push(char);
        } else {
            if (stack.length === 0 || pairs[stack.pop()] !== char) {
                return false;
            }
        }
    }
    return stack.length === 0;
}

// Test cases
console.log(isValid("()[]{}")); // true
console.log(isValid("(]"));     // false
console.log(isValid("([)]"));   // false
```

**Python Solution**:
```python
def isValid(s):
    stack = []
    pairs = {'(': ')', '[': ']', '{': '}'}
    for char in s:
        if char in pairs:
            stack.append(char)
        else:
            if not stack or pairs[stack.pop()] != char:
                return False
    return len(stack) == 0

# Test cases
print(isValid("()[]{}")) # True
print(isValid("(]"))     # False
print(isValid("([)]"))   # False
```

---

### 4. Binary Search
**Problem**: Find target in sorted array.

**Step-by-Step Explanation**:
1. Initialize left and right pointers
2. While left <= right:
   - Calculate mid index
   - Return mid if match
   - Adjust left or right based on comparison
3. Return -1 if not found

**Complexity**:
- Time: O(log n) - Halving search space
- Space: O(1) - Constant space

**JavaScript Solution**:
```javascript
function binarySearch(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] === target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Test cases
console.log(binarySearch([-1,0,3,5,9,12], 9)); // 4
console.log(binarySearch([1,2,3,4], 5));      // -1
```

**Python Solution**:
```python
def binarySearch(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

# Test cases
print(binarySearch([-1,0,3,5,9,12], 9)) # 4
print(binarySearch([1,2,3,4], 5))      # -1
```

---

### 5. Fibonacci (Memoization)
**Problem**: Compute nth Fibonacci number efficiently.

**Step-by-Step Explanation**:
1. Base cases: return n if n <= 1
2. Check if n is in memo
3. If not, compute fib(n-1) + fib(n-2) and store in memo
4. Return memo[n]

**Complexity**:
- Time: O(n) - Each number computed once
- Space: O(n) - Memo storage

**JavaScript Solution**:
```javascript
function fib(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
    return memo[n];
}

// Test cases
console.log(fib(5));  // 5
console.log(fib(10)); // 55
```

**Python Solution**:
```python
def fib(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

# Test cases
print(fib(5))  # 5
print(fib(10)) # 55
```
