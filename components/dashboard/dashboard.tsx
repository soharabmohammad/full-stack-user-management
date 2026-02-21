'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { User, LogOut, Edit2 } from 'lucide-react';

interface UserInfo {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

export function Dashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUserInfo();
  }, []);

  const fetchUserInfo = async () => {
    try {
      const response = await fetch('/api/users/profile');
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          router.push('/login');
          return;
        }
        setError(data.error || 'Failed to load user info');
        return;
      }

      setUser(data.user);
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch (err) {
      setError('Failed to logout');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Spinner className="h-8 w-8 text-slate-900" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <div className="p-8 text-center">
            <p className="text-slate-600">Unable to load user information</p>
            <Button onClick={() => router.push('/login')} className="mt-4">
              Back to Login
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const displayName = user.firstName && user.lastName 
    ? `${user.firstName} ${user.lastName}`
    : user.username;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Welcome, {displayName}!</h1>
            <p className="text-slate-600 mt-2">Your user management dashboard</p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="text-slate-600 hover:text-slate-900 border-slate-300"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        {error && (
          <Card className="mb-6 bg-red-50 border-red-200">
            <div className="p-4 text-red-800">{error}</div>
          </Card>
        )}

        {/* User Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* User Details Card */}
          <Card className="border-slate-200 shadow-lg hover:shadow-xl transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-900">User Details</h2>
                <User className="h-5 w-5 text-slate-400" />
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Username
                  </p>
                  <p className="text-lg text-slate-900 font-medium">{user.username}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Email
                  </p>
                  <p className="text-lg text-slate-900 font-medium break-all">{user.email}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Actions Card */}
          <Card className="border-slate-200 shadow-lg hover:shadow-xl transition-shadow">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link href="/profile" className="block">
                  <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white justify-start">
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="w-full border-slate-300 text-slate-600 hover:text-slate-900 justify-start"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Features Section */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-slate-200">
              <div className="p-6">
                <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <span className="text-blue-600 font-bold">👤</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Profile Management</h3>
                <p className="text-slate-600 text-sm">
                  Update your personal information and manage your profile details.
                </p>
              </div>
            </Card>

            <Card className="border-slate-200">
              <div className="p-6">
                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                  <span className="text-green-600 font-bold">🔒</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Secure Authentication</h3>
                <p className="text-slate-600 text-sm">
                  Your account is protected with encrypted passwords and secure sessions.
                </p>
              </div>
            </Card>

            <Card className="border-slate-200">
              <div className="p-6">
                <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <span className="text-purple-600 font-bold">⚡</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Fast & Reliable</h3>
                <p className="text-slate-600 text-sm">
                  Built with modern technologies for optimal performance and reliability.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
