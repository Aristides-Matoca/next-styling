'use client'

import { useEffect } from "react";
import { FieldErrors, useForm } from "react-hook-form"

interface Account {
    name: string,
    email: string,
    username: string,
    password: string,
    confirmPassword?: string,
}

export default function SignIn() {
    const form = useForm<Account>();
    const { register, handleSubmit, watch, setValue, getValues, trigger, reset, formState } = form;
    const { errors, isDirty, isValid, isSubmitting, isSubmitSuccessful } = formState;

    const onsubmit = (data: Account) => {
        console.log(data);
        const { confirmPassword, ...userData } = data;
        console.log(userData);
    }

    const onError = (errors: FieldErrors<Account>) => {
        console.log("Errors: ", errors);
    }

    const name = watch("name");

    // Atualiza o username input sempre que o name mudar
    useEffect(() => {
        setValue("username", name?.trim().toLowerCase().replace(/\s+/g, "") || "");
    }, [name, setValue])

    useEffect(() => {
        if (isSubmitSuccessful) {
            reset();
        }
    }, [isSubmitSuccessful, reset])

    return (
        <div className="bg-white w-screen h-screen text-black flex items-center justify-center flex-col">
            <div className="mb-5">
                <h1>Create a Account</h1>
            </div>

            <div className="bg-gray-300 border-0 rounded p-4">
                <form onSubmit={handleSubmit(onsubmit, onError)} noValidate>
                    <div className="mt-5">
                        <label htmlFor="name" className="mr-2">Name</label>
                        <input
                            type="text"
                            id="name"
                            className="bg-white border border-gray-300 rounded px-3 py-2 w-full"
                            {...register("name", {
                                required: {
                                    value: true,
                                    message: "Name is required!"
                                },
                                minLength: {
                                    value: 3,
                                    message: "Name is too short!"
                                },
                                maxLength: {
                                    value: 30,
                                    message: "Name is too long!"
                                },
                                validate: {
                                    removeSpace: (value) => {
                                        return value.trim().length >= 3 || "Name is too short!"
                                    }
                                }
                            })}
                        />
                        <p className="text-red-500 text-md">{errors.name?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="username" className="mr-2">Username</label>
                        <input
                            type="text"
                            id="username"
                            disabled
                            className="bg-white border border-gray-300 rounded px-3 py-2 w-full"
                            {...register("username")}
                        />
                    </div>

                    <div className="mt-5">
                        <label htmlFor="email" className="mr-2">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="bg-white border border-gray-300 rounded px-3 py-2 w-full"
                            {...register("email", {
                                required: {
                                    value: true,
                                    message: "Email is required!"
                                },
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                                    message: "Email is invalid!"
                                },
                                validate: {
                                    emailAvailable: async (value) => {
                                        const response = await fetch(`https://jsonplaceholder.typicode.com/users?email=${value}`);
                                        const data = await response.json();
                                        return data.length == 0 || "Email already exists!";
                                    }
                                },
                                onChange(e) {
                                    trigger("email");
                                },
                            })} />
                        <p className="text-red-500 text-md">{errors.email?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="password" className="mr-2">Password</label>
                        <input
                            type="password"
                            id="password"
                            className="bg-white border border-gray-300 rounded px-3 py-2 w-full"
                            {...register("password", {
                                required: {
                                    value: true,
                                    message: "Password is required!"
                                },
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters long!"
                                },
                                pattern: {
                                    value: /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,}$/,
                                    message: "Password must have number and special character!"
                                },
                                onChange(e) {
                                    trigger("password");
                                },
                            })}
                        />
                        <p className="text-red-500 text-md">{errors.password?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="confirmPassword" className="mr-2">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            className="bg-white border border-gray-300 rounded px-3 py-2 w-full"
                            {...register("confirmPassword", {
                                required: {
                                    value: true,
                                    message: "Confirm Password is required!"
                                },
                                validate: {
                                    comparePassword: (value) => {
                                        return value === getValues("password") || "Passwords do not match!"
                                    }
                                },
                                onChange: (e) => {
                                    trigger("confirmPassword");
                                }
                            })}
                        />
                        <p className="text-red-500 text-md">{errors.confirmPassword?.message}</p>
                    </div>

                    <div className="flex items-center justify-center">
                        <button
                            className="mt-5 bg-blue-500 w-30 h-10 border-blue-500 rounded hover:ring-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed"
                            disabled={!isDirty || !isValid || isSubmitting}
                        >
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}