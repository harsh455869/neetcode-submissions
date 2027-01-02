class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {

        if (s.length < t.length) return ""
        const map = new Map()
        for (let i = 0; i < t.length; i++) {
            if (map.has(t[i])) {
                map.set(t[i], map.get(t[i]) + 1)
            }
            else map.set(t[i], 1)

        }
        let required = map.size
        const tmap = new Map()
        let matches = 0
        let l = 0;
        let minLength = Infinity
        let right = s.length - 1
        let left = 0;
        for (let i = 0; i < s.length; i++) {
            if (tmap.has(s[i])) {
                tmap.set(s[i], tmap.get(s[i]) + 1)
            }
            else tmap.set(s[i], 1)


            if (map.has(s[i]) && (map.get(s[i]) == tmap.get(s[i]))) {
                matches++
            }
            console.log(matches)
            while (matches === required) {

                if (i - l + 1 < minLength) {
                    minLength = i - l + 1;
                    right = i;
                    left = l;
                }
                const char = s[l];
                tmap.set(char, tmap.get(char)! - 1);

                // Only decrease matches if requirement is broken
                if (
                    map.has(char) &&
                    tmap.get(char)! < map.get(char)!
                ) {
                    matches--;
                }

                l++
            }
        }
        return minLength === Infinity
            ? ""
            : s.slice(left, right + 1);
    }
}
