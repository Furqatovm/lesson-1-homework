import { Card } from 'antd'
import React from 'react'

import { MdEmail } from "react-icons/md";
import { PiPhoneCallFill } from "react-icons/pi";
import { BiSolidMessageSquareDetail } from "react-icons/bi";
import { FaCalendarDays } from "react-icons/fa6";

import { LuPencil } from "react-icons/lu";
import { FaPlus } from "react-icons/fa6";




const Hero = () => {
  return (
    <div className='max-w-337.5 mx-auto'>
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
                <div className='py-4 flex flex-col gap-1'>
                    <div className='flex justify-between items-center'>
                    <span className='text-[#0E253C] font-semibold text-[1rem]'>Business Details</span>
                    <FaPlus className='text-[#513CCE] text-[18px] font-normal' />
                    </div>
                    <span className='text-[#0E253C] text-[14px] font-medium block'>Jillali@Onechanneladmin.Com</span>
                    <span className='text-[#0E253C] text-[14px] font-medium block'>Jillali@Onechanneladmin.Com</span>
                </div>

                </div>
            </Card>
        </section>
        <section>
        
        </section>
    </div>
  )
}

export default Hero