import React from 'react'
import { SlCalender } from "react-icons/sl";
import './photographerCard.css'

const PhotographerCard = () => {
  return (
  
        <div className='pcard'>
            <div className='pcard-image'>
            <img src='https://plus.unsplash.com/premium_photo-1682090795093-9b9434a455ec?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW5kaWFuJTIwd2VkZGluZ3xlbnwwfHwwfHx8MA%3D%3D' alt='photos' />
            </div>

            <div className='p-info'>
                <div className='p-info-img'><img src='https://avatar.iran.liara.run/public/boy?username=saaurabh.pranjale@example.com' alt='photographer' /> </div>
                <div className='p-info-details'>
                    <h4 className='p-info-details-id'>@saurabhpranjale07</h4>
                    <p className='p-info-details-para'>The saurabh pranjale is the most famous photographer....</p>
                    <div className='p-info-details-joined'><SlCalender/> Joined DEcember 2021</div>
                </div>
            </div>

        </div>

  )
}

export default PhotographerCard