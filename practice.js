/*Convert every uppercase letter to lowercase*/

/*let str = "aDFSFedfgDFfdg";
let bigletters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let smallletters = "abcdefghijklmnopqrstuvwxyz";
let newstr = "";

for (let i = 0; i <= str.length - 1; i++) {
    let found = false;

    for (let j = 0; j <= bigletters.length - 1; j++) {

        if (str[i] == bigletters[j]) {
            newstr += smallletters[j];
            found = true;
            break;
        }

    }
    if (!found) {
        newstr += str[i];
    }
}

console.log(newstr);*/








/*count the number of vowels in a string*/

/*let str = " hi my name is Ashish Rawat";
let vowels = "AEIOUaeiou";
let count = 0;

for (let i = 0; i <= str.length - 1; i++) {
    for (let j = 0; j <= vowels.length - 1; j++) {
        if (str[i] == vowels[j]) {
            count++;
        }
    }

}

console.log(count);*/







/*count uppercase and lowercase seperately*/

/*let str = "OH WoW! Hi my name is Ashish Rawat , I am learning JAVASCRIPT";

let uppercasechar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowercasechar = "abcdefghijklmnopqrstuvwxyz";

let countupper = 0;
let countlower = 0;

for (let i = 0; i <= str.length - 1; i++) {
    for (let j = 0; j <= uppercasechar.length - 1; j++) {
        if (str[i] == uppercasechar[j]) {
            countupper++;
        }
        if (str[i] == lowercasechar[j]) {
            countlower++;
        }

    }
}
console.log(`there are ${countupper} upppercase characters`);
console.log(`there are ${countlower} lowercase characters`);*/








/*reverse a string*/
/*let str = "good morning";
let newstr = ""

for (let i = str.length - 1; i >= 0; i--) {
    newstr += str[i];
}
console.log(newstr);*/









/*check whether string is palindrome or not*/
/*let str = "racecar";
let newstr = "";

for (let i = str.length - 1; i >= 0; i--) {
    newstr += str[i]
}
if (str == newstr) {
    console.log(`${str} is a palindrome`)
}
else {
    console.log(`${str} is not a palindrome`)
}*/







/*print each character on a new line*/
/*let str = "zxcvbnm";

let newstr = "";

for (let i = 0; i <= str.length - 1; i++) {
    newstr += str[i] + "\n";
}
console.log(newstr);*/











/*find the first repeated character */
/*let str = "ashish";
function repeat() {
    for (let i = 0; i <= str.length - 1; i++) {
        for (let j = i + 1; j <= str.length - 1; j++) {
            if (str[i] == str[j]) {
                console.log(str[i]);
                return;

            }

        }

    }
}
repeat(str);*/










/*removing space*/
/*let str = "my name is ashish rawat";
let newstr = "";

for (let i = 0; i <= str.length - 1; i++) {
    if (str[i] == " ") {
        newstr += "";
    }
    else {
        newstr += str[i];
    }
}

console.log(newstr);*/











/*count how many times a specific character appears*/

/*let str = "my name is ashish rawat";
let character = "a";
let count = 0

for (let i = 0; i <= str.length - 1; i++) {
    if (str[i] == character) {
        count++;
    }
}
console.log(`the count of ${character} is ${count}`);*/








/*Remove all occurrences of a given character.*/

/*let str = "hi my name is ashish rawat";
let newstr = "";
let removechar = "a";

for (let i = 0; i <= str.length - 1; i++) {
    if (str[i] == removechar) {
        newstr += "";
    }
    else {
        newstr += str[i];
    }
}

console.log(newstr);*/











/*Swap the case of every letter.*/

/*let str = "HI My NaMe iS AshIsh RaWat";
let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lower = "abcdefghijklmnopqrstuvwxyz";
let newstr = "";

for (let i = 0; i <= str.length - 1; i++) {
    let ch = str[i];
    for (let j = 0; j <= upper.length - 1; j++) {
        if (ch == upper[j]) {
            ch = lower[j];


        }
        else if (ch == lower[j]) {
            ch = upper[j];

        }


    }
    newstr += ch;
}

console.log(newstr);*/







/*let str = "saaahhilll";
let newstr = "";


function rep() {
    for (let i = 0; i <= str.length - 1; i++) {
        if (str[i] == str[i + 1]){
            continue;

        }
        else if (str[i] != str[i + 1]) {
            newstr += str[i];

        }

    }

    console.log(newstr);

}


rep();*/











/*let str = "SaaHhiILLa";
let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let sum = 0;
function index() {
    for (let i = 0; i <= str.length - 1; i++) {
        for (let j = 0; j <= upper.length - 1; j++) {
            if (str[i] == upper[j]) {

                sum += i;




            }
        }
    }
    console.log(sum);
}
index();*/








/*let str = "AbcccDDdeffghIiJjKk";
let sum = 0;
let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

for (let i = 0; i <= str.length - 1; i++) {
    for (let j = 0; j <= upper.length - 1; j++) {
        if (str[i] == str[i + 1] && str[i] == upper[j]) {
            sum += i + i + 1;
        }
    }

}

console.log(sum);*/






/*favonacci series*/

let favonacci = [1, 2, 3, 5, 8, 13, 21];
let favonacci2 = [1, 2, 3, 4, 5, 6, 7, 8, 88];
let found = false;
function checkk(para, result) {
    for (let i = 0; i <= para.length - 3; i++) {
        if (para[i] + para[i + 1] == para[i + 2]) {
            result = `${para} is a favonacci series`;
        }
        else if (para[i] + para[i + 1] != para[i + 2]) {
            result = `${para} is not a favonacci series`;
        }
    }
    console.log(result);
}
checkk(favonacci);












/*Find the character that appears the most.*/

/*let mystr = "my naame is a aaaashissh rawat ";
let maxchar = "";
let maxcount = 0;
function mac(str) {


    for (let i = 0; i <= str.length - 1; i++) {
        let count = 0;
        for (let j = 0; j <= str.length - 1; j++) {

            if (str[i] == str[j]) {
                count++;

            }
        }
        if (count > maxcount) {
            maxcount = count;
            maxchar = str[i];
        }


    }

    console.log(`${maxchar} appeared the most`);
}



mac(mystr);*/











/*Remove duplicate characters.*/

/*let mystr = "racecarashishrawatsahil";


function remdup(str) {

    let newstr = "";
    for (let i = 0; i <= str.length - 1; i++) {
        let found = false;

        for (let j = 0; j <= i - 1; j++) {
            if (str[i] == str[j]) {
                newstr += "";
                found = true;

                break;



            }



        }
        if (!found) {
            newstr += str[i];
        }
    }
    console.log(newstr);
}
remdup(mystr);*/











/*Check whether two strings are anagrams.*/
/*let mystr1 = "ronaldo";
let mystr2 = "rolando";

function anamgrams(str1, str2) {


    for (let i = 0; i <= str1.length - 1; i++) {
        let found = false;
        for (let j = 0; j <= str2.length - 1; j++) {
            if (str1.length == str2.length && str1[i] == str2[j]) {
                found = true;
            }


        }
        if (!found) {
            console.log(`not anamgram`);
            return;
        }

    }

    console.log(`anamgram`);
}

anamgrams(mystr1, mystr2);*/












/*compress consecutive characters*/

/*let mystr = "aaaabbbbbbcccddefffggg";

function compress(str) {
    let newstr = "";

    for (let i = 0; i <= str.length - 1; i++) {
        let count = 0;
        for (let j = 0; j <= str.length - 1; j++) {
            if (str[i] == str[j]) {
                count++;


            }
        }
        if (str[i] == str[i - 1]) {
            newstr += "";
        }
        else if (str[i] != str[i - 1]) {
            newstr += str[i] + count;
        }
    }
    console.log(newstr);
}


compress(mystr);*/










/*Find the longest sequence of the same character.*/

/*let mystr = "aabbbbccddddddeeed";

function seq(str) {
    let maxcount = 0;
    let char;
    for (let i = 0; i <= str.length - 1; i++) {

        let count = 0;

        for (let j = i; j <= str.length - 1; j++) {
            if (str[i] == str[j]) {
                count++;
            }
            else {
                break;
            }


        }
        if (count > maxcount) {
            maxcount = count;
            char = str[i];
        }
    }
    console.log(`maxcount=${maxcount}`);
    console.log(`char=${char}`);

}
seq(mystr);*/










/*Print all duplicate characters.*/
/*let mystr = "hi my name is ashish rawat i am learning to solve problems in programming";

function dup(str) {
    let newstr = ""
    for (let i = 0; i <= str.length - 1; i++) {
        let found = false;
        for (let j = 0; j <= str.length - 1; j++) {
            if (i != j && str[i] == str[j]) {
                newstr += str[i] + "\n";
                found = true;
                break;
            }
        }
        if (!found) {
            continue;
        }
    }
    console.log(newstr);
}

dup(mystr);*/








