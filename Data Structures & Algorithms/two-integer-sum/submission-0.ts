class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map=new Map()
        for(let i=0;i<nums.length;i++){
            const diff=target-nums[i]
            if(map.has(diff)){
                const index=map.get(diff)
                const returnArray=[index,i]
                return returnArray
            }
            map.set(nums[i],i)
        }
    return []

    }
}
