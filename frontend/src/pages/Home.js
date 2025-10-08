import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { currentUser, role } = useAuth();

  const getWelcomeMessage = () => !currentUser ? "Welcome to Craft Fair Tracker" : `Welcome back, ${currentUser.displayName || currentUser.email}`;

  const getRoleBadge = () => {
    const badgeClass = role === 'admin' ? 'bg-danger' : role === 'manager' ? 'bg-warning' : 'bg-info';
    return <span className={`badge ${badgeClass} ms-2`}>{role?.charAt(0).toUpperCase() + role?.slice(1)}</span>;
  };

  const renderDashboard = () => {
    if (!currentUser) return renderPublicDashboard();
    return role === 'admin' ? renderAdminDashboard() : role === 'manager' ? renderManagerDashboard() : renderUserDashboard();
  };

  const renderPublicDashboard = () => (
    <div className="row mb-5">
      <div className="col-12">
        <h2 className="h3 mb-4">Features</h2>
        <div className="row">
          {[
            { icon: 'fas fa-store text-primary', title: 'Vendor Management', desc: 'Complete vendor registration and management system with role-based access control.' },
            { icon: 'fas fa-calendar-check text-success', title: 'Booth Booking', desc: 'Easy booth reservation system for vendors to secure their space at craft fairs.' },
            { icon: 'fas fa-chart-line text-info', title: 'Sales Tracking', desc: 'Track sales performance with detailed reporting and analytics for better insights.' }
          ].map((feature, i) => (
            <div key={i} className="col-md-4 mb-3">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title"><i className={feature.icon}></i> {feature.title}</h5>
                  <p className="card-text">{feature.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderUserDashboard = () => (
    <>
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="h3 mb-4">Quick Actions</h2>
          <div className="row g-3">
            {[
              { to: '/vendor', icon: 'fas fa-store fa-3x text-primary', title: 'Vendor Registration', desc: 'Register as a vendor or update your information' },
              { to: '/booking', icon: 'fas fa-calendar-check fa-3x text-success', title: 'Booth Booking', desc: 'Reserve your booth space for upcoming events' },
              { to: '/sales', icon: 'fas fa-chart-line fa-3x text-info', title: 'Sales Tracking', desc: 'Record and monitor your sales performance' },
              { to: '/feedback', icon: 'fas fa-comments fa-3x text-warning', title: 'Feedback', desc: 'Share your experience and suggestions' }
            ].map((action, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <Link to={action.to} className="text-decoration-none">
                  <div className="card h-100 hover-card">
                    <div className="card-body text-center">
                      <i className={action.icon}></i>
                      <h5 className="card-title">{action.title}</h5>
                      <p className="card-text text-muted">{action.desc}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <h2 className="h3 mb-4">Your Overview</h2>
          <div className="row g-3">
            {[
              { num: '3', label: 'Events Participated', color: 'text-primary' },
              { num: '$2,450', label: 'Total Sales', color: 'text-success' },
              { num: '4.6/5', label: 'Average Rating', color: 'text-info' },
              { num: '12', label: 'Products Listed', color: 'text-warning' }
            ].map((stat, i) => (
              <div key={i} className="col-md-3">
                <div className="card text-center">
                  <div className="card-body">
                    <h3 className={stat.color}>{stat.num}</h3>
                    <p className="card-text text-muted">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderManagerDashboard = () => (
    <>
      <div className="row mb-4">
        <div className="col-12">
          <div className="alert alert-warning d-flex align-items-center">
            <i className="fas fa-user-tie fa-2x me-3"></i>
            <div>
              <h4 className="alert-heading mb-1">Event Manager Access</h4>
              <p className="mb-0">You have management oversight for craft fairs, vendors, and operations.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-12">
          <h2 className="h3 mb-4">Event Management Center</h2>
          <div className="row g-3">
            {[
              { to: '/vendors', icon: 'fas fa-users fa-3x text-warning', title: 'Vendor Oversight', desc: 'Manage vendor registrations and booth assignments', badge: 'Manager Access' },
              { to: '/reports', icon: 'fas fa-chart-bar fa-3x text-warning', title: 'Event Analytics', desc: 'Monitor event performance and vendor metrics', badge: 'Manager Access' },
              { icon: 'fas fa-calendar-alt fa-3x text-warning', title: 'Event Coordination', desc: 'Schedule and manage craft fair events', badge: 'Manager Access' },
              { icon: 'fas fa-tasks fa-3x text-warning', title: 'Operational Tasks', desc: 'Track event preparation and vendor coordination', badge: 'Manager Access' }
            ].map((item, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                {item.to ? (
                  <Link to={item.to} className="text-decoration-none">
                    <div className="card h-100 hover-card border-warning">
                      <div className="card-body text-center">
                        <i className={item.icon}></i>
                        <h5 className="card-title text-warning">{item.title}</h5>
                        <p className="card-text text-muted">{item.desc}</p>
                        <span className="badge bg-warning">{item.badge}</span>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="card h-100 border-warning">
                    <div className="card-body text-center">
                      <i className={item.icon}></i>
                      <h5 className="card-title text-warning">{item.title}</h5>
                      <p className="card-text text-muted">{item.desc}</p>
                      <span className="badge bg-warning">{item.badge}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-12">
          <h2 className="h3 mb-4">Operational Performance Center</h2>
          <div className="row g-3">
            {[
              { num: '12', label: 'Events This Month', trend: '+3 from last month' },
              { num: '284', label: 'Active Vendors', trend: '+18 this week' },
              { num: '$47,890', label: 'Monthly Revenue', trend: '+22% vs target' },
              { num: '4.8/5', label: 'Vendor Satisfaction', trend: 'Excellent' }
            ].map((stat, i) => (
              <div key={i} className="col-md-3">
                <div className="card text-center border-warning">
                  <div className="card-body">
                    <h3 className="text-warning">{stat.num}</h3>
                    <p className="card-text text-muted">{stat.label}</p>
                    <small className="text-success">{stat.trend}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-12">
          <h2 className="h3 mb-4">Priority Task Management</h2>
          <div className="row">
            <div className="col-md-8">
              <div className="card border-warning">
                <div className="card-header bg-warning text-white">
                  <h5 className="mb-0">Current Operational Tasks</h5>
                </div>
                <div className="card-body">
                  <div className="list-group list-group-flush">
                    {[
                      { icon: 'fas fa-user-check text-success', title: 'Review Vendor Applications', desc: '23 new applications pending review', badge: 'High Priority' },
                      { icon: 'fas fa-calendar-plus text-info', title: 'Update Event Schedules', desc: 'Next month\'s craft fair calendar', badge: 'In Progress' },
                      { icon: 'fas fa-chart-line text-warning', title: 'Generate Monthly Reports', desc: 'Performance analytics due this week', badge: 'Due Soon' },
                      { icon: 'fas fa-comments text-secondary', title: 'Vendor Communication', desc: '12 unanswered messages', badge: '5 Pending' }
                    ].map((task, i) => (
                      <div key={i} className="list-group-item d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <i className={`${task.icon} me-3`}></i>
                          <div>
                            <strong>{task.title}</strong><br/>
                            <small className="text-muted">{task.desc}</small>
                          </div>
                        </div>
                        <span className={`badge ${task.badge.includes('High') ? 'bg-primary' : task.badge.includes('In Progress') ? 'bg-success' : task.badge.includes('Due') ? 'bg-warning' : 'bg-info'}`}>{task.badge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-warning">
                <div className="card-header bg-warning text-white">
                  <h5 className="mb-0">Performance Metrics</h5>
                </div>
                <div className="card-body">
                  {[
                    { label: 'Event Success Rate', value: '94%', color: 'bg-success' },
                    { label: 'Vendor Retention', value: '87%', color: 'bg-info' },
                    { label: 'Task Completion', value: '91%', color: 'bg-warning' }
                  ].map((metric, i) => (
                    <div key={i} className="mb-3">
                      <div className="d-flex justify-content-between">
                        <span>{metric.label}</span>
                        <strong className="text-success">{metric.value}</strong>
                      </div>
                      <div className="progress mt-1">
                        <div className={`progress-bar ${metric.color}`} style={{width: metric.value}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <h2 className="h3 mb-4">Management Quick Actions</h2>
          <div className="row g-3">
            {[
              { icon: 'fas fa-plus-circle fa-2x', title: 'Create Event', desc: 'Schedule new craft fair' },
              { icon: 'fas fa-envelope fa-2x', title: 'Bulk Notifications', desc: 'Send updates to vendors' },
              { icon: 'fas fa-file-alt fa-2x', title: 'Generate Reports', desc: 'Create event summaries' }
            ].map((action, i) => (
              <div key={i} className="col-md-4">
                <button className="btn btn-outline-warning w-100 h-100 p-4">
                  <i className={`${action.icon} mb-3`}></i>
                  <h6>{action.title}</h6>
                  <small>{action.desc}</small>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderAdminDashboard = () => (
    <>
      <div className="row mb-4">
        <div className="col-12">
          <div className="alert alert-danger d-flex align-items-center">
            <i className="fas fa-crown fa-2x me-3"></i>
            <div>
              <h4 className="alert-heading mb-1">Administrator Access</h4>
              <p className="mb-0">You have full system access and control over all operations.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-12">
          <h2 className="h3 mb-4">Administrative Control Center</h2>
          <div className="row g-3">
            {[
              { to: '/vendors', icon: 'fas fa-users-cog fa-3x text-danger', title: 'User Administration', desc: 'Manage all user accounts, roles, and permissions', badge: 'Admin Only' },
              { to: '/reports', icon: 'fas fa-chart-pie fa-3x text-danger', title: 'System Analytics', desc: 'Comprehensive system-wide reports and insights', badge: 'Admin Only' },
              { icon: 'fas fa-cog fa-3x text-danger', title: 'System Configuration', desc: 'Configure system parameters and settings', badge: 'Admin Only' },
              { icon: 'fas fa-shield-alt fa-3x text-danger', title: 'Security Management', desc: 'Monitor and manage system security', badge: 'Admin Only' }
            ].map((item, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                {item.to ? (
                  <Link to={item.to} className="text-decoration-none">
                    <div className="card h-100 hover-card border-danger">
                      <div className="card-body text-center">
                        <i className={item.icon}></i>
                        <h5 className="card-title text-danger">{item.title}</h5>
                        <p className="card-text text-muted">{item.desc}</p>
                        <span className="badge bg-danger">{item.badge}</span>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="card h-100 border-danger">
                    <div className="card-body text-center">
                      <i className={item.icon}></i>
                      <h5 className="card-title text-danger">{item.title}</h5>
                      <p className="card-text text-muted">{item.desc}</p>
                      <span className="badge bg-danger">{item.badge}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-12">
          <h2 className="h3 mb-4">System Command Center</h2>
          <div className="row g-3">
            {[
              { num: '847', label: 'Total Registered Users', trend: '+12% this month' },
              { num: '156', label: 'Active Craft Fairs', trend: '+8 this week' },
              { num: '$284,560', label: 'Total System Revenue', trend: '+15% this month' },
              { num: '4.9/5', label: 'Overall Rating', trend: 'Exceptional' }
            ].map((stat, i) => (
              <div key={i} className="col-md-3">
                <div className="card text-center border-danger">
                  <div className="card-body">
                    <h3 className="text-danger">{stat.num}</h3>
                    <p className="card-text text-muted">{stat.label}</p>
                    <small className="text-success">{stat.trend}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-12">
          <h2 className="h3 mb-4">System Health Monitor</h2>
          <div className="row">
            <div className="col-md-6">
              <div className="card border-danger">
                <div className="card-header bg-danger text-white">
                  <h5 className="mb-0">System Diagnostics</h5>
                </div>
                <div className="card-body">
                  <div className="row text-center">
                    {['Database', 'API Services', 'File Storage'].map((service, i) => (
                      <div key={i} className="col-4">
                        <i className="fas fa-check-circle fa-2x text-success mb-2"></i>
                        <p className="mb-1 fw-bold text-success">{service}</p>
                        <small className="text-muted">99.{i === 0 ? '9' : i === 1 ? '8' : '9'}% Uptime</small>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-danger">
                <div className="card-header bg-danger text-white">
                  <h5 className="mb-0">Critical Notifications</h5>
                </div>
                <div className="card-body">
                  <div className="list-group list-group-flush">
                    {[
                      { title: 'Security Update Available', desc: 'Firebase security patch released', badge: 'High' },
                      { title: 'Database Maintenance', desc: 'Scheduled for next week', badge: 'Medium' },
                      { title: 'New Vendor Registrations', desc: '23 pending approvals', badge: 'Low' }
                    ].map((notification, i) => (
                      <div key={i} className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                          <strong>{notification.title}</strong><br/>
                          <small className="text-muted">{notification.desc}</small>
                        </div>
                        <span className={`badge ${notification.badge === 'High' ? 'bg-warning' : notification.badge === 'Medium' ? 'bg-info' : 'bg-success'}`}>{notification.badge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <h2 className="h3 mb-4">Administrative Actions</h2>
          <div className="row g-3">
            {[
              { icon: 'fas fa-user-plus fa-2x', title: 'Create New Admin', desc: 'Add new administrator accounts' },
              { icon: 'fas fa-database fa-2x', title: 'Database Backup', desc: 'Initiate system backup' },
              { icon: 'fas fa-file-export fa-2x', title: 'Export Reports', desc: 'Generate comprehensive reports' }
            ].map((action, i) => (
              <div key={i} className="col-md-4">
                <button className="btn btn-outline-danger w-100 h-100 p-4">
                  <i className={`${action.icon} mb-3`}></i>
                  <h6>{action.title}</h6>
                  <small>{action.desc}</small>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="container-fluid py-4">
      <div className="row mb-5">
        <div className="col-12">
          <div className="jumbotron bg-light p-5 rounded">
            <h1 className="display-4">
              {getWelcomeMessage()}
              {currentUser && getRoleBadge()}
            </h1>
            <p className="lead">
              {!currentUser ? "Your complete solution for managing craft fairs, vendors, and sales tracking." : "Manage your craft fair operations efficiently with our comprehensive tracking system."}
            </p>
            {!currentUser && <Link to="/login" className="btn btn-primary btn-lg">Get Started</Link>}
          </div>
        </div>
      </div>
      {renderDashboard()}
    </div>
  );
};

export default Home;
