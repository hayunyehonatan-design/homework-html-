
window.onload = pageInitialize;

// Initialize the page
function pageInitialize() {
    mobilePrefInitialize();
    yearInitialize();
    monthInitialize();
    dayInitialize();
}

// Initialize mobile prefixes
function mobilePrefInitialize() {
    var prefs = ["050", "051", "052", "053", "054",
        "055", "056", "057", "058"];

    var mobilePref = document.getElementById("pref");

    mobilePref.innerHTML = "";

    for (var i = 0; i < prefs.length; i++) {
        var option = document.createElement("option");
        option.value = prefs[i];
        option.text = prefs[i];
        mobilePref.appendChild(option);
    }

    mobilePref.value = "052";
}

// Initialize years
function yearInitialize() {
    var bYear = document.getElementById("year");

    var currentYear = new Date().getFullYear();
    var minYear = currentYear - 122;
    var maxYear = currentYear - 15;

    bYear.innerHTML = "";

    for (var i = maxYear; i >= minYear; i--) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bYear.appendChild(option);
    }

    bYear.value = "2006";
}

// Initialize months
function monthInitialize() {
    var monthSelect = document.getElementById("month");

    monthSelect.innerHTML = "";

    for (var i = 1; i <= 12; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        monthSelect.appendChild(option);
    }

    monthSelect.value = "1";
}

// Initialize days
function dayInitialize() {
    var daySelect = document.getElementById("day");
    var oldDay = parseInt(daySelect.value) || 12;

    daySelect.innerHTML = "";

    for (var i = 1; i <= 31; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        daySelect.appendChild(option);
    }

    daySelect.value = oldDay <= 31 ? oldDay : 1;
}

// Reset validation
function resetValidationState() {

    var fields = document.querySelectorAll("#form1 input, #form1 select");

    fields.forEach(function (field) {
        field.style.borderColor = "";
    });

    var errors = [
        "fName_error",
        "lName_error",
        "email_error",
        "pass_error",
        "confirmPass_error",
        "uMobile_error",
        "day_error"
    ];

    errors.forEach(function (id) {
        var error = document.getElementById(id);

        if (error) {
            error.innerHTML = "";
        }
    });
}

// Show error
function showError(fieldId, errorId, message) {

    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);

    if (field) {
        field.style.borderColor = "red";
    }

    if (error) {
        error.innerHTML = message;
    }
}

// First name validation
function fnameOK() {

    var fName = document.getElementById("firstName");

    if (fName.value.trim().length === 0) {
        showError("firstName", "fName_error",
            "יש להזין שם פרטי");
        fName.focus();
        return false;
    }

    return true;
}

// Last name validation
function lnameOK() {

    var lName = document.getElementById("lastName");

    if (lName.value.trim().length === 0) {
        showError("lastName", "lName_error",
            "יש להזין שם משפחה");
        lName.focus();
        return false;
    }

    return true;
}

// Email validation
function emailOK() {

    var email = document.getElementById("uEmail");

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim().length === 0) {
        showError("uEmail", "email_error",
            "יש להזין כתובת Email");
        email.focus();
        return false;
    }

    if (!emailPattern.test(email.value.trim())) {
        showError("uEmail", "email_error",
            "כתובת Email אינה תקינה");
        email.focus();
        return false;
    }

    return true;
}

// Password validation
function upassOK() {

    var password = document.getElementById("uPass");

    var passwordPattern = /^[A-Za-z0-9]{6,}$/;

    if (password.value.length === 0) {
        showError("uPass", "pass_error",
            "יש להזין סיסמה");
        password.focus();
        return false;
    }

    if (!passwordPattern.test(password.value)) {
        showError("uPass", "pass_error",
            "הסיסמה חייבת להכיל לפחות 6 תווים באנגלית ובספרות בלבד");
        password.focus();
        return false;
    }

    return true;
}

// Confirm password validation
function confirmPassOK() {

    var password = document.getElementById("uPass");
    var confirmPassword = document.getElementById("confirmPass");

    if (confirmPassword.value.length === 0) {
        showError("confirmPass", "confirmPass_error",
            "יש לאמת את הסיסמה");
        confirmPassword.focus();
        return false;
    }

    if (password.value !== confirmPassword.value) {
        showError("confirmPass", "confirmPass_error",
            "הסיסמאות אינן זהות");
        confirmPassword.focus();
        return false;
    }

    return true;
}

// Mobile phone validation
function mobileOK() {

    var mobile = document.getElementById("uMobile");

    var mobilePattern = /^[0-9]{7}$/;

    if (mobile.value.length === 0) {
        showError("uMobile", "uMobile_error",
            "יש להזין מספר טלפון");
        mobile.focus();
        return false;
    }

    if (!mobilePattern.test(mobile.value)) {
        showError("uMobile", "uMobile_error",
            "מספר הטלפון חייב להכיל בדיוק 7 ספרות");
        mobile.focus();
        return false;
    }

    return true;
}

// Check leap year
function isLeapYear(uYear) {

    if (((uYear % 4 === 0) && (uYear % 100 !== 0)) ||
        (uYear % 400 === 0)) {

        return true;
    }

    return false;
}

// Birth date validation
function bdateOK() {

    var bDay = document.getElementById("day");
    var bMonth = document.getElementById("month");
    var bYear = document.getElementById("year");

    var day = parseInt(bDay.value);
    var month = parseInt(bMonth.value);
    var year = parseInt(bYear.value);

    var maxDays = 31;

    switch (month) {

        case 4:
        case 6:
        case 9:
        case 11:
            maxDays = 30;
            break;

        case 2:
            if (isLeapYear(year)) {
                maxDays = 29;
            }
            else {
                maxDays = 28;
            }
            break;
    }

    if (day > maxDays) {

        showError("day", "day_error",
            "תאריך הלידה אינו תקין");

        bDay.focus();
        return false;
    }

    return true;
}

// Main validation function
function validateForm() {

    resetValidationState();

    var fName = fnameOK();
    var lName = lnameOK();
    var email = emailOK();
    var password = upassOK();
    var confirmPassword = confirmPassOK();
    var mobile = mobileOK();
    var birthDate = bdateOK();

    return fName &&
        lName &&
        email &&
        password &&
        confirmPassword &&
        mobile &&
        birthDate;
}
