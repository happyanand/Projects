const randomNumber = Math.floor(Math.random() * 10000);
const randomNumber1 = Math.floor(Math.random() * 10000);

function generatePhoneNumber() {
    const prefix = '9'; 
    const number = Math.floor(100000000 + Math.random() * 900000000); 
    return prefix + number.toString(); 
  }

  function generateSINNumber() {
    const suffix = Math.floor(Math.random() * 9000000 + 1000000);
    return `12-${suffix}`;
  }


  function employerName() {
    const allowedChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
  
    for (let i = 0; i < 10; i++) {
      const randomIndex = Math.floor(Math.random() * allowedChars.length);
      result += allowedChars[randomIndex];
    }
  
    return result.substring(0, result.length - 5); // Same logic as Java
  }

  function getCurrentTimeInNewYork() {
    const options = {
      timeZone: 'America/New_York',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
  
    const formatter = new Intl.DateTimeFormat('en-US', options);
    const formattedTime = formatter.format(new Date());
  
    console.log("Current time in USA (Eastern Time - New York):", formattedTime);
    return formattedTime;
  }

  function parseTimeToMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(' ')) {
    throw new Error(`Invalid time format: "${timeStr}"`);
  }

  const [time, modifier] = timeStr.trim().split(' ');
  let [hours, minutes] = time.split(':').map(Number);

  if (!modifier) {
    throw new Error(`Missing AM/PM part in time: "${timeStr}"`);
  }

  const upperModifier = modifier.toUpperCase();

  if (upperModifier === 'PM' && hours !== 12) {
    hours += 12;
  } else if (upperModifier === 'AM' && hours === 12) {
    hours = 0;
  }

  return hours * 60 + minutes;
  }

function areTimesMatching(time1, time2, tolerance) {
  try {
    const t1 = parseTimeToMinutes(time1);
    const t2 = parseTimeToMinutes(time2);
    const diff = Math.abs(t1 - t2);
    return diff <= tolerance;
  } catch (e) {
    console.error('Error parsing times:', e.message);
    return false;
  }
}

function convertToMinutes(timeStr) {
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);

  if (modifier.toUpperCase() === 'PM' && hours !== 12) {
    hours += 12;
  }
  if (modifier.toUpperCase() === 'AM' && hours === 12) {
    hours = 0;
  }

  return hours * 60 + minutes;
}

function toMinutesWithDate(timeStr) {
  const now = new Date(); // today's date
  const formatted = `${now.toDateString()} ${timeStr}`;
  return new Date(formatted).getTime() / 60000; // convert ms → minutes
}

function validateTimeWithTolerance(capturedTime, smsTime, toleranceMinutes = 1) {
  const captured = toMinutesWithDate(capturedTime);
  const sms = toMinutesWithDate(smsTime);

  let diff = Math.abs(captured - sms);

  // Fix midnight rollover (23:59 → 00:02)
  if (diff > 720) diff = Math.abs(diff - 1440);

  console.log(`Captured: ${capturedTime}, SMS: ${smsTime}, Diff: ${diff} min`);

  return diff <= toleranceMinutes;
}


function getNextUSDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1); // Get next day

  const month = String(date.getMonth() + 1).padStart(2, '0'); // 0-based months
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();

  return `${month}/${day}/${year}`;
}

function getTodayDateMMDDYYYY() {
  const today = new Date();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const yyyy = today.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

function getFutureDate(daysAhead) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return `${(date.getMonth() + 1).toString().padStart(2, '0')}/` +
         `${date.getDate().toString().padStart(2, '0')}/` +
         `${date.getFullYear()}`;
}

function randomNumberr() {
  return Math.floor(Math.random() * 10000);
}

function generatePhoneNumberr() {
  return "9" + Math.floor(100000000 + Math.random() * 900000000);
}

  module.exports={parseTimeToMinutes,areTimesMatching,randomNumber1,
    randomNumber,generatePhoneNumber,generateSINNumber,convertToMinutes,validateTimeWithTolerance,
    employerName,getCurrentTimeInNewYork,getNextUSDate,getTodayDateMMDDYYYY,getFutureDate,randomNumberr,generatePhoneNumberr}
