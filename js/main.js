
var productName = document.getElementById('ProductName');
var productPrice = document.getElementById('ProductPrice');
var productCategory = document.getElementById('ProductCategory');
var productDesc = document.getElementById('ProductDesc');
var productsContainerID = document.getElementById('productsContainerID');



var productsContainer ;
if (localStorage.getItem('products') == null) {
    productsContainer = [];
}else {
    productsContainer = JSON.parse(localStorage.getItem('products'));
    displayProducts();
}


function addProduct() {
    var product = {
        name: productName.value,
        price: productPrice.value,
        category: productCategory.value,
        desc: productDesc.value
    }

    productsContainer.push(product);
    localStorage.setItem('products', JSON.stringify(productsContainer));
    console.log(productsContainer);
    // clearData();
    displayProducts();
    
}

function clearData() {
    productName.value = '';
    productPrice.value = '';
    productCategory.value = '';
    productDesc.value = '';
}

function deleteProduct(index) {
    productsContainer.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(productsContainer));
    displayProducts();
}

function searchProduct() {
    var searchInput = document.getElementById('searchInput').value;
    var cartoona = '';

    for (var i = 0; i < productsContainer.length; i++) {
        if (productsContainer[i].name.toLowerCase().includes(searchInput.toLowerCase())) {
            cartoona += `
            <tr>
                <th scope="row">${i+1}</th>
                <td>${productsContainer[i].name}</td>
                <td>${productsContainer[i].price}</td>
                <td>${productsContainer[i].category}</td>
                <td>${productsContainer[i].desc}</td>
                <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
                <td><button onclick="updateProduct(${i})" class="btn btn-warning">Update</button></td>
            </tr>`;
        }
    }

    productsContainerID.innerHTML = cartoona;
}

function updateProduct(index) {
    productName.value = productsContainer[index].name;
    productPrice.value = productsContainer[index].price;
    productCategory.value = productsContainer[index].category;
    productDesc.value = productsContainer[index].desc;

    productsContainer.splice(index, 1);
    displayProducts();
}



function displayProducts() {
    var cartoona = '';

    for (var i = 0; i < productsContainer.length; i++) {
        cartoona += `
        <tr>
            <th scope="row">${i+1}</th>
            <td>${productsContainer[i].name}</td>
            <td>${productsContainer[i].price}</td>
            <td>${productsContainer[i].category}</td>
            <td>${productsContainer[i].desc}</td>
            <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
            <td><button onclick="updateProduct(${i})" class="btn btn-warning">Update</button></td>
        </tr>`;
    }

    productsContainerID.innerHTML= cartoona;
}