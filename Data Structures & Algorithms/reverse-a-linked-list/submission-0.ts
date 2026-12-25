/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode | null {
        let rnode=head
        let nhead=head
        let lnode=null
        while(rnode!=null){
            const tempnode=rnode
             rnode=rnode.next
            tempnode.next=lnode
            lnode=tempnode     
        }
        return lnode
    }
}
