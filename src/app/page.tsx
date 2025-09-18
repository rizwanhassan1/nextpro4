import React from 'react'

const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-5xl font-bold text-blue-600 mb-4">
        Welcome to Next.js 15!
      </h1>
      <p className="text-xl text-gray-700 text-center">
        This is your home page with Tailwind CSS configured.
      </p>
      <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Features:
        </h2>
        <ul className="list-disc list-inside text-gray-600">
          <li>Next.js 15 (App Router)</li>
          <li>Tailwind CSS for styling</li>
          <li>`rafce` style component structure</li>
          <li>Located in `src/app` directory</li>
        </ul>
      </div>
    </div>
  )
}

export default HomePage