import "../styles/pages/Profile.css";

function Profile() {
    return (
        <div className="profile">
            <div className="profile-card">

                {/* Header */}
                <div className="profile-header">
                    <img
                        src="https://via.placeholder.com/100"
                        alt="User"
                        className="avatar"
                    />

                    <div>
                        <h1>John Doe</h1>
                        <p className="email">john@example.com</p>
                    </div>
                </div>

                {/* Sections */}
                <div className="profile-grid">

                    <div className="profile-box">
                        <h3>Account Info</h3>
                        <p><span>Username:</span> johndoe</p>
                        <p><span>Member Since:</span> Jan 2024</p>
                    </div>

                    <div className="profile-box">
                        <h3>Address</h3>
                        <p>123 Main Street</p>
                        <p>Delhi, India</p>
                    </div>

                    <div className="profile-box full">
                        <h3>Orders</h3>
                        <p className="muted">No recent orders</p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Profile;