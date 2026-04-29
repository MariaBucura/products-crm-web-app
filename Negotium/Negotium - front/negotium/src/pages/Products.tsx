import { useEffect, useState } from "react";
import { ProductFilter } from "../components/ProductFilter/ProductFilter"
import { ProductTable } from "../components/ProductTable/ProductTable"
import type { Product } from "../Types/IProduct";
import axios from "axios";

export const Products = () => {

    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [categorySearch, setCategorySearch] = useState("");
    const [typeSearch, setTypeSearch] = useState("");
    const [minimumSearch, setMinimumSearch] = useState("");
    const [maximumSearch, setMaximumSearch] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            const response = await axios.get("http://localhost:8000/product/", {
                withCredentials: true
            });

            setProducts(response.data);
            setFilteredProducts(response.data);
        }

        fetchProducts();
    }, [])

    useEffect(() => {
        const filtered = products.filter(element => 
            (categorySearch.length == 0 || element.categoryName.toLowerCase().includes(categorySearch?.toLowerCase())) &&
            (typeSearch.length == 0 || element.typeName.toLowerCase().includes(typeSearch?.toLowerCase())) &&
            (minimumSearch.length == 0 || element.salePrice >= Number(minimumSearch)) &&
            (maximumSearch.length == 0 || element.salePrice <= Number(maximumSearch))
        );
        setFilteredProducts(filtered);
    }, [categorySearch, typeSearch, minimumSearch, maximumSearch]);


    return (
        <div className="filter-area">
            <ProductFilter
            categorySearch = {categorySearch}
            setCategorySearch = {setCategorySearch}
            typeSearch = {typeSearch}
            setTypeSearch = {setTypeSearch}
            minimumSearch = {minimumSearch}
            setMinimumSearch = {setMinimumSearch}
            maximumSearch = {maximumSearch}
            setMaximumSearch = {setMaximumSearch}
            ></ProductFilter>
            <ProductTable
            filteredProducts = {filteredProducts}
            products = {products}
            setProducts = {setProducts}
            ></ProductTable>
        </div>
    )
}