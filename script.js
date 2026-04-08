const API = "https://script.google.com/macros/s/AKfycbwUoLtDVTxHA4mDv5P-eUtM785qhSLgWnB2EeihBMDyq11RJvYyDXO4RuEeHdzFhBhrAA/exec";



let allData = [];

function submitForm(){
let data={
name:nam.value,
father:father.value,
village:village.value,
dob:dob.value,
passyear:passyear.value,
tshirt:tshirt.value,

guests:guests.value,
profession:profession.value,
method:method.value,
phone:phone.value,
transaction:transaction.value,
email:email.value
};

fetch(API,{method:"POST",body:JSON.stringify(data)})
.then(()=>{alert("Submitted");loadAll();});
}

function loadAll() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      allData = data.slice(1);
      render(allData);
    });
}



function render(data){
let html="";

  data.forEach(r => {
    html += `
      <div class="card ${r[12].toLowerCase()}">
        <h3>নাম: ${r[1]}</h3>
        <p style="font-weight: bold; font-size: 16px;">পিতার নাম: ${r[2]}</p>
        <p style="font-weight: bold; font-size: 16px;">📞 নাম্বার: 0${r[11]}</p>
        <p style="font-weight: bold; font-size: 16px;">🎓 সেশন: ${r[5]}</p>
        <p style="font-weight: bold; font-size: 16px;">👕টি-শার্ট: ${r[6]}</p>
        <p style="font-weight: bold; font-size: 16px;">👨‍🏫 পেশা: ${r[9]}</p>
        <p style="font-weight: bold; font-size: 16px;">🏠 গ্রাম: ${r[3]}</p>
        <p style="font-weight: bold; font-size: 16px;">🎂ফ্যামিলি সদস্য : ${r[8]}</p>

        <p style="font-weight: bold; font-size: 16px;">Status: ${r[14]}</p>
      </div>
    `;
  });

  document.getElementById("cards").innerHTML = html;
}

loadAll();