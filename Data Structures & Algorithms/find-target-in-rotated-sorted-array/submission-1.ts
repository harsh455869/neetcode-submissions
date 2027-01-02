class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {

        let l = 0;
        let r = nums.length-1
        while (l <= r) {
            let mid = Math.floor((l + r) / 2)
            console.log(mid)
            if(nums[mid]==target) return mid
            if (nums[l] <= nums[mid]) {
                if (target >= nums[l] && target < nums[mid]) {
                    r = mid - 1;
                }
                else {
                    l = mid + 1
                }

            }
            else {
                if (target > nums[mid] && target <= nums[r]) {
                    l = mid + 1;
                } else {
                    r = mid - 1;
                }
            }
        }
      return -1;


    }
}
