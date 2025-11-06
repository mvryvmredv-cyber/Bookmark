var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var submitBtn = document.querySelector(".sub");
var tableBody = document.getElementById("tableBody");
var alertBox = document.getElementById("alertBox");

//  المصفوفة الأساسية
var sitesList = [];

//  تحميل البيانات القديمة من localStorage عند فتح الصفحة
if (localStorage.getItem("sites") !== null) {
  sitesList = JSON.parse(localStorage.getItem("sites"));
  displaySites();
}

//  عرض البيانات في الجدول
function displaySites() {
  var cartona = "";
  for (var i = 0; i < sitesList.length; i++) {
    cartona += `
      <tr>
        <td>${i + 1}</td>
        <td>${sitesList[i].name}</td>
        <td>
          <button class="btn visit" onclick="visitSite('${sitesList[i].url}')">
            <i class="fa-solid fa-eye"></i> Visit
          </button>
        </td>
        <td>
          <button class="btn delete" onclick="deleteSite(${i})">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </td>
      </tr>
    `;
  }
  tableBody.innerHTML = cartona;
}

// إضافة موقع جديد
function addSite() {
  var nameValue = siteNameInput.value.trim();
  var urlValue = siteUrlInput.value.trim();

  // تحقق من القيم
  if (!validateName(nameValue) || !validateUrl(urlValue)) {
    showAlert();
    return;
  }

  // إنشاء كائن جديد
  var site = {
    name: nameValue,
    url: urlValue
  };

  sitesList.push(site);
  localStorage.setItem("sites", JSON.stringify(sitesList));
  displaySites();
  clearInputs();
  hideAlert();
}

//  دوال التحقق (Validation)

// اسم الموقع: يبدأ بحرف كبير + بعده 3 حروف على الأقل
function validateName(name) {
  var regex = /^[A-Z][a-zA-Z]{3,}$/;
  if (regex.test(name)) {
    siteNameInput.style.borderColor = "#28a745";
    siteNameInput.style.boxShadow = "0 0 6px #28a745";
    return true;
  } else {
    siteNameInput.style.borderColor = "red";
    siteNameInput.style.boxShadow = "0 0 6px red";
    return false;
  }
}

// لينك الموقع: لازم يبدأ بـ http أو https ويكون صيغة صحيحة
function validateUrl(url) {
  var regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
  if (regex.test(url)) {
    siteUrlInput.style.borderColor = "#28a745";
    siteUrlInput.style.boxShadow = "0 0 6px #28a745";
    return true;
  } else {
    siteUrlInput.style.borderColor = "red";
    siteUrlInput.style.boxShadow = "0 0 6px red";
    return false;
  }
}

//  مسح الحقول
function clearInputs() {
  siteNameInput.value = "";
  siteUrlInput.value = "";
  siteNameInput.style.borderColor = "";
  siteUrlInput.style.borderColor = "";
  siteNameInput.style.boxShadow = "";
  siteUrlInput.style.boxShadow = "";
}

//  حذف موقع معين
function deleteSite(index) {
  if (confirm("هل أنت متأكد أنك تريد حذف هذا الموقع؟")) {
    sitesList.splice(index, 1);
    localStorage.setItem("sites", JSON.stringify(sitesList));
    displaySites();
  }
}

//  زرار Visit
function visitSite(url) {
  window.open(url, "_blank");
}

//  ربط الزرار بالدالة
submitBtn.onclick = function () {
  addSite();
};

// تنبيه يظهر في منتصف الصفحة
function showAlert() {
  alertBox.style.display = "flex";

  // لما المستخدم يضغط بره المربع، يتقفل
  alertBox.addEventListener("click", function (e) {
    if (e.target === alertBox) {
      hideAlert();
    }
  });
}

function hideAlert() {
  alertBox.style.display = "none";
}


//  إخفاء التنبيه لما يكون كل شيء تمام
function hideAlert() {
  alertBox.style.display = "none";
  alertBox.classList.remove("show");
}