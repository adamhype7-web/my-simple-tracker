document.addEventListener('DOMContentLoaded', loadItems);

const itemInput = document.getElementById('itemInput');
const addButton = document.getElementById('addButton');
const itemList = document.getElementById('itemList');

addButton.addEventListener('click', addItem);

function addItem() {
    const itemText = itemInput.value.trim();
    if (itemText === '') return;

    const li = document.createElement('li');
    li.textContent = itemText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Remove';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => {
        itemList.removeChild(li);
        saveItems();
    });

    li.appendChild(deleteBtn);
    itemList.appendChild(li);
    itemInput.value = '';
    saveItems();
}

function saveItems() {
    const items = [];
    itemList.querySelectorAll('li').forEach(li => {
        items.push(li.firstChild.textContent);
    });
    localStorage.setItem('trackedItems', JSON.stringify(items));
}

function loadItems() {
    const items = JSON.parse(localStorage.getItem('trackedItems')) || [];
    items.forEach(itemText => {
        const li = document.createElement('li');
        li.textContent = itemText;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Remove';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            itemList.removeChild(li);
            saveItems();
        });

        li.appendChild(deleteBtn);
        itemList.appendChild(li);
    });
}