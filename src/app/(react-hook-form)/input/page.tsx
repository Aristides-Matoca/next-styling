'use client'
import { IFormValues, Input, Select } from "@/components/hook-form-components/InputComponent"
import { useForm, SubmitHandler } from "react-hook-form"

export default function InputPage() {
    const { register, handleSubmit } = useForm<IFormValues>()

    const onSubmit: SubmitHandler<IFormValues> = (data) => {
        console.log(JSON.stringify(data))
    }

    return (
        <div className="w-screen h-screen bg-white text-black p-5 flex justify-center items-center">
            <form onSubmit={handleSubmit(onSubmit)} className="p-4 bg-gray-500 border rounded">
                <div>
                    <Input label="First Name" register={register} required />
                </div>
                
                <div>
                    <Select label="Age" {...register("Age")} />
                </div>
                
                <div>
                    <input type="submit" />
                </div>
            </form>
        </div>
    )
}