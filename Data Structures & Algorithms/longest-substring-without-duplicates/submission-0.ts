class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {

        const set=new Set()
        let l=0;
        let maxsize=0
        for(let i=0;i<s.length;i++){
            while(set.has(s[i])) set.delete(s[l++])
            set.add(s[i])
            maxsize=Math.max(maxsize,i-l+1)
        }
       
        return maxsize
    }
}
