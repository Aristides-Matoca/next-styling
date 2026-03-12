import { Stack } from '@mui/material'
import { DatePicker, TimePicker, DateTimePicker } from '@mui/x-date-pickers' // <- Importe daqui!
import { useState } from 'react'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns' // ou AdapterDayjs, AdapterLuxon, etc.

export const MuiDateTimePicker = () => {
    const [selectedDate, setSelectedDate] = useState<Date | null>(null)
    const [selectedTime, setSelectedTime] = useState<Date | null>(null)
    const [selectedDateTime, setSelectedDateTime] = useState<Date | null>(null)

    console.log({
        selectedDate,
        selectedTime: selectedTime && selectedTime.toLocaleTimeString(),
        selectedDateTime
    })

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}> {/* Necessário para o contexto */}
            <Stack spacing={4} sx={{ width: '250px' }}>
                <DatePicker
                    label='Date Picker'
                    value={selectedDate}
                    onChange={(newValue: Date | null) => {
                        setSelectedDate(newValue)
                    }}
                    // Na nova versão, o renderInput mudou:
                    slotProps={{ textField: { fullWidth: true } }}
                />
                <TimePicker
                    label='Time Picker'
                    value={selectedTime}
                    onChange={(newValue: Date | null) => {
                        setSelectedTime(newValue)
                    }}
                    slotProps={{ textField: { fullWidth: true } }}
                />
                <DateTimePicker
                    label='Date Time Picker'
                    value={selectedDateTime}
                    onChange={(newValue: Date | null) => {
                        setSelectedDateTime(newValue)
                    }}
                    slotProps={{ textField: { fullWidth: true } }}
                />
            </Stack>
        </LocalizationProvider>
    )
}