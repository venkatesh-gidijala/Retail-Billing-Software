import React, { useEffect, useState } from 'react'
import LeftUser from '../Components/LeftUser'
import RightUser from '../Components/RightUser'
import { FetchAllUsers } from '../Apifetch.jsx/UsersApi';

function UserManage() {
    const [User, setuser] = useState([]);
    const [load, setload] = useState(false);

    useEffect(() => {
        const loadUser = async () => {
            const response = await FetchAllUsers();
            setuser(response.data);
        }
        loadUser();
    }, [load]);

    return (
        <div className="flex w-full h-[calc(100vh-5rem)] bg-[#2c3335] p-6 gap-6 overflow-hidden">
            <div className="w-[70%] bg-[#2c3335] p-6 shadow-md rounded-lg border border-[#ccc]" key="left-category">
                <LeftUser setload={setload} load={load} />
            </div>

            <div
                className="w-[30%] bg-[#2c3335] p-6 shadow-inner rounded-lg border border-[#ccc] 
                   overflow-y-scroll scrollbar-hide h-full"
                key="right-category"
            >
                <RightUser users={User} setload={setload} load={load} />
            </div>
        </div>
    )
}

export default UserManage