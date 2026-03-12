
document.addEventListener("DOMContentLoaded", function () {

  const allJobsSection = document.getElementById("all-container");
  const interviewSection = document.getElementById("interview-container");
  const rejectedSection = document.getElementById("reject-container");

  const emptyMessageAll = document.getElementById("empty-state");
  const emptyMessageInterview = document.getElementById("empty-interview");
  const emptyMessageRejected = document.getElementById("empty-rejected");

  const allTab = document.getElementById("tab-all");
  const interviewTab = document.getElementById("tab-interview");
  const rejectedTab = document.getElementById("tab-rejected");



  function updateStats() {

  const total = document.querySelectorAll(".card").length;
  const interviewCount = interviewSection.querySelectorAll(".card").length;
  const rejectedCount = rejectedSection.querySelectorAll(".card").length;

  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-interview").textContent = interviewCount;
  document.getElementById("stat-reject").textContent = rejectedCount;
  document.getElementById("job-count").textContent = total;


  checkEmptyInTabs();
}


  function checkEmptyInTabs() {

  const interviewCards = interviewSection.querySelectorAll(".card").length;
  const rejectedCards = rejectedSection.querySelectorAll(".card").length;
 


  if (interviewCards === 0) {
    emptyMessageInterview.classList.remove("hidden");
  } else {
    emptyMessageInterview.classList.add("hidden");
  }


  if (rejectedCards === 0) {
    emptyMessageRejected.classList.remove("hidden");
  } else {
    emptyMessageRejected.classList.add("hidden");
  }



}



  function clickInterview(card) {

    const badge = card.querySelector(".status-badge");

    if (badge) {
      badge.textContent = "Applied";
      badge.classList.remove("bg-slate-200", "text-slate-500");
      badge.classList.add("bg-teal", "text-white");
    }

    const actionButtons = card.querySelectorAll(".interview-btn, .rejected-btn");

    actionButtons.forEach(function (btn) {
      btn.classList.add("hidden");
    });

    interviewSection.appendChild(card);

    updateStats();
  }


  function clickRejected(card) {

    const badge = card.querySelector(".status-badge");

    if (badge) {
      badge.textContent = "Rejected";
      badge.classList.remove("bg-slate-200", "text-slate-500");
      badge.classList.add("bg-coral", "text-white");
    }

    const actionButtons = card.querySelectorAll(".interview-btn, .rejected-btn");

    actionButtons.forEach(function (btn) {
      btn.classList.add("hidden");
    });

    rejectedSection.appendChild(card);

    updateStats();
  }


  function clickDelete(card) {

    card.remove();

    updateStats();
  }


  function addClicks() {

    const interviewBtns = document.querySelectorAll(".interview-btn");

    interviewBtns.forEach(function (btn) {

      btn.addEventListener("click", function (e) {

        const card = e.currentTarget.closest(".card");

        if (card) {
          clickInterview(card);
        }

      });

    });


    const rejectedBtns = document.querySelectorAll(".rejected-btn");

    rejectedBtns.forEach(function (btn) {

      btn.addEventListener("click", function (e) {

        const card = e.currentTarget.closest(".card");

        if (card) {
          clickRejected(card);
        }

      });

    });


    const deleteBtns = document.querySelectorAll(".delete-btn");

    deleteBtns.forEach(function (btn) {

      btn.addEventListener("click", function (e) {

        const card = e.currentTarget.closest(".card");

        if (card) {
          clickDelete(card);
        }

      });

    });

  }


  window.switchTab = function (tab) {

    allTab.classList.remove("border-navy", "bg-navy", "text-white");
    interviewTab.classList.remove("border-navy", "bg-navy", "text-white");
    rejectedTab.classList.remove("border-navy", "bg-navy", "text-white");

    allJobsSection.classList.add("hidden");
    interviewSection.classList.add("hidden");
    rejectedSection.classList.add("hidden");

    if (tab === "all") {

      allTab.classList.add("border-navy", "bg-navy", "text-white");
      allJobsSection.classList.remove("hidden");

    } 
    else if (tab === "interview") {

      interviewTab.classList.add("border-navy", "bg-navy", "text-white");
      interviewSection.classList.remove("hidden");

    } 
    else if (tab === "rejected") {

      rejectedTab.classList.add("border-navy", "bg-navy", "text-white");
      rejectedSection.classList.remove("hidden");

    }


  };


  addClicks();
  updateStats();
  switchTab("all");

});

