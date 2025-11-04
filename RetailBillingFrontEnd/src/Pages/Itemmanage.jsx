import React from 'react'
import LeftItem from '../Components/LeftItem'
import RightItem from '../Components/RightItem'

function Itemmanage() {
    return (
        <div className="flex w-full h-[calc(100vh-5rem)] bg-[#2c3335] p-6 gap-6 overflow-hidden">
            <div className="w-[70%] bg-[#2c3335] p-6 shadow-md rounded-lg border border-[#ccc]" key="left-category">
                <LeftItem />
            </div>

            <div
                className="w-[30%] bg-[#2c3335] p-6 shadow-inner rounded-lg border border-[#ccc] 
                   overflow-y-scroll scrollbar-hide h-full"
                key="right-category"
            >
                <RightItem />
            </div>
        </div>
    )
}

export default Itemmanage