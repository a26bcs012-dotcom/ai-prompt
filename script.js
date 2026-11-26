
// Get HTML Elements
const role = document.getElementById("role");
const task = document.getElementById("task");
const context = document.getElementById("context");
const constraints = document.getElementById("constraints");
const format = document.getElementById("format");

const output = document.getElementById("output");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const sampleBtn = document.getElementById("sampleBtn");


// Generate Prompt Function
generateBtn.addEventListener("click", function () {

    // Get Input Values
    const roleValue = role.value.trim();
    const taskValue = task.value.trim();
    const contextValue = context.value.trim();
    const constraintsValue = constraints.value.trim();
    const formatValue = format.value;

    // Validate Required Fields
    if (!roleValue || !taskValue) {
        alert("Please enter at least the Role and Task!");
        return;
    }

    // Create Prompt
    let prompt = `Act as ${roleValue}.

Your Task:
${taskValue}

Context:
${contextValue || "No additional context provided."}

Constraints:
${constraintsValue || "No specific constraints."}

Output Format:
${formatValue || "Choose the most suitable format."}

Please provide a clear, accurate, well-organized,
and easy-to-understand response.
`;

    // Display Generated Prompt
    output.value = prompt;

});


// Copy Prompt Function
copyBtn.addEventListener("click", async function () {

    if (!output.value.trim()) {
        alert("Please generate a prompt first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(output.value);
        alert("Prompt copied successfully!");
    } catch (error) {
        // Fallback for browsers where clipboard access is unavailable
        output.focus();
        output.select();

        const copied = document.execCommand("copy");

        if (copied) {
            alert("Prompt copied successfully!");
        } else {
            alert("Unable to copy. Please copy the text manually.");
        }
    }

});


// Clear All Fields Function
clearBtn.addEventListener("click", function () {

    role.value = "";
    task.value = "";
    context.value = "";
    constraints.value = "";
    format.value = "";

    output.value = "";

});


// Sample Prompt Function
sampleBtn.addEventListener("click", function () {

    role.value = "Expert Computer Science Teacher";

    task.value = "Explain Artificial Intelligence with examples.";

    context.value =
        "I am a first-year college student learning about AI.";

    constraints.value =
        "Use simple English, avoid complex technical terms, and provide real-world examples.";

    format.value = "Bullet Points";

    // Generate the sample prompt
    generateBtn.click();

});
