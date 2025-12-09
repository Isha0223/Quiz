import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGraduationCap, FaTrophy, FaPlus, FaCode, FaChartLine } from 'react-icons/fa'; // Import icons
import './Home.css'; // Use the same CSS file for shared styling

// Mock Data for the Dashboard
const USER_STATS = [
    { icon: <FaGraduationCap />, label: "Quizzes Completed", value: 42 },
    { icon: <FaTrophy />, label: "Highest Score", value: "98%" },
    { icon: <FaCode />, label: "Language Mastery", value: "JavaScript" },
    { icon: <FaChartLine />, label: "Streak", value: 15 },
];

const RECENT_ACTIVITY = [
    { title: "Python Basics Quiz", score: "85%", date: "Dec 7" },
    { title: "CSS Flexbox Practice", score: "92%", date: "Dec 6" },
    { title: "Java OOPs Test", score: "60%", date: "Dec 5" },
];

const QUICK_ACTIONS = [
    { title: "Create New Quiz", key: "create", description: "Design a new quiz for your students/peers.", className: "action-create" },
    { title: "Join Game", key: "join", description: "Enter a game code to join an active quiz.", className: "action-join" },
    { title: "View Reports", key: "reports", description: "Analyze results from past hosted quizzes.", className: "action-reports" },
];


export default function Dashboard() {
    const navigate = useNavigate();

    const handleActionClick = (key) => {
        // Simple navigation logic based on action key
        switch (key) {
            case 'create':
                alert("Redirect to Quiz Creation Page"); // Replace with actual route
                break;
            case 'join':
                alert("Redirect to Join Quiz Page"); // Replace with actual route
                break;
            case 'reports':
                alert("Redirect to Reports Page"); // Replace with actual route
                break;
            default:
                break;
        }
    };
    
    // Function to handle logout and navigate back to Home
    const handleLogout = () => navigate("/");

    return (
        <div className="dashboard-root">
            <nav className="dashboard-nav">
                <div className="nav-logo">Coding Quiz Hub</div>
                <div className="nav-links">
                    <button className="nav-link-btn active">Dashboard</button>
                    <button className="nav-link-btn">My Quizzes</button>
                    <button className="nav-link-btn">Settings</button>
                </div>
                <button className="nav-logout-btn" onClick={handleLogout}>Logout</button>
            </nav>

            <div className="dashboard-container">
                <header className="dashboard-header">
                    <h1>Welcome Back, CodeMaster!</h1>
                    <p>Your hub for coding practice and quiz management.</p>
                </header>
                <hr className="divider" />

                {/* Quick Stats Section */}
                <section className="stats-section">
                    <h2>Your Progress Snapshot</h2>
                    <div className="stats-grid">
                        {USER_STATS.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <span className="stat-icon">{stat.icon}</span>
                                <div className="stat-info">
                                    <div className="stat-value">{stat.value}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                <hr className="divider" />

                {/* Quick Actions Section */}
                <section className="actions-section">
                    <h2>Quick Actions</h2>
                    <div className="actions-grid">
                        {QUICK_ACTIONS.map((action) => (
                            <div 
                                key={action.key} 
                                className={`action-card ${action.className}`}
                                onClick={() => handleActionClick(action.key)}
                            >
                                <FaPlus className="action-icon" />
                                <h3>{action.title}</h3>
                                <p>{action.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
                <hr className="divider" />

                {/* Recent Activity Section */}
                <section className="activity-section">
                    <h2>Recent Quiz Activity</h2>
                    <div className="activity-list">
                        {RECENT_ACTIVITY.map((activity, index) => (
                            <div key={index} className="activity-item">
                                <span className="activity-date">{activity.date}</span>
                                <span className="activity-title">{activity.title}</span>
                                <span className="activity-score" style={{color: activity.score.includes('9') ? 'var(--green-500)' : activity.score.includes('6') ? 'var(--red-500)' : 'var(--blue-500)'}}>{activity.score}</span>
                                <button className="activity-view-btn">View Details</button>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="dashboard-footer-spacer">
                    <p>Continue your coding journey!</p>
                </div>
            </div>
        </div>
    );
}