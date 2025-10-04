function countCharacters(S) {
    let countA = 0;
    let countD = 0;
    for (let ch of S) {
        if (ch === "A") {
            countA++;
        }
        if (ch === "D") {
            countD++;
        }
    } 
    return [countA, countD];
}
console.log(countCharacters("AbADd"));


function countVowel(S) {
    let vowels = "aeiouAEIOU";
    let count = 0;
    for (let ch of S) {
        if (vowels.includes(ch)) {
            count++;
        }
    }
    return count;
}
console.log(countVowel("Prebytes"));


function findLength(S) {
    let count = 0;
    for (const _ of S) {
        count += 1;
    }
    return count;
}
console.log(findLength("CDQPO"));


function findWinner(S) {
    let aCount = 0;
    let dCount = 0;
    for (const ch of S) {
        if (ch === 'A') aCount += 1;
        else if (ch === 'D') dCount += 1;
    }
    if (aCount > dCount) return "Aditya";
    if (dCount > aCount) return "Danish";
    return "Draw";
}
console.log(findWinner("ADDAAADDDDD"));
console.log(findWinner("ADDAAADD"));
console.log(findWinner("ADDAAAA"));


function joinStrings(S, P) {
    return S + P;
}
console.log(joinStrings("Hello", "World"));
console.log(joinStrings("Prep", "bytes"));


function String_Match (S1, S2) {
    if (S1 === S2) {
        return "YES";
    }else {
        return "NO";
    }
}
console.log(String_Match("Prepbytes", "Prepbytes"));
console.log(String_Match("Hello", "World"));


function splitString(str) {
    return str.split(" ");
}
console.log(splitString("I am Utkarsh raj"));


function Replace(S, pattern, text) {
    return S.split(pattern).join(text);
}
console.log(Replace("Hi, I am You. You Prebytes", "You", "Prebytes"));