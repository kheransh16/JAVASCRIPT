function generateInvoice() {

    let name = document.getElementById("cname").value.trim();
    let number = document.getElementById("cnumber").value.trim();
    let product = document.getElementById("product").value.trim();
    let productId = document.getElementById("productId").value.trim();
    let SGST = document.getElementById("SGST").value.trim();
    let CGST = document.getElementById("CGST").value.trim();
    let qty = Number(document.getElementById("qty").value);
    let price = Number(document.getElementById("price").value);

    if (!name || !product || qty <= 0 || price <= 0) {
        alert("Please fill all fields correctly!");
        return;
    }

    let total = qty * price;

    document.getElementById("invoice").innerHTML = `
        <h2>Invoice</h2>
        <hr>
        <p><b>Customer:</b> ${name}</p>
        <p><b>Customer Number:</b> ${number}</p>
        <p><b>Product:</b> ${product}</p>
        <p><b>productId:</b> ${productId}</p>
        <p><b>SGST:</b> ${SGST}</p>
        <p><b>CGST:</b> ${CGST}</p>
        <p><b>Quantity:</b> ${qty}</p>
        <p><b>Price:</b> ₹${price.toFixed(2)}</p>
        <hr>
        <h3>Total: ₹${total.toFixed(2)}</h3>
    `;
}

function downloadPDF() {

    let name = document.getElementById("cname").value.trim();
    let cnumber = document.getElementById("cnumber").value.trim();
    let product = document.getElementById("product").value.trim();
    let productId = document.getElementById("productId").value.trim();
    let SGST = document.getElementById("SGST").value.trim();
    let CGST = document.getElementById("CGST").value.trim();
    let qty = Number(document.getElementById("qty").value);
    let price = Number(document.getElementById("price").value);
    let total = parseInt(qty * price);

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();



    doc.setFontSize(20);
    doc.text("INVOICE", 80, 10);
    doc.setFontSize(12);
    doc.text('Name :- ' + name, 20, 20)
    doc.text('cnumber :- ' + cnumber, 20, 30)
    doc.text('Product :- ' + product, 20, 40)
    doc.text('productId :- ' + productId, 20, 50)
    doc.text('SGST :- ' + productId, 20, 60)
    doc.text('CGST :- ' + productId, 20, 70)
    doc.text('Qty :- ' + qty, 20, 80)
    doc.text('price :- ' + price, 20, 90)
    doc.setFontSize(20);
    doc.text('Total Price :- ' + total, 20, 110)

    doc.save("invoice.pdf");
}

