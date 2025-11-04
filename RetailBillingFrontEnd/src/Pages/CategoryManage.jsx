import React from 'react';
import LeftCategory from '../Components/LeftCategory';
import RightCategory from '../Components/RightCategory';

function CategoryManage() {
    return (
        <div className="flex w-full h-[calc(100vh-5rem)] bg-[#2c3335] p-6 gap-6 overflow-hidden">
            {/* Left Section */}
            <div className="w-[70%] bg-[#2c3335] p-6 shadow-md rounded-lg border border-[#ccc]" key="left-category">
                <LeftCategory />
            </div>

            {/* Right Section */}
            <div
                className="w-[30%] bg-[#2c3335] p-6 shadow-inner rounded-lg border border-[#ccc] 
                   overflow-y-scroll scrollbar-hide h-full"
                key="right-category"
            >
                <RightCategory />
            </div>
        </div>
    );
}

export default CategoryManage;


