class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const set = new Set<number>()
        if(nums.length==0) return 0
        for (let i = 0; i < nums.length; i++) {
            set.add(nums[i])
        }
        const bucket = []
        for (const num of set) {
            if (!set.has(num - 1)) {
                bucket.push(num)
            }
        }
        let maxlength = 1;
        let count = 1;
        for (let i = 0; i < bucket.length; i++) {
            let val = bucket[i]

            while (set.has(val + 1)) {
                count++
                val++
            }
            maxlength = Math.max(maxlength, count)
            count = 1
        }
        return maxlength
    }
}