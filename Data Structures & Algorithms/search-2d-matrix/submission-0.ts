class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        // let lx=0;
        // let ly=0;
        // let rx=matrix.length
        // let ry=matrix[0].length
        // if (!matrix.length || !matrix[0].length) return false;
        // while(lx<=rx && ly<=ry){
        //     let midx=(lx+rx)/2
        //     let midy=(ly+ry)/2
        //     if(matrix[midx][midy]===target){
        //         return true
        //     }
        //     else if(matrix[midx][midy]>target){
        //         rx=midx-1
        //         ry=midy
        //     }
        //     else{
        //         lx=midx+1 
        //         ly=midy
        //     }

        // }
        // return false
        if (!matrix.length || !matrix[0].length) return false;
        let l=0;
        let r=matrix.length*matrix[0].length-1
        while(l<=r){
            let mid=Math.floor((l+r)/2);
             let i=Math.floor(mid/matrix[0].length)
             let j=Math.floor(mid%matrix[0].length)
             if(matrix[i][j]===target){
                return true
             }
             else if(matrix[i][j]>target){
                r=mid-1
             }
             else{
                l=mid+1
             }
            
        }
        return false


    }
}
