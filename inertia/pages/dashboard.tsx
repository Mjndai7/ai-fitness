import { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';
import Dashboard from '~/components/health-dashboard';
import AuthLayout from '~/layouts/auth';


interface User {
  firstName: string;
  // Add other user properties as needed
}

interface WelcomeProps {
  user: User;
}

export default function Welcome({ user }: WelcomeProps) {
  const [currentDate, setCurrentDate] = useState('');
  const [streakDays, setStreakDays] = useState(0);
  const [streakTimer, setStreakTimer] = useState('');
  const [streakEmoji, setStreakEmoji] = useState('🔥');
  const [isLoading, setIsLoading] = useState(true);
 

 

  useEffect(() => {
    if (isLoading) return;

    const date = new Date();
    setCurrentDate(
      date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    );

    setStreakDays(7); // Example: 7-day streak

    const updateTimer = () => {
      const now = new Date();
      const endOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1
      );
      const timeLeft = endOfDay.getTime() - now.getTime();
      const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
      setStreakTimer(`${hours}h ${minutes}m`);
    };

    updateTimer();
    const timerInterval = setInterval(updateTimer, 60000);

    // Update streak emoji based on streak days
    if (streakDays < 3) setStreakEmoji('🔥');
    else if (streakDays < 7) setStreakEmoji('🚀');
    else if (streakDays < 14) setStreakEmoji('💪');
    else setStreakEmoji('🏆');

    return () => clearInterval(timerInterval);
  }, [isLoading, streakDays]);

  

  return (
    <AuthLayout>
      <div className="w-full mx-auto mb-4 lg:mb-0 ">
        {/* Header Section */}
        <div className="px-4 py-4 flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
          <div className="space-y-2">
            <h1 className="text-2xl lg:text-3xl font-bold">
              Welcome, {user.firstName}!
            </h1>

            <div className="flex flex-wrap items-center space-x-2 lg:space-x-4 text-sm">
              <div className="bg-primary-100 text-primary-800 py-1 px-3 rounded-full">
                {streakEmoji} {streakDays} day streak
              </div>
              <div className="text-gray-600">
                Next streak in: {streakTimer}
              </div>
            </div>
          </div>

          {/* User Info and Settings */}
          <div className="w-full md:max-w-[150px] flex items-center justify-between md:space-x-4">
            <button className="text-gray-600 hover:text-gray-800">
              <Settings size={24} />
            </button>
            <div className="w-12 h-12 lg:w-16 lg:h-16 bg-primary-500 rounded-full flex items-center justify-center text-white text-lg lg:text-2xl font-bold">
              {user.firstName[0]}
            </div>
          </div>
        </div>

        {/* Dashboard Section */}
        <div className="px-4">
          <Dashboard />
        </div>
      </div>
    </AuthLayout>
  );
}

