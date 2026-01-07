import React, { useState } from 'react';
import { Card } from 'antd'

import { MdEmail } from "react-icons/md";
import { PiPhoneCallFill } from "react-icons/pi";
import { BiSolidMessageSquareDetail } from "react-icons/bi";
import { FaCalendarDays } from "react-icons/fa6";

import { LuPencil } from "react-icons/lu";
import { FaPlus } from "react-icons/fa6";
import { GrRefresh } from "react-icons/gr";
import { Radio, Select } from 'antd';

import Swiper from './swiper';
import Barchart from './barchart';




const Hero = () => {
    const [placement, SetPlacement] = useState('topLeft');
  const placementChange = e => {
    SetPlacement(e.target.value);
  };
  return (
    <div className='max-w-337.5 mx-auto flex justify-between '>
        <section className='sidebar w-[30%] flex flex-col gap-4 py-6'>
            <Card>

              <div className='flex justify-between items-start'>
              <div className='flex flex-col bg-[#513CCE] p-3 rounded-[50%] relative items-center justify-center w-12 h-12 text-white font-semibold'>
                    TG
                    <span className='text-[9px] font-medium'>edit</span>
                    <div className='w-3 h-3 rounded-[50%] bg-[#22C55E] absolute top-0 right-0'>
                    </div>
                </div>

                <div>
                    <span className='font-semibold text-[#0E253C] flex gap-2 items-center'>Truck Grear <span className='text-[10px] text-[#E48D21] bg-[#E48D211A] rounded-[8px] font-medium p-1'>Business</span></span>
                    <span className='text-[12px] text-[#0E253CD9]'>jillali@onechanneladmin.com</span>
                </div>

                <span className='text-[12px] text-[#513CCE]'>Change Status</span>
              
              </div>
            </Card>

            <Card>
                <div className='flex justify-between items-center'>
                    <div className='flex flex-col items-center justify-center border-r  pr-4  border-[#0E253C1A]'>
                        <MdEmail className='text-[20px]' />
                        <span className='text-[#0E253CD9] text-[12px]'>Email</span>
                    </div>
                    <div className='flex flex-col items-center justify-center border-r  pr-4 border-[#0E253C1A]'>
                        <PiPhoneCallFill className='text-[20px]' />
                        <span className='text-[#0E253CD9] text-[12px]'>Call</span>
                    </div>
                    <div className='flex flex-col items-center justify-center border-r  pr-4 border-[#0E253C1A]'>
                        <BiSolidMessageSquareDetail className='text-[20px]' />
                        <span className='text-[#0E253CD9] text-[12px]'>Message</span>
                    </div>
                    <div className='flex flex-col items-center justify-center'>
                        <FaCalendarDays className='text-[20px]' />
                        <span className='text-[#0E253CD9] text-[12px]'>Calendar</span>
                    </div>
                </div>
            </Card>

            <Card>
                <div>
                   <div className='flex justify-between items-center py-4'>
                   <span className='text-[#0E253C] font-semibold text-[1rem]'>Business Details</span>
                    <div   className='main flex gap-2 items-center'>
                    <LuPencil className='text-[18px] text-[#513CCE] font-semibold' />
                    <span className='text-[#513CCE] text-[14px] font-semibold'>Edit</span>
                    </div>
                   </div>

                <div className='flex flex-col'>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase'>Account Name</span>
                    <span className='text-[#0E253C] text-[14px] font-medium'>TRUCK GREAR</span>
                </div>
                <div className='py-2 flex flex-col gap-1'>
                    <div className='flex justify-between items-center'>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase'>Email</span>
                    <FaPlus className='text-[#513CCE] text-[18px] font-normal' />
                    </div>
                    <span className='text-[#0E253C] text-[14px] font-medium block'>Jillali@Onechanneladmin.Com</span>
                    <span className='text-[#0E253C] text-[14px] font-medium block'>Jillali@Onechanneladmin.Com</span>
                </div>

                <div className='py-2 flex flex-col gap-1'>
                    <div className='flex justify-between items-center'>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase'>Phone number</span>
                    <FaPlus className='text-[#513CCE] text-[18px] font-normal' />
                    </div>
                    <span className='text-[#0E253C] text-[14px] font-medium block'>+1 344 434 4455</span>
                    <span className='text-[#0E253C] text-[14px] font-medium block'>+1 344 434 4455</span>
                </div>

                <div className='flex flex-col py-2'>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase'>Contact Owner</span>
                    <span className='text-[#0E253C] text-[14px] font-medium'>Suchithkumar@Onechanneladmin.Com</span>
                </div>

                <div className='flex flex-col py-2'>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase'>Company Type</span>
                    <span className='text-[#0E253C] text-[14px] font-medium'>Partner</span>
                </div>


                <div className='flex flex-col py-2'>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase'>Industry</span>
                    <span className='text-[#0E253C] text-[14px] font-medium'>Accounting</span>
                </div>
                <div className='flex flex-col py-2'>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase'>Website:</span>
                    <span className='text-[#0E253C] text-[14px] font-medium'>WWW.TRUCKGEAR.COM</span>
                </div>

                <div className='flex flex-col py-2'>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase'>No of Employees</span>
                    <span className='text-[#0E253C] text-[14px] font-medium'>10</span>
                </div>

                <div className='flex justify-between items-center py-2'>
                    <div>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase block'>Credit Limit</span>
                    <span className='text-[#0E253C] text-[14px] font-medium block'>$ 5000</span>
                    </div>
                    <FaPlus className='text-[#513CCE] text-[18px] font-normal' />

                </div>

                <div className='flex justify-between items-center py-2'>
                    <div>
                    <span className='text-[11px] text-[#0E253CD9] font-medium uppercase block'>Available Credit</span>
                    <span className='text-[#0E253C] text-[14px] font-medium block'>$ 806.71</span>
                    </div>
                    <GrRefresh className='text-[#513CCE] text-[18px] font-normal' />

                </div>



                </div>
            </Card>
        </section>
        <section className='w-[68%] py-6 bg-white'>
        <div>
      <Radio.Group onChange={placementChange} className='flex! gap-2! items-center' value={placement}>
        <Radio.Button className={`bg-[#F6F8F9] rounded-[5px] text-[14px] text-[#0E253CD9] rounded-b-none ${focus ? "bg-white text-[#513CCE] font-medium": "bg-[#F6F8F9] font-normal text-[#0E253CD9]"}`}  value="topLeft">Dashboard</Radio.Button>
        <Radio.Button className={`bg-[#F6F8F9] rounded-[5px] text-[14px] text-[#0E253CD9] rounded-b-none ${focus ? "bg-white text-[#513CCE] font-medium": "bg-[#F6F8F9] font-normal text-[#0E253CD9]!"}`}  value="topRight">Orders</Radio.Button>
        <Radio.Button className={`bg-[#F6F8F9] rounded-[5px] text-[14px] text-[#0E253CD9] rounded-b-none ${focus ? "bg-white text-[#513CCE] font-medium": "bg-[#F6F8F9] font-normal text-[#0E253CD9]!"}`}  value="bottomLeft">Address</Radio.Button>
        <Radio.Button className={`bg-[#F6F8F9] rounded-[5px] text-[14px] text-[#0E253CD9] rounded-b-none ${focus ? "bg-white text-[#513CCE] font-medium": "bg-[#F6F8F9] font-normal text-[#0E253CD9]!"}`}  value="bottomRight">Notes</Radio.Button>
        <Radio.Button className={`bg-[#F6F8F9] rounded-[5px] text-[14px] text-[#0E253CD9] rounded-b-none ${focus ? "bg-white text-[#513CCE] font-medium": "bg-[#F6F8F9] font-normal text-[#0E253CD9]!"}`}  value="kimdir">Tasks</Radio.Button>
        <Radio.Button className={`bg-[#F6F8F9] rounded-[5px] text-[14px] text-[#0E253CD9] rounded-b-none ${focus ? "bg-white text-[#513CCE] font-medium": "bg-[#F6F8F9] font-normal text-[#0E253CD9]!"}`}  value="nimadir">Contacts</Radio.Button>
        <Radio.Button className={`bg-[#F6F8F9] rounded-[5px] text-[14px] text-[#0E253CD9] rounded-b-none ${focus ? "bg-white text-[#513CCE] font-medium": "bg-[#F6F8F9] font-normal text-[#0E253CD9]!"}`}  value="kim">Credit History</Radio.Button>
      </Radio.Group >
      <br />
      <br />
    </div>

    <section className="swiper w-full">
    <Swiper />

   <div className='flex gap-2 bg-white p-2'>
   <Barchart />
   <Barchart /> 
   </div>
    </section>
        </section>
    </div>
  )
}

export default Hero