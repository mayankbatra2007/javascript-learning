// Used when we need to compare one expression against multiple possible values.
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}

// Output: Wednesday


// Important concepts:
// - case → Checks a particular value.
// - break → Stops execution of the switch.
// - default → Executes when no case matches.
// - Without break, execution falls through to the next case.