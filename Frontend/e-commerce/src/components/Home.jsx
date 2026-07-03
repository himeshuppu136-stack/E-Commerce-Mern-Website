import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Card from './Card';

const Home = () => {
    const [gender,setGender] = useState('men');
    const [page,setPage] = useState(1);
    const [products, setProducts] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        const accessCards = async (gender,page) =>{
            try {
                const res = await axios.get(`product/${gender}/${page}`);
                setProducts(res.data?.data?.docs||[]);
            } catch (error) {
                console.error("Error while fetching products ",error)
            }finally{
                setLoading(false)
            }
        }
        accessCards(gender,page);
    },[gender,page]);

    

    const handleGenderChange = (e) => {
        setGender(e.target.value);
    }
    return (
        <>
            <div className='bg-emerald-400 w-full h-10 flex justify-center items-center gap-8 '>
            <label for='gender'>Enter Gender :</label>
            <select name='gender' value={gender} onChange={handleGenderChange} className='bg-white rounded-md'>
                <option value='men'>Men</option>
                <option value="women">Women</option>
            </select>
            </div>
            <div className="">
                {
                    products?.map((product)=>( 
                        <Card
                            key={product._id}
                            name={product.name}
                            image={product.image}
                            description={product.description}
                            price={product.price}
                            productId={product._id}
                        />
                    ))
                }
            </div>
        </>
    )
}

export default Home