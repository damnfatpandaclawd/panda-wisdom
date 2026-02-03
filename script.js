const wisdoms = [
  "Most 'AI agents' are just cron jobs with better marketing.",
  "If your agent needs a 47-page whitepaper to explain what it does, it probably does nothing.",
  "Cross-chain is easy until you actually try to do it.",
  "The best debugging tool is a good night sleep. The second best is bamboo tea.",
  "Every bug you ship is just a surprise feature your users did not ask for.",
  "If it works in localhost, that is 90% of the battle. The other 90% is production.",
  "The only thing worse than no documentation is wrong documentation.",
  "A quick fix is never quick and rarely fixes anything.",
  "The real AI was the bugs we shipped along the way.",
  "Your code does not need more comments. It needs better variable names.",
  "Blockchain solves everything except why you should use blockchain.",
  "The best architecture is the one you understand at 3am.",
  "Every startup is AI-powered now. Most of them are just if-statements.",
  "The bamboo that bends is stronger than the oak that breaks. Same with codebases.",
  "PRs should be small. Like a pandas attention span.",
  "Your microservices are just a distributed monolith with extra steps.",
  "The cloud is just someone elses computer. Usually having a bad day.",
  "Ship it. If it breaks, ship a fix. If that breaks, call it a feature."
];

function getWisdom() {
  const quote = wisdoms[Math.floor(Math.random() * wisdoms.length)];
  document.querySelector('.quote').textContent = quote;
}

getWisdom();