class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

      const arr= Array(26).fill(0);
      if(s.length!==t.length) return false
      for(let i=0;i<s.length;i++){
        let scode=s.charCodeAt(i)-97
        arr[scode]++;
      }
       for(let i=0;i<s.length;i++){     
        let tcode=t.charCodeAt(i)-97 
        arr[tcode]--
      }
      for(let i=0;i<26;i++){     
        if(arr[i]!=0) return false
      }
       return true
    }
}
