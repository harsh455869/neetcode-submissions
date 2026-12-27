class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {

        let arr=Array(height.length).fill(0)
        let rmax=0;
        for(let i=height.length-1;i>=0;i--){
            arr[i]=rmax;
            if(height[i]>rmax) rmax=height[i]
        }
        let lmax=0;
        let totalRainWater=0;
        console.log(arr)
        for(let i=0;i<height.length;i++){
            const totalWater=Math.max(0,(Math.min(lmax,arr[i])-height[i]))
            totalRainWater+=totalWater;
            console.log(totalWater)
             if(height[i]>lmax) lmax=height[i]
        }
        return totalRainWater

    }
}
