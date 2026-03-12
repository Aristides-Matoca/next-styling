// O DateRange possui a licenca comercial. Portanto, nao vai ser possivel usa-lo

/*
import { Box, TextField } from '@mui/material'
import { DateRangePicker } from '@mui/x-date-pickers-pro' // <- Novo import!
import { DateRange } from '@mui/x-date-pickers-pro' // <- O tipo também mudou de lugar
import { useState } from 'react'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns' // Escolha seu adapter

export const MuiDateRangePicker = () => {
    const [value, setValue] = useState<DateRange<Date>>([null, null])
    console.log('value', value)

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box width='500px'>
                <DateRangePicker
                    value={value}
                    onChange={(newValue: Date | null) => {
                        setValue(newValue)
                    }}
                    // ⚠️ A API mudou! O renderInput foi substituído
                    slotProps={{
                        textField: {
                            fullWidth: true,
                            // Se precisar de props específicas para cada campo
                        }
                    }}
                    // Para campos separados com "to" entre eles, use MultiInputDateRangeField:
                    slots={{
                        field: MultiInputDateRangeField
                    }}
                />
            </Box>
        </LocalizationProvider>
    )
}
*/

// Se quiser o formato antigo (dois TextFields com "to" entre eles):
/*
import { MultiInputDateRangeField } from '@mui/x-date-pickers-pro/MultiInputDateRangeField';

// E use no componente:
<DateRangePicker
    value={value}
    onChange={setValue}
    slots={{ field: MultiInputDateRangeField }}
    slotProps={{
        field: {
            startText: 'Check-in',
            endText: 'Check-out',
            // O "to" já vem por padrão, mas você pode customizar:
            separator: 'to' // opcional
        }
    }}
/>
*/