import React from 'react'

const CheckBox = ({label, selected = false, onChange = () => { }}) => {
    return (
        <label className="flex gap-3 items-center cursor-pointer mt-3 text-sm hover:text-blue-600 transition-colors group">
            <div className="relative">
                <input 
                    type="checkbox" 
                    checked={selected} 
                    onChange={(e) => onChange(e.target.checked, label)}
                    className="sr-only"
                />
                <div className={`w-5 h-5 border-2 rounded-md flex items-center justify-center transition-all duration-200 ${
                    selected 
                        ? 'bg-blue-600 border-blue-600' 
                        : 'border-gray-300 group-hover:border-blue-400'
                }`}>
                    {selected && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    )}
                </div>
            </div>
            <span className='font-medium select-none'>{label}</span>
        </label>
    )
}

export default CheckBox

