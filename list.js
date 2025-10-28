// This is where we keep all our grocery items
var groceryItems = ['Apples', 'Bananas', 'Cheese'];
var purchasedItems = [false, false, true]; // true = bought, false = not bought

// Helper function to fix the clicking problem
function createClickHandler(itemIndex) {
    return function() {
        toggleItem(itemIndex);
    };
}

// Function to add a new item
function addItem() {
    var input = document.getElementById('newItemInput');
    var itemName = input.value;
    
    if (itemName == '') {
        alert('Please type something!');
        return;
    }
    
    // Add the new item to our lists
    groceryItems.push(itemName);
    purchasedItems.push(false);
    
    // Clear the input box
    input.value = '';
    
    // Show all items again
    showAllItems();
}

// Function to show all items
function showAllItems() {
    var list = document.getElementById('groceryList');
    var emptyMsg = document.getElementById('emptyMessage');
    
    list.innerHTML = ''; // Clear everything
    
    // Hide or show empty message
    if (groceryItems.length == 0) {
        emptyMsg.style.display = 'block';  // Show empty message
        list.style.display = 'none';       // Hide list
        updateCounter();
        return; // Stop here if no items
    } else {
        emptyMsg.style.display = 'none';   // Hide empty message
        list.style.display = 'block';      // Show list
    }
    
    // Go through each item
    for (var i = 0; i < groceryItems.length; i++) {
        var itemName = groceryItems[i];
        var isBought = purchasedItems[i];
        
        // Make a new list item
        var listItem = document.createElement('li');
        listItem.className = 'grocery-item';
        
        // If it's bought, add strikethrough
        if (isBought == true) {
            listItem.className = listItem.className + ' purchased';
        }
        
        // Put the item name and delete button inside
        listItem.innerHTML = '<span class="item-text">' + itemName + '</span><button class="delete-btn" onclick="deleteItem(' + i + ')">×</button>';
        
        // When clicked, mark as bought/unbought (but not on delete button)
        listItem.onclick = createClickHandler(i);
        
        // Add it to our list
        list.appendChild(listItem);
    }
    
    updateCounter();
}

// Function to mark item as bought or not bought
function toggleItem(itemNumber) {
    // Switch true to false, or false to true
    if (purchasedItems[itemNumber] == true) {
        purchasedItems[itemNumber] = false;
    } else {
        purchasedItems[itemNumber] = true;
    }S
    
    showAllItems();
}

// Function to delete an item completely
function deleteItem(itemNumber) {
    // Ask if they're sure
    var sure = confirm('Are you sure you want to delete "' + groceryItems[itemNumber] + '"?');
    
    if (sure == true) {
        // Remove from both arrays at the same position
        groceryItems.splice(itemNumber, 1);
        purchasedItems.splice(itemNumber, 1);
        
        // Update the display
        showAllItems();
    }
}

// Show only things we still need to buy
function showToBuyItems() {
    var list = document.getElementById('groceryList');
    var emptyMsg = document.getElementById('emptyMessage');
    
    list.innerHTML = '';
    
    // Always hide empty message in filter views
    emptyMsg.style.display = 'none';
    list.style.display = 'block';
    
    for (var i = 0; i < groceryItems.length; i++) {
        var itemName = groceryItems[i];
        var isBought = purchasedItems[i];
        
        // Only show if NOT bought
        if (isBought == false) {
            var listItem = document.createElement('li');
            listItem.className = 'grocery-item';
            listItem.innerHTML = '<span class="item-text">' + itemName + '</span><button class="delete-btn" onclick="deleteItem(' + i + ')">×</button>';
            
            listItem.onclick = createClickHandler(i);
            
            list.appendChild(listItem);
        }
    }
    
    updateCounter();
}

// Show only things we already bought
function showBoughtItems() {
    var list = document.getElementById('groceryList');
    var emptyMsg = document.getElementById('emptyMessage');
    
    list.innerHTML = '';
    
    // Always hide empty message in filter views
    emptyMsg.style.display = 'none';
    list.style.display = 'block';
    
    for (var i = 0; i < groceryItems.length; i++) {
        var itemName = groceryItems[i];
        var isBought = purchasedItems[i];
        
        // Only show if bought
        if (isBought == true) {
            var listItem = document.createElement('li');
            listItem.className = 'grocery-item purchased';
            listItem.innerHTML = '<span class="item-text">' + itemName + '</span><button class="delete-btn" onclick="deleteItem(' + i + ')">×</button>';
            
            listItem.onclick = createClickHandler(i);
            
            list.appendChild(listItem);
        }
    }
    
    updateCounter();
}

// Update the counter text
function updateCounter() {
    var total = groceryItems.length;
    var bought = 0;
    
    // Count how many are bought
    for (var i = 0; i < purchasedItems.length; i++) {
        if (purchasedItems[i] == true) {
            bought = bought + 1;
        }
    }
    
    var stillNeed = total - bought;
    var counter = document.getElementById('itemsCounter');
    counter.textContent = 'Total: ' + total + ' items (' + stillNeed + ' to buy, ' + bought + ' bought)';
}

// When page loads, set up everything
window.onload = function() {
    // Connect buttons to functions
    document.getElementById('addItemBtn').onclick = addItem;
    document.getElementById('showAllBtn').onclick = showAllItems;
    document.getElementById('showPendingBtn').onclick = showToBuyItems;
    document.getElementById('showPurchasedBtn').onclick = showBoughtItems;
    
    // Allow Enter key to add items
    document.getElementById('newItemInput').onkeypress = function(event) {
        if (event.key == 'Enter') {
            addItem();
        }
    };
    
    // Show the starting items
    showAllItems();
};