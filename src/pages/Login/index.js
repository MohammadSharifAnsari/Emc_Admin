
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { useContext, useEffect, useState } from 'react';
import { FaEyeSlash } from "react-icons/fa";
import { Mycontext } from '../../App';
import { create } from '../../RestApi';
import CircularProgress from '@mui/material/CircularProgress';

export const Login = () => {

    const [focusIdx, setfocusIdx] = useState(null);
    const [ispassword, setispassword] = useState(true);
    const [isloading, setIsloading] = useState(false);
    const [payload, setPayload] = useState({
        email: "",
        password: ""
    })
    const context = useContext(Mycontext);
    const navigate = useNavigate();
    const handleChange = (e) => {
        setPayload({
            ...payload,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!payload.email || !payload.password) {
            return context.setalertBox({
                open: true,
                color: 'error',
                msg: 'All fields are required!'
            })
        }

        try {
            setIsloading(true)
            const response = await create(`${process.env.REACT_APP_SERVER_URL}/auth/signin`, payload);
            setIsloading(false)

            // console.log('data', response.data.user);
            // localStorage.setItem('user', JSON.stringify(response.data.user));
            setPayload({
                email: "",
                password: ""
            })
            context.setalertBox({
                open: true,
                color: 'success',
                msg: 'Login successful!'
            })
            navigate('/')
        } catch (error) {
            setIsloading(false)

            console.log('Error in Login', error);
            context.setalertBox({
                open: true,
                color: 'error',
                msg: error.response.data.msg
            })
        }
    }
    useEffect(() => {
        context.setheadershow(false);
    }, [])
    return (
        <div className='min-h-screen flex justify-center items-center bg-gray-100 p-4'>
            <div className='bg-white w-full sm:w-[80%] md:w-[60%] lg:w-[40%] xl:w-[30%] max-w-[400px] rounded-[10px] p-6 md:p-8 flex flex-col gap-5 shadow-md'>
                <h1 className='font-bold text-xl sm:text-2xl text-center'>Login to Hotash</h1>

                <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
                    {/* Email Input */}
                    <div className={`relative ${focusIdx === 0 ? 'focus' : ''}`}>
                        <MdEmail className='absolute left-3 top-1/2 transform -translate-y-1/2 text-xl opacity-60' />
                        <input
                            onFocus={() => setfocusIdx(0)}
                            name="email"
                            value={payload.email}
                            onChange={handleChange}
                            type='text'
                            placeholder='Enter your email'
                            className='pl-10 pr-4 py-2 w-full border rounded-md outline-none'
                        />
                    </div>

                    {/* Password Input */}
                    <div className={`relative ${focusIdx === 1 ? 'focus' : ''}`}>
                        <RiLockPasswordFill className='absolute left-3 top-1/2 transform -translate-y-1/2 text-xl opacity-60' />
                        {
                            ispassword ?
                                <FaEye onClick={() => setispassword(false)} className='absolute right-3 top-1/2 transform -translate-y-1/2 text-xl opacity-60 cursor-pointer' /> :
                                <FaEyeSlash onClick={() => setispassword(true)} className='absolute right-3 top-1/2 transform -translate-y-1/2 text-xl opacity-60 cursor-pointer' />
                        }
                        <input
                            onFocus={() => setfocusIdx(1)}
                            name="password"
                            value={payload.password}
                            onChange={handleChange}
                            type={ispassword ? 'password' : 'text'}
                            placeholder='Enter your password'
                            className='pl-10 pr-10 py-2 w-full border rounded-md outline-none'
                            autoComplete='new-password'
                        />
                    </div>

                    {/* Submit Button */}
                    <Button
                        type='submit'
                        variant='contained'
                        style={{
                            fontWeight: 'bold',
                            backgroundColor: 'blue',
                            textTransform: 'none',
                            fontSize: '16px'
                        }}
                    >
                        Sign In
                        {isloading && <CircularProgress size={20} style={{ color: 'white', marginLeft: '10px' }} />}
                    </Button>
                </form>

                <Link to='/forgotpassword' className='text-center font-bold text-blue-700 hover:underline'>
                    FORGOT PASSWORD
                </Link>

                <div className='flex items-center gap-2'>
                    <div className='flex-1 h-[1px] bg-gray-200'></div>
                    <div className='text-sm text-gray-500'>or</div>
                    <div className='flex-1 h-[1px] bg-gray-200'></div>
                </div>

                <Button
                    style={{
                        fontWeight: 'bold',
                        padding: '10px',
                        textTransform: 'none',
                        fontSize: '16px',
                        width: '100%',
                        border: '1px solid blue'
                    }}
                >
                    <FcGoogle style={{ marginRight: '10px', fontSize: '22px' }} />
                    Sign In With Google
                </Button>

                <p className='text-center text-sm'>
                    Don't have an account?
                    <Link to='/signup' className='ml-2 font-bold text-blue-800 hover:underline'>
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );

}




