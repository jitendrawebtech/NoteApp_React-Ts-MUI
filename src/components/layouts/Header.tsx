import { AppBar, Toolbar, Typography } from "@mui/material"

import { logo } from '../../constants/constant';

const Header = () => {
  return (
    <AppBar position="static">
      <Toolbar sx={{ columnGap: '10px' }} >
        <img src={logo} alt="logo" />
        <Typography >EverNote</Typography>
      </Toolbar>
    </AppBar >
  )
}

export default Header
