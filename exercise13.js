// 1. Get primitive values
function getPrimitiveValues(arr) {
    return arr.filter(
        item => item === null || (typeof item !== "object" && typeof item !== "function")
    );
}

// 2. Sum duplicate values
function sumDuplicateValues(arr) {
    const frequency = {};

    arr.forEach(num => {
        frequency[num] = (frequency[num] || 0) + 1;
    });

    return arr
        .filter(num => frequency[num] > 1)
        .reduce((sum, num) => sum + num, 0);
}

// 3. Rock Paper Scissor
function rockPaperScissor(playerChoice) {
    const options = ["rock", "paper", "scissor"];

    const computerChoice =
        options[Math.floor(Math.random() * options.length)];

    console.log(`Player: ${playerChoice}`);
    console.log(`Computer: ${computerChoice}`);

    if (playerChoice === computerChoice) {
        return "Draw";
    }

    if (
        (playerChoice === "rock" && computerChoice === "scissor") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissor" && computerChoice === "paper")
    ) {
        return "Win";
    }

    return "Lose";
}

// Testing
console.log(getPrimitiveValues([1, [], undefined, {}, "string", {}, []]));
console.log(sumDuplicateValues([10, 20, 40, 10, 50, 30, 10, 60, 10]));
console.log(rockPaperScissor("rock"));