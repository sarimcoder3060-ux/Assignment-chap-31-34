//Chapter 31-34

//Question1:
var today = new Date()
console.log(today)

//Question2:
var currentMonth = new Date().getMonth()
console.log(currentMonth)

//Question3:
var currentDay = new Date().getDay()
if (currentDay == 0) {
    console.log("Mon")
}else if (currentDay == 1) {
    console.log("Tue")
}else if (currentDay == 2) {
    console.log("Thu")
}else if (currentDay == 3) {
    console.log("Fri")
}else if (currentDay == 4) {
    console.log("Sat")
}else if (currentDay == 5) {
    console.log("Sun")
}else if (currentDay == 6) {
    console.log("Wed")
}

//Question4:
if (currentDay == 0) {
    console.log("Its fun day")
}else if (currentDay == 1) {
    console.log("Its fun day")
}else {
    console.log("Not a fun day")
}

//Question5:
var days = new Date().getDate()
if (days < 16) {
    console.log("First fifteen days of the month")
}else {
    console.log("Last fifteen days of the month")
}