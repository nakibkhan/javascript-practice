//Decoded String at Index

function decodeAtIndex(str, k) {
    let tape = '';

    for (let char of str) {
        // If the character is a letter, append it to the tape
        if (isNaN(char)) {
            tape += char;
        } else {
            // If it's a digit, repeat the current tape
            const repeatCount = parseInt(char);
            tape = tape.repeat(repeatCount);
        }

        // return the k-th character if the tape length meets or exceeds k
        if (tape.length >= k) {
            return tape[k - 1];
        }
    }
}