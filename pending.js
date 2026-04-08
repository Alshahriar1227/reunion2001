const API = "https://script.google.com/macros/s/AKfycbwUoLtDVTxHA4mDv5P-eUtM785qhSLgWnB2EeihBMDyq11RJvYyDXO4RuEeHdzFhBhrAA/exec";

fetch(API)
.then(res => res.json())
.then(data => {
  let rows = data.slice(1);
  let html = "";

  rows.forEach(r => {
    if (r[14] === "Pending") {
      html += `
        <div class="card pending">
              <h3>নাম: ${r[1]}</h3>
              <p>পিতার নাম: ${r[2]}</p>
              <p>📞নাম্বার: 0${r[11]}</p>
              <p>🎓ট্রান্জেক্শন : ${r[12]}</p>
              <p>পেমেন্ট মেথডঃ : ${r[10]}</p>
        </div>
      `;
    }
  });

  pendingCards.innerHTML = html;
});