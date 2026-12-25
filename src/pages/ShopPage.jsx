import React from "react";
import { useSearchParams } from "react-router-dom";

import ShopCategories from "../components/Shop/ShopCategories";
import ProductCategories from "../components/Shop/ProductCategories";
import ShopFilter from "../components/Shop/ShopFilter";
import ShopSort from "../components/Shop/ShopSort";
import ShopCard from "../components/Shop/ShopCard";

import "../styles/ShopPage.css";

const ShopPage = () => {

    const [searchParams] = useSearchParams();

    const selectedDepartment = searchParams.get("mainCategory");

    return (
        <>

            {!selectedDepartment ? (

                <ShopCategories />

            ) : (

                <>
                    <ProductCategories />

                    <ShopSort />

                    <div className="shop-main-layout">
                        <ShopFilter />
                        <ShopCard />
                    </div>
                </>

            )}

        </>
    );
};

export default ShopPage;