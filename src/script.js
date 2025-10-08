const urlInput = document.getElementById("urlInput");
const addBookmarkButton = document.getElementById("addBtn");
const deleteAllButton = document.getElementById("deleteAllBtn");
const bookmarkList = document.getElementById("bookmarkList");


const invalidURLErrorMessage = "Please enter a valid URL (http:// or https://).";

//URL tester to ensure valid format
const isValidUrl = (url) => {
    const pattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w- .\/?%&=]*)?$/;
    return pattern.test(url);
};

//Event listener for adding bookmark

addBookmarkButton.addEventListener("click", () => {
    const url = urlInput.value.trim();
    if(isValidUrl(url)){
        const bookmarkItem = document.createElement("li");
        bookmarkItem.classList.add("bookmark-item");
        bookmarkItem.innerHTML = `<a href=${url} target="_blank">
                                    ${url}
                                  </a>
                                  <div class="buttons">
                                    <button class="edit">Edit</button>
                                    <button class="delete">Delete</button>
                                  </div>
                                `;
        bookmarkList.appendChild(bookmarkItem);
        urlInput.value = "Enter URL here...";
        addEditBookmarkListener(bookmarkItem);
        addDeleteBookmarkListener(bookmarkItem);
    }else{
        alert(invalidURLErrorMessage)
    }
});

deleteAllButton.addEventListener("click", () => {
    while(bookmarkList.firstChild){
        bookmarkList.removeChild(bookmarkList.firstChild)
    }
});

//event listener to select all text in the input when clicked into
urlInput.addEventListener('focus', () => urlInput.select());

//event listener for the edit button. works for individual links in the library
const addEditBookmarkListener = (bookmarkItem) => {
    const editButton = bookmarkItem.querySelector(".edit");
    const bookmarkLink = bookmarkItem.querySelector("a");

    editButton.addEventListener("click", () => {
        const newURL = prompt("Edit the URL:",
            bookmarkLink.getAttribute("href"));
        if (newURL && isValidUrl(newURL)){
            bookmarkLink.setAttribute("href", newURL);
            bookmarkLink.innerHTML = newURL;
        }else if (newURL){
            alert(invalidURLErrorMessage)
        }
    })
};

//event listener for the delete individual button. works for individual links in the library
const addDeleteBookmarkListener = (bookmarkItem) =>{
    const deleteButton = bookmarkItem.querySelector(".delete");
    deleteButton.addEventListener("click", () => {
        bookmarkItem.remove();
    });
};