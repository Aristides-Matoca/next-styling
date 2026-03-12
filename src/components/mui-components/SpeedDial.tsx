import { SpeedDial, SpeedDialAction, SpeedDialIcon } from '@mui/material'
import CopyIcon from '@mui/icons-material/FileCopyOutlined'
import PrintIcon from '@mui/icons-material/Print'
import ShareIcon from '@mui/icons-material/Share'
import EditIcon from '@mui/icons-material/Edit'

export const MuiSpeedDial = () => {
    return (
        <SpeedDial
            ariaLabel='Navigation speed dial'
            sx={{ position: 'absolute', bottom: 16, right: 16 }}
            icon={<SpeedDialIcon openIcon={<EditIcon />} />}>
            <SpeedDialAction
                icon={<CopyIcon />}
                slotProps={{
                    tooltip: {
                        title: 'Copy',
                        open: true,
                    }
                }}
            />
            <SpeedDialAction
                icon={<PrintIcon />}
                slotProps={{
                    tooltip: {
                        title: 'Print',
                        open: true,
                    }
                }}
            />
            <SpeedDialAction
                icon={<ShareIcon />}
                slotProps={{
                    tooltip: {
                        title: 'Share',
                        open: false,
                    }
                }}
            />
        </SpeedDial>
    )
}