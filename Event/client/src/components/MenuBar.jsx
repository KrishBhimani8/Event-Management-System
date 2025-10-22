import React from "react";

const MenuBar = ({ register, errors }) => {
return (
    <div className="flex flex-col gap-1 w-full">
        <label htmlFor="role" className="text-sm text-gray-700 font-medium">
        Select Role
        </label>
        <select
        id="role"
        name="role"
        className="w-full h-12 px-2 text-black bg-white rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        {...register("role", {
        required: "Role is required!",
        })}
        >
        <option value="">-- Select Role --</option>
        <option value="Student">Student</option>
        <option value="Committee Member">Committee Member</option>
        <option value="Faculty Member">Faculty Member</option>
        <option value="H.O.D">H.O.D</option>
        <option value="Principal">Principal</option>
        </select>
        {errors.role && (
        <span className="text-red-500 text-sm">{errors.role.message}</span>
        )}
    </div>
    );
};

export default MenuBar;
