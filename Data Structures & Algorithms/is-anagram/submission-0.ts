class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

        const smap=new Map()
        const tmap=new Map()
        if(s.length!==t.length) return false
        for(let i=0;i<s.length;i++){
            if(smap.has(s[i])){
                let val=smap.get(s[i]);
                smap.set(s[i],val+1)
            }
            else{
                 smap.set(s[i],1)
            }
            if(tmap.has(t[i])){
                let val=tmap.get(t[i]);
                tmap.set(t[i],val+1)
            }
             else{
                 tmap.set(t[i],1)
            }
        }
        for(let [key,value] of smap){
            if(tmap.get(key)!==value){
                return false
            }
        }
        return true
    }
}
