import { Product } from "@/components/product"
import { Reviews } from "@/components/reviews"
import { Suspense } from "react";

export default function ProductReviews(){
    return (
        <div>
            <h1>Product reviews</h1>

            <Suspense fallback={ <p>loading product .....</p> }>
                <Product /> 
            </Suspense>
            
            <Suspense fallback={ <p>loading reviews  .....</p>}>
                <Reviews />
            </Suspense>
        </div>
    )
}