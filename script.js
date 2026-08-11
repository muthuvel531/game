// ==========================================
// FIREBASE CONFIG
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyDEHV0AzQaGs96iGUVzIIjriQzKtDRGZdU",
  authDomain: "contactform-be4e1.firebaseapp.com",
  databaseURL: "https://contactform-be4e1-default-rtdb.firebaseio.com/",
  projectId: "contactform-be4e1",
  storageBucket: "contactform-be4e1.appspot.com",
  messagingSenderId: "907619821351",
  appId: "1:907619821351:web:fd9a969d3f9bd41d95ab02",
  measurementId: "G-J1ER9PVX5F"
};


// ==========================================
// INITIALIZE FIREBASE
// ==========================================

firebase.initializeApp(firebaseConfig);

const database = firebase.database();


// ==========================================
// FORM ELEMENTS
// ==========================================

const form = document.getElementById("multiStepForm");

const formSteps = document.querySelectorAll(".form-step");

const nextBtns = document.querySelectorAll(".next-btn");

const prevBtns = document.querySelectorAll(".prev-btn");

const genderBtns = document.querySelectorAll(".gender");

const submitBtn = document.querySelector(
  "#multiStepForm button[type='submit']"
);


// ==========================================
// VARIABLES
// ==========================================

let currentStep = 0;

let selectedGender = "";


// ==========================================
// SHOW STEP
// ==========================================

function showStep(step) {

  formSteps.forEach((formStep, index) => {

    formStep.classList.toggle(
      "active",
      index === step
    );

  });

}


// ==========================================
// NEXT BUTTON
// ==========================================

nextBtns.forEach((button) => {

  button.addEventListener("click", () => {

    // Step 1 validation
    if (currentStep === 0) {

      const name = document
        .getElementById("name")
        .value
        .trim();

      if (!name) {

        alert("Please enter your name.");

        document.getElementById("name").focus();

        return;
      }
    }


    // Move to next step
    if (currentStep < formSteps.length - 1) {

      currentStep++;

      showStep(currentStep);

    }

  });

});


// ==========================================
// BACK BUTTON
// ==========================================

prevBtns.forEach((button) => {

  button.addEventListener("click", () => {

    if (currentStep > 0) {

      currentStep--;

      showStep(currentStep);

    }

  });

});


// ==========================================
// GENDER SELECTION
// ==========================================

genderBtns.forEach((button) => {

  button.addEventListener("click", () => {

    // Remove selected class
    genderBtns.forEach((btn) => {

      btn.classList.remove("selected");

    });


    // Select clicked button
    button.classList.add("selected");


    // Save gender
    selectedGender = button.dataset.gender;


    // Automatically move to age step
    if (currentStep < formSteps.length - 1) {

      currentStep++;

      showStep(currentStep);

    }

  });

});


// ==========================================
// FORM SUBMISSION
// ==========================================

form.addEventListener("submit", function (event) {

  event.preventDefault();


  // Get values
  const name = document
    .getElementById("name")
    .value
    .trim();

  const age = document
    .getElementById("age")
    .value
    .trim();


  // ========================================
  // VALIDATION
  // ========================================

  if (!name) {

    alert("Please enter your name.");

    currentStep = 0;

    showStep(currentStep);

    return;
  }


  if (!selectedGender) {

    alert("Please select your gender.");

    currentStep = 1;

    showStep(currentStep);

    return;
  }


  if (!age) {

    alert("Please enter your age.");

    document.getElementById("age").focus();

    return;
  }


  const ageNumber = Number(age);


  if (ageNumber < 1 || ageNumber > 120) {

    alert("Please enter a valid age between 1 and 120.");

    document.getElementById("age").focus();

    return;
  }


  // ========================================
  // DISABLE SUBMIT BUTTON
  // ========================================

  submitBtn.disabled = true;

  const originalText = submitBtn.textContent;

  submitBtn.textContent = "Submitting...";


  // ========================================
  // SAVE DATA TO FIREBASE
  // ========================================

  database.ref("users").push({

    name: name,

    gender: selectedGender,

    age: ageNumber,

    loginTime: new Date().toISOString()

  })

  .then(() => {

    // Save username locally
    localStorage.setItem(
      "username",
      name
    );


    // Success message
    alert("Registration successful!");


    // Reset form
    form.reset();


    // Reset gender
    selectedGender = "";

    genderBtns.forEach((btn) => {

      btn.classList.remove("selected");

    });


    // Reset step
    currentStep = 0;

    showStep(currentStep);


    // Restore button
    submitBtn.disabled = false;

    submitBtn.textContent = originalText;


    // Redirect
    window.location.href = "home.html";

  })

  .catch((error) => {

    console.error(
      "Firebase Error:",
      error
    );

    alert(
      "Something went wrong. Please try again."
    );


    submitBtn.disabled = false;

    submitBtn.textContent = originalText;

  });

});