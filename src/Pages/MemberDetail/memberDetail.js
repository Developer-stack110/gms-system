import React, { useState, useEffect, useCallback } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useParams } from 'react-router-dom';
import Switch from 'react-switch';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { format } from 'date-fns'; // Import date-fns for better date formatting

const MemberDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [status, setStatus] = useState('pending');
  const [showRenewOptions, setShowRenewOptions] = useState(false);
  const [membership, setMembership] = useState([]);
  const [data, setData] = useState(null);
  const [planMember, setPlanMember] = useState('');

  const fetchMembership = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:4000/plans/get-membership', { withCredentials: true });
      setMembership(response.data.membership);
      setPlanMember(response.data.membership[0]?._id || '');
    } catch (err) {
      console.error("Error fetching memberships:", err);
      toast.error("Something went wrong while fetching memberships");
    }
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:4000/members/get-member/${id}`, { withCredentials: true });
      setData(response.data.member);
      setStatus(response.data.member.status);
      toast.success(response.data.message);
    } catch (err) {
      console.error("Error fetching member data:", err);
      toast.error("Something went wrong while fetching member data");
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    fetchMembership();
  }, [fetchMembership]);

  const handleSwitchBtn = useCallback(async () => {
    const newStatus = status === "Active" ? "pending" : "Active";
    try {
      await axios.post(`http://localhost:4000/members/change-status/${id}`, { status: newStatus }, { withCredentials: true });
      setStatus(newStatus);
      toast.success("Status changed successfully");
    } catch (err) {
      console.error("Error changing status:", err);
      toast.error("Something went wrong while changing status");
    }
  }, [id, status]);

  const handleRenewClick = useCallback(() => {
    setShowRenewOptions(true);
  }, []);

  const handleOnChangeSelect = useCallback((event) => {
    setPlanMember(event.target.value);
  }, []);

  const handleRenewSaveBtn = useCallback(async () => {
    try {
      const response = await axios.put(`http://localhost:4000/members/update-member-plan/${id}`, { membership: planMember }, { withCredentials: true });
      setData(response.data.member);
      toast.success(response.data.message);
      setShowRenewOptions(false); // Hide options after saving
    } catch (err) {
      console.error("Error saving renewal:", err);
      toast.error("Something went wrong while saving renewal");
    }
  }, [id, planMember]);

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url('https://media.istockphoto.com/id/1394722894/photo/empty-hall-exhibition-centre-the-backdrop-for-exhibition-stands-booth-market-trade-show.jpg?s=612x612&w=0&k=20&c=3qKWgL3Pr-RvUqDY-k2oCVlYeHctLjTBM0WBC4uLydk=')`,
      }}
    >
      <div className="backdrop-blur-sm p-10 rounded-3xl w-[95%] lg:w-[90%] max-w-screen-2xl text-white overflow-auto">
        <div onClick={() => navigate(-1)} className="border-2 w-fit text-xl font-sans p-2 rounded-xl bg-slate-900 cursor-pointer mb-6">
          <ArrowBackIcon /> Go Back
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:w-1/3">
            <img
              src={data?.profilePic}
              className="w-full h-[60vh] object-cover rounded-xl shadow-xl"
              alt="Member"
            />
          </div>

          <div className="w-full lg:w-2/3 text-xl">
            <div className="text-2xl font-semibold mb-2">Name: {data?.name}</div>
            <div className="text-2xl font-semibold mb-2">Mobile: {data?.mobileNo}</div>
            <div className="text-2xl font-semibold mb-2">Address: {data?.address}</div>
            <div className="text-2xl font-semibold mb-2">
              Joined Date: {data?.createdAt ? format(new Date(data.createdAt), 'dd-MM-yyyy') : ''}
            </div>
            <div className="text-2xl font-semibold mb-2">
              Next Bill Date: {data?.nextBillDate ? format(new Date(data.nextBillDate), 'dd-MM-yyyy') : ''}
            </div>
            <div className="text-2xl font-semibold mb-4 flex items-center gap-4">
              Status: <Switch onColor="#6366f1" checked={status === 'Active'} onChange={handleSwitchBtn} />
            </div>

            <div
              onClick={handleRenewClick}
              className={`mt-4 rounded-lg p-3 border-2 border-slate-200 text-center w-full lg:w-1/2 cursor-pointer ${
                status === 'Active'
                  ? 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'
                  : 'hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'
              }`}
            >
              Renew Membership
            </div>

            {showRenewOptions && (
              <div className="rounded-lg p-5 my-5 bg-white bg-opacity-10 backdrop-blur-md w-full">
                <div className="my-5">
                  <div className="text-xl mb-2 font-semibold">Membership</div>
                  <select
                    className="w-full border-2 p-2 rounded-lg text-black"
                    onChange={handleOnChangeSelect}
                    value={planMember}
                  >
                    {membership.map((item) => (
                      <option key={item._id} value={item._id}>
                        {item.months} Months Membership
                      </option>
                    ))}
                  </select>
                  <div
                    onClick={handleRenewSaveBtn}
                    className="mt-3 rounded-lg p-3 border-2 border-slate-200 text-center w-1/2 mx-auto cursor-pointer hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                  >
                    Save Renewal
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <ToastContainer />
      </div>
    </div>
  );
};

export default MemberDetail;