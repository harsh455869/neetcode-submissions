class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map()
        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i])) {
                let val = map.get(nums[i]) + 1
                map.set(nums[i], val)
            }
            else {
                map.set(nums[i], 1)
            }
        }

        const arr = Array.from(
            { length: nums.length + 1 },
            () => []
        );
        for (let [key, val] of map) {
            arr[val].push(key);
        }
        const returnarr = []
        let count = k
        for (let i = arr.length - 1; i >= 0&& count > 0; i--) {
            for(let nu of arr[i]){
                returnarr.push(nu)
                count --
            }
        }
        return returnarr

    }
}
