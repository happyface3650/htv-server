require('dotenv').config();
const projectId = 'gen-lang-client-0794843274';
const {Storage} = require('@google-cloud/storage');

async function authenticateImplicitWithAdc() {
  const storage = new Storage({
    projectId,
  });
  const [buckets] = await storage.getBuckets();
  console.log('Buckets:');

  for (const bucket of buckets) {
    console.log(`- ${bucket.name}`);
  }

  console.log('Listed all storage buckets.');
}

// import { GoogleGenAI } from "@google/genai";
const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
// Make sure to set GEMINI_API_KEY in your environment or pass it directly
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const items = {
  "Uwowo Game League of Legends Coven Ahri Halloween Cosplay Costume" : "$99.30 CAD",
  "selfila Music Sync DIY Hexagon Lights - Smart APP and Remote RGB Wall Light Hexagonal Modular Gaming Light Honeycomb Shape Panels LED Lights for Bedroom Children Room Decor (8)" : "$49.99"
}

const goals = {
  "tuition":["10000", "01012026"]
}
//in cart
async function roast(items, amount, goals) {
  const action = "if it is responsible or within budget, please say approved. if it is irresponsible, please roast me and stop me from buying it in 5 lines."; //input
  const list_of_items = []
  const list_of_goals = []
  for (const key in items){
      list_of_items.push(`${key} for ${items[key]}`);
  }

  for (const key in goals){
    list_of_goals.push(`${goals[key][0]} for ${key} by ${goals[key[1]]}`);
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `I am buying ${list_of_items}. I have a budget of ${amount} left. and I have these goals: ${list_of_goals}. ${action} `,
    maxOutputTokens: 1,
  });
  console.log(response.text);
}

//for placing order:
async function categorize(items){
  const categories = "food, fashion, entertainment, transport, travel or living";
  cost_for_each_category = {};
  for (const key in items){
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Categorize ${key} into one of the following categories: ${categories}. reply in one word. `,
      maxOutputTokens: 1,
    });

    cost_for_each_category[response.text.toLowerCase().replace(/\./g, "")] = items[key];
  }
  return cost_for_each_category;

}

//items: a dictionary mapping item to its price

//get goals and budget from backend
//get items and prices from the page
//input cost for each actegory into backend

categorize(items)
roast(items, "$13000", goals);