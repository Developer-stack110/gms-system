import axios from "axios";

const getMonthlyJoined = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/monthly-member', { withCredentials: true });
        return { members: response.data.numbers || [] }; // Extract 'numbers' as 'members', handle undefined
    } catch (error) {
        console.error('Error fetching monthly joined members:', error);
        return { members: [] };
    }
}

const threeDayExpire = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/within-3-days-expiring', { withCredentials: true });
        return { members: response.data.numbers || [] }; // Use numbers instead of members
    } catch (error) {
        console.error('Error fetching members expiring in 3 days:', error);
        return { members: [] };
    }
}

const fourToSevenDaysExpire = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/within-4-7-expiring', { withCredentials: true });
        return { members: response.data.numbers || [] };
    } catch (error) {
        console.error('Error fetching members expiring in 4-7 days:', error);
        return { members: [] };
    }
}

const expired = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/expired-member', { withCredentials: true });
        return { members: response.data.numbers || [] };
    } catch (error) {
        console.error('Error fetching expired members:', error);
        return { members: [] };
    }
}

    const inActiveMembers = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/inactive-members', {
            withCredentials: true,
        });
        console.log("Inactive members:", response.data);
        return { members: response.data.numbers || [] };
    } catch (error) {
        console.error('Error fetching inactive members:', error);
        return { members: [] };
    }
}
export { getMonthlyJoined, threeDayExpire, fourToSevenDaysExpire, expired, inActiveMembers };