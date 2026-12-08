function longestCommonPart(strs) {
    let word = strs[0];
    let result = "";

    for (let i = 0; i < word.length; i++) {
        for (let j = i + 2; j <= word.length; j++) {
            let part = word.slice(i, j);
            let count = 0;

            for (let k = 0; k < strs.length; k++) {
                if (strs[k].includes(part)) {
                    count++;
                }
            }

            if (count == strs.length && part.length > result.length) {
                result = part;
            }
        }
    }

    return result;
}

console.log(longestCommonPart(["цветок", "поток", "хлопок"]));
console.log(longestCommonPart(["собака", "гоночная машина", "машина"]));