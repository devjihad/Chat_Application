import React, { useState } from 'react';
import background from '../../../public/background.png'
import img from'../../assets/assets'
import './login.css'
const Login = () => {
    const [value,setvalue]=useState('Sign-up')
    return (
        <div className='bg-center bg-cover h-screen  justify-center flex gap-24 items-center'style={{backgroundImage:`url(${background})`}}>
            <div>
                <img src={img.logo_big} className='h-[250px] w-[300px]' alt="" />
            </div>
            <div className=''>
                <form className='flex flex-col bg-white gap-3 rounded-xl' id='form'>
                    <h1 className='text-2xl'>{value}</h1>
                    {
                        value=='Sign-up'?<input type="text" placeholder='username'className='border-2 border-black rounded-xl input' name="" id="" />:''
                    }
                    <input type="email" placeholder='email' className='border-2 border-black rounded-xl input' name="" id="" />
                    <input type="password" placeholder='password'className='border-2 border-black rounded-xl input' name="" id="" />
                    <button type='submit' className='bg-blue-500 text-white but'>{
                        value==='Sign-up'? 'Create Account':'Login'
                        }</button>
                    <div className='flex items-center gap-1'>
                        <input type="checkbox" />
                        <h1 className='text-[12px]'>Agrey to the tearm & condition</h1>
                    </div>
                    {
                        value==='Sign-up'?<h1 className='text-[12px]'>already have an account <span className='text-blue-600 hover: pointer' onClick={()=>setvalue('Login')}>Click here</span></h1>:''
                    }
                    
                </form>
            </div>
        </div>
    );
};

export default Login;