document.addEventListener("DOMContentLoaded", function () {
  const langSelect = document.getElementById("lang-select");

  if (langSelect) {
    function getCookie(lang) {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${lang}=`); //hier wird "lang" ausgescneidet und das erste Element vor und nach "lang" werden gespeichert
      console.log(parts);
      if (parts.length === 2) return parts.pop().split(";").shift(); //wird nur de oder en usw. zurückgegeben
    }

    const currentLang = getCookie("lang") || "en";
    langSelect.value = currentLang;

    langSelect.addEventListener("change", (e) => {
      const selectedLang = e.target.value;

      document.cookie = `lang=${selectedLang}; path=/; max-age=31536000`; // 1 year
      window.location.reload();
    });
  }

  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const htmlElement = document.documentElement;
  const savedTheme = localStorage.getItem("theme") || "light";

  htmlElement.setAttribute("data-theme", savedTheme);

  if (themeIcon) {
    themeIcon.innerText = savedTheme === "light" ? "🌙" : "☀️";
  }

  if (themeToggle && themeIcon) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = htmlElement.getAttribute("data-theme");
      const targetTheme = currentTheme === "light" ? "dark" : "light";

      htmlElement.setAttribute("data-theme", targetTheme);
      localStorage.setItem("theme", targetTheme);

      themeIcon.innerText = targetTheme === "light" ? "🌙" : "☀️";
    });
  }

  const cookieDialog = document.getElementById("cookie-dialog");
  const cookieOverlay = document.getElementById("cookie-overlay");

  if (cookieDialog) {
    const cookieAgreement = localStorage.getItem("cookieConsent");

    if (cookieAgreement !== "accepted") {
      cookieDialog.show();
      cookieOverlay.style.display = "block";
      document.body.style.overflow = "hidden";
    }

    const acceptBtn = document.getElementById("cookie-accept");
    const rejectBtn = document.getElementById("cookie-reject");

    if (acceptBtn) {
      acceptBtn.addEventListener("click", () => {
        localStorage.setItem("cookieConsent", "accepted");
        localStorage.setItem("theme", "light");
        cookieDialog.close();
        cookieOverlay.style.display = "none";
        document.body.style.overflow = "auto";
      });
    }

    if (rejectBtn) {
      rejectBtn.addEventListener("click", () => {
        localStorage.setItem("cookieConsent", "rejected");
        cookieDialog.close();
        cookieOverlay.style.display = "none";
        document.body.style.overflow = "auto";
      });
    }
  }

  const tabs = document.querySelectorAll(".tabs li");
  const tabContents = document.querySelectorAll(".tab-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      tabs.forEach((tab) => tab.classList.remove("is-active"));
      tab.classList.add("is-active");

      tabContents.forEach((content) => content.classList.add("is-hidden"));

      const target = document.querySelector(
        tab.querySelector("a").getAttribute("href"),
      );
      target.classList.remove("is-hidden");
    });
  });
});

const toCurrency = (price) => {
  return new Intl.NumberFormat("de-DE", {
    currency: "EUR",
    style: "currency",
  }).format(price);
};
document.querySelectorAll(".price").forEach((node) => {
  node.textContent = toCurrency(node.textContent);
});

const toDate = (date) => {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

document.querySelectorAll(".date").forEach((node) => {
  node.textContent = toDate(node.textContent);
});

const $card = document.querySelector("#card");

if ($card) {
  $card.addEventListener("click", (event) => {
    if (event.target.classList.contains("js-remove")) {
      const id = event.target.dataset.id;
      const csrf = event.target.dataset.csrf;

      fetch("/card/remove/" + id, {
        method: "delete",
        headers: {
          "X-XSRF-TOKEN": csrf,
        },
      })
        .then((res) => res.json())
        .then((card) => {
          if (card.courses.length) {
            const html = card.courses
              .map((c) => {
                return `
                    <tr>
                    <td>${c.title}</td> 
                    <td>${c.count}</td>
                    <td>${c.price}</td>
                    <td>
                        <button class="button is-small is-danger js-remove" data-id="${c.id}" data-csrf="${csrf}">Delete</button>
                    </td>
                    </tr>
                    `;
              })
              .join("");
            $card.querySelector("tbody").innerHTML = html;
            $card.querySelector(".price").textContent = toCurrency(card.price);
          } else {
            $card.innerHTML = "<p>Your cart is empty</p>";
          }
        });
    }
  });
}
