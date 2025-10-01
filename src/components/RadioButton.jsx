import React from 'react'

const RadioButton = ({label, selected = false, onChange = () => { }}) => {
    return (
        <label className="flex gap-3 items-center cursor-pointer mt-3 text-sm hover:text-blue-600 transition-colors group">
            <div className="relative">
                <input 
                    type="radio" 
                    name="sortOption" 
                    checked={selected} 
                    onChange={() => onChange(label)}
                    className="sr-only"
                />
                <div className={`w-5 h-5 border-2 rounded-full flex items-center justify-center transition-all duration-200 ${
                    selected 
                        ? 'border-blue-600' 
                        : 'border-gray-300 group-hover:border-blue-400'
                }`}>
                    {selected && (
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                    )}
                </div>
            </div>
            <span className='font-medium select-none'>{label}</span>
        </label>
    )
}

export default RadioButton

