const API = "https://script.google.com/macros/s/AKfycbwUoLtDVTxHA4mDv5P-eUtM785qhSLgWnB2EeihBMDyq11RJvYyDXO4RuEeHdzFhBhrAA/exec";

let allData = [];
let isSubmitting = false;

// 🔥 Submit
function submitForm(){

  if(isSubmitting) return;

  if(nam.value.trim()=="" || phone.value.trim()=="" || tshirt.value==""){
    alert("⚠️ নাম, নাম্বার, টি-শার্ট আবশ্যক!");
    return;
  }

  isSubmitting = true;

  let btn = document.getElementById("submitBtn");
  btn.innerText = "⏳ Submitting...";
  btn.disabled = true;

  let data = {
    name: nam.value,
    father: father.value,
    village: village.value,
    dob: dob.value,
    passyear: passyear.value,
    tshirt: tshirt.value,
    guests: guests.value,
    profession: profession.value,
    method: method.value,
    phone: phone.value,
    transaction: transaction.value,
    email: email.value
  };

  fetch(API,{
    method:"POST",
    body:JSON.stringify(data)
  })
  .then(()=>{
    alert("✅ Submitted!");
    clearForm();
    loadAll();
  })
  .catch(()=>{
    alert("❌ Error!");
  })
  .finally(()=>{
    isSubmitting=false;
    btn.innerText="Submit";
    btn.disabled=false;
  });
}

// 🔥 Load
function loadAll(){
  fetch(API)
    .then(res=>res.json())
    .then(data=>{
      allData = data.slice(1).reverse();
      render(allData);
    });
}

// 🔥 Render
function render(data){
  let html="";

  data.forEach(r=>{
    let status = (r[14] || "Pending").toLowerCase();

    html += `
      <div class="card ${status}">
        <h3>নাম:${r[1] || ""}</h3>
        <p>পিতার নাম: ${r[2] || ""}</p>
        <p>গ্রাম: ${r[3] || ""}</p>
        
        <p>📞 নাম্বার: ${r[11] || ""}</p>
        <p>🎓 সেশন: ${r[5] || ""}</p>
        <p>👕 টি-শার্ট: ${r[6] || ""}</p>
        <p>👥 ফ্যামিলি সদস্য: ${r[8] || ""}</p>
        <p>👨‍🏫 পেশা: ${r[9] || ""}</p>
        <p>Status: ${r[14] || "Pending"}</p>
      </div>
    `;
  });

  cards.innerHTML = html;
}

// 🔥 Clear form
function clearForm(){
  nam.value="";
  father.value="";
  village.value="";
  dob.value="";
  passyear.selectedIndex=0;
  tshirt.selectedIndex=0;
  guests.value="";
  profession.selectedIndex=0;
  method.selectedIndex=0;
  phone.value="";
  transaction.value="";
  email.value="";
}

loadAll();