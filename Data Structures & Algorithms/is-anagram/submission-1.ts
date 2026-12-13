class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

        const map=new Map()
        
        if(s.length!==t.length) return false
        for(let i=0;i<s.length;i++){
            if(map.has(s[i])){
                let val=map.get(s[i]);
                map.set(s[i],val+1)
            }
            else{
                 map.set(s[i],1)
            }
        }
        for(let i=0;i<s.length;i++){
            if(map.has(t[i])){
                let val=map.get(t[i]);
                map.set(t[i],val-1)
            }
            else{
                return false
            }
        }
        for(let [key,value] of map){
            if(value!=0){
                return false
            }
        }
        return true
    }
}
