let products = [
    'Арбуз',
    'Книга',
    'Кофе',
    'Яблоки',
    'Сахар',
    'Молоко',
    'Макароны',
];

const productsList = document.getElementById('productsList');
const addProductBtn = document.getElementById('addBtn');

function BubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr
}


function displayProducts() {
    productsList.innerHTML = '';
    BubbleSort(products);
    for (let i = 0; i < products.length; i++) {
        const listItem = document.createElement('li');
        listItem.textContent = `${i + 1}) ${products[i]}`;
        productsList.append(listItem);
    }
}


function addProduct() {
    const product = prompt('Введите название товара');
    
    if (product === null) {
        return;
    }
    
    if (product === '') {
        alert('Название товара не введено!');
        return;
    }

    products.push(product);
    displayProducts();
}

addProductBtn.onclick = addProduct;

displayProducts();