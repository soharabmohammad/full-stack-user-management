'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

export default function HomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/users/profile');
        if (response.ok) {
          setIsAuthenticated(true);
          router.push('/dashboard');
        } else {
          setIsAuthenticated(false);
        }
      } catch {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Spinner className="h-8 w-8 text-slate-900" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            User Management System
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            A full-stack application for secure user registration, login, and profile management.
            Built with Next.js, React, Express.js, and MySQL.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/login">
              <Button className="bg-slate-900 hover:bg-slate-800 text-white px-8 h-11">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="outline" className="border-slate-300 text-slate-900 px-8 h-11">
                Create Account
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white rounded-lg p-8 shadow-md border border-slate-200">
            <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">User Registration</h3>
            <p className="text-slate-600">
              Secure user registration with email validation and password encryption.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-md border border-slate-200">
            <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
              <span className="text-2xl">🔐</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Secure Login</h3>
            <p className="text-slate-600">
              JWT-based authentication with secure session management and HTTP-only cookies.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-md border border-slate-200">
            <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
              <span className="text-2xl">⚙️</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Profile Management</h3>
            <p className="text-slate-600">
              Update and manage user profiles with customizable profile information.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-20 bg-white rounded-lg p-12 shadow-md border border-slate-200">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Technology Stack</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Frontend</h3>
              <ul className="space-y-2 text-slate-600">
                <li>• React JS with Next.js 16</li>
                <li>• TypeScript for type safety</li>
                <li>• Tailwind CSS for styling</li>
                <li>• shadcn/ui components</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Backend</h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Next.js API Routes</li>
                <li>• MySQL database with mysql2</li>
                <li>• bcryptjs for password hashing</li>
                <li>• JWT for authentication</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
