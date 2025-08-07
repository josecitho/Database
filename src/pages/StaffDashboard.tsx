import React, { useState } from 'react';
import { Calendar, Users, TrendingUp, Clock, DollarSign, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const StaffDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const todayAppointments = [
    {
      id: '1',
      time: '9:00 AM',
      client: 'Maria Garcia',
      service: 'Balayage & Cut',
      duration: 180,
      price: 245,
      status: 'confirmed'
    },
    {
      id: '2',
      time: '1:00 PM',
      client: 'Sofia Rodriguez',
      service: 'Facial Treatment',
      duration: 60,
      price: 75,
      status: 'in-progress'
    },
    {
      id: '3',
      time: '3:30 PM',
      client: 'Isabella Lopez',
      service: 'Hair Color',
      duration: 120,
      price: 120,
      status: 'upcoming'
    }
  ];

  const weeklyStats = {
    totalAppointments: 28,
    totalRevenue: 2840,
    averageRating: 4.9,
    clientsServed: 24,
    weeklyGrowth: 12
  };

  const upcomingWeek = [
    { day: 'Monday', date: '15', appointments: 6, revenue: 520 },
    { day: 'Tuesday', date: '16', appointments: 8, revenue: 680 },
    { day: 'Wednesday', date: '17', appointments: 5, revenue: 450 },
    { day: 'Thursday', date: '18', appointments: 7, revenue: 620 },
    { day: 'Friday', date: '19', appointments: 9, revenue: 780 },
    { day: 'Saturday', date: '20', appointments: 6, revenue: 540 },
    { day: 'Sunday', date: '21', appointments: 3, revenue: 280 }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: TrendingUp },
    { id: 'schedule', name: 'Schedule', icon: Calendar },
    { id: 'clients', name: 'Clients', icon: Users },
    { id: 'performance', name: 'Performance', icon: Star }
  ];

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today's Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{todayAppointments.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-rose-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today's Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                ${todayAppointments.reduce((sum, apt) => sum + apt.price, 0)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Weekly Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${weeklyStats.totalRevenue}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold text-gray-900">{weeklyStats.averageRating}</p>
            </div>
            <Star className="w-8 h-8 text-gold-500 fill-current" />
          </div>
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Today's Schedule</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {todayAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-900">{appointment.time}</p>
                    <p className="text-xs text-gray-500">{appointment.duration}m</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{appointment.client}</h3>
                    <p className="text-sm text-gray-600">{appointment.service}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${appointment.price}</p>
                  <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    appointment.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                    appointment.status === 'in-progress' ? 'bg-green-100 text-green-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {appointment.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ScheduleTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Weekly Schedule</h2>
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Block Time
          </button>
          <button className="px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700">
            Add Appointment
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="grid grid-cols-7 gap-0 border-b border-gray-200">
          {upcomingWeek.map((day, index) => (
            <div key={index} className="p-4 text-center border-r border-gray-200 last:border-r-0">
              <div className="font-medium text-gray-900">{day.day}</div>
              <div className="text-2xl font-bold text-gray-900 mt-1">{day.date}</div>
              <div className="text-sm text-gray-600 mt-2">
                {day.appointments} appointments
              </div>
              <div className="text-sm font-medium text-green-600">
                ${day.revenue}
              </div>
            </div>
          ))}
        </div>
        
        {/* Time slots would go here in a real application */}
        <div className="p-6 text-center text-gray-500">
          <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Detailed calendar view would be implemented here</p>
        </div>
      </div>
    </div>
  );

  const ClientsTab = () => {
    const recentClients = [
      { name: 'Maria Garcia', lastVisit: '2025-01-28', totalSpent: 1240, visits: 8, rating: 5 },
      { name: 'Sofia Rodriguez', lastVisit: '2025-01-25', totalSpent: 890, visits: 5, rating: 5 },
      { name: 'Isabella Lopez', lastVisit: '2025-01-22', totalSpent: 650, visits: 4, rating: 4 },
      { name: 'Carmen Fernandez', lastVisit: '2025-01-20', totalSpent: 320, visits: 2, rating: 5 }
    ];

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Client Management</h2>
          <button className="px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700">
            Add New Client
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Recent Clients</h3>
              <input
                type="search"
                placeholder="Search clients..."
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-rose-500 focus:border-rose-500"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Visit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Spent</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Visits</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentClients.map((client, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{client.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(client.lastVisit).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${client.totalSpent}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {client.visits}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < client.rating ? 'text-gold-400 fill-current' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-rose-600 hover:text-rose-700 font-medium">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const PerformanceTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Performance Analytics</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Performance */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Performance</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Revenue</span>
              <span className="font-semibold text-gray-900">$8,540</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Appointments</span>
              <span className="font-semibold text-gray-900">67</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Average Rating</span>
              <span className="font-semibold text-gray-900">4.8</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Client Retention</span>
              <span className="font-semibold text-gray-900">85%</span>
            </div>
          </div>
        </div>

        {/* Service Breakdown */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Services</h3>
          <div className="space-y-3">
            {['Balayage', 'Hair Cut', 'Color', 'Highlights', 'Facial'].map((service, index) => {
              const percentages = [35, 25, 20, 15, 5];
              return (
                <div key={service}>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{service}</span>
                    <span className="font-medium">{percentages[index]}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-rose-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentages[index]}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Goals</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Revenue Goal</span>
              <span className="text-sm font-medium">$8,540 / $10,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Appointments Goal</span>
              <span className="text-sm font-medium">67 / 80</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '84%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Rating Goal</span>
              <span className="text-sm font-medium">4.8 / 4.5</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gold-500 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Staff Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user?.name}! Here's your daily overview.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-rose-100 text-rose-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'schedule' && <ScheduleTab />}
            {activeTab === 'clients' && <ClientsTab />}
            {activeTab === 'performance' && <PerformanceTab />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;