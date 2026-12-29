class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        const map=new Map()
        for(let i=0;i<s1.length;i++){
           if(map.has(s1[i])){
            let val=map.get(s1[i])
            map.set(s1[i],val+1)
           }
           else{
            map.set(s1[i],1)
           }
        }
        let r=s1.length-1

        for(let i=0;i<s2.length-(s1.length-1);i++){
          
            if(map.has(s2[i])){
         
                const tmap=new Map(map)
                let p=i
             
                while(p<=r){
                    if(tmap.get(s2[p])===1){
                        tmap.delete(s2[p])
                    }
                    else if(tmap.has(s2[p])){
                        const val=tmap.get(s2[p])
                         tmap.set(s2[p],val-1)
                    }
                    else{
                        
                    }
                    p++
                }
              console.log(tmap)
                if(tmap.size==0) return true
            }
            else{
                
            }
r++;
        }
        return false
    }
}
