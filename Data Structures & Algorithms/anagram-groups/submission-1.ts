class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    // isAnagram(s:string,t:string):boolean{
    //     const arr=Array(26).fill(0)
    //     if(s.length!==t.length) return false
    //     for(let i=0;i<s.length;i++){
    //         const code=s.charCodeAt(i)-'a'.charCodeAt(0)
    //         arr[code]++;
    //     }
    //      for(let i=0;i<t.length;i++){
    //         const code=t.charCodeAt(i)-'a'.charCodeAt(0)
    //         arr[code]--;
    //     }
    //     for(let i=0;i<26;i++){
    //         if(arr[i]!==0){
    //             return false
    //         }
    //     }
    //     return true

    // }
    getKey(str) {
  const count = new Array(26).fill(0);

  for (let i = 0; i < str.length; i++) {
    // 'a'.charCodeAt(0) is 97, so 'a' -> 0, 'b' -> 1, ..., 'z' -> 25
    const index = str.charCodeAt(i) - 97;
    count[index]++;
  }

  // Produces a unique string like "1#1#1#0#0..." for "abc" and "cba"
  return count.join("#");
}
    groupAnagrams(strs: string[]): string[][] {
        const map=new Map<string,string[]>()
        const returnArr:string[][]=[]
        for (let i = 0; i < strs.length; i++) {
            const tempSum=this.getKey(strs[i])
          
            if(map.has(tempSum)){
                const valArr=map.get(tempSum)
                valArr.push(strs[i])
                map.set(tempSum,valArr)
            }
            else{
                map.set(tempSum,[strs[i]])
            }

        }
        for (let [key,value] of map){
            returnArr.push(value)
        }
        return returnArr;
    }
}
