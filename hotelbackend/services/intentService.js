// export const detectIntent = (message) => {
//   const msg = message.toLowerCase();

//   if (msg.includes("room") || msg.includes("price") || msg.includes("available")) {
//     return "ROOM";
//   }

//   if (msg.includes("book") || msg.includes("booking")) {
//     return "BOOKING";
//   }

//   if (msg.includes("payment") || msg.includes("bill")) {
//     return "PAYMENT";
//   }

//   if (msg.includes("hotel") || msg.includes("history") || msg.includes("about")) {
//     return "HOTEL";
//   }

//   return "AI";
// };


// const intent = detectIntent(message);
// export const detectIntent = (message) => {
//   const msg = message.toLowerCase();

//   if (msg.includes("room") || msg.includes("price") || msg.includes("available")) {
//     return "ROOM";
//   }

//   if (msg.includes("book") || msg.includes("booking")) {
//     return "BOOKING";
//   }

//   if (msg.includes("payment") || msg.includes("bill")) {
//     return "PAYMENT";
//   }

//   if (msg.includes("hotel") || msg.includes("history") || msg.includes("about")) {
//     return "HOTEL";
//   }

//   return "AI"; // fallback to AI for all other messages
// };