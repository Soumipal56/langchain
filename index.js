// import "dotenv/config";
// import readline from "readline";
// import { ChatMistralAI } from "@langchain/mistralai";

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// const model = new ChatMistralAI({
//   model: "mistral-small-latest",
// });

// while(true){
//   const userInput = await rl.question("Ask me a question: ");
//   const response = await model.invoke(userInput);
//   console.log(response.text);
// }

// rl.close();

import "dotenv/config";
import readline from "readline";
import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage } from "langchain";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatMistralAI({
  model: "mistral-small-latest",
  apiKey: process.env.MISTRAL_API_KEY
});

const messages = []

function askQuestion() {
  rl.question("Ask me a question: ", async (userInput) => {
    messages.push(new HumanMessage(userInput));
    const response = await model.invoke(messages);

    messages.push(response);

    console.log("AI: " + response.content);

    askQuestion(); // loop again
  });
}

askQuestion();