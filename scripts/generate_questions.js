import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Generators for Veg Truth
const VegTruthTemplates = [
    "What is your weirdest habit regarding {noun}?",
    "Have you ever lied about {topic}?",
    "Who is your favorite {person_type}?",
    "What is a secret you hid from {person}?",
    "Have you ever {action} in public?",
    "What is the most childish thing you do with {object}?",
    "What is your favorite {entertainment}?",
    "Have you ever broken {object} and blamed someone else?",
    "What is the funniest dream you've ever had about {topic}?",
    "Who is the messiest person {context}?",
    "If you were a {animal}, what would you do?",
    "What is the worst gift you ever received from {person}?",
    "When was the last time you cried over {topic}?"
];

const VegDareTemplates = [
    "Do {number} jumping jacks.",
    "Sing '{song}' loudly.",
    "Talk like a {character} for the next {number} rounds.",
    "Balance a {object} on your head for {time}.",
    "Do a funny dance for {time}.",
    "Speak in a {voice_type} voice for the next round.",
    "Don't blink for {time}.",
    "Act like a {animal}.",
    "Spin around {number} times and walk straight.",
    "Hold your breath for {time}.",
    "Walk backwards for {time}.",
    "Make a funny face and hold it for {time}."
];

const SpicyTruthTemplates = [
    "Who was your first {romantic_interest}?",
    "What's the most embarrassing {digital_action} you've ever sent?",
    "Have you ever stalked {person_type} on social media?",
    "What is the most awkward date you've been on with {person_type}?",
    "Who in this room would you {romantic_action} if you had to?",
    "What is your biggest turn-off in {context}?",
    "What is the meanest thing you've ever said to {person}?",
    "Do you have a crush on {person_type} right now?",
    "What is a rumor that was spread about you regarding {topic}?",
    "What is your biggest regret concerning {topic}?",
    "Have you ever kissed a {person_type}?",
    "What is your wildest fantasy involving {object}?"
];

const SpicyDareTemplates = [
    "Post a {adjective} selfie on your status.",
    "Let the group DM {person_type} from your phone.",
    "Call {person} and sing {song} to them.",
    "Show the last photo in your gallery of {topic}.",
    "Let someone look through your {app} history.",
    "Do an impression of {person} in the group.",
    "Send a voice note singing to {person_type}.",
    "Like the first {number} posts on your ex's Instagram.",
    "Exchange phones with {person} for 1 round.",
    "Eat a spoonful of {food} chosen by the group.",
    "Let the group write a status on your {social_media}.",
    "Twerk for {time}."
];

// Data banks
const nouns = ["food", "sleep", "money", "homework", "socks", "phones", "movies", "water", "shoes", "hair"];
const topics = ["love", "school", "work", "friends", "family", "food", "movies", "music", "sports", "fashion", "politics", "religion"];
const people = ["your mom", "your dad", "your boss", "your teacher", "your best friend", "your ex", "your neighbor", "a stranger", "a celebrity"];
const personTypes = ["celebrity", "friend", "stranger", "teacher", "boss", "crush", "enemy", "cousin"];
const actions = ["danced", "cried", "laughed", "screamed", "tripped", "farted", "burped", "sang", "slept"];
const objects = ["book", "spoon", "pillow", "chair", "shoe", "phone", "pencil", "bottle", "cup", "remote"];
const entertainment = ["movie", "TV show", "song", "band", "book", "game", "podcast", "YouTuber"];
const contexts = ["at school", "at work", "at home", "in public", "at a party", "in a car", "on a bus"];
const animals = ["monkey", "dog", "cat", "cow", "chicken", "lion", "tiger", "bear", "snake", "robot"]; // Robot isn't an animal but fits the slot
const characters = ["robot", "baby", "alien", "cowboy", "pirate", "ninja", "ghost", "zombie"];
const voiceTypes = ["high-pitched", "low-pitched", "whispering", "shouting", "singing", "monotone"];
const times = ["30 seconds", "1 minute", "20 seconds", "10 seconds", "2 rounds", "1 round"];
const numbers = ["5", "10", "15", "20", "3", "2"];
const songs = ["Happy Birthday", "Twinkle Twinkle", "Baby Shark", "Let It Go", "Despacito", "Old Town Road"];
const romanticInterests = ["crush", "girlfriend", "boyfriend", "ex", "date", "lover"];
const digitalActions = ["text", "DM", "email", "comment", "photo", "video", "voice note"];
const romanticActions = ["kiss", "date", "marry", "hug", "slap", "punch"];
const adjectives = ["funny", "sexy", "ugly", "scary", "weird", "cute", "gross"];
const apps = ["YouTube", "Instagram", "TikTok", "Snapchat", "Twitter", "Facebook", "browser"];
const foods = ["ketchup", "mustard", "mayo", "hot sauce", "salt", "sugar", "pepper", "vinegar"];
const socialMedia = ["Facebook", "Instagram", "Twitter", "Snapchat", "WhatsApp"];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

function generateSet(count, templates) {
    const dataset = new Set();

    while (dataset.size < count) {
        let template = getRandom(templates);
        let question = template
            .replace(/{noun}/g, () => getRandom(nouns))
            .replace(/{topic}/g, () => getRandom(topics))
            .replace(/{person}/g, () => getRandom(people))
            .replace(/{person_type}/g, () => getRandom(personTypes))
            .replace(/{action}/g, () => getRandom(actions))
            .replace(/{object}/g, () => getRandom(objects))
            .replace(/{entertainment}/g, () => getRandom(entertainment))
            .replace(/{context}/g, () => getRandom(contexts))
            .replace(/{animal}/g, () => getRandom(animals))
            .replace(/{character}/g, () => getRandom(characters))
            .replace(/{voice_type}/g, () => getRandom(voiceTypes))
            .replace(/{time}/g, () => getRandom(times))
            .replace(/{number}/g, () => getRandom(numbers))
            .replace(/{song}/g, () => getRandom(songs))
            .replace(/{romantic_interest}/g, () => getRandom(romanticInterests))
            .replace(/{digital_action}/g, () => getRandom(digitalActions))
            .replace(/{romantic_action}/g, () => getRandom(romanticActions))
            .replace(/{adjective}/g, () => getRandom(adjectives))
            .replace(/{app}/g, () => getRandom(apps))
            .replace(/{food}/g, () => getRandom(foods))
            .replace(/{social_media}/g, () => getRandom(socialMedia));

        dataset.add(question);
    }

    return Array.from(dataset);
}

const questions = {
    Veg: {
        Truth: generateSet(1000, VegTruthTemplates),
        Dare: generateSet(1000, VegDareTemplates)
    },
    Spicy: {
        Truth: generateSet(1000, SpicyTruthTemplates),
        Dare: generateSet(1000, SpicyDareTemplates)
    }
};

const fileContent = `export const questions = ${JSON.stringify(questions, null, 2)};`;

fs.writeFileSync(path.join(__dirname, '../src/data/questions.js'), fileContent);
console.log('Successfully generated 1000 questions per category!');
