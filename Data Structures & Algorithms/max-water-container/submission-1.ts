class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
       let left=0;
       let right=heights.length-1
       let maxmul=0
       while(left<right){
        let mul=(right-left)*(Math.min(heights[left],heights[right]))
        maxmul=Math.max(maxmul,mul)
        if(heights[left]<heights[right]){
            left++
        }
        else{
            right--
        }
       }
       return maxmul
    }
}
