// Main JavaScript file for form validation, input handling, and UI interactions
// Converts all English digits in the document to Persian digits
function convertAllNumbersToPersian() {
  document.body.innerHTML = document.body.innerHTML.replace(/\d/g, d => ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'][d]);
}

convertAllNumbersToPersian();
// Utility functions to convert numbers between Persian and English formats

const toPersianDigits = (str) => {
  const persianDigits = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  return str.replace(/\d/g, d => persianDigits[d]);
}

const toEnglishDigits = (str) => {
  const englishDigits = ['0','1','2','3','4','5','6','7','8','9'];
  return str.replace(/[۰-۹]/g, d => englishDigits[d.charCodeAt(0) - 1776]);
}
// Validates Iranian national ID based on official checksum algorithm

function isValidIranianNationalId(code) {
  if (!/^[0-9]{10}$/.test(code)) return false;
  if (/^(\d)\1{9}$/.test(code)) return false;

  const check = +code[9];
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += (+code[i]) * (10 - i);
  }
  const remainder = sum % 11;
  return (remainder < 2) ? (check === remainder) : (check === 11 - remainder);
}
// Handles national ID input validation and error messaging
function validateNationalId() {
  const nationalIdInput = document.getElementById("national-id"); // 👈 مطمئن شو آیدی تو HTML همین باشه
  const errorSpan = document.getElementById("national-id-error");

  const persianValue = nationalIdInput.value.trim();
  const englishValue = toEnglishDigits(persianValue);

  if (englishValue !== "") {
    nationalIdInput.value = toPersianDigits(englishValue);
  }

  if (englishValue === "") {
    errorSpan.textContent = "فیلدهای ستاره‌دار نباید خالی باشند";
    return false;
  }

  if (!isValidIranianNationalId(englishValue)) {
    errorSpan.textContent = "شماره ملی معتبر نیست";
    return false;
  }

  errorSpan.textContent = "";
  return true;
}
const nationalIdInput = document.getElementById("national-id");

// Formats national ID input in real-time and enforces Persian digits
nationalIdInput.addEventListener("input", () => {
  const englishValue = toEnglishDigits(nationalIdInput.value);
  nationalIdInput.value = toPersianDigits(englishValue);
});
const emailInput = document.getElementById("e-mail");
const emailError = document.getElementById("e-mail-error");

// Email and mobile number validation with format checking
function validateEmail() {
    const value = emailInput.value.trim();
    if (value === "") {
        emailError.textContent = "فیلدهای ستاره‌دار نباید خالی باشند";
        return false;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) {
        emailError.textContent = "ایمیل معتبر نیست (مثال: user@example.com)";
        return false;
    }
    emailError.textContent = "";
    return true;
}
const mobileNumber = document.getElementById("mobile-number");
const mobileError = document.getElementById("mobile-number-error");

mobileNumber.addEventListener("beforeinput", (e) => {
  if (!e.data) return; 
  if (/\d/.test(e.data)) {
    e.preventDefault(); 
    const start = mobileNumber.selectionStart;
    const end = mobileNumber.selectionEnd;
    const val = mobileNumber.value;
    const persianNum = toPersianDigits(e.data);
    mobileNumber.value = val.slice(0, start) + persianNum + val.slice(end);
    mobileNumber.setSelectionRange(start + 1, start + 1);
  } else {
    e.preventDefault();
  }
});

function validateMobileNumber() {
  const persianValue = mobileNumber.value.trim();
  const englishValue = toEnglishDigits(persianValue);

  if (englishValue === "") {
    mobileError.textContent = "فیلدهای ستاره‌دار نباید خالی باشند";
    return false;
  }

  const regexLocal = /^09\d{9}$/;
  if (!regexLocal.test(englishValue)) {
    mobileError.textContent = "شماره موبایل معتبر نیست (مثال: 09123456789)";
    return false;
  }

  mobileError.textContent = "";
  return true;
}

function validateUserName() {
  const userNameInput = document.getElementById("user-name");
  const errorSpan = document.getElementById("user-name-error");

  const value = userNameInput.value.trim();
  const englishValue = toEnglishDigits(value);

  if (englishValue === "") {
    errorSpan.textContent = "فیلدهای ستاره‌دار نباید خالی باشند";
    return false;
  }

  if (englishValue.length < 3) {
    errorSpan.textContent = "نام کاربری باید حداقل ۳ کاراکتر باشد";
    return false;
  }

  const validCharsRegex = /^[\u0600-\u06FFa-zA-Z0-9_]+$/;
  if (!validCharsRegex.test(englishValue)) {
    errorSpan.textContent = "نام کاربری فقط می‌تواند شامل حروف فارسی، انگلیسی، اعداد و _ باشد";
    return false;
  }

  if (englishValue.startsWith("_") || englishValue.endsWith("_")) {
    errorSpan.textContent = "نام کاربری نمی‌تواند با _ شروع یا پایان یابد";
    return false;
  }

  errorSpan.textContent = "";
  return true;
}
const password = document.getElementById('password');
const passwordError = document.getElementById('password-error');

// Validates password strength and required security rules
function validatePasswordField() {
  const value = password.value.trim();

  if (value === "") {
    passwordError.textContent = "فیلدهای ستاره‌دار نباید خالی باشند";
    return false;
  }

  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (!regex.test(value)) {
    passwordError.textContent = "پسورد باید حداقل ۸ کاراکتر و شامل حرف بزرگ، حرف کوچک، عدد و کاراکتر خاص باشد";
    return false;
  }

  passwordError.textContent = "";
  return true;
}

const reEnterPassword = document.getElementById('re-password');
const rePasswordError = document.getElementById('re-password-error');

function validateReEnterPassword() {
  const passValue = password.value.trim();
  const rePassValue = reEnterPassword.value.trim();

  if (rePassValue === "") {
    rePasswordError.textContent = "فیلدهای ستاره‌دار نباید خالی باشند";
    return false;
  }

  if (rePassValue !== passValue) {
    rePasswordError.textContent = "تکرار رمز عبور با رمز عبور مطابقت ندارد";
    return false;
  }

  rePasswordError.textContent = "";
  return true;
}
       document.querySelectorAll('.toggle-password').forEach(eye=>{
        const input=eye.previousElementSibling;
        eye.addEventListener('mousedown',()=>{
            input.type='text'
        })
        eye.addEventListener('mouseup',()=>{
            input.type='password';
        })
        eye.addEventListener('mouseleave',()=>{
            input.type='password'
        })
       })
       
 const firstName = document.getElementById('name');
const lastName = document.getElementById('family');
const nameError = document.getElementById('name-error');
const familyError = document.getElementById('family-error');

function validateName() {
  const value = firstName.value.trim();

  if (value === "") {
    nameError.textContent = "";
    return true; 
  }

  if (value.length < 3) {
    nameError.textContent = "نام باید حداقل ۳ کاراکتر باشد";
    return false;
  }

  const regex = /^[\u0600-\u06FF\s]+$/;
  if (!regex.test(value)) {
    nameError.textContent = "نام فقط می‌تواند شامل حروف فارسی و فاصله باشد";
    return false;
  }

  nameError.textContent = "";
  return true;
}

function validateLastName() {
  const value = lastName.value.trim();

  if (value === "") {
    familyError.textContent = "";
    return true; 
  }

  if (value.length < 3) {
    familyError.textContent = "نام خانوادگی باید حداقل ۳ کاراکتر باشد";
    return false;
  }

  const regex = /^[\u0600-\u06FF\s]+$/;
  if (!regex.test(value)) {
    familyError.textContent = "نام خانوادگی فقط می‌تواند شامل حروف فارسی و فاصله باشد";
    return false;
  }

  familyError.textContent = "";
  return true;
}      

// Static data for provinces and cities used in dynamic select inputs
const provincesData = [
  {
    province: "آذربایجان شرقی",
    cities: [
      "تبریز", "مرند", "میانه", "اهر", "مراغه", "بناب", "جلفا",
      "هریس", "کلیبر", "سراب", "شبستر", "عجب‌شیر", "ملکان", "اسکو"
    ]
  },
  {
    province: "آذربایجان غربی",
    cities: [
      "ارومیه", "خوی", "ماکو", "بوکان", "نقده", "سلماس", "پلدشت",
      "میاندوآب", "چالدران", "سردشت", "تکاب", "شاهین‌دژ"
    ]
  },
  {
    province: "اردبیل",
    cities: [
      "اردبیل", "مشگین‌شهر", "خلخال", "بیله‌سوار", "نمین", "کوثر",
      "گرمی", "نیر"
    ]
  },
  {
    province: "اصفهان",
    cities: [
      "اصفهان", "کاشان", "نجف‌آباد", "خمینی‌شهر", "گلپایگان", "سمیرم",
      "شاهین‌شهر", "نطنز", "فریدن", "فریدون‌شهر", "برخوار", "خور و بیابانک",
      "دولت‌آباد"
    ]
  },
  {
    province: "البرز",
    cities: [
      "کرج", "نظرآباد", "اشتهارد", "طالقان", "محمدشهر"
    ]
  },
  {
    province: "ایلام",
    cities: [
      "ایلام", "دهلران", "آبدانان", "مهران", "دره‌شهر", "شیروان چرداول"
    ]
  },
  {
    province: "بوشهر",
    cities: [
      "بوشهر", "دشتستان", "گناوه", "کنگان", "دیلم", "جم", "دشتی"
    ]
  },
  {
    province: "تهران",
    cities: [
      "تهران", "ری", "پردیس", "شهریار", "اسلام‌شهر", "پاکدشت",
      "رباط‌کریم", "ورامین", "شمیرانات"
    ]
  },
  {
    province: "چهارمحال و بختیاری",
    cities: [
      "شهركرد", "بروجن", "فارسان", "لردگان", "کیار", "کبودرآهنگ"
    ]
  },
  {
    province: "خراسان جنوبی",
    cities: [
      "بیرجند", "قائن", "نهبندان", "سرایان", "سربیشه", "زیرکوه"
    ]
  },
  {
    province: "خراسان رضوی",
    cities: [
      "مشهد", "نیشابور", "سبزوار", "تربت‌حیدریه", "خواف", "فریمان",
      "درگز", "کاشمر", "رشتخوار", "قوچان", "بردسکن"
    ]
  },
  {
    province: "خراسان شمالی",
    cities: [
      "بجنورد", "شیروان", "اسفراین", "جاجرم", "گرمه"
    ]
  },
  {
    province: "خوزستان",
    cities: [
      "اهواز", "دزفول", "آبادان", "خرمشهر", "شوشتر", "بهبهان",
      "سوسنگرد", "مسجدسلیمان"
    ]
  },
  {
    province: "زنجان",
    cities: [
      "زنجان", "ابهر", "خرمدره", "طارم", "ایجرود"
    ]
  },
  {
    province: "سمنان",
    cities: [
      "سمنان", "شاهرود", "دامغان", "مهدی‌شهر", "گرمسار"
    ]
  },
  {
    province: "سیستان و بلوچستان",
    cities: [
      "زاهدان", "زابل", "چابهار", "ایرانشهر", "سراوان", "نیک‌شهر"
    ]
  },
  {
    province: "فارس",
    cities: [
      "شیراز", "مرودشت", "کازرون", "لار", "فسا", "اقلید", "ممسنی",
      "استهبان", "جهرم"
    ]
  },
  {
    province: "قزوین",
    cities: [
      "قزوین", "بوئین‌زهرا", "آبیک", "البرز"
    ]
  },
  {
    province: "قم",
    cities: [
      "قم"
    ]
  },
  {
    province: "کردستان",
    cities: [
      "سنندج", "مریوان", "بانه", "سقز", "دیواندره"
    ]
  },
  {
    province: "کرمان",
    cities: [
      "کرمان", "رفسنجان", "جیرفت", "بافت", "سیرجان", "راور"
    ]
  },
  {
    province: "کرمانشاه",
    cities: [
      "کرمانشاه", "اسلام‌آباد غرب", "سرپل ذهاب", "قصر شیرین"
    ]
  },
  {
    province: "کهگیلویه و بویراحمد",
    cities: [
      "یاسوج", "دهدشت", "دوگنبدان"
    ]
  },
  {
    province: "گلستان",
    cities: [
      "گرگان", "گنبدکاووس", "علی‌آباد", "بندرترکمن", "رامیان"
    ]
  },
  {
    province: "گیلان",
    cities: [
      "رشت", "لاهیجان", "آستارا", "تالش", "فومن"
    ]
  },
  {
    province: "لرستان",
    cities: [
      "خرم‌آباد", "دورود", "کوهدشت", "ازنا", "الیگودرز"
    ]
  },
  {
    province: "مازندران",
    cities: [
      "ساری", "بابلسر", "چالوس", "بابل", "نور", "قائم‌شهر"
    ]
  },
  {
    province: "مرکزی",
    cities: [
      "اراک", "خمین", "دلیجان", "شازند"
    ]
  },
  {
    province: "هرمزگان",
    cities: [
      "بندرعباس", "قشم", "بندر لنگه", "بستک", "میناب"
    ]
  },
  {
    province: "همدان",
    cities: [
      "همدان", "ملایر", "نهاوند", "کبودرآهنگ"
    ]
  },
  {
    province: "یزد",
    cities: [
      "یزد", "مهریز", "اردکان", "اشکذر"
    ]
  }
];
const provinceSelect=document.getElementById('province')
const citySelect=document.getElementById('city')
function addOption(selectElement,value,text,selected=false){
    const option=
    document.createElement('option');
    option.value=value;
    option.textContent=text;
    option.selected=selected;
    selectElement.appendChild(option);
}
addOption(provinceSelect,'','لطفا استان را انتخاب کنید',true,true);
provincesData.forEach(province=>{
    addOption(provinceSelect,province.province,province.province)
})
addOption(citySelect,'','لطفا ابتدا استان را انتخاب کنید',true,true);
provinceSelect.addEventListener('change',(event)=>{
    const selectedProvince=event.target.value;
    citySelect.innerHTML='';
    if(!selectedProvince){addOption(citySelect,'','لطفا ابتدا استان را انتخاب کنید',true,true);
        return;
    }
    const province=provincesData.find(p=>p.province===selectedProvince);
    const cities=province?province.cities:[];

    addOption(citySelect,'','لطفا شهر را انتخاب کنید',true);
    cities.forEach(city=>{
        addOption(citySelect,city,city);
    })
})
const addressInput = document.getElementById('address');

addressInput.addEventListener('beforeinput', (e) => {
  if (e.data && /\d/.test(e.data)) {
    e.preventDefault(); 
    const start = addressInput.selectionStart;
    const end = addressInput.selectionEnd;
    const val = addressInput.value;
    const persianNum = toPersianDigits(e.data);
    addressInput.value = val.slice(0, start) + persianNum + val.slice(end);
    addressInput.setRangeText(persianNum,start,end,'end');
  }
});


addressInput.addEventListener('blur', () => {
  const englishValue = toEnglishDigits(addressInput.value);
  console.log("برای ذخیره:", englishValue);
});

// Handles form submission, validation flow, and confirmation popup logic
document.querySelector(".submitt").addEventListener("click", function (e) {
  e.preventDefault(); 

  let isValid = true;
  let firstErrorField = null;

  if (!validateNationalId()) { isValid = false; firstErrorField = firstErrorField || nationalIdInput; }
  if (!validateMobileNumber()) { isValid = false; firstErrorField = firstErrorField || mobileNumber; }
  if (!validateEmail()) { isValid = false; firstErrorField = firstErrorField || emailInput; }
  if (!validateUserName()) { isValid = false; firstErrorField = firstErrorField || userNameInput; }
  if (!validatePasswordField()) { isValid = false; firstErrorField = firstErrorField || password; }
  if (!validateReEnterPassword()) { isValid = false; firstErrorField = firstErrorField || reEnterPassword; }
  if (!validateName()) { isValid = false; firstErrorField = firstErrorField || firstName; }
  if (!validateLastName()) { isValid = false; firstErrorField = firstErrorField || lastName; }

  if (!isValid) {
    firstErrorField.focus(); 
    return; 
  }

  const popup = document.getElementById("popup-overlay");
  popup.style.display = "flex";

  resetPopup();
});


  const popupOverlay = document.getElementById('popup-overlay');
  const popupSuccess = document.getElementById('popup-success');
  const timerEl = document.getElementById('timer');
  const resendBtn = document.getElementById('resend-btn');
  const resendMobile = document.getElementById('resend');
  const popupTitle = document.getElementById('popup-title');
  const codeInput = document.getElementById('code');
  const codeError = document.getElementById('code-error');

let timerDuration = 120;
let timerInterval;

function startTimer() {
    clearInterval(timerInterval);
    timerDuration = 120;
    const timerEl = document.getElementById('timer');
    const resendBtn = document.getElementById('resend-btn');
    const codeError = document.getElementById('code-error');

    resendBtn.style.display = 'none';
    timerEl.style.display = 'block';
    codeError.textContent = '';

    timerInterval = setInterval(() => {
        if (timerDuration <= 0) {
            clearInterval(timerInterval);
            timerEl.style.display = 'none';
            resendBtn.style.display = 'block';
        } else {
            let minutes = Math.floor(timerDuration / 60);
            let seconds = timerDuration % 60;
            timerEl.textContent = toPersianDigits(`${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`);
            timerDuration--;
        }
    }, 1000);
}
resendBtn.addEventListener('click', () => {

  codeInput.value = '';
    
    codeError.textContent = "رمز جدید ارسال شد";

    startTimer();
});


let isMobile = true; 

resendMobile.addEventListener('click', () => {

  isMobile = !isMobile;

    if (isMobile) {
        popupTitle.textContent = "لطفا رمز ارسال شده به موبایل را وارد کنید";
        resendMobile.textContent = "ارسال رمز به ایمیل";
    } else {
        popupTitle.textContent = "لطفا رمز ارسال شده به ایمیل را وارد کنید";
        resendMobile.textContent = "ارسال رمز به شماره موبایل";
    }

    codeInput.value = '';
    codeError.textContent = '';

    startTimer();
});

  document.getElementById('continue').addEventListener('click', () => {
    popupOverlay.style.display = 'none';
    popupSuccess.style.display = 'none';
    clearInterval(timerInterval);
  });

  document.getElementById('confirm').addEventListener('click', () => {
    if (codeInput.value.trim() === '') {
      codeError.textContent = "لطفا رمز را وارد کنید";
      codeInput.focus();
      return;
    }
    codeError.textContent = '';
    clearInterval(timerInterval);
    popupOverlay.style.display = 'none';
    popupSuccess.style.display = 'flex';
  });

  document.getElementById('cancel').addEventListener('click', () => {
    popupOverlay.style.display = 'none';
    clearInterval(timerInterval);
  });

function resetPopup() {
    const popupTitle = document.getElementById('popup-title');
    const codeInput = document.getElementById('code');
    const codeError = document.getElementById('code-error');
    const timerEl = document.getElementById('timer');
    const resendBtn = document.getElementById('resend-btn');

    popupTitle.textContent = "لطفا رمز ارسال شده به ایمیل را وارد کنید";
    codeInput.value = "";
    codeError.textContent = "";
    timerEl.style.display = "block";
    resendBtn.style.display = "none";
    startTimer();
}
codeInput.addEventListener('input', () => {

  codeInput.value = codeInput.value.replace(/[^0-9۰-۹]/g, '').slice(0, 6);
});
codeInput.addEventListener('input', () => {
    let val = codeInput.value;

    val = val.replace(/[^0-9۰-۹]/g, '');

    val = val.slice(0, 6);

    val = toPersianDigits(val.replace(/[۰-۹]/g, d => d.charCodeAt(0)-1776));

    codeInput.value = val;
});