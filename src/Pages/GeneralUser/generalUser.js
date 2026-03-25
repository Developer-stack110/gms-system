import React, { useEffect, useState } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import MemberCard from '../../Components/MemberCard/memberCard';
import {
    getMonthlyJoined,
    threeDayExpire,
    fourToSevenDaysExpire,
    expired,
    inActiveMembers
} from './data';

const GeneralUser = () => {
    const [header, setHeader] = useState("");   // Header text
    const [data, setData] = useState([]);       // Member data

    useEffect(() => {
        const func = sessionStorage.getItem('func') || 'threeDayExpire'; // fallback for testing
        functionCall(func);
    }, []);

    // Test log for 3-day expiring members
    useEffect(() => {
        const testThreeDayExpire = async () => {
            await threeDayExpire();

        };

        testThreeDayExpire();
    }, []);
    const functionCall = async (func) => {
        let datas;
        switch (func) {
            case "monthlyJoined":
                setHeader("Monthly Joined Members");
                datas = await getMonthlyJoined();
                break;
            case "threeDaysExpire":  // 🔥 corrected key
                setHeader("Expiring In 3 Days Members");
                datas = await threeDayExpire();
                break;
            case "fourToSevenDaysExpire":
                setHeader("Expiring In 4-7 Days Members");
                datas = await fourToSevenDaysExpire();
                break;
            case "expired":
                setHeader("Expired Members");
                datas = await expired();
                break;
            case "inActiveMembers":
                setHeader("Inactive Members");
                datas = await inActiveMembers();
                break;
            default:
                setHeader("No data selected.");
                datas = { members: [] };
                break;
        }
    
        setData(Array.isArray(datas?.members) ? datas.members : []);
    };
    

    return (
        <div className='text-black p-5 w-full flex-col'>
            <div className='border-2 bg-slate-900 flex justify-between w-full text-white rounded-lg p-3'>
                <Link
                    to={'/dashboard'}
                    className='border-2 pl-3 pr-3 pt-1 pb-1 rounded-2xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black'
                >
                    <ArrowBackIcon /> Back To Dashboard
                </Link>
            </div>

            {/* Header */}
            <div className='mt-5 text-xl text-slate-900 font-semibold'>
                {header}
            </div>

            {/* Members Display */}
            <div className='bg-slate-100 p-5 mt-5 rounded-lg grid grid-cols-1 gap-3 md:grid-cols-3 overflow-x-auto'>
                {
                    data.length > 0 ? (
                        data.map((item, index) => (
                            <MemberCard key={index} item={item} />
                        ))
                    ) : (
                        <p className="col-span-3 text-center text-gray-500">No members found.</p>
                    )   
                }
            </div>
        </div>
    );
};

export default GeneralUser;
