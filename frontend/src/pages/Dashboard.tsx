import React, { useEffect, useState } from 'react';
import { Users, BookOpen, BarChart3, DollarSign } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    totalFees: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [students, teachers, classes_, fees] = await Promise.all([
        api.get('/students').catch(() => ({ data: [] })),
        api.get('/teachers').catch(() => ({ data: [] })),
        api.get('/classes').catch(() => ({ data: [] })),
        api.get('/fees').catch(() => ({ data: [] })),
      ]);

      setStats({
        totalStudents: students.data.length || 0,
        totalTeachers: teachers.data.length || 0,
        totalClasses: classes_.data.length || 0,
        totalFees: fees.data.reduce((sum: number, fee: any) => sum + (fee.amount || 0), 0),
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</p>
        </div>
        <Icon className={`w-12 h-12 ${color} opacity-20`} />
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Welcome back, <span className="font-semibold">{user?.name}</span>!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          icon={Users}
          color="text-blue-500"
        />
        <StatCard
          title="Total Teachers"
          value={stats.totalTeachers}
          icon={BookOpen}
          color="text-green-500"
        />
        <StatCard
          title="Total Classes"
          value={stats.totalClasses}
          icon={BarChart3}
          color="text-purple-500"
        />
        <StatCard
          title="Total Fees"
          value={`$${stats.totalFees}`}
          icon={DollarSign}
          color="text-orange-500"
        />
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Your Role</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white mt-1 capitalize">{user?.role}</p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white mt-1">{user?.email}</p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
            <p className="text-lg font-bold text-green-600 dark:text-green-400 mt-1">Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};
