import React from 'react';
import assets from '../../assets/assets';
import './leftside.css'
const Leftside = () => {
    return (
        <div className='col-span-1 bg-slate-900 h-[40vw] text-white'>
            <div className='top p-5'>
                <div className='nav flex justify-between '>
                    <img src={assets.logo} className='w-[80px] h-[30px]' alt="" />
                    <div className='relative dot'>
                        <img src={assets.menu_icon} className='h-[20px] cursor-pointer hover:h-[16px]' alt="" />
                    <div className='absolute top-100% right-0 w-[110px] bg-white text-black rounded-xl dropdown '>
                        <p>Edit Profile</p>
                        <hr className='hr'/>
                        <p>Logout</p>
                    </div>
                    </div>
                </div>
                <div className='search flex items-center gap-2 bg-slate-500 mt-5 rounded-xl'>
                    <img src={assets.search_icon} className='h-3' alt="" />
                    <input type="text" placeholder='search here' className='outline-0 w-[140px] text-[12px]' />
                </div>
            </div>
            <div className='list h-[70%] overflow-y-scroll'>
               {
                Array(12).fill('').map((item,index)=>(
                     <div key={index} className='friend flex items-center gap-2  hover:bg-slate-600'>
                    <img src={assets.profile_img} className='w-[30px] rounded-full' alt="" />
                    <div className='flex flex-col '>
                        <h1 className='text-[12px]'>Nur Hossen</h1>
                        <span className='text-[10px] text-gray-600'>Hello</span>
                    </div>
                </div>
                ))
               }
            </div>
        </div>
    );
};

export default Leftside;