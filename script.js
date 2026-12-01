// =============================================================
// 3.06 Reviews: Maple Street Bakery (STARTER)
// We build this together. Type each step as we go.
// =============================================================

const API = "https://script.google.com/macros/s/AKfycbw2GcSAHN7M24g0Pr2NDh-ODUYHViDcE6KEiI_Crhci8-jDAGx-vc4FH-WsrkQC2r20/exec";

const form = document.getElementById("review-form");
const submitButton = document.getElementById("submit-button");
const message = document.getElementById("message");
const reviewsBox = document.getElementById("reviews");
const summary = document.getElementById("summary");


// ---------------------------------------------------------------
// Helpers (already done for you)
// ---------------------------------------------------------------

// Anyone can type anything into the form, even HTML tags.
// clean() turns < and > into plain text so tags can't run on our page.
function clean(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// 4 becomes "★★★★☆"
function stars(rating) {
  const count = Math.min(5, Math.max(0, Math.round(rating) || 0));
  return "★".repeat(count) + "☆".repeat(5 - count);
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;   // "success" or "error"
}


// ---------------------------------------------------------------
// STEP 1: GET the reviews
//   async function loadReviews()
// ---------------------------------------------------------------
async function loadReviews() {
  const response = await fetch(API);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json();
}


// ---------------------------------------------------------------
// STEP 2: show the reviews on the page
//   function showReviews(reviews)
//   async function startReviews()
// ---------------------------------------------------------------
function showReviews(reviews) {
  if (reviews.length === 0) {
    summary.textContent = "";
    reviewsBox.innerHTML = "<p>No reviews yet. Be the first to leave one!</p>";
    return;
  }

  let totalRating = 0;
  reviewsBox.forEach(function (review) {
    totalRating += review.rating;
  });

  const averageRating = totalRating / reviews.length;
  summary.textContent = average + " out of 5 stars from ||" + reviews.length + " reviews";

  let html = "";
  reviews.forEach(function (review) {
    html += `<div class="review">
    <h3>${clean(review.name)}</h3>
    <span class = "stars" aria-label="${review.rating} out of 5 stars">${stars(review.rating)}</span>
    <p>${stars(review.rating)}</p>
    <p>${clean(review.text)}</p>
    <p class="date">${clean(review.date)}</p>
  </div>`;
 </article>
  });
  reviewsBox.innerHTML = html;
// ---------------------------------------------------------------
// STEP 3: POST one new review
//   async function sendReview(review)
// ---------------------------------------------------------------



// ---------------------------------------------------------------
// STEP 4: the form: check it, send it, then GET the list again
//   async function postReview(event)
// ---------------------------------------------------------------



// ---------------------------------------------------------------
// Start it up (uncomment as we finish each step)
// ---------------------------------------------------------------
// startReviews();
// form.addEventListener("submit", postReview);
