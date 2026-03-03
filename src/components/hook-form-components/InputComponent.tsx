'use client'
import React from "react"
import { Path, UseFormRegister } from "react-hook-form"

export interface IFormValues {
    "First Name": string
    Age: number
}

export type InputProps = {
    label: Path<IFormValues>
    register: UseFormRegister<IFormValues>
    required: boolean
}

// The following component is an example of your existing Input Component
export const Input = ({ label, register, required }: InputProps) => (
    <>
        <label className="mr-2" htmlFor={label}>{label}</label>
        <input id={label} {...register(label, { required })} />
    </>
)

// you can use React.forwardRef to pass the ref too
export const Select = React.forwardRef<
    HTMLSelectElement,
    { label: string } & ReturnType<UseFormRegister<IFormValues>>
>(({ onChange, onBlur, name, label }, ref) => (
    <>
        <label className="mr-2" htmlFor={label}>{label}</label>
        <select id={label} name={name} ref={ref} onChange={onChange} onBlur={onBlur}>
            <option value="20">20</option>
            <option value="30">30</option>
        </select>
    </>
))