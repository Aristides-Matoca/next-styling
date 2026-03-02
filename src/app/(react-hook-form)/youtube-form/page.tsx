'use client'

import { FieldErrors, useFieldArray, useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools"
import { useEffect } from "react";

let renderCount = 0;

interface Social {
    facebook: string,
    twitter: string
}

interface FormValues {
    username: string,
    email: string,
    channel: string,
    social: Social,
    phone: string[],
    phoneNumbers: {
        number: string
    }[],
    age: number,
    birth: Date
}

export default function YouTubeForm() {
    // O defaultValues -> preenche os dados no form assim que a pagina for carregada
    const form = useForm<FormValues>({
        defaultValues: {
            username: "Batman",
            email: "",
            channel: "",
            social: {
                facebook: "",
                twitter: ""
            },
            phone: ["", ""],
            phoneNumbers: [{ number: "" }],
            age: 0,
            birth: new Date()
        },
        mode: "onBlur" // onSubmit, onChange, onTouched, all

        //Preenche os dados vindo de uma promise
        /*defaultValues: async () => {
            const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
            const data = await response.json();

            return {
                username: data.username || "batman",
                email: data.email || "email@example.com",
                channel: "",
            }
        },*/
    })
    const { register, control, handleSubmit, formState, watch, getValues, setValue, reset, trigger } = form;
    const { errors, touchedFields, dirtyFields, isDirty, isValid, isSubmitSuccessful, isSubmitted, isSubmitting, submitCount } = formState;

    // Touch, Dirty, isDirty, isValid
    // console.log({ touchedFields, dirtyFields, isDirty, isValid })

    // isSubmitSuccessful, isSubmitted, isSubmitting
    // console.log({ isSubmitSuccessful, isSubmitted, isSubmitting, submitCount })

    //Dynamic Fields
    const { fields, append, remove } = useFieldArray({
        name: "phoneNumbers",
        control,
    })

    const onSubmit = (data: FormValues) => {
        console.log(data);
        console.log(JSON.stringify(data));
    }

    // Apresenta erro quando um campo required estiver vazio
    const onError = (errors: FieldErrors<FormValues>) => {
        console.log("Errors: ", errors);
    }

    // O getValues mostra/traz os dados dos campos do form, preenchidos ou nao
    const handleGetValues = () => {
        console.log("Username and Email: ", getValues(["username", "email"]))
        console.log("Get Values ", getValues())
    }

    // O setValue modifica o valor de um campo
    const handleSetValue = () => {
        setValue("username", "", {
            shouldValidate: true,
            shouldTouch: true, // Indica que o campo foi tocado
            shouldDirty: true // Indica que o campo foi modificado
        }
        );
        setValue("email", "superman@example.com");
    }

    // O reset limpa os dados do form
    useEffect(() => {
        if(isSubmitSuccessful) {
            reset();
        }
    }, [isSubmitSuccessful, reset])

    // O watch mostra o que esta a ser preenchido nos campos em real-time
    useEffect(() => {
        const subscription = watch((values) => {
            console.log(values)
        });
        return () => subscription.unsubscribe();
    }, [watch]);

    const formWatch = watch("username");

    //renderCount++;
    return (
        <>
            <div>
                <h1>YouTube Form {renderCount / 2}</h1>

                <form onSubmit={handleSubmit(onSubmit, onError)} noValidate>
                    <div className="mt-5">
                        <label htmlFor="username" className="mr-2">Username</label>
                        <input type="text" id="username" {...register("username", {
                            required: {
                                value: true,
                                message: 'Username is required!'
                            },
                            validate: {
                                minLength: (value: string) => {
                                    return value.length > 3 || "Username is too short!"
                                }
                            }
                        })} />
                        <p className="text-red-500">{errors.username?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="email" className="mr-2">Email</label>
                        <input type="email" id="email" {...register("email", {
                            required: {
                                value: true,
                                message: 'Email is required!'
                            },
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                                message: 'Invalid email format!'
                            },
                            validate: {
                                notAdmin: (value: string) => {
                                    return !value.includes("admin") || "Admin email is not allowed!";
                                },
                                notBlackListed: (value: string) => {
                                    return !value.endsWith("domain.com") || "This domain is not supported!";
                                },
                                emailAvailable: async (value) => {
                                    const response = await fetch(`https://jsonplaceholder.typicode.com/users?email=${value}`);
                                    const data = await response.json();
                                    return data.length == 0 || "Email already exists!";
                                }
                            }
                        })} />
                        <p className="text-red-500">{errors.email?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="channel" className="mr-2">Channel</label>
                        <input type="text" id="channel" {...register("channel", {
                            required: {
                                value: true,
                                message: 'Channel is required!'
                            }
                        })} />
                        <p className="text-red-500">{errors.channel?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="twitter" className="mr-2">Twitter</label>
                        <input type="text" id="twitter" {...register("social.twitter", {
                            disabled: watch("channel") === "",
                            required: {
                                value: true,
                                message: 'Twitter is required!'
                            }
                        })} />
                        <p className="text-red-500">{errors.social?.twitter?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="faceook" className="mr-2">Faceook</label>
                        <input type="text" id="faceook" {...register("social.facebook", {
                            required: {
                                value: true,
                                message: 'Faceook is required!'
                            }
                        })} />
                        <p className="text-red-500">{errors.social?.facebook?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="primary-number" className="mr-2">Primary Phone Number</label>
                        <input type="text" id="primary-number" {...register("phone.0", {
                            required: {
                                value: true,
                                message: 'Primary phone number is required!'
                            }
                        })} />
                        <p className="text-red-500">{errors.phone?.[0]?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="second-number" className="mr-2">Second Phone Number</label>
                        <input type="text" id="second-number" {...register("phone.1", {
                            required: {
                                value: true,
                                message: 'Second phone number is required!'
                            }
                        })} />
                        <p className="text-red-500">{errors.phone?.[1]?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="list-numbers" className="mr-2">List of Numbers</label>
                        <div>
                            {fields.map((field, index) => {
                                return (
                                    <div className="mt-3" key={field.id}>
                                        <input
                                            type="text"
                                            id="list-numbers"
                                            {...register(`phoneNumbers.${index}.number`)}
                                        />

                                        {index > 0 && (
                                            <button type="button" onClick={() => remove(index)}>Remove</button>
                                        )}
                                    </div>
                                )
                            })}

                            <button onClick={() => append({ number: "" })}>
                                Add Phone Number
                            </button>
                        </div>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="age" className="mr-2">Age</label>
                        <input type="number" id="age" {...register("age", {
                            valueAsNumber: true,
                            required: {
                                value: true,
                                message: 'Age is required!'
                            },
                            validate: (value) => {
                                return value === 0 || "Age is required!"
                            }
                        })} />
                        <p className="text-red-500">{errors.age?.message}</p>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="birth" className="mr-2">Birth</label>
                        <input type="date" id="birth" {...register("birth", {
                            valueAsDate: true,
                            required: {
                                value: true,
                                message: 'Birth is required!'
                            }
                        })} />
                        <p className="text-red-500">{errors.birth?.message}</p>
                    </div>

                    <button className="mt-5 bg-blue-400 border rounded hover:ring-blue-500" disabled={!isDirty || !isValid || isSubmitted}>Submit</button>
                    <button className="mt-5 bg-green-400 border rounded hover:ring-green-500" onClick={handleGetValues}>Get Values</button>
                    <button className="mt-5 bg-red-400 border rounded hover:ring-red-500" onClick={handleSetValue}>Set Value</button>
                    <button className="mt-5 bg-blue-400 border rounded hover:ring-blue-500" onClick={() => trigger()}>Validate</button>
                    <button className="mt-5 bg-blue-400 border rounded hover:ring-blue-500" onClick={() => reset()}>Reset</button>
                </form>

                {/*<DevTool control={control} /> Foi comentando por causa erros de renderizacao*/}
            </div>
        </>
    );
}