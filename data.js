const defaultUsers = [

    {
        id: 1,
        name: "Joh Smith",
        email: "joh@gmail.com",
        role: "Admin",
        status: "Active"
    },

    {
        id: 2,
        name: "Sarah Wilson",
        email: "sarah@gmail.com",
        role: "Manager",
        status: "Active"
    },

    {
        id: 3,
        name: "David LLee",
        email: "david@gmail.com",
        role: "Staff",
        status: "Inactive"
    }

];


const defaultProducts = [

    {
        id: 1,
        name: "MacBook Pro",
        category: "Electronics",
        price: 2499,
        stock: 25,
        status: "In Stock"
    },

    {
        id: 2,
        name: "iPhone 17 Pro",
        category: "Electronics",
        price: 1299,
        stock: 42,
        status: "In Stock"
    },

    {
        id: 3,
        name: "AirPods Pro",
        category: "Accessories",
        price: 249,
        stock: 8,
        status: "Low Stock"
    },

    {
        id: 4,
        name: "Apple Watch",
        category: "Accessories",
        price: 599,
        stock: 0,
        status: "Out of Stock"
    }

];


const defaultOrders = [

    {
        id: "#ORD-1024",
        customer: "John Smith",
        product: "MacBook Pro",
        amount: 2499,
        status: "Completed"
    },

    {
        id: "#ORD-1023",
        customer: "Sarah Wilson",
        product: "iPhone 17 Pro",
        amount: 1299,
        status: "Pending"
    },

    {
        id: "#ORD-1022",
        customer: "David Lee",
        product: "AirPods Pro",
        amount: 249,
        status: "Completed"
    },

    {
        id: "#ORD-1021",
        customer: "Emma Davis",
        product: "Apple Watch",
        amount: 599,
        status: "Cancelled"
    }

];


function initializeData() {

    if (!localStorage.getItem("users")) {

        localStorage.setItem(
            "users",
            JSON.stringify(defaultUsers)
        );

    }


    if (!localStorage.getItem("products")) {

        localStorage.setItem(
            "products",
            JSON.stringify(defaultProducts)
        );

    }


    if (!localStorage.getItem("orders")) {

        localStorage.setItem(
            "orders",
            JSON.stringify(defaultOrders)
        );

    }

}


initializeData();