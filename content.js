// Get all divs inside #record_list with data-user
const records = document.querySelectorAll("#record_list div[data-user]");

// Extract all data-user values
const userIds = Array.from(records).map(el => el.getAttribute("data-user"));

console.log(userIds);