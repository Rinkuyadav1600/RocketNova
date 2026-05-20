import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Home, User, ShoppingBag, MessageSquare, LogOut } from 'lucide-react';

const DashboardOverview = () => <div className="p-10"><h1 className="text-4xl font-extrabold mb-4 text-slate-900">Dashboard Overview</h1><p className="text-slate-600 text-lg">Welcome to your client portal.</p></div>;
const MyProfile = () => <div className="p-10"><h1 className="text-4xl font-extrabold mb-4 text-slate-900">My Profile</h1></div>;
const MyOrders = () => <div className="p-10"><h1 className="text-4xl font-extrabold mb-4 text-slate-900">My Orders</h1></div>;
const Messages = () => <div className="p-10"><h1 className="text-4xl font-extrabold mb-4 text-slate-900">Messages</h1></div>;

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)] bg-slate-50">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-slate-200 p-8 relative hidden md:block shadow-sm z-10">
        <h2 className="text-xl font-extrabold text-slate-900 mb-10 tracking-tight">Client Portal</h2>
        <nav className="space-y-3">
          <Link to="/dashboard" className="flex items-center space-x-4 p-4 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors font-semibold">
            <Home className="w-5 h-5 text-accent-gold" />
            <span>Overview</span>
          </Link>
          <Link to="/dashboard/profile" className="flex items-center space-x-4 p-4 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors font-semibold">
            <User className="w-5 h-5 text-accent-gold" />
            <span>My Profile</span>
          </Link>
          <Link to="/dashboard/orders" className="flex items-center space-x-4 p-4 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors font-semibold">
            <ShoppingBag className="w-5 h-5 text-accent-gold" />
            <span>My Orders</span>
          </Link>
          <Link to="/dashboard/messages" className="flex items-center space-x-4 p-4 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors font-semibold">
            <MessageSquare className="w-5 h-5 text-accent-gold" />
            <span>Messages</span>
          </Link>
        </nav>
        <div className="absolute bottom-10 w-[calc(100%-4rem)]">
          <button onClick={handleLogout} className="flex items-center space-x-4 p-4 rounded-xl w-full hover:bg-red-50 text-red-600 transition-colors font-semibold">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<DashboardOverview />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/messages" element={<Messages />} />
        </Routes>
      </div>
    </div>
  );
}
