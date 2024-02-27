function getCurrentDateTime() {
    const currentTime = new Date();

    const year = currentTime.getFullYear();
    const month = padZero(currentTime.getMonth() + 1); // Months are zero-indexed
    const day = padZero(currentTime.getDate());
    const hours = padZero(currentTime.getHours());
    const minutes = padZero(currentTime.getMinutes());
    const seconds = padZero(currentTime.getSeconds());

    // Format the date and time as YYYY-MM-DD HH:MM:SS
    const formattedDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

    return formattedDateTime;
}

// Helper function to pad single digits with a leading zero
function padZero(num) {
    return num < 10 ? `0${num}` : num;
}

module.exports = getCurrentDateTime;