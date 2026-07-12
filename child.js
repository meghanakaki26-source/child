document.getElementById("childForm").addEventListener("submit", function(e){
  e.preventDefault();

  // Collect form data
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let phone = document.getElementById("phone").value;
  let father = document.getElementById("father").value;

  let childData = `Name: ${name}\nAge: ${age}\nPhone: ${phone}\nFather: ${father}`;

  // Clear previous QR
  document.getElementById("qrcode").innerHTML = "";

  // Generate QR code
  new QRCode(document.getElementById("qrcode"), {
    text: childData,
    width: 200,
    height: 200
  });

  // Show info below QR
  let infoBox = document.getElementById("childInfo");
  infoBox.classList.remove("d-none");
  infoBox.innerText = childData;
});
