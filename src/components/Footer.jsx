import React from 'react'

const Footer = () => {
    const year = new Date().getFullYear();
  return (
    <div className="mt-8 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
        <p>Personal Expense Tracker &copy; {year}</p>
        <p className="text-[10px] sm:text-xs">
          Built with React & Tailwind · Mobile friendly
        </p>
      </div>
    </div>
  )
}

export default Footer;


