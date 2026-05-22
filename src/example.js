// This file intentionally contains linting violations
// to demonstrate the ESLint workflow

const unusedVariable = "I am not used anywhere"
var message = "Hello, world!"

function greet(name) {
    console.log("Greeting: " + name)
    const unusedInner = 42
    return "Hi " + name
}

greet("Alice")
