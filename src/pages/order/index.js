import { Button } from "@mui/material";

import * as React from 'react';
import { FaPencil } from "react-icons/fa6";
import { Mycontext } from "../../App";
import Sidebar from "../../components/Sidebar";
import { getAll } from "../../RestApi";
import { useState } from 'react'
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import axios from "axios";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";

const Order = () => {

    const context = React.useContext(Mycontext);
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);

    const [open, setOpen] = React.useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const getProducts = async (id) => {

        const idx = orders?.findIndex((o) => o._id.toString() === id);
        setProducts(orders[idx].products);
        console.log('pro', orders[idx].products);
    }

    const getOrders = async () => {

        try {
            const response = await getAll(`${process.env.REACT_APP_SERVER_URL}/orders?all=true`)
            console.log('orders', response?.data?.orders);
            setOrders(response?.data?.orders);
        } catch (error) {
            console.log('Error in Getting orders.', error);
        }
    }

    const editOrder = async (id) => {
        try {
            const idx = orders?.findIndex((o) => o._id.toString() === id);

            if (orders[idx]?.orderStatus === 'cancelled' || orders[idx]?.orderStatus === 'delivered') {
                context.setalertBox({
                    open: true,
                    color: 'error',
                    msg: 'You can not update order status'
                })
                return;
            }

            const response = await axios.patch(`${process.env.REACT_APP_SERVER_URL}/orders/${id}`, { orderStatus: 'delivered' }, {
                withCredentials: true,
                'content-type': 'application/json'
            })
            context.setalertBox({
                open: true,
                color: 'success',
                msg: 'Update order status successfully!'
            })
            orders[idx].orderStatus = 'delivered'
        } catch (error) {
            console.log('Error in editing order', error);
            context.setalertBox({
                open: true,
                color: 'error',
                msg: error?.message
            })
        }
    }


    React.useEffect(() => {
        context.setheadershow(true);
        getOrders();
    }, [])


    return (
        <div className="flex w-full body_ mt-[60px]">

            <Sidebar />

            <div className={`${context.toggle === true ? 'active' : 'notactive'} md:w-[78%] bg-gray-200  ml-[20%] main-content p-4 flex flex-col overflow-hidden`}>

                <div className="w-[99%] bg-white mt-4 p-4 ml-[8px] rounded-[10px]">
                    <h3 className="font-semibold text-[25px] mb-4">Orders</h3>

                    <div className="w-full overflow-x-auto">
                        <table className="border border-gray-50 w-full mt-4 border-collapse">
                            <thead>
                                <tr className="bg-blue-600 text-white">
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">Order Id</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[5%] p-4">Products</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[5%] p-4">Name</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">Phone</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">Email</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[15%] p-4">Address</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[5%] p-4">Pincode</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[5%] p-4">TotalAmount</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">user id</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[5%] p-4">order status</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[5%] p-4">date</th>
                                    <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[15%] p-4">ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    orders?.map((item, index) => {

                                        return <tr className="odd:bg-gray-100 even:bg-white" key={index}>
                                            <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?._id}</td>
                                            <td onClick={() => {
                                                getProducts(item?._id)
                                                handleClickOpen();
                                            }} style={{ border: '1px solid black' }} className="w-[5%] p-4 cursor-pointer hover:text-blue-600">view products</td>
                                            <td style={{ border: '1px solid black' }} className="w-[5%] p-4">{item?.name}</td>
                                            <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.phone}</td>
                                            <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.email}</td>
                                            <td style={{ border: '1px solid black' }} className="w-[15%] p-4">{item?.landmark},{item?.street},{item?.town},{item?.state}</td>
                                            <td style={{ border: '1px solid black' }} className="w-[5%] p-4">{item?.pincode}</td>
                                            <td style={{ border: '1px solid black' }} className="w-[5%] p-4">{item?.totalamount}</td>
                                            <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.user}</td>
                                            {
                                                item?.orderStatus === 'pending' &&
                                                <td style={{ border: '1px solid black' }} className="w-[5%] p-4 text-blue-500">{item?.orderStatus}</td>
                                            }
                                            {
                                                item?.orderStatus === 'cancelled' &&
                                                <td style={{ border: '1px solid black' }} className="w-[5%] p-4 text-red-500">{item?.orderStatus}</td>
                                            }
                                            {
                                                item?.orderStatus === 'delivered' &&
                                                <td style={{ border: '1px solid black' }} className="w-[5%] p-4 text-green-500">{item?.orderStatus}</td>
                                            }
                                            <td style={{ border: '1px solid black' }} className="w-[5%] p-4">{new Date(item?.date).toLocaleDateString('en-GB', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            })}</td>

                                            <td style={{ border: '1px solid black' }} className="w-[15%] p-4">
                                                <div className="flex items-center gap-2">
                                                    <Button onClick={() => editOrder(item?._id)} style={{ backgroundColor: '#bbf7d0', minWidth: '40px' }}><FaPencil style={{ color: 'green', fontSize: '20px' }} /></Button>
                                                </div>
                                            </td>
                                        </tr>
                                    })
                                }
                            </tbody>
                        </table>

                    </div>
                </div>
            </div>
            <Dialog
                className="relative"
                maxWidth={false}
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <div onClick={handleClose} className="flex justify-center items-center absolute top-4 right-4 font-bold h-10 w-10 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full">
                    <h1 >X</h1>
                </div>
                <DialogTitle id="alert-dialog-title">
                    {"Order Products"}
                </DialogTitle>
                <DialogContent>
                    <table className="border border-gray-50 w-full mt-4 border-collapse">
                        <thead>
                            <tr className="bg-blue-600 text-white">
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">PRODUCT ID</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">PRODUCT TITLE</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">IMAGE</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">QUANTITY</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">PRICE</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">SUB TOTAL</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">RAM</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">WEIGHT</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">SIZE</th>
                                <th style={{ border: '1px solid black', textAlign: 'start' }} className="w-[10%] p-4">ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                products?.map((item, index) => {
                                    return <tr className="odd:bg-gray-100 even:bg-white" key={index}>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.product?._id}</td>

                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.product?.name}</td>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4"><img src={item?.product?.images?.[0]} /></td>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.quantity}</td>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.product?.price}</td>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.product?.price * item?.quantity}</td>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.RAM}</td>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.weight}</td>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">{item?.size}</td>
                                        <td style={{ border: '1px solid black' }} className="w-[10%] p-4">
                                            <Link to={`/product/view/${item?.product?._id}`}><Button style={{ backgroundColor: '#e9d5ff', minWidth: '40px' }}><FaEye style={{ color: 'purple', fontSize: '20px' }} /></Button></Link>
                                        </td>
                                    </tr>
                                })
                            }
                        </tbody>
                    </table>
                </DialogContent>

            </Dialog>
        </div>
    )
}

export default Order;