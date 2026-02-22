import React from 'react';
import assets from '../../assets/assets';
import './Chatbox.css'

const Chatbox = () => {
    return (
        <div className='col-span-2 bg-slate-100 h-[40vw] relative'>

            {/* Chat top */}
        <div className='chat-top flex items-center justify-between border-b-2 border-slate-700'>
            <div className='flex items-center gap-2'>
                <img src={assets.profile_img} className='w-[35px] rounded-full' alt="" />
                <h1 className='flex items-center'>Nur Hossen <img src={assets.green_dot} className='w-4 ' alt="" /></h1>
            </div>
            <img src={assets.help_icon} className='w-6' alt="" />
        </div>

        {/* Chat */}
        <div className='flex flex-col-reverse gap-5 h-[30vw] w-full overflow-y-scroll absolute '>
            <div className='sender flex  justify-end gap-2'>
                <p className='text-s text-[12px] bg-blue-400 text-white max-w-[250px] h-fit'> Demo messeage here Demo  </p>
                <div className='flex flex-col items-start justify-end'>
                    <img src={assets.profile_img} className='w-7 rounded-full aspect-square' alt="" />
                    <h1 className='text-[11px]'>2:30 am</h1>
                </div>
            </div>
            <div className='resever flex flex-row-reverse justify-end gap-2'>
                <p className='text-r text-[10px] bg-blue-400 text-white max-w-[250px] h-fit '>  Demo messeage here Demo messeage here</p>
                <div className='flex flex-col items-start justify-end'>
                    <img src={assets.profile_img} className='w-7 rounded-full aspect-square' alt="" />
                    <h1 className='text-[10px]'>2:30 am</h1>
                </div>
            </div>
        </div>

            {/* Chat bottom */}
        <div className='chat-bottom flex gap-4 items-center absolute bottom-0 right-0 left-0 bg-white'>
            <input type="text" placeholder='send message' className='flex flex-1 border-none outline-none ' />
            <input type='file' id='image' accept='image/png, image/jpeg' hidden />
            <label htmlFor="image">
                <img src={assets.gallery_icon} className='w-5' alt="" />
            </label>
            <img src={assets.send_button} className='w-6' alt="" />
        </div>
        </div>
    );
};

export default Chatbox;