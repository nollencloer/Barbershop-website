// =========================
// File: js/calendar.js
// Dynamic Booking Calendar
// =========================
// ----- DOM Elements -----
// Grab every HTML element the script needs once, up front, by its id.
// (calendar grid, month label, prev/next buttons, time slot area, booking form fields, message box)
 const calendarGrid = document.getElementById("calendarGrid");
 const calendarMonthLabel = document.getElementById("calendarMonthLabel");
 const prevMonthBtn = document.getElementById("prevMonthBtn");
 const nextMonthBtn = document.getElementById("nextMonthBtn");
 const selectedDateText = document.getElementById("selectedDateText");
 const timeSlots = document.getElementById("timeSlots");
 const bookingForm = document.getElementById("bookingForm");
 const customerName = document.getElementById("customerName");
 const customerService = document.getElementById("customerService");
 const selectedTimeInput = document.getElementById("selectedTimeInput");
 const bookingMessage = document.getElementById("bookingMessage");
//  ----- Calendar State -----
// varibales that change as the user interacts:
// currentMonth/currentYear = month being displayed, selectedDate = clicked day (or null),
// selected Time = clicked time slot (" if none")
const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDate = null;
let selectedTime = "";
// ----- Time Slot Data -----
// The shop's hours as list of bookable times: one list for Mon-Fri, one for Saturday.
// Sunday has no list because the shop is closed.
const weekdaySlots = [
    "9:00AM",
    "10:00AM",
    "11:00AM",
    "1:00PM",
    "2:00PM",
    "3:00PM",
    "4:00PM",
    "5:00PM",
];
const saturdaySlots = [
    "10:00AM",
    "11:00AM",
    "12:00PM",
    "1:00PM",
    "2:00PM",
    "3:00PM",
];
// ----- Booked Appointments (Sample Data) -----
// Example data for practice
// Format {"YYYY-MM-DD" : ["time", "time"] }. Lives in memory only, so resets on page refresh.
const bookedAppointments = {
    "2026-03-28" : ["10:00AM", "2:00PM"],
    "2026-03-29" : [],
};
// ----- Helper Functions -----
// Small reuseable functions for names, dates, formatting, and open/closed checks.
const getMonthName = (monthIndex) => {
    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    return monthNames[monthIndex];
};
const formatDateKey = (year, month, day) => {
    const safeMonth = String(month + 1).padStart(2, "0");
    const safeDay = String(day).padStart(2, "0");
    return `${year}-${safeMonth}-${safeDay}`;
};
const formatReadableDate = (year, month, day) => {
    const date = new Date(year, month, day);
    return date.toDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
};