class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let str=""
        for(let i=0;i<strs.length;i++){
            str+=`${strs[i].length}#${strs[i]}`
        }
        return str;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const arr: string[] = []
        let i = 0
        while (i < str.length) {
            let j = str.indexOf('#', i)
            let length = Number(str.substring(i, j))
            arr.push(str.substring(j + 1, j + 1 + length))
            i = j + 1 + length
        }
        return arr
    }
}