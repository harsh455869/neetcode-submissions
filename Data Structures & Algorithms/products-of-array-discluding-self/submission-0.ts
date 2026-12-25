class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const arr=[]
        const rarr=Array(nums.length).fill(0)
        let mul=1
         for(let i=nums.length-1;i>=0;i--){
            mul=mul*nums[i]
            rarr[i]=mul
         }
         let lmul=1
        for(let i=0;i<nums.length;i++){
       
            if(i==0){
                arr.push(rarr[i+1])
            }
            else if(i==nums.length-1){
                arr.push(lmul)
            }
            else{
                arr.push(lmul*rarr[i+1])
            }
                 lmul=lmul*nums[i]
        }
        return arr
    }
}
