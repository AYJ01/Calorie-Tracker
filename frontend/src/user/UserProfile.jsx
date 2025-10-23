import React from 'react'
import UserProfileData from './UserProfileData';

const UserProfile = () => {
 const { profile, loading, error, userId } = UserProfileData();

    // 2. Handle state display
    if (loading) {
        return <div className="p-4">Loading profile for user ID {userId}...</div>;
    }

    if (error) {
        return <div className="p-4 text-red-600">Error: {error}</div>;
    }

    if (!profile) {
        return <div className="p-4">Profile not found.</div>;
    }

    return (
        <div className="p-6 border rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">User Profile (ID: {userId})</h3>
            <p><strong>Age:</strong> {profile.age || 'Not set'}</p>
            <p><strong>Weight:</strong> {profile.weight || 'Not set'}</p>
            
        </div>
    );
};
export default UserProfile