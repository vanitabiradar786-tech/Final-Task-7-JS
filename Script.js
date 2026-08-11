let api = document.querySelector(".api");
// Task 1
/*fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <h3>${c.title}</h3>
            <img src="${c.image}" width="100">
            <p>Price: $${c.price}</p>
            <p>Category: ${c.category}</p>
            <p>Rating: ${c.rating.rate}</p>
            <hr>
        `;
    });
});

// Task 2

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <p>Title: ${c.title}</p>
            <p>Description: ${c.description.slice(0, 50)}</p>
            <p>Price: $${c.price}</p>
            <hr>
        `;
    });
});

// Task 3

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <div>
                <p>Product: ${c.title}</p>
                <p>Price: $${c.price}</p>
                <p>Category: ${c.category}</p>
                <img src="${c.image}" width="100">
            </div>
        `;
    });
});

// Task 4

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        let img = document.createElement("img");
        img.src = c.image;
        img.width = 100;
        api.append(img);
    });
});

// Task 5

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <p>Title: ${c.title}</p>
            <p>Category: ${c.category}</p>
            <p>Price: $${c.price}</p>
            <hr>
        `;
    });
});

// Task 6

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <h3>${c.title}</h3>
            <img src="${c.image}" width="100">
            <p>Description: ${c.description}</p>
            <p>Category: ${c.category}</p>
            <p>Price: $${c.price}</p>
            <p>Rating: ${c.rating.rate}</p>
            <hr>
        `;
    });
});

// Task 7

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <p>Product: ${c.title}</p>
            <p>Rating: ${c.rating.rate}</p>
            <p>Reviews: ${c.rating.count}</p>
            <hr>
        `;
    });
});

// Task 8

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <p>Title: ${c.title}</p>
            <p>Description: ${c.description.slice(0, 20)}</p>
            <hr>
        `;
    });
});

// Task 9

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <h3>${c.title}</h3>
            <button>Buy for $${c.price}</button>
            <hr>
        `;
    });
});

// Task 10
*/
fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    data.forEach(c => {
        api.innerHTML += `
            <img src="${c.image}" width="150">
            <h3>Title: ${c.title}</h3>
            <p>Category: ${c.category}</p>
            <p>Description: ${c.description}</p>
            <p>Price: $${c.price}</p>
            <p>Rating: ${c.rating.rate}</p>
            <p>Reviews: ${c.rating.count}</p>
            <button>BUY NOW</button>
            <hr>
        `;
    });
});
