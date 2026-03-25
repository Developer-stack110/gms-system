import React, { useState, useEffect, useCallback } from 'react';
import AddIcon from '@mui/icons-material/Add';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import { Link } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Modal from '../../Components/Modal/modal';
import MemberCard from '../../Components/MemberCard/memberCard';
import AddmemberShip from '../../Components/Addmembership/addmemberShip';
import Addmembers from '../../Components/Addmembers/addmembers';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

export const Member = () => {
    const [addMembership, setAddmemberShip] = useState(false);
    const [addMember, setAddmember] = useState(false);
    const [data, setData] = useState([]);
    const [skip, setSkip] = useState(0);
    const [search, setSearch] = useState("");
    const [isSearchModeOn, setIsSearchModeOn] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [startFrom, setSTartFrom] = useState(0);
    const [endTo, setEndTo] = useState(9);
    const [totalData, setTotalData] = useState(0);
    const limit = 9; // Use the constant directly
    const [noOfPage, setNoOfPage] = useState(0);

    // Use useCallback to memoize fetchData, preventing unnecessary re-creation
    const fetchData = useCallback(async (currentSkip, limits) => {
        try {
            const response = await axios.get(`http://localhost:4000/members/all-member?skip=${currentSkip}&limit=${limits}`, { withCredentials: true });
            console.log(response);
            const { totalMembers, members } = response.data;
            setTotalData(totalMembers);
            setData(members);

            const extraPage = totalMembers % limits === 0 ? 0 : 1;
            const totalPage = parseInt(totalMembers / limits) + extraPage;
            setNoOfPage(totalPage);

            if (totalMembers === 0) {
                setSTartFrom(-1);
                setEndTo(0);
            } else {
                setSTartFrom(currentSkip);
                setEndTo(Math.min(currentSkip + limits, totalMembers));
            }
        } catch (err) {
            toast.error("Something Technical Fault");
            console.log(err);
        }
    }, []); // fetchData's dependencies are currently empty

    useEffect(() => {
        fetchData(skip, limit);
    }, [fetchData, skip, limit]); // Include fetchData in the dependency array

    const handleMemberShip = () => {
        setAddmemberShip(prev => !prev);
    };

    const handleMembers = () => {
        setAddmember(prev => !prev);
    };

    const handlePrev = () => {
        if (currentPage > 1) {
            const newPage = currentPage - 1;
            setCurrentPage(newPage);
            const newSkip = (newPage - 1) * limit;
            setSkip(newSkip);
            setSTartFrom(newSkip);
            setEndTo(Math.min(newPage * limit, totalData));
            // fetchData will be called in the useEffect due to skip state change
        }
    };

    const handleNext = () => {
        if (currentPage < noOfPage) {
            const newPage = currentPage + 1;
            setCurrentPage(newPage);
            const newSkip = (newPage - 1) * limit;
            setSkip(newSkip);
            setSTartFrom(newSkip);
            setEndTo(Math.min(newPage * limit, totalData));
            // fetchData will be called in the useEffect due to skip state change
        }
    };

const handleSearchData = async () => {
    if (search) {
        setIsSearchModeOn(true);
        setCurrentPage(1);
        setSkip(0); // Reset skip for search results
        try {
            const response = await axios.get(`http://localhost:4000/members/searched-members?searchTerm=${search}`, { withCredentials: true });
            console.log("Search response:", response);

            setData(response.data.numbers); // ✅ correct field
            setTotalData(response.data.totalMembers);
            setSTartFrom(0);
            setEndTo(Math.min(limit, response.data.totalMembers));
            setNoOfPage(Math.ceil(response.data.totalMembers / limit));
        } catch (err) {
            console.log(err);
            toast.error("Something Technical Fault");
        }
    } else {
        if (isSearchModeOn) {
            setIsSearchModeOn(false);
            setCurrentPage(1);
            setSkip(0);
            // fetchData will be called in the useEffect due to skip state change
        } else {
            toast.error("Please Enter any Value");
        }
    }
};


    return (
        <div className='w-[100%] text-black p-5 w-3/4'>
            {/* block for banner */}
            <div className='border-2 bg-slate-900 flex justify-between w-full text-white rounded-lg p-3'>
                <div className="border-2 pl-3 pr-3 pt-1 pb-1 rounded-2xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black" onClick={handleMembers}>Add Member <FitnessCenterIcon /></div>
                <div className="border-2 pl-3 pr-3 pt-1 pb-1 rounded-2xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black" onClick={handleMemberShip}>Membership<AddIcon /></div>
            </div>

            {/* block for back to dashboard */}
            <Link to={"/dashboard"}> <ArrowBackIcon /> Back to Dashboard </Link>

            <div className="mt-5 w-1/2 flex gap-2">
                <input type='text' value={search} onChange={(e) => { setSearch(e.target.value) }} className="border-2 w-full p-2 rounded-lg" placeholder="Search By Name or Mobile No" />
                <div onClick={handleSearchData} className="bg-slate-900 p-3 border-2 text-white rounded-lg cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black"><SearchIcon /></div>
            </div>

            {/* Member Summary and Pagetation */}
            <div className="mt-5 text-xl flex justify-between text-slate-900">
                <div>Total Members {totalData}</div>
                {!isSearchModeOn && totalData > 0 ? (
                    <div className='flex gap-5'>
                        <div>{startFrom + 1} - {endTo} of {totalData} Members</div>
                        <div
                            className={`w-8 h-8 cursor-pointer border-2 flex items-center justify-center hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ${currentPage === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : ''}`}
                            onClick={handlePrev}
                        >
                            <ChevronLeftIcon />
                        </div>
                        <div
                            className={`w-8 h-8 cursor-pointer border-2 flex items-center justify-center hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ${currentPage === noOfPage ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : ''}`}
                            onClick={handleNext}
                        >
                            <ChevronRightIcon />
                        </div>
                    </div>
                ) : null}
            </div>

            {/* render member card */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {data.map((item) => (
                    <MemberCard key={item._id} item={item} />
                ))}
            </div>
            {addMembership && (
                <Modal header="Add Membership" handleClose={handleMemberShip} content={<AddmemberShip handleClose={handleMemberShip} />} />
            )}
            {addMember && <Modal header={"Add New Member"} handleClose={handleMembers} content={<Addmembers />} />}

            <ToastContainer />
        </div>
    );
};

export default Member;