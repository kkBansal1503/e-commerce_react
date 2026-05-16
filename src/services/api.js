import axios from "axios";

const API_URL = "https://dummyjson.com/products";

export const fetchProducts = async () => {

    try {

        const response = await axios.get(API_URL);

        return response.data.products.map(product => ({

            id: product.id,

            name: product.title,

            image: product.thumbnail,

            price: product.price,

            description: product.description,

            slug: product.title
                .toLowerCase()
                .replaceAll(" ", "-")

        }));

    }
    catch (error) {

        console.log(error);

        return [];
    }
};