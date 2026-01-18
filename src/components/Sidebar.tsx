import React from 'react';
import { BookOpen, BookCheck, Bookmark, LayoutDashboard, BarChart3, Settings, PlusCircle, Import } from 'lucide-react';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'all', label: 'All Books', icon: BookOpen },
        { id: 'currently-reading', label: 'Currently Reading', icon: BookOpen, color: '#377458' },
        { id: 'want-to-read', label: 'Want to Read', icon: Bookmark },
        { id: 'read', label: 'Read', icon: BookCheck },
        { id: 'stats', label: 'Statistics', icon: BarChart3 },
        { id: 'import', label: 'Import Data', icon: Import },
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <BookOpen size={24} color="var(--color-accent)" />
                <span>ReadingTracker</span>
            </div>
            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(item.id)}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>
            <div className="sidebar-footer">
                <button className="add-book-btn">
                    <PlusCircle size={20} />
                    <span>Add Book</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
