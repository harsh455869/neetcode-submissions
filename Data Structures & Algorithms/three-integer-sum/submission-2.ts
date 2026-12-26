class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const arr = []
        let sort = nums.sort((a, b) => a - b)
        console.log(sort)
        for (let i = 0; i < sort.length - 2; i++) {

            if (i > 0 && sort[i - 1] == sort[i]) continue
            let l = i + 1
            let r = sort.length - 1;
            while (l < r) {
                let sum = sort[i] + sort[l] + sort[r]
                if (sum === 0) {

                    arr.push([sort[i], sort[l], sort[r]])
                    l++
                    r--
                    while (l < r && sort[l] === sort[l - 1]) l++;
                    while (l < r && sort[r] === sort[r + 1]) r--;
                }
                else if (sum > 0) {
                    r--
                }
                else {
                    l++
                }
            }

        }


        return arr
    }
}
