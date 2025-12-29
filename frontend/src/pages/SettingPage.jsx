import React from 'react'
import {Link} from 'react-router-dom'
const SettingPage = () => {
  const isLoggedIn = false;
  const dummyMessages = [
  {
    id: 1,
    name: "Team Alpha",
    message: "Project meeting at 4 PM today.",
    time: "2m ago",
    avatar: "🧑‍💻",
  },
  {
    id: 2,
    name: "Design Group",
    message: "New UI mockups uploaded.",
    time: "10m ago",
    avatar: "🎨",
  },
  {
    id: 3,
    name: "Marketing Team",
    message: "Campaign results look great!",
    time: "1h ago",
    avatar: "📊",
  },
];
  return (
    <>
  <div className="min-h-screen bg-gray-950 flex justify-center px-4 text-gray-200">
      <div className="w-full max-w-3xl mt-16">
        {/* Page Title */}
        <h1 className="text-2xl font-semibold text-center mb-8 text-white">
          Settings
        </h1>

        {/* Messages Card */}
        <div className="bg-gray-900 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-800">
          <h2 className="text-lg font-medium mb-4 text-white">
            Recent Messages
          </h2>

          <div className="space-y-4">
            {dummyMessages.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-800 transition cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  {/* Avatar */}
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-indigo-500/20 flex items-center justify-center text-lg">
                    {item.avatar}
                  </div>

                  {/* Message text */}
                  <div>
                    <p className="font-medium text-sm sm:text-base text-white">
                      {item.name}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-400">
                      {item.message}
                    </p>
                  </div>
                </div>

                {/* Time */}
                <span className="text-xs text-gray-500">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-10 bg-gray-900 rounded-2xl border border-gray-800 p-5 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3">
            About Group Chat Settings
          </h3>

          <p className="text-sm text-gray-400 leading-relaxed mb-3">
            This settings page allows you to manage how you interact with
            group conversations across the platform. From here, you can
            review recent messages, monitor activity, and stay updated
            without opening each chat individually.
          </p>

          <ul className="text-sm text-gray-400 space-y-2 list-disc list-inside">
            <li>View recent messages from all your active groups</li>
            <li>Track message activity and response times</li>
            <li>Manage notifications and message preferences</li>
            <li>Designed for fast access on mobile, tablet, and desktop</li>
          </ul>

          <p className="text-xs text-gray-500 mt-4">
            Note: The content displayed above is dummy data used for UI
            demonstration purposes in this group chatting web application.
          </p>
        </div>
        {/* Info + Sign In Section */}
        <div className="mt-10 bg-gray-900 rounded-2xl border border-gray-800 p-5 sm:p-6 text-center mb-10">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3">
            Get the Most Out of Group Chat
          </h3>

          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            Signing in lets you access all your group conversations in one
            place. Stay connected with your teams, track discussions,
            manage notifications, and collaborate seamlessly across devices.
          </p>

          <p className="text-sm text-gray-400 mb-6">
            Don’t have an account yet? Create one in seconds and start
            chatting instantly.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/sign-in"
              className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition text-white font-medium"
            >
              Sign In
            </Link>

            <Link
              to="/sign-in"
              className="px-6 py-2 rounded-xl border border-gray-700 hover:border-gray-600 transition text-gray-300"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>

    </>
  )
}

export default SettingPage