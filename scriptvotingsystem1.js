
let poll = new Map();

const addOption = (option) => {
    if (!option || option.trim() === "") {
        return "Option cannot be empty.";
    }
    if (poll.has(option)) {
        return `Option "${option}" already exists.`;
    }
    poll.set(option, new Set());
    return `Option "${option}" added to the poll.`;
};

const vote = (option, voterId) => {
    if (!poll.has(option)) {
        return `Option "${option}" does not exist.`;
    }
    const voters = poll.get(option);
    if (voters.has(voterId)) {
        return `Voter ${voterId} has already voted for "${option}".`;
    }
    voters.add(voterId);
    return `Voter ${voterId} voted for "${option}".`;
};

const displayResults = () => {
    let result = "Poll Results:";
    for (const [option, voters] of poll) {
        result += `\n${option}: ${voters.size} votes`;
    }
    return result;
};

addOption("Turkey");
addOption("Morocco");
addOption("Spain");

vote("Turkey", "traveler1");
vote("Turkey", "traveler2");
vote("Morocco", "traveler3");

console.log(displayResults());


const optionInput = document.getElementById("optionInput");
const addButton = document.getElementById("addOptionButton");
const optionSelect = document.getElementById("optionSelect");

const voteID = document.getElementById("voteID");
const voteButton = document.getElementById("voteButton");

const addDisplay = document.getElementById("addDisplay");
const voteDisplay = document.getElementById("voteDisplay");
const results = document.getElementById("resultsList");
results.textContent = displayResults();

for (const [option] of poll) {
    const newOption = new Option(option, option);
    optionSelect.add(newOption);
}

addButton.addEventListener("click", () => {
    const option = optionInput.value.trim();
    const message = addOption(option);
    addDisplay.textContent = message;

    if (message === `Option "${option}" added to the poll.`) {
        const newOption = new Option(option, option);
        optionSelect.add(newOption);
    }

    optionInput.value = "";
    results.textContent = displayResults();
});

voteButton.addEventListener("click", () => {
    const selectedOption = optionSelect.value;
    const voter = voteID.value.trim();

    if (selectedOption === "" || voter === "") {
        voteDisplay.textContent =
            "Please select an option and enter your voter ID.";
        return;
    }

    const message = vote(selectedOption, voter);
    voteDisplay.textContent = message;
    voteID.value = "";
    results.textContent = displayResults();
});
