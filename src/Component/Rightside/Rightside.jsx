import assets from '../../assets/assets';
import './Rightside.css'
const Rightside = () => {
    return (
        <div className='col-span-1 bg-slate-900 text-white relative'>
           <div className='flex flex-col items-center'>
                <img src={assets.profile_img} className='h-[80px] w-[80px] rounded-full' alt="" />
                <div className='flex flex-col items-center'>
                    <h1 className='flex '>Nur Hossen <img src={assets.green_dot} className='w-4 h-4' alt="" /></h1>
                    <p className='text-[10px] text-center'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore, unde.
                    </p>
                </div>
                
            </div>

            <hr className='bg-white'/>
            <div>
                <h1 className='text-center text-2xl '>Media</h1>
                <div className='grid grid-cols-3 gap-2'>
                <img src={assets.pic1} className='w-[50px] h-[50px]' alt="" />
                <img src={assets.pic2} className='w-[50px] h-[50px]' alt="" />
                <img src={assets.pic3} className='w-[50px] h-[50px]' alt="" />
                <img src={assets.pic4} className='w-[50px] h-[50px]' alt="" />
                <img src={assets.pic2} className='w-[50px] h-[50px]' alt="" />
                <img src={assets.pic3} className='w-[50px] h-[50px]' alt="" />
            </div>
            </div>

            <div className=''>
                <button className='w-[150px] button bg-blue-500 text-white  hover:bg-blue-200 hover:text-black right-0 left-0 bottom-0 absolute'>Log Out</button>
            </div>
        </div>
    );
};

export default Rightside;