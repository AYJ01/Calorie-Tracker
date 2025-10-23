import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const PROFILE_API_URL = "http://127.0.0.1:8000/userprofile/";

/**
 * Custom hook to fetch user profile data for the current session user.
 * @returns {object} An object containing profile data, loading state, and error state.
 */
const UserProfileData = () => { 
    // Get the userId inside the hook (as it depends on localStorage)
    const userId = localStorage.getItem("userIdSession");
    console.log(userId,"<-- UserID")
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Memoize the fetch function
    const fetchProfileData = useCallback(async () => {
        const accessToken = localStorage.getItem('accessToken'); 
        
        if (!userId || !accessToken) {
            setError("Authentication data missing. Please log in.");
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);
        
        // Construct the filtering URL: ?user={userId}
        const fetchURL = `${PROFILE_API_URL}?user=${userId}`;

        try {
            const response = await axios.get(fetchURL, {
                headers: { Authorization: `Bearer ${accessToken}` },
            });

            if (response.data && response.data.length > 0) {
                // Return the profile object
                setProfile(response.data[0]); 
            } else {
                setProfile(null);
                setError(`Profile for user ID ${userId} not found.`);
            }

        } catch (err) {
            console.error("Profile Fetch Error:", err.response || err);
            setError("Failed to load profile data. Check network or server configuration.");
        } finally {
            setLoading(false);
        }
    }, [userId]); // Only runs if userId changes (which shouldn't happen after initial load)

    useEffect(() => {
        fetchProfileData();
    }, [fetchProfileData]);

    // Return the state variables for the component to use
    return { profile, loading, error, userId };
};

export default UserProfileData;