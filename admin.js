const API = "https://script.google.com/macros/s/AKfycbwUoLtDVTxHA4mDv5P-eUtM785qhSLgWnB2EeihBMDyq11RJvYyDXO4RuEeHdzFhBhrAA/exec";

function loadAdmin() {
  fetch(API)
  .then(res => res.json())
  .then(data => {
    let rows = data.slice(1);
    let html = "";

    rows.forEach(r => {
      if (r[14] === "Pending") {
        html += `
          <div class="card">
               <h3>নাম: ${r[1]}</h3>
              <p>পিতার নাম: ${r[2]}</p>
              <p>📞নাম্বার: 0${r[11]}</p>
              <p>🎓ট্রান্জেক্শন : ${r[12]}</p>
              <p>পেমেন্ট মেথডঃ : ${r[10]}</p>

        
            

            <button onclick="approve(${r[0]})">Approve</button>
            <button onclick="reject(${r[0]})">Reject</button>
          </div>
        `;
      }
    });

    adminCards.innerHTML = html;
  });
}

function approve(id){
  fetch(API+"?action=approve",{method:"POST",body:JSON.stringify({id})}).then(loadAdmin);
}

function reject(id){
  fetch(API+"?action=delete",{method:"POST",body:JSON.stringify({id})}).then(loadAdmin);
}

loadAdmin();