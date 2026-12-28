class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const map=new Map()
        let maxlength=0;
        let l=0
        for(let r=0;r<s.length;r++){
            if(map.has(s[r])){
                let tempv=map.get(s[r])
                map.set(s[r],tempv+1)
            }
            else{
                map.set(s[r],1)
            }
          const maxFreq = Math.max(...map.values());
          while ((r - l + 1) - maxFreq > k) {
           map.set(s[l],map.get(s[l])-1)
            l++
          }
          maxlength=Math.max(maxlength,(r-l+1))
        }
        
      
           
         
        
        return maxlength
    }
}
