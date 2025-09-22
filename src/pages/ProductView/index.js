
import React, { useContext } from 'react';
import { Rating } from '@mui/material';
import { useState } from "react";
import { Button } from '@mui/material';
import { useParams } from 'react-router';
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import _Swiper from '../../components/Swiper';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import { Mycontext } from '../../App';
import { MdBrandingWatermark } from "react-icons/md";
import { BiCategory } from "react-icons/bi";
import { TbCategoryPlus } from "react-icons/tb";
import { MdDescription } from "react-icons/md";
import { FcRating } from "react-icons/fc";
import { MdPriceCheck } from "react-icons/md";
import { RiDiscountPercentFill } from "react-icons/ri";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { BiSolidMemoryCard } from "react-icons/bi";
import { GiWeight } from "react-icons/gi";
import { RxFontSize } from "react-icons/rx";
import { FaRupeeSign } from 'react-icons/fa';
import { FaProductHunt } from "react-icons/fa6";

const ProductView = () => {

    const context = useContext(Mycontext);
    console.log('ProductView');
    const { id } = useParams();
    const [Btn1, setBtn1] = useState(0);
    const [product, setProduct] = useState({});
    const [reviews, setReviews] = useState([]);
    const GetProduct = async () => {

        try {
            const response = await axios.get(`${process.env.REACT_APP_SERVER_URL}/products/${id}`);
            setProduct(response?.data?.product);
        } catch (error) {
            console.log("Error in getting product", error);
        }
    }

    const GetReviews = async () => {
        try {
            const response = await axios.get(`${process.env.REACT_APP_SERVER_URL}/review/${id}`);
            setReviews(response?.data?.reviews);
        } catch (error) {
            console.log("Error in getting reviews", error);
        }
    }

    function handleRender() {
        if (Btn1 === 0)
            return <p>{product?.description}</p>

        if (Btn1 === 1)
            return <table
                style={{
                    border: '1px solid black',
                    width: '100%',

                }}
            >


                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold', whiteSpace: 'pre-wrap' }}>Product Name</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>{product?.name}</td>
                </tr>

                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Description</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', whiteSpace: 'pre-wrap', }}>{product?.description}</td>
                </tr>

                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Brand</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>{product?.brand}</td>
                </tr>

                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Price</td>
                    <td style={{ borderBottom: '1px solid black', width: '100%', padding: '15px 10px' }} className='flex justify-start items-center '><FaRupeeSign />{product?.price}</td>
                </tr>

                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Old Price</td>
                    <td style={{ width: '100%', padding: '15px 10px' }} className='flex justify-start items-center text-red-500'><FaRupeeSign /><del>{product?.oldPrice}</del></td>
                </tr>

                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Category</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>{product?.category?.name}</td>
                </tr>

                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Sub Category</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>{product?.subcategory?.subcategory}</td>
                </tr>
                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>countInStock</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>{product?.countInStock}</td>
                </tr>
                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Rating</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>{product?.rating}</td>
                </tr>

                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Discount</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }} ><span className='bg-green-500 text-white py-[2px] px-3 rounded-[20px]'>{product?.discount}% off</span></td>
                </tr>

                {
                    product?.RAM?.length > 0 &&
                    <tr>
                        <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>RAM</td>
                        <td style={{ border: '1px solid black', width: '100%', padding: '15px 10px' }} className='flex items-center gap-5'>
                            {
                                product?.RAM?.map((r, index) => {
                                    return (
                                        <div className='bg-blue-500 text-white py-[2px] px-3 rounded-[20px]'>{r}</div>
                                    )
                                })
                            }
                        </td>
                    </tr>
                }


                {
                    product?.weight?.length > 0 &&
                    <tr>
                        <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>weight</td>
                        <td style={{ border: '1px solid black', width: '100%', padding: '15px 10px' }} className='flex items-center gap-5'>
                            {
                                product?.weight?.map((w, index) => {
                                    return (
                                        <div className='bg-blue-500 text-white py-[2px] px-3 rounded-[20px]'>{w}</div>
                                    )
                                })
                            }
                        </td>
                    </tr>
                }

                {
                    product?.size?.length > 0 &&
                    <tr>
                        <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Size</td>
                        <td style={{ border: '1px solid black', width: '100%', padding: '15px 10px' }} className='flex items-center gap-5 h-full'>
                            {
                                product?.size?.map((s, index) => {
                                    return (
                                        <div className='bg-blue-500 text-white py-[2px] px-3 rounded-[20px]'>{s}</div>
                                    )
                                })
                            }
                        </td>
                    </tr>
                }


            </table>
        if (Btn1 === 2)
            return <div className='w-[100%%] flex flex-col justify-start items-start gap-5'>

                <h3 className='font-semibold text-[20px]'>Customer questions & answers</h3>
                {
                    [...reviews]?.reverse()?.map((r, index) => {
                        return <div key={index} className='w-full md:w-1/2 flex items-start justify-between bg-white text-black p-2 rounded-[10px]'>
                            <ul>
                                <li>{r?.userName}</li>
                                <li>{r?.date?.substr(0, 10)}</li>
                                <li>{r?.review}</li>
                            </ul>
                            <Rating
                                value={r?.rating}
                                precision={0.5}
                            />
                        </div>
                    })
                }
            </div>;
    }

    useEffect(() => {
        GetProduct();
        GetReviews();
    }, [id])

    return (

        <div className="flex w-full body_ mt-[60px]">

            <Sidebar />

            <div className={`${context.toggle === true ? 'active' : 'notactive'} md:w-[78%] bg-gray-200  ml-[20%] main-content p-4 flex flex-col overflow-hidden`}>
                <div className='relative top-[50px]  py-4 space shadow'>

                    <div className='flex justify-between items-start flex-wrap md:flex-nowrap  gap-8'>
                        <div className='relative w-full md:w-5/12 mb-[10px] md:mb-[150px]'>

                            <_Swiper product={product}></_Swiper>

                        </div>
                        <div className='w-full  md:w-7/12 flex flex-col items-start gap-5 '>

                            {/* <h1 className='font-bold'>{product?.name}</h1> */}
                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><FaProductHunt style={{ fontSize: '25px' }} /></span>
                                    <span>Name</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div className='font-bold'>{product?.name}</div>
                                </div>
                            </div>

                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><MdBrandingWatermark style={{ fontSize: '25px' }} /></span>
                                    <span>Brand</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div>{product?.brand}</div>
                                </div>
                            </div>

                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><BiCategory style={{ fontSize: '25px' }} /></span>
                                    <span>Category</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div>{product?.category?.name}</div>
                                </div>
                            </div>

                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><TbCategoryPlus style={{ fontSize: '25px' }} /></span>
                                    <span>Sub category</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div>{product?.subcategory?.subcategory}</div>
                                </div>
                            </div>


                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><MdDescription style={{ fontSize: '25px' }} /></span>
                                    <span>Description</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div>{product?.description}</div>
                                </div>
                            </div>


                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><FcRating style={{ fontSize: '25px' }} /></span>
                                    <span>rating</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div>{product?.rating}</div>
                                </div>
                            </div>


                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><MdPriceCheck style={{ fontSize: '25px' }} /></span>
                                    <span>old price</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div className='flex items-center'><FaIndianRupeeSign /><span><del>{product?.oldPrice}</del></span></div>
                                </div>
                            </div>

                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><MdPriceCheck style={{ fontSize: '25px' }} /></span>
                                    <span>price</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div className='flex items-center'><FaIndianRupeeSign /><span>{product?.price}</span></div>

                                </div>
                            </div>

                            <div className='flex items-center gap-20'>
                                <div className='flex items-center gap-3'>
                                    <span><RiDiscountPercentFill style={{ fontSize: '25px' }} /></span>
                                    <span>discount</span>
                                </div>
                                <div className='flex items-center gap-5'>
                                    <div>:</div>
                                    <div className='bg-[#90EE90] px-4 py-[3px] rounded-[20px]'>{product?.discount}% off</div>
                                </div>
                            </div>

                            {
                                product?.RAM?.length > 0 &&
                                <div className='flex items-center gap-20'>
                                    <div className='flex items-center gap-3'>
                                        <span><BiSolidMemoryCard style={{ fontSize: '25px' }} /></span>
                                        <span>RAM</span>
                                    </div>
                                    <div className='flex items-center gap-5'>
                                        <div>:</div>
                                        <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                                            product?.RAM?.map((ram, index) => {

                                                return (
                                                    <div key={index} className={` hover:cursor-pointer  border-[1px] border-blue-800 px-2 py-[2px] font-semibold rounded-full`}>{ram}</div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                            }

                            {
                                product?.weight?.length > 0 &&
                                <div className='flex items-center gap-20'>
                                    <div className='flex items-center gap-3'>
                                        <span><GiWeight style={{ fontSize: '25px' }} /></span>
                                        <span>weight</span>
                                    </div>
                                    <div className='flex items-center gap-5'>
                                        <div>:</div>
                                        <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                                            product?.weight?.map((w, index) => {

                                                return (
                                                    <div key={index} className={` hover:cursor-pointer  border-[1px] border-blue-800  px-2 py-[2px] font-semibold rounded-full`}>{w}</div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>

                            }

                            {
                                product?.size?.length > 0 &&
                                <div className='flex items-center gap-20'>
                                    <div className='flex items-center gap-3'>
                                        <span><RxFontSize style={{ fontSize: '25px' }} /></span>
                                        <span>size</span>
                                    </div>
                                    <div className='flex items-center gap-5'>
                                        <div>:</div>
                                        <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                                            product?.size?.map((s, index) => {

                                                return (
                                                    <div key={index} className={`hover:cursor-pointer  border-[1px] border-blue-800 px-2 py-[2px] font-semibold rounded-full`}>{s}</div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                            }

                        </div>
                    </div>

                    <div className='bg-[#f7f2ff] info mt-12 mb-12 p-10 rounded-[20px] border-2'>
                        <div className='flex items-center flex-wrap gap-5 mb-10'>
                            <Box >
                                <Button
                                    onClick={() => {
                                        setBtn1(0);
                                    }}
                                    className={`${Btn1 === 0 ? 'active' : ''} `}
                                    style={{
                                        color: 'black',
                                        fontWeight: 'bold',
                                        borderRadius: '50px',
                                        paddingLeft: '40px',
                                        paddingRight: '40px',
                                        border: '1px solid black'
                                    }}>Description</Button>
                            </Box>
                            <Box className='hidden md:block'>
                                <Button
                                    className={`${Btn1 === 1 ? 'active' : ''} hidden md:block`}
                                    onClick={() => {
                                        setBtn1(1);
                                    }}
                                    style={{
                                        color: 'black',
                                        fontWeight: 'bold',
                                        borderRadius: '50px',
                                        paddingLeft: '40px',
                                        paddingRight: '40px',
                                        border: '1px solid black'
                                    }}>Additional Info</Button>
                            </Box>
                            <Button
                                className={`${Btn1 === 2 ? 'active' : ''}`}
                                onClick={() => {
                                    setBtn1(2);
                                }}
                                style={{
                                    color: 'black',
                                    fontWeight: 'bold',
                                    borderRadius: '50px',
                                    paddingLeft: '40px',
                                    paddingRight: '40px',
                                    border: '1px solid black'
                                }}>Reviews (1)</Button>
                        </div>
                        {
                            handleRender()
                        }
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ProductView;

