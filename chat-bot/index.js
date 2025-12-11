import openai from './config/openai.js'
import readlineSync from 'readline-sync'
import colors from 'colors'
async function main() {
  console.log(colors.bold.green('welcome to the chatbot'))
   console.log(colors.bold.green('you can start chatting'))

   while(true){
    const userInput = readlineSync.question(colors.yellow('you: '))
      if (userInput.toLowerCase() === "exit") {
      console.log(colors.green("Bot: Goodbye!"));
      break;
    }
    try {
      // call the API with user input
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo', 
        messages: [{role: 'user', content: userInput}],
      })
      // get completionText/ document
      const completionText = completion.choices[0].message.content
       console.log(colors.green("Bot: ") + completionText + "\n");
      
    }
    catch (error){
      console.error(colors.red(error))
    }
   }
}

main();
