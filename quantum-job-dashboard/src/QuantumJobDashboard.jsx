import React, { useState } from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { Users, Briefcase, Eye, Play, Zap, MessageCircle, Settings, Search, Bell, Filter, BarChart3 } from 'lucide-react';
import './QuantumJobDashboard.css';

const QuantumJobDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showWhatsApp, setShowWhatsApp] = useState(false); // 👈 new state

  // Sample data
  const deviceData = [
    { name: 'IBM Quantum', active: 12, total: 15 },
    { name: 'Google Sycamore', active: 8, total: 10 },
    { name: 'IonQ', active: 5, total: 7 },
    { name: 'Rigetti', active: 3, total: 5 },
    { name: 'Xanadu', active: 4, total: 6 }
  ];

  const jobStatusData = [
    { name: 'Completed', value: 245, color: '#22c55e' },
    { name: 'Running', value: 89, color: '#3b82f6' },
    { name: 'Queued', value: 156, color: '#f59e0b' },
    { name: 'Failed', value: 23, color: '#ef4444' }
  ];

  const userTypeData = [
    { type: 'Researchers', count: 156, color: '#8b5cf6' },
    { type: 'Students', count: 234, color: '#06b6d4' },
    { type: 'Educators', count: 89, color: '#10b981' },
    { type: 'Scientists', count: 167, color: '#f59e0b' }
  ];

  const jobViewsData = [
    { day: 'Mon', views: 1200 },
    { day: 'Tue', views: 1890 },
    { day: 'Wed', views: 2100 },
    { day: 'Thu', views: 1750 },
    { day: 'Fri', views: 2400 },
    { day: 'Sat', views: 1100 },
    { day: 'Sun', views: 950 }
  ];

  const recentJobs = [
    { id: 'QJ001', title: 'Quantum ML Algorithm', user: 'Dr. Smith', status: 'running', device: 'IBM Quantum' },
    { id: 'QJ002', title: 'VQE Optimization', user: 'Alice Chen', status: 'queued', device: 'IonQ' },
    { id: 'QJ003', title: 'Quantum Cryptography', user: 'Prof. Johnson', status: 'completed', device: 'Rigetti' },
    { id: 'QJ004', title: 'Error Correction Study', user: 'Dr. Patel', status: 'running', device: 'Google Sycamore' }
  ];

  const StatCard = ({ icon: Icon, title, value, change, color }) => (
    <div className="stat-card" style={{ borderLeftColor: color }}>
      <div className="stat-content">
        <div>
          <p className="stat-title">{title}</p>
          <p className="stat-value">{value}</p>
          {change && <p className="stat-change">+{change}% from last week</p>}
        </div>
        <Icon className="stat-icon" style={{ color }} />
      </div>
    </div>
  );

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`tab-button ${activeTab === id ? 'active' : ''}`}
    >
      <Icon className="tab-icon" /> {label}
    </button>
  );

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <Zap className="logo" />
          <h1>Quantum Job Tracker</h1>
        </div>
        <div className="header-right">
          <Search className="icon" />
          <Bell className="icon" />
          <MessageCircle className="icon green" />
          <div className="user-avatar">U</div>
        </div>
      </header>

      <div className="content full-width">
        {/* Navigation Tabs */}
        <div className="tabs">
          <TabButton id="overview" label="Overview" icon={BarChart3} />
          <TabButton id="devices" label="Devices" icon={Zap} />
          <TabButton id="jobs" label="Jobs" icon={Briefcase} />
          <TabButton id="users" label="Users" icon={Users} />
          {/* Removed WhatsApp AI Tab from here */}
        </div>

       {/* Overview Tab */}
{activeTab === 'overview' && (
  <div className="overview-container">
    {/* Top row (stat cards) */}
    <div className="grid stats">
      <StatCard icon={Zap} title="Active Devices" value="32" change="12" color="#3b82f6" />
      <StatCard icon={Play} title="Running Jobs" value="89" change="8" color="#10b981" />
      <StatCard icon={Eye} title="Total Views" value="12.4k" change="15" color="#f59e0b" />
      <StatCard icon={Briefcase} title="Job Postings" value="513" change="22" color="#8b5cf6" />
    </div>

    {/* Bottom row (charts) */}
    <div className="grid charts">
      <div className="card">
        <h3>Job Views This Week</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={jobViewsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="views" stroke="#3b82f6" fill="#93c5fd" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="card">
        <h3>Job Status Distribution</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={jobStatusData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              dataKey="value"
            >
              {jobStatusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <div className="legend">
          {jobStatusData.map((item, index) => (
            <div key={index} className="legend-item">
              <span
                className="legend-dot"
                style={{ backgroundColor: item.color }}
              ></span>
              {item.name}: {item.value}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)}

       {/* Devices Tab */}
        {activeTab === 'devices' && (
          <div className="card">
            <h3>Quantum Device Status</h3>
            <ResponsiveContainer width="100%" height={400}>
              <RechartsBarChart data={deviceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="active" fill="#10b981" name="Active" />
                <Bar dataKey="total" fill="#e5e7eb" name="Total" />
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="card">
            <div className="card-header">
              <h3>Recent Quantum Jobs</h3>
              <div className="filters">
                <Filter className="icon" />
                <select>
                  <option>All Status</option>
                  <option>Running</option>
                  <option>Queued</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>
            <table className="jobs-table">
              <thead>
                <tr>
                  <th>Job ID</th>
                  <th>Title</th>
                  <th>User</th>
                  <th>Status</th>
                  <th>Device</th>
                </tr>
              </thead>
              <tbody>
                {recentJobs.map((job) => (
                  <tr key={job.id}>
                    <td>{job.id}</td>
                    <td>{job.title}</td>
                    <td>{job.user}</td>
                    <td><span className={`status ${job.status}`}>{job.status}</span></td>
                    <td>{job.device}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="grid users">
            <div className="card">
              <h3>User Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={userTypeData} cx="50%" cy="50%" outerRadius={80} dataKey="count">
                    {userTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3>User Profiles</h3>
              {userTypeData.map((item, index) => (
                <div key={index} className="user-profile">
                  <div className="user-avatar">{item.type[0]}</div>
                  <div className="user-info">
                    <p>{item.type}</p>
                    <small>Active users: {item.count}</small>
                  </div>
                  <button className="details-btn">View Details</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Floating WhatsApp Agent (Quantum Pulse) */}
      <div className="whatsapp-ai-widget">
        <button className="ai-toggle" onClick={() => setShowWhatsApp(!showWhatsApp)}><center>🤖</center></button>
        {showWhatsApp && (
          <div className="ai-card">
            <h3>Quantum Pulse</h3>
            <p>WhatsApp Agent</p>
            <p>📞 +1 (234) 567-8901</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuantumJobDashboard;
