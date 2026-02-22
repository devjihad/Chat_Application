import React, { useState } from 'react';
import background from '../../../public/background.png'
import assets from '../../assets/assets';
import './profile.css'
const Profile = () => {
    const [image, setimage]= useState(false)
    return (
        <div style={{backgroundImage: `url(${background})`}} className='h-screen flex justify-center items-center'>
             
             <div className='bg-white main flex gap-10 rounded-xl items-center justify-center'>

                <div>
                <form className='flex flex-col gap-3'>
                    <h1 className='text-2xl font-semibold '>Profile Details</h1>
                    <label htmlFor="profile" className='flex items-center gap-3 padd'>
                        <input onChange={(e)=>setimage(e.target.files[0])} type="file" id="profile" accept='.jpg, .png, .jpeg' hidden />
                        <img src={image? URL.createObjectURL(image): assets.avatar_icon} className='w-[60px] h-[55px] rounded-full' alt="" />
                        <p className='text-[14px]'>Upload profile image</p>
                    </label>
                     <input type="text" placeholder='username' id="" className='border-2 border-black w-[250px] outline-cyan-100 padd' required/>
                     <textarea name="" id="" placeholder='write profile Bio' className='border-2 border-black w-[250px] outline-cyan-100 padd' required></textarea>
                     <button type='Submit' className=' bg-blue-500 text-white'>Save</button>
                </form>
             </div>
             <div >
                <img src={ image?URL.createObjectURL(image):assets.logo_icon} className='h-[200px] w-[200px] rounded-full ' alt="" />
             </div>
             </div>
        </div>
    );
};

export default Profile;