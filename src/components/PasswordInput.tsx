import React, {useState} from "react";
import {EyeIcon, EyeSlashIcon} from "@heroicons/react/16/solid";


interface PasswordInputProps {
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name: string;
}


const PasswordInput: React.FC<PasswordInputProps> = ({label, value, onChange, name}) => {
    const [showPassword, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => {
        setShowPassword(prevState => !prevState);
    };


    return (

        <div className="relative">
            <label htmlFor={name} className="block text-sm font-medium text-gray-700">
                {label}
            </label>
            <input
                type={showPassword ? 'text' : 'password'}
                id={name}
                value={value}
                onChange={onChange}
                className="mt-1 black w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm
              focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                aria-label={label}
                required
            />
            <button type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute top-3/4 right-0 pr-4 flex items-center transform -translate-y-1/2 text-sm leading-5"
                    aria-label={showPassword ? 'Hide Password' : 'Show Password'}
                    tabIndex={0}
                    role="button"
            >
                {
                    showPassword ?
                        (<EyeSlashIcon className="h-8 w-8 text-gray-500"/>
                        ) : (<EyeIcon className="h-8 w-8 text-gray-500"/>)
                }
            </button>
        </div>
    );
};

export default PasswordInput;
